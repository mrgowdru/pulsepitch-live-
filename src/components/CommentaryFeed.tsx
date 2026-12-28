"use client";

import { useState } from "react";
import { MessageSquareText } from "lucide-react";
import type { Match } from "@/types/sports";
import { cn } from "@/lib/format";

interface CommentaryFeedProps {
  match: Match;
}

const toneClasses: Record<string, string> = {
  emerald: "bg-emerald-500/25 text-emerald-200 border-emerald-400/50 shadow-[0_0_12px_rgba(16,185,129,0.25)]",
  cyan: "bg-cyan-500/25 text-cyan-200 border-cyan-400/50 shadow-[0_0_12px_rgba(6,182,212,0.25)]",
  crimson: "bg-red-500/25 text-red-200 border-red-400/55 shadow-[0_0_12px_rgba(239,68,68,0.25)]",
  amber: "bg-amber-500/25 text-amber-200 border-amber-400/50",
  violet: "bg-violet-500/25 text-violet-200 border-violet-400/50",
  slate: "bg-white/10 text-slate-200 border-white/20",
};

export function CommentaryFeed({ match }: CommentaryFeedProps) {
  const [filter, setFilter] = useState<"all" | "key" | "scores">("all");

  const filtered = match.commentary.filter((c) => {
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
      aria-label="Live Commentary Feed"
      className="liquid-glass rounded-3xl p-4 sm:p-5"
    >
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <MessageSquareText className="h-4.5 w-4.5 text-emerald-400" />
          <h2 className="font-display text-base font-bold text-white">
            {match.sport === "cricket" ? "Ball-by-Ball Commentary" : "Live Commentary"}
          </h2>
          {match.status === "LIVE" && (
            <span className="rounded-full bg-emerald-500/15 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-300 border border-emerald-400/30">
              Auto-Sync
            </span>
          )}
        </div>

        <div className="flex items-center gap-1">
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
            No events match this filter yet.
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
    </section>
  );
}
