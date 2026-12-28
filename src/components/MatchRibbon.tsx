"use client";

import { useMemo } from "react";
import { Heart, Layers, List, Radio } from "lucide-react";
import type { Match } from "@/types/sports";
import type { ArchiveViewMode } from "@/lib/seriesGrouper";
import { cn, formatMatchTime } from "@/lib/format";

interface MatchRibbonProps {
  matches: Match[];
  selectedId: string;
  onSelect: (id: string) => void;
  favorites: string[];
  timeZone: string;
  viewMode: ArchiveViewMode;
  onViewModeChange: (mode: ArchiveViewMode) => void;
}

interface RibbonSeriesGroup {
  key: string;
  seriesName: string;
  leagueShort: string;
  sport: Match["sport"];
  gender?: "men" | "women";
  matches: Match[];
}

export function MatchRibbon({
  matches,
  selectedId,
  onSelect,
  favorites,
  timeZone,
  viewMode,
  onViewModeChange,
}: MatchRibbonProps) {
  const seriesGroups = useMemo<RibbonSeriesGroup[]>(() => {
    const map = new Map<string, RibbonSeriesGroup>();
    for (const m of matches) {
      const seriesName = m.meta.series || m.leagueName;
      const key =
        m.sport === "cricket"
          ? `cricket|${m.gender || "men"}|${m.leagueShort}|${seriesName.toLowerCase()}`
          : `single|${m.id}`;
      const existing = map.get(key);
      if (existing) {
        existing.matches.push(m);
      } else {
        map.set(key, {
          key,
          seriesName,
          leagueShort: m.leagueShort,
          sport: m.sport,
          gender: m.gender,
          matches: [m],
        });
      }
    }
    return Array.from(map.values());
  }, [matches]);

  const hasGroupedCricket = seriesGroups.some((g) => g.sport === "cricket" && g.matches.length > 1);

  if (matches.length === 0) {
    return (
      <div className="liquid-glass-subtle rounded-2xl px-5 py-4 text-center text-sm text-slate-400">
        No matches match your current filter. Try selecting <span className="font-medium text-emerald-300">ALL</span> leagues.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {/* Compact Ribbon View Mode Switcher (synced with Archive Explorer) */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
        <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
          {viewMode === "series" && hasGroupedCricket
            ? `${seriesGroups.length} cards (cricket matches grouped by series)`
            : `${matches.length} matches`}
        </span>
        <div
          className="inline-flex items-center rounded-full border border-white/12 bg-slate-950/60 p-0.5"
          role="group"
          aria-label="Toggle live ribbon between Per Series and Per Match"
        >
          <button
            onClick={() => onViewModeChange("series")}
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition",
              viewMode === "series"
                ? "bg-emerald-500/28 text-emerald-100"
                : "text-slate-400 hover:text-white"
            )}
          >
            <Layers className="h-3 w-3" />
            Per Series
          </button>
          <button
            onClick={() => onViewModeChange("match")}
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition",
              viewMode === "match"
                ? "bg-cyan-500/28 text-cyan-100"
                : "text-slate-400 hover:text-white"
            )}
          >
            <List className="h-3 w-3" />
            Per Match
          </button>
        </div>
      </div>

      <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar" role="tablist" aria-label="Quick switch live matches">
        {viewMode === "series"
          ? seriesGroups.map((group) => {
              if (group.matches.length === 1) {
                const m = group.matches[0];
                const active = m.id === selectedId;
                const isFav = favorites.includes(m.id);
                return (
                  <SingleMatchCard
                    key={m.id}
                    m={m}
                    active={active}
                    isFav={isFav}
                    onSelect={onSelect}
                    timeZone={timeZone}
                  />
                );
              }

              const activeMatchInGroup = group.matches.find((m) => m.id === selectedId);
              const isAnyActive = Boolean(activeMatchInGroup);
              const primary = activeMatchInGroup || group.matches[0];
              return (
                <div
                  key={group.key}
                  className={cn(
                    "relative flex w-[274px] shrink-0 flex-col justify-between gap-2 rounded-2xl p-3 text-left transition-all duration-200",
                    isAnyActive
                      ? "liquid-glass border-emerald-400/55 shadow-[0_0_24px_rgba(16,185,129,0.2)]"
                      : "liquid-glass-subtle hover:border-white/25 hover:bg-white/[0.06]"
                  )}
                >
                  {isAnyActive && (
                    <span className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400" />
                  )}

                  <div className="flex items-center justify-between gap-2">
                    <div className="flex items-center gap-1.5">
                      <span className="rounded-full border border-emerald-400/35 bg-emerald-500/15 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-emerald-200">
                        SERIES • {group.matches.length}M
                      </span>
                      <span className="font-mono text-[10px] font-semibold uppercase text-slate-300">
                        {group.leagueShort}
                      </span>
                      {group.gender === "women" && (
                        <span className="rounded-full bg-pink-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-pink-200">
                          W
                        </span>
                      )}
                    </div>
                    <span className="font-mono text-[9px] text-amber-300">CS</span>
                  </div>

                  <div>
                    <div className="truncate font-display text-xs font-bold text-white">
                      {group.seriesName}
                    </div>
                    <div className="mt-0.5 truncate text-[10px] text-slate-400">
                      {primary.teamA.code} {primary.shortScoreA} vs {primary.teamB.code} {primary.shortScoreB}
                    </div>
                  </div>

                  <div className="flex flex-wrap items-center gap-1">
                    {group.matches.map((gm, idx) => {
                      const active = gm.id === selectedId;
                      return (
                        <button
                          key={gm.id}
                          onClick={() => onSelect(gm.id)}
                          title={`${gm.teamA.shortName} vs ${gm.teamB.shortName} — ${gm.statusLine}`}
                          className={cn(
                            "rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold transition",
                            active
                              ? "border-emerald-400/60 bg-emerald-500/30 text-emerald-100"
                              : "border-white/12 bg-white/[0.05] text-slate-300 hover:border-amber-400/45 hover:text-white"
                          )}
                        >
                          M{idx + 1} • {gm.teamA.code}/{gm.teamB.code}
                        </button>
                      );
                    })}
                  </div>
                </div>
              );
            })
          : matches.map((m) => (
              <SingleMatchCard
                key={m.id}
                m={m}
                active={m.id === selectedId}
                isFav={favorites.includes(m.id)}
                onSelect={onSelect}
                timeZone={timeZone}
              />
            ))}
      </div>
    </div>
  );
}

function SingleMatchCard({
  m,
  active,
  isFav,
  onSelect,
  timeZone,
}: {
  m: Match;
  active: boolean;
  isFav: boolean;
  onSelect: (id: string) => void;
  timeZone: string;
}) {
  return (
    <button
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
              m.status === "LIVE" ? "text-red-400" : m.status === "FT" ? "text-slate-400" : "text-cyan-300"
            )}
          >
            {m.status === "LIVE" && <Radio className="h-2.5 w-2.5 animate-pulse" />}
            {m.status === "UPCOMING"
              ? formatMatchTime(m.startTimeIso, timeZone)
              : m.status === "LIVE" && m.sport === "football"
                ? m.subScoreA.replace(" LIVE", "")
                : m.status}
          </span>
        </div>
        <div className="flex items-center gap-1">
          {m.source === "espn-live" && (
            <span className="rounded-full bg-sky-500/20 px-1.5 py-0.5 font-mono text-[9px] text-sky-300">
              ESPN
            </span>
          )}
          {m.source === "cricketdata-live" && (
            <span className="rounded-full bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] text-emerald-300">
              LIVE API
            </span>
          )}
          {m.source === "cricsheet" && (
            <span className="rounded-full bg-amber-500/20 px-1.5 py-0.5 font-mono text-[9px] text-amber-300">
              CS
            </span>
          )}
          {m.source === "archive-demo" && (
            <span className="rounded-full bg-slate-500/25 px-1.5 py-0.5 font-mono text-[9px] text-slate-300">
              SAMPLE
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
}
