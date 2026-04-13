"use client";
import { useEffect, useRef, useState } from "react";
import { MessageCircle, X, Send, Sparkles } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface Message {
  role: "user" | "assistant";
  content: string;
}

const QUICK_REPLIES = [
  "Book a consultation",
  "View services",
  "Clinic location",
  "Pricing & EMI",
];

const INITIAL_GREETING: Message = {
  role: "assistant",
  content:
    "Hi! I'm Dr. Neeharika's virtual assistant. I can help you explore our treatments, book a consultation, or answer any questions. How can I help you today?",
};

function getSessionId() {
  if (typeof window === "undefined") return "";
  let id = sessionStorage.getItem("svastam_chat_session");
  if (!id) {
    id = `svastam_${Date.now()}_${Math.random().toString(36).slice(2, 10)}`;
    sessionStorage.setItem("svastam_chat_session", id);
  }
  return id;
}

export function ChatWidget() {
  const [open, setOpen] = useState(false);
  const [messages, setMessages] = useState<Message[]>([INITIAL_GREETING]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [hasInteracted, setHasInteracted] = useState(false);
  const [showNudge, setShowNudge] = useState(false);
  const scrollRef = useRef<HTMLDivElement>(null);
  const sessionId = useRef<string>("");

  useEffect(() => {
    sessionId.current = getSessionId();
    const saved = sessionStorage.getItem("svastam_chat_messages");
    if (saved) {
      try {
        const parsed = JSON.parse(saved) as Message[];
        if (Array.isArray(parsed) && parsed.length > 0) {
          setMessages(parsed);
          setHasInteracted(true);
        }
      } catch {}
    }

    const nudgeTimer = setTimeout(() => {
      if (!sessionStorage.getItem("svastam_nudged")) {
        setShowNudge(true);
        sessionStorage.setItem("svastam_nudged", "1");
      }
    }, 6000);
    return () => clearTimeout(nudgeTimer);
  }, []);

  useEffect(() => {
    if (hasInteracted) {
      sessionStorage.setItem("svastam_chat_messages", JSON.stringify(messages));
    }
  }, [messages, hasInteracted]);

  useEffect(() => {
    if (scrollRef.current) {
      scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
    }
  }, [messages, loading]);

  async function send(text: string) {
    const content = text.trim();
    if (!content || loading) return;
    setShowNudge(false);
    setHasInteracted(true);
    const userMsg: Message = { role: "user", content };
    const newMessages = [...messages, userMsg];
    setMessages(newMessages);
    setInput("");
    setLoading(true);
    // Claude API requires the first message to be user — drop any leading assistant messages
    const firstUserIndex = newMessages.findIndex((m) => m.role === "user");
    const payloadMessages = firstUserIndex >= 0 ? newMessages.slice(firstUserIndex) : [];
    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          messages: payloadMessages,
          sessionId: sessionId.current,
        }),
      });
      if (!res.ok) throw new Error("Chat request failed");
      const data = (await res.json()) as { reply: string };
      setMessages([...newMessages, { role: "assistant", content: data.reply }]);
    } catch {
      setMessages([
        ...newMessages,
        {
          role: "assistant",
          content:
            "I'm having trouble reaching the clinic right now. Please WhatsApp or call us at +91 99713 28080 and we'll respond personally.",
        },
      ]);
    } finally {
      setLoading(false);
    }
  }

  return (
    <>
      {/* Trigger button */}
      <div className="fixed bottom-5 right-5 z-40">
        <AnimatePresence>
          {showNudge && !open && (
            <motion.button
              type="button"
              onClick={() => {
                setOpen(true);
                setShowNudge(false);
              }}
              initial={{ opacity: 0, y: 10, scale: 0.9 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 10, scale: 0.9 }}
              transition={{ duration: 0.35 }}
              className="absolute bottom-16 right-0 w-64 rounded-2xl rounded-br-none bg-white p-4 shadow-[var(--shadow-lift)] border border-[color:var(--color-stone-dark)] text-left"
            >
              <div className="flex items-start gap-2 mb-1">
                <Sparkles className="h-4 w-4 text-[color:var(--color-gold-500)] shrink-0 mt-0.5" />
                <p className="text-xs font-medium text-[color:var(--color-charcoal)]">
                  Questions about your skin?
                </p>
              </div>
              <p className="text-xs text-[color:var(--color-graphite)]">
                Chat with our virtual assistant — we respond instantly.
              </p>
            </motion.button>
          )}
        </AnimatePresence>
        <motion.button
          type="button"
          onClick={() => setOpen((v) => !v)}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ delay: 1.2, type: "spring", stiffness: 200 }}
          whileHover={{ scale: 1.06 }}
          whileTap={{ scale: 0.95 }}
          aria-label={open ? "Close chat" : "Open chat"}
          className="flex h-14 w-14 items-center justify-center rounded-full bg-[color:var(--color-primary-500)] text-white shadow-[var(--shadow-lift)] hover:bg-[color:var(--color-primary-600)] hover:shadow-[var(--shadow-deep)] transition-colors"
        >
          <AnimatePresence mode="wait">
            <motion.span
              key={open ? "close" : "open"}
              initial={{ rotate: -90, opacity: 0 }}
              animate={{ rotate: 0, opacity: 1 }}
              exit={{ rotate: 90, opacity: 0 }}
              transition={{ duration: 0.2 }}
            >
              {open ? <X className="h-6 w-6" /> : <MessageCircle className="h-6 w-6" />}
            </motion.span>
          </AnimatePresence>
        </motion.button>
      </div>

      {/* Chat panel */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0, y: 30, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 30, scale: 0.95 }}
            transition={{ duration: 0.3, ease: [0.25, 0.1, 0.25, 1] }}
            className="fixed inset-x-4 bottom-24 top-20 z-40 flex flex-col overflow-hidden rounded-[var(--radius-2xl)] bg-white shadow-[var(--shadow-deep)] border border-[color:var(--color-stone-dark)] md:inset-auto md:right-5 md:bottom-24 md:top-auto md:w-[380px] md:h-[600px]"
          >
            {/* Header */}
            <div className="relative overflow-hidden bg-gradient-to-br from-[color:var(--color-primary-500)] to-[color:var(--color-primary-700)] p-5 text-white">
              <div className="absolute -right-8 -top-8 h-24 w-24 rounded-full bg-white/10" />
              <div className="relative flex items-center gap-3">
                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-white/15 backdrop-blur">
                  <Sparkles className="h-5 w-5 text-[color:var(--color-gold-300)]" />
                </div>
                <div>
                  <p className="font-serif text-lg leading-tight">Svastam Assistant</p>
                  <p className="text-xs text-white/70 flex items-center gap-1.5">
                    <span className="h-1.5 w-1.5 rounded-full bg-green-400" /> Online · typically replies in seconds
                  </p>
                </div>
              </div>
            </div>

            {/* Messages */}
            <div ref={scrollRef} className="flex-1 overflow-y-auto bg-[color:var(--color-cream)] p-4 space-y-3">
              {messages.map((m, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${m.role === "user" ? "justify-end" : "justify-start"}`}
                >
                  <div
                    className={`max-w-[85%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed ${
                      m.role === "user"
                        ? "bg-[color:var(--color-primary-500)] text-white rounded-br-sm"
                        : "bg-white text-[color:var(--color-charcoal)] border border-[color:var(--color-stone-dark)] rounded-bl-sm"
                    }`}
                  >
                    {m.content}
                  </div>
                </motion.div>
              ))}
              {loading && (
                <div className="flex justify-start">
                  <div className="flex items-center gap-1.5 rounded-2xl rounded-bl-sm bg-white border border-[color:var(--color-stone-dark)] px-4 py-3">
                    <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-primary-500)] animate-bounce" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-primary-500)] animate-bounce [animation-delay:0.15s]" />
                    <span className="h-1.5 w-1.5 rounded-full bg-[color:var(--color-primary-500)] animate-bounce [animation-delay:0.3s]" />
                  </div>
                </div>
              )}
            </div>

            {/* Quick replies (only on first message) */}
            {messages.length === 1 && (
              <div className="border-t border-[color:var(--color-stone-dark)] bg-white px-4 py-3">
                <div className="flex flex-wrap gap-2">
                  {QUICK_REPLIES.map((q) => (
                    <button
                      key={q}
                      type="button"
                      onClick={() => send(q)}
                      className="rounded-full border border-[color:var(--color-stone-dark)] bg-[color:var(--color-cream)] px-3 py-1.5 text-xs text-[color:var(--color-charcoal)] hover:border-[color:var(--color-primary-500)] hover:text-[color:var(--color-primary-500)] transition-colors"
                    >
                      {q}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* Input */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                send(input);
              }}
              className="flex items-center gap-2 border-t border-[color:var(--color-stone-dark)] bg-white p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder="Type your message…"
                className="flex-1 rounded-full border border-[color:var(--color-stone-dark)] bg-[color:var(--color-cream)] px-4 py-2.5 text-sm text-[color:var(--color-charcoal)] placeholder:text-[color:var(--color-graphite)] focus:border-[color:var(--color-primary-500)] focus:outline-none"
                disabled={loading}
              />
              <button
                type="submit"
                disabled={loading || !input.trim()}
                aria-label="Send message"
                className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[color:var(--color-primary-500)] text-white hover:bg-[color:var(--color-primary-600)] disabled:opacity-40 transition-colors"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
