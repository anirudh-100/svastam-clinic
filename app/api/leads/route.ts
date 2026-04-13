import { NextResponse } from "next/server";
import { leadSchema } from "@/lib/schemas";
import { connectDB } from "@/lib/mongodb";
import { Lead } from "@/models/Lead";
import { sendLeadNotification } from "@/lib/email";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const rateLimit = new Map<string, { count: number; resetAt: number }>();
const WINDOW_MS = 60_000 * 10;
const MAX_REQUESTS = 5;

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
      { error: "Too many requests. Please try again later." },
      { status: 429 }
    );
  }

  let parsed;
  try {
    const body = await req.json();
    parsed = leadSchema.parse(body);
  } catch {
    return NextResponse.json({ error: "Please check your details and try again." }, { status: 400 });
  }

  try {
    if (process.env.MONGODB_URI) {
      await connectDB();
      await Lead.create({
        ...parsed,
        email: parsed.email || undefined,
        preferredDate: parsed.preferredDate || undefined,
        message: parsed.message || undefined,
      });
    }

    // Email is fire-and-forget — never block user on SMTP flakiness
    sendLeadNotification({
      name: parsed.name,
      phone: parsed.phone,
      email: parsed.email || undefined,
      procedure: parsed.procedure,
      preferredDate: parsed.preferredDate || undefined,
      message: parsed.message || undefined,
    }).catch((err) => console.warn("[leads] email send failed", err));

    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[leads] error", err);
    return NextResponse.json(
      { error: "Could not save your request. Please WhatsApp us at +91 99713 28080." },
      { status: 500 }
    );
  }
}
