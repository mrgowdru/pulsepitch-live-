"use client";

import { useMemo, useState } from "react";
import { Heart, Layers, List, Radio } from "lucide-react";
import type { Match } from "@/types/sports";
import type { ArchiveViewMode } from "@/lib/seriesGrouper";
import { cn, formatMatchDate, formatMatchTime } from "@/lib/format";

interface MatchRibbonProps {
  matches: Match[];
  selectedId: string;
  onSelect: (id: string) => void;
  favorites: string[];
  timeZone: string;
  viewMode: ArchiveViewMode;
  onViewModeChange: (mode: ArchiveViewMode) => void;
}

type StatusTab = "all" | "LIVE" | "UPCOMING" | "FT";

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
  const [statusTab, setStatusTab] = useState<StatusTab>("all");

  const statusCounts = useMemo(
    () => ({
      LIVE: matches.filter((m) => m.status === "LIVE").length,
      UPCOMING: matches.filter((m) => m.status === "UPCOMING").length,
      FT: matches.filter((m) => m.status === "FT").length,
    }),
    [matches]
  );

  const visibleMatches = useMemo(
    () => (statusTab === "all" ? matches : matches.filter((m) => m.status === statusTab)),
    [matches, statusTab]
  );

  const seriesGroups = useMemo<RibbonSeriesGroup[]>(() => {
    const map = new Map<string, RibbonSeriesGroup>();
    for (const m of visibleMatches) {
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
  }, [visibleMatches]);

  if (matches.length === 0) {
    return (
      <div className="liquid-glass-subtle rounded-2xl px-5 py-4 text-center text-sm text-slate-400">
        No matches match your current filter. Try selecting <span className="font-medium text-emerald-300">ALL</span> leagues.
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {/* Status Separation Bar (Live / Upcoming / Finished) + Per Series / Per Match Toggle */}
      <div className="flex flex-wrap items-center justify-between gap-2 px-0.5">
        <div className="flex flex-wrap items-center gap-1.5" role="group" aria-label="Filter matches by status">
          {([
            { id: "all", label: `All (${matches.length})` },
            { id: "LIVE", label: `Live (${statusCounts.LIVE})` },
            { id: "UPCOMING", label: `Upcoming (${statusCounts.UPCOMING})` },
            { id: "FT", label: `Completed (${statusCounts.FT})` },
          ] as const).map((t) => (
            <button
              key={t.id}
              onClick={() => setStatusTab(t.id)}
              className={cn(
                "rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-semibold transition",
                statusTab === t.id
                  ? t.id === "LIVE"
                    ? "border-red-400/55 bg-red-500/20 text-red-200"
                    : t.id === "UPCOMING"
                      ? "border-cyan-400/55 bg-cyan-500/20 text-cyan-200"
                      : "border-emerald-400/55 bg-emerald-500/20 text-emerald-200"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
              )}
            >
              {t.label}
            </button>
          ))}
        </div>

        <div
          className="inline-flex items-center rounded-full border border-white/12 bg-slate-950/60 p-0.5"
          role="group"
          aria-label="Toggle live ribbon between Per Series and Per Match"
        >
          <button
            onClick={() => onViewModeChange("series")}
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition",
              viewMode === "series" ? "bg-emerald-500/28 text-emerald-100" : "text-slate-400 hover:text-white"
            )}
          >
            <Layers className="h-3 w-3" />
            Per Series
          </button>
          <button
            onClick={() => onViewModeChange("match")}
            className={cn(
              "inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-[10px] font-semibold transition",
              viewMode === "match" ? "bg-cyan-500/28 text-cyan-100" : "text-slate-400 hover:text-white"
            )}
          >
            <List className="h-3 w-3" />
            Per Match
          </button>
        </div>
      </div>

      {visibleMatches.length === 0 ? (
        <div className="liquid-glass-subtle rounded-2xl px-4 py-3 text-center text-xs text-slate-400">
          No <strong>{statusTab === "LIVE" ? "live" : statusTab === "UPCOMING" ? "upcoming" : "completed"}</strong> matches right now.
        </div>
      ) : (
        <div className="flex gap-3 overflow-x-auto pb-2 no-scrollbar" role="tablist" aria-label="Quick switch matches">
          {viewMode === "series"
            ? seriesGroups.map((group) => {
                if (group.matches.length === 1) {
                  const m = group.matches[0];
                  return (
                    <SingleMatchCard
                      key={m.id}
                      m={m}
                      active={m.id === selectedId}
                      isFav={favorites.includes(m.id)}
                      onSelect={onSelect}
                      timeZone={timeZone}
                    />
                  );
                }

                const activeMatchInGroup = group.matches.find((m) => m.id === selectedId);
                const isAnyActive = Boolean(activeMatchInGroup);
                const primary = activeMatchInGroup || group.matches[0];
                const primaryStatus = primary.status === "LIVE" ? "LIVE" : primary.status === "UPCOMING" ? "UPCOMING" : "FT";
                return (
                  <div
                    key={group.key}
                    className={cn(
                      "relative flex w-[288px] shrink-0 flex-col justify-between gap-2 rounded-2xl p-3 text-left transition-all duration-200",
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
                      <span
                        className={cn(
                          "font-mono text-[9px] font-bold uppercase",
                          primaryStatus === "LIVE" ? "text-red-400" : primaryStatus === "UPCOMING" ? "text-cyan-300" : "text-slate-400"
                        )}
                      >
                        {primaryStatus === "LIVE" ? "LIVE" : primaryStatus === "UPCOMING" ? "UPCOMING" : "ARCHIVE"}
                      </span>
                    </div>

                    <div>
                      <div className="truncate font-display text-xs font-bold text-white" title={group.seriesName}>
                        {group.seriesName}
                      </div>
                      <div className="mt-0.5 truncate text-[10px] text-slate-300">
                        {primary.teamA.shortName} {primary.shortScoreA} vs {primary.teamB.shortName} {primary.shortScoreB}
                      </div>
                      <div className="mt-0.5 truncate font-mono text-[9px] text-slate-400 tabular">
                        {formatMatchDate(primary.startTimeIso, timeZone)} • {formatMatchTime(primary.startTimeIso, timeZone)}
                      </div>
                    </div>

                    <div className="flex flex-wrap items-center gap-1">
                      {group.matches.map((gm, idx) => {
                        const active = gm.id === selectedId;
                        return (
                          <button
                            key={gm.id}
                            onClick={() => onSelect(gm.id)}
                            title={`${gm.teamA.name} vs ${gm.teamB.name} (${formatMatchDate(gm.startTimeIso, timeZone)}) — ${gm.statusLine}`}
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
            : visibleMatches.map((m) => (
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
      )}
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
  const isLive = m.status === "LIVE";
  const isUpcoming = m.status === "UPCOMING";
  const dateLabel = formatMatchDate(m.startTimeIso, timeZone);
  const timeLabel = formatMatchTime(m.startTimeIso, timeZone);

  return (
    <button
      role="tab"
      aria-selected={active}
      onClick={() => onSelect(m.id)}
      className={cn(
        "group relative flex w-[258px] shrink-0 flex-col gap-1.5 rounded-2xl p-3 text-left transition-all duration-200 active:scale-[0.98]",
        active
          ? "liquid-glass border-emerald-400/55 shadow-[0_0_24px_rgba(16,185,129,0.2)]"
          : "liquid-glass-subtle hover:border-white/25 hover:bg-white/[0.06]"
      )}
    >
      {active && (
        <span className="pointer-events-none absolute inset-x-4 top-0 h-[2px] rounded-full bg-gradient-to-r from-emerald-400 via-cyan-400 to-violet-400" />
      )}

      {/* Top Row: League + Explicit Status + Badges */}
      <div className="flex items-center justify-between gap-2">
        <div className="flex items-center gap-1.5">
          <span className="font-mono text-[10px] font-semibold uppercase tracking-wider text-slate-300">
            {m.leagueShort}
          </span>
          <span className="text-[10px] text-slate-500">•</span>
          <span
            className={cn(
              "flex items-center gap-1 font-mono text-[9px] font-bold uppercase tracking-wider",
              isLive ? "text-red-400" : isUpcoming ? "text-cyan-300" : "text-slate-400"
            )}
          >
            {isLive && <Radio className="h-2.5 w-2.5 animate-pulse" />}
            {isLive ? "LIVE" : isUpcoming ? "UPCOMING" : "FT • DONE"}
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
              ARCHIVE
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

      {/* Team Rows with FULL Team Names */}
      {m.sport === "cricket" ? (
        <div className="space-y-0.5 font-mono tabular">
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="truncate font-sans font-semibold text-white" title={m.teamA.name}>
              {m.teamA.shortName}
            </span>
            <span className="shrink-0 font-bold text-emerald-300">
              {m.shortScoreA} <span className="text-[10px] font-normal text-slate-400">{m.subScoreA}</span>
            </span>
          </div>
          <div className="flex items-center justify-between gap-2 text-xs">
            <span className="truncate font-sans font-medium text-slate-300" title={m.teamB.name}>
              {m.teamB.shortName}
            </span>
            <span className="shrink-0 text-slate-200">
              {m.shortScoreB || "—"} <span className="text-[10px] text-slate-500">{m.subScoreB}</span>
            </span>
          </div>
        </div>
      ) : (
        <div className="flex items-center justify-between gap-1.5 py-1 font-mono tabular">
          <span className="min-w-0 flex-1 truncate font-sans text-[11px] font-semibold text-white" title={m.teamA.name}>
            {m.teamA.shortName}
          </span>
          <span className="shrink-0 rounded-lg border border-white/10 bg-slate-950/60 px-2 py-0.5 text-xs font-bold text-white">
            {isUpcoming ? "vs" : `${m.shortScoreA}–${m.shortScoreB}`}
          </span>
          <span className="min-w-0 flex-1 truncate text-right font-sans text-[11px] font-semibold text-white" title={m.teamB.name}>
            {m.teamB.shortName}
          </span>
        </div>
      )}

      {/* Essential Context: Date, Start Time (in user's TZ), & Result/Venue */}
      <div className="flex items-center justify-between gap-2 border-t border-white/[0.06] pt-1 text-[10px] text-slate-400">
        <span className="shrink-0 font-mono tabular">{dateLabel} • {timeLabel}</span>
        <span className="truncate text-right text-slate-400" title={m.statusLine}>
          {m.meta.venue}
        </span>
      </div>
    </button>
  );
}
