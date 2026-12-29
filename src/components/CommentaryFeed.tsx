"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Flame, MessageSquareText, Send } from "lucide-react";
import type { Match } from "@/types/sports";
import { cn } from "@/lib/format";

interface CommentaryFeedProps {
  match: Match;
  nickname?: string;
  highlightReactions?: boolean;
}

interface FanComment {
  id: string;
  author: string;
  text: string;
  time: string;
}

interface FlyingEmoji {
  id: number;
  emoji: string;
  xPct: number;
}

const REACTION_EMOJIS = ["🔥", "🏏", "⚽", "🎉", "😱", "❤️"];

const toneClasses: Record<string, string> = {
  emerald: "bg-emerald-500/25 text-emerald-200 border-emerald-400/50 shadow-[0_0_12px_rgba(16,185,129,0.25)]",
  cyan: "bg-cyan-500/25 text-cyan-200 border-cyan-400/50 shadow-[0_0_12px_rgba(6,182,212,0.25)]",
  crimson: "bg-red-500/25 text-red-200 border-red-400/55 shadow-[0_0_12px_rgba(239,68,68,0.25)]",
  amber: "bg-amber-500/25 text-amber-200 border-amber-400/50",
  violet: "bg-violet-500/25 text-violet-200 border-violet-400/50",
  slate: "bg-white/10 text-slate-200 border-white/20",
};

export function CommentaryFeed({ match, nickname, highlightReactions }: CommentaryFeedProps) {
  const [filter, setFilter] = useState<"all" | "key" | "scores">("all");
  const [overFilter, setOverFilter] = useState<string>("ALL");
  const [comments, setComments] = useState<FanComment[]>([]);
  const [draft, setDraft] = useState("");
  const [counts, setCounts] = useState<Record<string, number>>({});
  const [flying, setFlying] = useState<FlyingEmoji[]>([]);

  const isLive = match.status === "LIVE";
  const isCompleted = match.status === "FT";
  const storageKey = `pp_reactions:${match.id}`;

  useEffect(() => {
    setOverFilter("ALL");
  }, [match.id]);

  useEffect(() => {
    try {
      const raw = window.localStorage.getItem(storageKey);
      if (raw) {
        const parsed = JSON.parse(raw) as { comments?: FanComment[]; counts?: Record<string, number> };
        setComments(parsed.comments ?? []);
        setCounts(parsed.counts ?? {});
      } else {
        setComments([]);
        setCounts({});
      }
    } catch {
      setComments([]);
      setCounts({});
    }
  }, [storageKey]);

  const persist = (nextComments: FanComment[], nextCounts: Record<string, number>) => {
    try {
      window.localStorage.setItem(storageKey, JSON.stringify({ comments: nextComments, counts: nextCounts }));
    } catch {}
  };

  const triggerEmoji = (emoji: string) => {
    const id = Date.now() + Math.random();
    const xPct = 14 + Math.random() * 72;
    setFlying((prev) => [...prev.slice(-14), { id, emoji, xPct }]);
    setTimeout(() => {
      setFlying((prev) => prev.filter((e) => e.id !== id));
    }, 1850);

    setCounts((prev) => {
      const next = { ...prev, [emoji]: (prev[emoji] ?? 0) + 1 };
      persist(comments, next);
      return next;
    });
  };

  const postComment = () => {
    const text = draft.trim();
    if (!text) return;
    const now = new Date();
    const stamp = `${String(now.getHours()).padStart(2, "0")}:${String(now.getMinutes()).padStart(2, "0")}`;
    const item: FanComment = {
      id: `${Date.now()}`,
      author: nickname?.trim() || "Guest",
      text,
      time: stamp,
    };
    const next = [item, ...comments].slice(0, 40);
    setComments(next);
    setDraft("");
    persist(next, counts);
  };

  const availableOvers = Array.from(
    new Set(match.commentary.map((c) => c.overNumber).filter((n): n is number => typeof n === "number"))
  ).sort((a, b) => b - a);

  const filtered = match.commentary.filter((c) => {
    if (overFilter !== "ALL" && String(c.overNumber ?? "") !== overFilter) return false;
    if (filter === "all") return true;
    if (filter === "key") return c.category === "wicket" || c.category === "goal" || c.category === "card";
    return c.category === "boundary" || c.category === "goal";
  });

  const filters =
    match.sport === "cricket"
      ? [
          { id: "all", label: "All" },
          { id: "key", label: "Wickets" },
          { id: "scores", label: "Boundaries" },
        ]
      : [
          { id: "all", label: "All" },
          { id: "key", label: "Goals & Cards" },
          { id: "scores", label: "Goals" },
        ];

  return (
    <section
      id="commentary"
      aria-label="Live Commentary and Fan Reactions"
      className="liquid-glass rounded-3xl p-4 sm:p-5"
    >
      {/* 3/4 Commentary (Left) + 1/4 Live Reactions & Flying Emojis (Right) */}
      <div className="grid gap-4 lg:grid-cols-[3fr_1fr]">
        {/* LEFT 3/4: Ball-by-Ball / Live Commentary */}
        <div className="min-w-0">
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="flex items-center gap-2">
              <MessageSquareText className="h-4.5 w-4.5 text-emerald-400" />
              <h2 className="font-display text-base font-bold text-white">
                {match.sport === "cricket" ? "Ball-by-Ball Commentary" : "Match Commentary"}
              </h2>
              {isLive ? (
                <span className="rounded-full border border-red-400/40 bg-red-500/15 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-red-300">
                  Live
                </span>
              ) : isCompleted ? (
                <span className="rounded-full border border-white/15 bg-white/[0.06] px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-slate-300">
                  Archive Replay
                </span>
              ) : (
                <span className="rounded-full border border-cyan-400/35 bg-cyan-500/12 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-cyan-200">
                  Scheduled
                </span>
              )}
            </div>

            <div className="flex flex-wrap items-center gap-1.5">
              {match.sport === "cricket" && availableOvers.length > 0 && (
                <select
                  value={overFilter}
                  onChange={(e) => setOverFilter(e.target.value)}
                  aria-label="Filter commentary by over"
                  className="rounded-full border border-white/12 bg-slate-950/75 px-2.5 py-1 font-mono text-[10px] text-slate-200 outline-none focus:border-cyan-400/60"
                >
                  <option value="ALL">All Overs</option>
                  {availableOvers.map((ov) => (
                    <option key={ov} value={String(ov)}>
                      Over {ov}
                    </option>
                  ))}
                </select>
              )}
              {filters.map((f) => (
                <button
                  key={f.id}
                  onClick={() => setFilter(f.id as "all" | "key" | "scores")}
                  className={cn(
                    "rounded-full border px-2.5 py-1 text-[11px] font-medium transition",
                    filter === f.id
                      ? "border-emerald-400/55 bg-emerald-500/20 text-emerald-200"
                      : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
                  )}
                >
                  {f.label}
                </button>
              ))}
            </div>
          </div>

          <div className="max-h-[420px] space-y-2.5 overflow-y-auto pr-1">
            {filtered.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-white/[0.02] p-5 text-center text-xs text-slate-400">
                No commentary events match this filter yet.
              </div>
            ) : (
              filtered.map((item) => (
                <div key={item.id} className="space-y-2">
                  {item.overSummary && (
                    <div className="flex items-center justify-between rounded-xl border border-cyan-400/20 bg-cyan-500/10 px-3 py-1.5 font-mono text-[10px] font-semibold tracking-wider text-cyan-200">
                      <span>{item.overSummary}</span>
                      <span>{match.teamA.code}</span>
                    </div>
                  )}
                  <div className="flex gap-3 rounded-2xl border border-white/[0.08] bg-slate-950/45 p-3 transition hover:border-white/18 hover:bg-white/[0.04]">
                    <div
                      className={cn(
                        "flex h-9 min-w-[36px] shrink-0 items-center justify-center rounded-xl border px-1.5 font-mono text-[11px] font-bold",
                        toneClasses[item.tone] || toneClasses.slate
                      )}
                    >
                      {item.badge}
                    </div>
                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-center gap-2">
                        <span className="font-mono text-[11px] font-bold text-cyan-300 tabular">{item.stamp}</span>
                        {item.title && <span className="text-xs font-semibold text-white">{item.title}</span>}
                      </div>
                      <p className="mt-0.5 text-xs leading-relaxed text-slate-300 sm:text-[13px]">{item.text}</p>
                    </div>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* RIGHT 1/4: Live Reactions, Flying Upward Emojis & Match Discussion */}
        <aside
          id="reactions"
          aria-label="Live Match Reactions and Discussion"
          className={cn(
            "relative flex min-h-[360px] flex-col overflow-hidden rounded-2xl border bg-slate-950/55 p-3 transition",
            highlightReactions
              ? "border-amber-400/65 shadow-[0_0_28px_rgba(245,158,11,0.28)]"
              : "border-white/12"
          )}
        >
          {/* Flying Upward Reaction Emojis Overlay */}
          <div className="pointer-events-none absolute inset-0 overflow-hidden">
            <AnimatePresence>
              {flying.map((e) => (
                <motion.span
                  key={e.id}
                  initial={{ opacity: 1, y: 310, scale: 0.7 }}
                  animate={{ opacity: 0, y: 12, scale: 1.35 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 1.75, ease: "easeOut" }}
                  style={{ left: `${e.xPct}%` }}
                  className="absolute bottom-0 text-2xl select-none"
                >
                  {e.emoji}
                </motion.span>
              ))}
            </AnimatePresence>
          </div>

          <div className="relative z-10 mb-2 flex items-center justify-between gap-2">
            <div className="flex items-center gap-1.5">
              <Flame className="h-4 w-4 text-amber-400" />
              <h3 className="font-display text-xs font-bold uppercase tracking-wider text-white">
                {isLive ? "Live Reactions" : isCompleted ? "Fan Reactions" : "Pre-Match Buzz"}
              </h3>
            </div>
            <span className="font-mono text-[10px] text-slate-400">
              @{nickname?.trim() || "Guest"}
            </span>
          </div>

          {/* Reaction Emoji Buttons */}
          <div className="relative z-10 mb-2.5 grid grid-cols-3 gap-1.5">
            {REACTION_EMOJIS.map((em) => (
              <button
                key={em}
                type="button"
                onClick={() => triggerEmoji(em)}
                className="flex items-center justify-center gap-1 rounded-xl border border-white/12 bg-white/[0.05] py-1.5 text-sm transition hover:border-amber-400/45 hover:bg-amber-500/12 active:scale-90"
              >
                <span>{em}</span>
                {(counts[em] ?? 0) > 0 && (
                  <span className="font-mono text-[9px] font-bold text-amber-200 tabular">
                    {counts[em]}
                  </span>
                )}
              </button>
            ))}
          </div>

          {/* Match Discussion Comments */}
          <div className="relative z-10 flex-1 space-y-1.5 overflow-y-auto pr-0.5 max-h-[215px]">
            {comments.length === 0 ? (
              <div className="rounded-xl border border-dashed border-white/10 p-3 text-center text-[11px] text-slate-400">
                Tap an emoji or drop a comment about this match!
              </div>
            ) : (
              comments.map((c) => (
                <div key={c.id} className="rounded-xl border border-white/8 bg-white/[0.04] px-2.5 py-2 text-[11px]">
                  <div className="flex items-center justify-between gap-2 font-mono text-[9px]">
                    <span className="font-bold text-emerald-300">@{c.author}</span>
                    <span className="text-slate-500 tabular">{c.time}</span>
                  </div>
                  <p className="mt-0.5 leading-snug text-slate-200">{c.text}</p>
                </div>
              ))
            )}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              postComment();
            }}
            className="relative z-10 mt-2.5 flex items-center gap-1.5"
          >
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder="React / comment..."
              aria-label="Post a comment on this match"
              className="min-w-0 flex-1 rounded-full border border-white/15 bg-slate-900/90 px-3 py-1.5 text-xs text-white placeholder-slate-500 outline-none focus:border-amber-400/60"
            />
            <button
              type="submit"
              aria-label="Send comment"
              className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 text-[#050914] transition hover:brightness-110 active:scale-95"
            >
              <Send className="h-3.5 w-3.5" />
            </button>
          </form>
        </aside>
      </div>
    </section>
  );
}
