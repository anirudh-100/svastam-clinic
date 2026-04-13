import { NextResponse } from "next/server";
import { CHAT_MODEL, CHATBOT_SYSTEM_PROMPT, getAnthropic } from "@/lib/anthropic";
import { chatRequestSchema } from "@/lib/schemas";
import { connectDB } from "@/lib/mongodb";
import { ChatLog } from "@/models/ChatLog";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const rateLimit = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000;
const MAX_REQUESTS = 20;

function checkRateLimit(ip: string) {
  const now = Date.now();
  const entry = rateLimit.get(ip);
  if (!entry || entry.resetAt < now) {
    rateLimit.set(ip, { count: 1, resetAt: now + WINDOW_MS });
    return true;
  }
  if (entry.count >= MAX_REQUESTS) return false;
  entry.count += 1;
  return true;
}

export async function POST(req: Request) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";
  if (!checkRateLimit(ip)) {
    return NextResponse.json(
      { error: "Too many requests. Please try again in a minute." },
      { status: 429 }
    );
  }

  let parsed;
  try {
    const body = await req.json();
    parsed = chatRequestSchema.parse(body);
  } catch {
    return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
  }

  try {
    const anthropic = getAnthropic();
    const response = await anthropic.messages.create({
      model: CHAT_MODEL,
      max_tokens: 512,
      system: CHATBOT_SYSTEM_PROMPT,
      messages: parsed.messages.map((m) => ({
        role: m.role,
        content: m.content,
      })),
    });

    const textBlock = response.content.find((b) => b.type === "text");
    const reply = textBlock && textBlock.type === "text" ? textBlock.text : "I'm here — how can I help?";

    // Best-effort logging — never block the user on this
    if (process.env.MONGODB_URI) {
      (async () => {
        try {
          await connectDB();
          await ChatLog.findOneAndUpdate(
            { sessionId: parsed.sessionId ?? `anon_${Date.now()}` },
            {
              $set: {
                ip,
                userAgent: req.headers.get("user-agent") ?? undefined,
              },
              $push: {
                messages: {
                  $each: [
                    ...parsed.messages.slice(-1).map((m) => ({ ...m, at: new Date() })),
                    { role: "assistant", content: reply, at: new Date() },
                  ],
                },
              },
            },
            { upsert: true, new: true }
          );
        } catch (err) {
          console.warn("[chat] log write failed", err);
        }
      })();
    }

    return NextResponse.json({ reply });
  } catch (err) {
    console.error("[chat] anthropic error", err);
    return NextResponse.json(
      {
        error: "Chatbot temporarily unavailable",
        reply:
          "I'm having trouble reaching the clinic right now. Please WhatsApp or call us at +91 99713 28080 and we'll respond personally.",
      },
      { status: 503 }
    );
  }
}
