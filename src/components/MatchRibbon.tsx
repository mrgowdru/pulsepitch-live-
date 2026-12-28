"use client";

import { Heart, Radio } from "lucide-react";
import type { Match } from "@/types/sports";
import { cn, formatMatchTime } from "@/lib/format";

interface MatchRibbonProps {
  matches: Match[];
  selectedId: string;
  onSelect: (id: string) => void;
  favorites: string[];
  timeZone: string;
}

export function MatchRibbon({ matches, selectedId, onSelect, favorites, timeZone }: MatchRibbonProps) {
  if (matches.length === 0) {
    return (
      <div className="liquid-glass-subtle rounded-2xl px-5 py-4 text-center text-sm text-slate-400">
        No matches match your current filter. Try selecting <span className="text-emerald-300 font-medium">ALL</span> leagues.
      </div>
    );
  }

  return (
    <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar" role="tablist" aria-label="Quick switch live matches">
      {matches.map((m) => {
        const active = m.id === selectedId;
        const isFav = favorites.includes(m.id);
        return (
          <button
            key={m.id}
            role="tab"
            aria-selected={active}
            onClick={() => onSelect(m.id)}
            className={cn(
              "group relative flex w-[238px] shrink-0 flex-col gap-1.5 rounded-2xl p-3 text-left transition-all duration-200 active:scale-[0.98]",
              active
                ? "liquid-glass border-emerald-400/55 shadow-[0_0_24px_rgba(16,185,129,0.2)]"
                : "liquid-glass-subtle hover:border-white/25 hover:bg-white/[0.06]"
            )}
          >
            {/* Active top highlight line */}
            {active && (
              <span className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400" />
            )}

            <div className="flex items-center justify-between gap-2">
              <div className="flex items-center gap-1.5">
                <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-300">
                  {m.leagueShort}
                </span>
                <span className="text-[10px] text-slate-500">•</span>
                <span
                  className={cn(
                    "flex items-center gap-1 font-mono text-[10px] font-semibold uppercase tracking-wider",
                    m.status === "LIVE"
                      ? "text-red-400"
                      : m.status === "FT"
                        ? "text-slate-400"
                        : "text-cyan-300"
                  )}
                >
                  {m.status === "LIVE" && <Radio className="h-2.5 w-2.5 animate-pulse" />}
                  {m.status === "UPCOMING" ? formatMatchTime(m.startTimeIso, timeZone) : m.status === "LIVE" && m.sport === "football" ? m.subScoreA.replace(" LIVE", "") : m.status}
                </span>
              </div>
              <div className="flex items-center gap-1">
                {m.source === "espn-live" && (
                  <span className="rounded-full bg-sky-500/20 px-1.5 py-0.5 font-mono text-[9px] text-sky-300">
                    ESPN
                  </span>
                )}
                {m.source === "cricsheet" && (
                  <span className="rounded-full bg-amber-500/20 px-1.5 py-0.5 font-mono text-[9px] text-amber-300">
                    CS
                  </span>
                )}
                {m.gender === "women" && (
                  <span className="rounded-full bg-pink-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-pink-200">
                    W
                  </span>
                )}
                {isFav && <Heart className="h-3 w-3 fill-rose-400 text-rose-400" />}
              </div>
            </div>

            {m.sport === "cricket" ? (
              <div className="space-y-0.5 font-mono tabular">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-sans font-semibold text-white">{m.teamA.code}</span>
                  <span className="font-bold text-emerald-300">
                    {m.shortScoreA} <span className="text-[10px] font-normal text-slate-400">{m.subScoreA}</span>
                  </span>
                </div>
                <div className="flex items-center justify-between text-xs">
                  <span className="font-sans font-medium text-slate-300">{m.teamB.code}</span>
                  <span className="text-slate-200">
                    {m.shortScoreB || "—"} <span className="text-[10px] text-slate-500">{m.subScoreB}</span>
                  </span>
                </div>
              </div>
            ) : (
              <div className="flex items-center justify-between py-1 font-mono tabular">
                <span className="font-sans text-xs font-semibold text-white">{m.teamA.code}</span>
                <span className="rounded-lg border border-white/10 bg-slate-950/60 px-2.5 py-0.5 text-sm font-bold text-white">
                  {m.status === "UPCOMING" ? "vs" : `${m.shortScoreA} – ${m.shortScoreB}`}
                </span>
                <span className="font-sans text-xs font-semibold text-white">{m.teamB.code}</span>
              </div>
            )}

            <div className="truncate text-[11px] text-slate-400">{m.meta.venue}</div>
          </button>
        );
      })}
    </div>
  );
}
