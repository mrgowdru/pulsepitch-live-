"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { KeyRound, Loader2, Send, Sparkles, X } from "lucide-react";
import type { Match } from "@/types/sports";
import { buildMatchContextPrompt, localMatchAnalyst } from "@/lib/aiAnalyst";
import { BUBBLE_SPRING } from "@/lib/physics";
import { cn } from "@/lib/format";

interface ChatMessage {
  id: string;
  role: "user" | "assistant";
  text: string;
  badge?: string;
}

interface AiChatWidgetProps {
  match: Match;
  open: boolean;
  onToggleOpen: (next: boolean) => void;
  externalPrompt?: string | null;
  onClearExternalPrompt?: () => void;
  hidden?: boolean;
}

const MODELS = [
  { id: "gemini-3.5-flash-lite", label: "Gemini 3.5 Flash-Lite (Free Fast)" },
  { id: "gemini-3.8-flash", label: "Gemini 3.8 Flash (Balanced)" },
  { id: "gemini-helium", label: "Gemini Helium (Smartest)" },
];

function renderFormattedText(text: string) {
  return text.split("\n").map((line, i) => {
    const trimmed = line.trim();
    if (!trimmed) return <div key={i} className="h-1.5" />;
    const parts = trimmed.split(/(\*\*.*?\*\*)/g);
    return (
      <p key={i} className="text-xs leading-relaxed text-slate-200 sm:text-[13px]">
        {parts.map((p, idx) =>
          p.startsWith("**") && p.endsWith("**") ? (
            <strong key={idx} className="font-semibold text-white">
              {p.slice(2, -2)}
            </strong>
          ) : (
            <span key={idx}>{p.replaceAll("`", "")}</span>
          )
        )}
      </p>
    );
  });
}

export function AiChatWidget({
  match,
  open,
  onToggleOpen,
  externalPrompt,
  onClearExternalPrompt,
  hidden = false,
}: AiChatWidgetProps) {
  const [messages, setMessages] = useState<ChatMessage[]>([
    {
      id: "welcome",
      role: "assistant",
      text: `Hey! I'm **PulsePitch AI** watching **${match.title}** live. Ask me about win probability, chase math, xG, pitch conditions, MVP picks, or tactics!`,
      badge: "Ready • Gemini Free + Local",
    },
  ]);
  const [input, setInput] = useState("");
  const [loading, setLoading] = useState(false);
  const [model, setModel] = useState(MODELS[0].id);
  const [apiKey, setApiKey] = useState("");
  const [showKeyBox, setShowKeyBox] = useState(false);
  const endRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    try {
      const saved = window.localStorage.getItem("pulsepitch_gemini_key");
      if (saved) setApiKey(saved);
    } catch {}
  }, []);

  useEffect(() => {
    setMessages([
      {
        id: `welcome-${match.id}`,
        role: "assistant",
        text: `Switched to **${match.teamA.shortName} vs ${match.teamB.shortName}** (${match.status}). Ask anything about the scoreboard, stats, MVP, or match momentum!`,
        badge: apiKey ? `Gemini Ready • ${model}` : "Local Analyst • Add Free Key",
      },
    ]);
  }, [match.id]); // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    if (messages.length > 1 || loading) {
      endRef.current?.scrollIntoView({ behavior: "smooth" });
    }
  }, [messages, loading]);

  const sendMessage = async (rawText: string) => {
    const q = rawText.trim();
    if (!q || loading) return;
    setInput("");
    const userMsg: ChatMessage = { id: `u-${Date.now()}`, role: "user", text: q };
    setMessages((prev) => [...prev, userMsg]);
    setLoading(true);

    try {
      const res = await fetch("/api/ai", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(apiKey ? { "x-gemini-api-key": apiKey } : {}),
        },
        body: JSON.stringify({
          message: q,
          model,
          matchContext: buildMatchContextPrompt(match),
          history: messages.slice(-4).map((m) => ({ role: m.role, text: m.text })),
        }),
      });
      const data = (await res.json()) as { ok?: boolean; reply?: string; modelUsed?: string; fallback?: boolean; reason?: string };

      if (data.ok && data.reply) {
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            text: data.reply!,
            badge: `Live ${data.modelUsed || model}`,
          },
        ]);
      } else {
        const local = localMatchAnalyst(q, match);
        setMessages((prev) => [
          ...prev,
          {
            id: `a-${Date.now()}`,
            role: "assistant",
            text: local,
            badge: data.reason === "no_api_key" ? "Built-in Analyst (Zero-Key)" : `Fallback (${data.reason || "local"})`,
          },
        ]);
      }
    } catch {
      const local = localMatchAnalyst(q, match);
      setMessages((prev) => [
        ...prev,
        { id: `a-${Date.now()}`, role: "assistant", text: local, badge: "Built-in Analyst" },
      ]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (externalPrompt && open) {
      sendMessage(externalPrompt);
      onClearExternalPrompt?.();
    }
  }, [externalPrompt, open]); // eslint-disable-line react-hooks/exhaustive-deps

  const saveKey = (val: string) => {
    setApiKey(val.trim());
    try {
      if (val.trim()) window.localStorage.setItem("pulsepitch_gemini_key", val.trim());
      else window.localStorage.removeItem("pulsepitch_gemini_key");
    } catch {}
  };

  const quickPrompts =
    match.sport === "cricket"
      ? ["Who wins & why?", "Current equation?", "Top fantasy MVP?", "Pitch & broadcast?"]
      : ["Who wins & why?", "xG & stats read?", "Top rated player?", "Stadium & broadcast?"];

  return (
    <>
      {/* Persistent Floating Bottom-Right Glowing AI Chat Button */}
      {!hidden && (
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.93 }}
          onClick={() => onToggleOpen(!open)}
          aria-label="Open Gemini AI Match Analyst"
          className="prismatic-ring ai-btn-glow fixed bottom-5 right-4 z-[65] flex items-center gap-2 rounded-full bg-gradient-to-r from-[#081a24] via-[#0c1a30] to-[#171230] px-4 py-2.5 text-sm font-semibold text-white backdrop-blur-xl sm:bottom-6 sm:right-6"
        >
          <Sparkles className="h-4 w-4 text-cyan-300" />
          <span className="hidden sm:inline">Ask Gemini AI</span>
          <span className="sm:hidden">AI</span>
        </motion.button>
      )}

      {/* Translucent Liquid Glass Analyst Drawer */}
      <AnimatePresence>
        {open && (
          <motion.aside
            initial={{ opacity: 0, y: 24, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.94 }}
            transition={BUBBLE_SPRING}
            aria-label="Gemini AI Match Chat"
            className="liquid-glass-modal fixed bottom-20 right-4 z-[70] flex h-[min(560px,74vh)] w-[min(410px,calc(100vw-2rem))] flex-col overflow-hidden rounded-3xl border border-cyan-400/35 sm:right-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between border-b border-white/10 bg-slate-950/55 px-4 py-3">
              <div className="flex items-center gap-2">
                <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 via-cyan-400 to-violet-500 text-[#050914]">
                  <Sparkles className="h-4 w-4" />
                </div>
                <div>
                  <div className="font-display text-sm font-bold text-white">PulsePitch Gemini AI</div>
                  <div className="font-mono text-[10px] text-emerald-300">
                    {apiKey ? "Free-tier Key Connected" : "Local Analyst • Optional Free Key"}
                  </div>
                </div>
              </div>
              <div className="flex items-center gap-1">
                <button
                  onClick={() => setShowKeyBox((v) => !v)}
                  title="Connect your free Google AI Studio Gemini API Key"
                  className={cn(
                    "rounded-full p-1.5 transition",
                    showKeyBox || apiKey ? "bg-emerald-500/20 text-emerald-300" : "text-slate-400 hover:bg-white/10 hover:text-white"
                  )}
                >
                  <KeyRound className="h-4 w-4" />
                </button>
                <button
                  onClick={() => onToggleOpen(false)}
                  aria-label="Close AI chat"
                  className="rounded-full p-1.5 text-slate-400 hover:bg-white/10 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Optional Free Google AI Studio Key + Model Picker */}
            {showKeyBox && (
              <div className="space-y-2 border-b border-white/10 bg-slate-950/75 px-4 py-3 text-xs">
                <div className="flex items-center justify-between">
                  <span className="font-semibold text-white">Google AI Free Model</span>
                  <a
                    href="https://aistudio.google.com/apikey"
                    target="_blank"
                    rel="noreferrer"
                    className="text-[11px] text-cyan-300 underline"
                  >
                    Get free key ↗
                  </a>
                </div>
                <select
                  value={model}
                  onChange={(e) => setModel(e.target.value)}
                  className="w-full rounded-xl border border-white/15 bg-slate-900 px-2.5 py-1.5 text-xs text-white outline-none focus:border-cyan-400"
                >
                  {MODELS.map((m) => (
                    <option key={m.id} value={m.id}>
                      {m.label}
                    </option>
                  ))}
                </select>
                <input
                  type="password"
                  value={apiKey}
                  onChange={(e) => saveKey(e.target.value)}
                  placeholder="Optional AIza... key (saved in your browser only)"
                  className="w-full rounded-xl border border-white/15 bg-slate-900 px-3 py-1.5 text-xs text-white placeholder-slate-500 outline-none focus:border-emerald-400"
                />
                <p className="text-[10px] text-slate-400">
                  Without a key, PulsePitch runs a built-in match telemetry analyst instantly at zero cost.
                </p>
              </div>
            )}

            {/* Message Feed */}
            <div className="flex-1 space-y-3 overflow-y-auto px-4 py-3">
              {messages.map((m) => (
                <div
                  key={m.id}
                  className={cn("flex flex-col gap-1", m.role === "user" ? "items-end" : "items-start")}
                >
                  <div
                    className={cn(
                      "max-w-[90%] rounded-2xl px-3.5 py-2.5 space-y-1",
                      m.role === "user"
                        ? "bg-gradient-to-r from-emerald-500/85 to-cyan-500/85 text-[#050914] font-medium text-xs sm:text-[13px]"
                        : "border border-white/10 bg-slate-900/75 text-slate-100"
                    )}
                  >
                    {m.role === "user" ? m.text : renderFormattedText(m.text)}
                  </div>
                  {m.badge && (
                    <span className="px-1 font-mono text-[9px] uppercase tracking-wider text-slate-400">
                      {m.badge}
                    </span>
                  )}
                </div>
              ))}
              {loading && (
                <div className="flex items-center gap-2 text-xs text-cyan-300">
                  <Loader2 className="h-3.5 w-3.5 animate-spin" />
                  Analyzing live telemetry...
                </div>
              )}
              <div ref={endRef} />
            </div>

            {/* Quick Suggestion Pills */}
            <div className="flex flex-wrap gap-1.5 border-t border-white/10 px-3 py-2">
              {quickPrompts.map((qp) => (
                <button
                  key={qp}
                  onClick={() => sendMessage(qp)}
                  className="rounded-full border border-white/12 bg-white/[0.06] px-2.5 py-1 text-[11px] text-cyan-200 transition hover:border-cyan-400/50 hover:bg-cyan-500/15"
                >
                  {qp}
                </button>
              ))}
            </div>

            {/* Input Form */}
            <form
              onSubmit={(e) => {
                e.preventDefault();
                sendMessage(input);
              }}
              className="flex items-center gap-2 border-t border-white/10 bg-slate-950/65 p-3"
            >
              <input
                type="text"
                value={input}
                onChange={(e) => setInput(e.target.value)}
                placeholder={`Ask about ${match.teamA.code} vs ${match.teamB.code}...`}
                className="flex-1 rounded-full border border-white/15 bg-slate-900/80 px-3.5 py-2 text-xs text-white placeholder-slate-400 outline-none focus:border-cyan-400"
              />
              <button
                type="submit"
                disabled={!input.trim() || loading}
                aria-label="Send question"
                className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 text-[#050914] transition hover:brightness-110 disabled:opacity-40"
              >
                <Send className="h-4 w-4" />
              </button>
            </form>
          </motion.aside>
        )}
      </AnimatePresence>
    </>
  );
}
