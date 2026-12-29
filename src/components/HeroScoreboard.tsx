"use client";

import { useState } from "react";
import { motion } from "framer-motion";
import {
  Check,
  CloudRain,
  Flame,
  Heart,
  MapPin,
  Radio,
  Share2,
  Sparkles,
  Tv,
  Users,
  Wind,
} from "lucide-react";
import type { Match } from "@/types/sports";
import { buildShareSummary, cn, formatMatchDate, formatMatchTime } from "@/lib/format";

interface HeroScoreboardProps {
  match: Match;
  isFavorite: boolean;
  onToggleFavorite: (id: string) => void;
  timeZone: string;
  onAskAi: (prompt: string) => void;
  onOpenSeries?: (seriesName: string) => void;
  onOpenReactions?: () => void;
}

function TeamBadge({ team }: { team: Match["teamA"] }) {
  return (
    <div
      className="relative flex h-14 w-14 shrink-0 items-center justify-center rounded-2xl border border-white/20 shadow-lg sm:h-16 sm:w-16"
      style={{
        background: `linear-gradient(145deg, ${team.color}38 0%, rgba(7,12,24,0.88) 100%)`,
        boxShadow: `0 0 28px ${team.color}30, inset 0 1px 0 rgba(255,255,255,0.28)`,
      }}
    >
      {team.logoUrl ? (
        // eslint-disable-next-line @next/next/no-img-element
        <img src={team.logoUrl} alt={team.name} className="h-10 w-10 object-contain sm:h-11 sm:w-11" />
      ) : (
        <span className="font-display text-base font-extrabold tracking-tight text-white sm:text-lg">
          {team.code.slice(0, 4)}
        </span>
      )}
    </div>
  );
}

function FormStrip({ form, label }: { form: Match["teamA"]["form"]; label: string }) {
  return (
    <div className="flex items-center gap-1.5">
      <span className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{label}</span>
      <div className="flex items-center gap-1">
        {form.map((r, i) => (
          <span
            key={i}
            className={cn(
              "flex h-4.5 w-4.5 items-center justify-center rounded-full font-mono text-[9px] font-bold",
              r === "W" && "bg-emerald-500/25 text-emerald-300 border border-emerald-400/40",
              r === "L" && "bg-red-500/20 text-red-300 border border-red-400/35",
              r === "D" && "bg-slate-500/25 text-slate-200 border border-slate-400/30",
              r === "N" && "bg-slate-700/30 text-slate-400"
            )}
          >
            {r}
          </span>
        ))}
      </div>
    </div>
  );
}

export function HeroScoreboard({ match, isFavorite, onToggleFavorite, timeZone, onAskAi, onOpenSeries, onOpenReactions }: HeroScoreboardProps) {
  const [copied, setCopied] = useState(false);

  const handleShare = async () => {
    const summary = buildShareSummary(match);
    try {
      await navigator.clipboard.writeText(summary);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    }
  };

  const displayProbA =
    match.status === "FT" && match.sport === "football" && match.football
      ? match.football.scoreA > match.football.scoreB
        ? 100
        : match.football.scoreA < match.football.scoreB
          ? 0
          : 50
      : match.winProbA;
  const displayProbB =
    match.status === "FT" && match.sport === "football" && match.football
      ? 100 - displayProbA
      : match.winProbB;

  const drawProb =
    match.sport === "football" && match.status !== "FT"
      ? Math.max(0, 100 - displayProbA - displayProbB)
      : 0;

  const isLive = match.status === "LIVE";
  const isCompleted = match.status === "FT";
  const isUpcoming = match.status === "UPCOMING";

  return (
    <section
      aria-label={isLive ? "Live Match Scoreboard" : isCompleted ? "Completed Match Archive Scoreboard" : "Upcoming Match Fixture"}
      className="liquid-glass relative overflow-hidden rounded-3xl p-4 sm:p-6"
    >
      {/* Refractive inner highlight sheen */}
      <div
        className="pointer-events-none absolute -top-24 left-1/4 h-48 w-1/2 rounded-full opacity-35 blur-3xl"
        style={{
          background: `linear-gradient(90deg, ${match.teamA.color}, #06b6d4, ${match.teamB.color})`,
        }}
      />

      {/* Top Metadata Strip (Google Sports style) */}
      <div className="relative flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          <span
            className={cn(
              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 font-mono text-[11px] font-bold uppercase tracking-wider",
              isLive
                ? "border-red-400/55 bg-red-500/20 text-red-300 shadow-[0_0_16px_rgba(239,68,68,0.28)]"
                : isCompleted
                  ? "border-white/15 bg-white/10 text-slate-200"
                  : "border-cyan-400/45 bg-cyan-500/15 text-cyan-200"
            )}
          >
            {isLive && <Radio className="h-3 w-3 animate-pulse" />}
            {isLive ? "LIVE" : isCompleted ? "COMPLETED • ARCHIVE" : "UPCOMING"}
          </span>

          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300 tabular">
            {formatMatchDate(match.startTimeIso, timeZone)} • {formatMatchTime(match.startTimeIso, timeZone)}
          </span>

          <span className="rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
            {match.leagueName}
          </span>

          {match.sport === "cricket" && match.meta.series && onOpenSeries && (
            <button
              onClick={() => onOpenSeries(match.meta.series!)}
              title="Open all matches in this series"
              className="rounded-full border border-cyan-400/35 bg-cyan-500/12 px-2.5 py-0.5 font-mono text-[10px] font-semibold text-cyan-200 transition hover:bg-cyan-500/22"
            >
              Series: {match.meta.stage ? `${match.meta.stage} • ` : ""}View All →
            </button>
          )}

          <span
            className={cn(
              "rounded-full border px-2 py-0.5 font-mono text-[10px] uppercase tracking-wider",
              match.source === "espn-live"
                ? "border-sky-400/40 bg-sky-500/15 text-sky-200"
                : match.source === "cricketdata-live"
                  ? "border-emerald-400/45 bg-emerald-500/15 text-emerald-200"
                  : match.source === "cricsheet"
                    ? "border-amber-400/45 bg-amber-500/15 text-amber-200"
                    : "border-slate-400/35 bg-slate-500/12 text-slate-300"
            )}
            title={
              match.source === "espn-live"
                ? "Synced directly from ESPN public live scoreboard feed"
                : match.source === "cricketdata-live"
                  ? "Synced directly from CricketData.org live API"
                  : match.source === "cricsheet"
                    ? "Verified ball-by-ball official archive from Cricsheet (https://cricsheet.org/matches/)"
                    : "Sample showcase replay (not a live match)"
            }
          >
            {match.source === "espn-live"
              ? "ESPN Live Feed"
              : match.source === "cricketdata-live"
                ? "CricketData Live"
                : match.source === "cricsheet"
                  ? "Cricsheet Official"
                  : "Sample Replay"}
          </span>

          <h1 className="font-display text-sm font-bold tracking-tight text-white sm:text-lg">
            {match.title}
          </h1>
        </div>

        <div className="flex items-center gap-2 text-xs text-slate-300">
          <span className="hidden items-center gap-1 md:inline-flex">
            <MapPin className="h-3.5 w-3.5 text-cyan-400" />
            {match.meta.venue}, {match.meta.city}
          </span>
          <button
            onClick={() => onToggleFavorite(match.id)}
            aria-label={isFavorite ? "Remove from favorites" : "Pin match to favorites"}
            className={cn(
              "flex h-8 w-8 items-center justify-center rounded-full border transition",
              isFavorite
                ? "border-rose-400/50 bg-rose-500/20 text-rose-300"
                : "border-white/12 bg-white/5 text-slate-300 hover:border-white/25 hover:text-white"
            )}
          >
            <Heart className={cn("h-3.5 w-3.5", isFavorite && "fill-current")} />
          </button>
          <button
            onClick={handleShare}
            aria-label="Copy shareable live score summary"
            className="flex h-8 items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-2.5 text-xs font-medium text-slate-200 transition hover:border-emerald-400/40 hover:bg-white/10"
          >
            {copied ? <Check className="h-3.5 w-3.5 text-emerald-400" /> : <Share2 className="h-3.5 w-3.5" />}
            <span className="hidden sm:inline">{copied ? "Copied" : "Share"}</span>
          </button>
        </div>
      </div>

      {/* Main Dual-Team Scoreboard */}
      <div className="relative mt-5 grid grid-cols-1 items-center gap-5 md:grid-cols-[1fr_auto_1fr]">
        {/* Team A */}
        <div className="flex items-center gap-3.5 sm:gap-4">
          <TeamBadge team={match.teamA} />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2">
              <span className="font-display text-base font-bold text-white sm:text-xl">
                {match.teamA.shortName}
              </span>
              {match.sport === "cricket" && match.cricket?.battingTeam === "A" && match.status === "LIVE" && (
                <span className="rounded-full bg-emerald-500/20 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-300 border border-emerald-400/35">
                  BATTING
                </span>
              )}
              {match.teamA.ranking && (
                <span className="hidden font-mono text-[10px] text-slate-400 sm:inline">{match.teamA.ranking}</span>
              )}
            </div>
            <div className="mt-0.5 flex items-baseline gap-2 font-mono tabular">
              <motion.span
                key={match.shortScoreA}
                initial={{ scale: 1.09, color: "#6ee7b7" }}
                animate={{ scale: 1, color: "#f8fafc" }}
                transition={{ duration: 0.35 }}
                className="text-3xl font-bold tracking-tight sm:text-4xl"
              >
                {match.shortScoreA}
              </motion.span>
              {match.sport === "cricket" && (
                <span className="text-sm text-slate-300 sm:text-base">{match.subScoreA}</span>
              )}
            </div>
            {match.sport === "football" && match.football && (
              <div className="mt-0.5 text-[11px] font-mono text-cyan-300">
                xG {match.football.xgA.toFixed(2)} • Poss {match.football.possessionA}%
              </div>
            )}
          </div>
        </div>

        {/* Center Status / Equation Pill */}
        <div className="flex flex-col items-center justify-center gap-2 text-center">
          <div className="rounded-2xl border border-emerald-400/30 bg-emerald-500/10 px-4 py-2 shadow-[0_0_24px_rgba(16,185,129,0.14)]">
            {match.sport === "football" && match.status !== "UPCOMING" && (
              <div className="font-mono text-xs font-bold uppercase tracking-widest text-emerald-300">
                {match.football ? `${match.football.period} • ${match.football.minute}'` : match.subScoreA}
              </div>
            )}
            <div className="font-mono text-xs font-semibold text-white sm:text-sm">
              {match.status === "UPCOMING"
                ? `${formatMatchDate(match.startTimeIso, timeZone)} • ${formatMatchTime(match.startTimeIso, timeZone)}`
                : match.sport === "cricket"
                  ? match.cricket?.equation || match.statusLine
                  : match.statusLine.includes("•")
                    ? match.statusLine.split("•").slice(1).join("•").trim()
                    : match.statusLine}
            </div>
            {match.sport === "cricket" && match.cricket && (
              <div className="mt-1 flex items-center justify-center gap-3 font-mono text-[11px] text-slate-300 tabular">
                <span>CRR <strong className="text-emerald-300">{match.cricket.crr.toFixed(2)}</strong></span>
                {match.cricket.rrr !== undefined && (
                  <span>RRR <strong className="text-cyan-300">{match.cricket.rrr.toFixed(2)}</strong></span>
                )}
              </div>
            )}
          </div>

          {/* Cricket This Over Orbs (LIVE matches ONLY — never shown on completed archives!) */}
          {isLive && match.sport === "cricket" && match.cricket && match.cricket.currentOverBalls.length > 0 && (
            <div className="flex items-center gap-1.5">
              <span className="font-mono text-[9px] uppercase tracking-wider text-slate-400">This Over</span>
              {match.cricket.currentOverBalls.map((b, i) => (
                <span
                  key={i}
                  className={cn(
                    "flex h-5 w-5 items-center justify-center rounded-full font-mono text-[10px] font-bold",
                    b === "6" && "bg-emerald-500/30 text-emerald-200 border border-emerald-400/50",
                    b === "4" && "bg-cyan-500/30 text-cyan-200 border border-cyan-400/50",
                    b === "W" && "bg-red-500/30 text-red-200 border border-red-400/55",
                    !["6", "4", "W"].includes(b) && "bg-white/10 text-slate-200 border border-white/15"
                  )}
                >
                  {b}
                </span>
              ))}
            </div>
          )}

          {/* Football Key Goal Scorers */}
          {match.sport === "football" && match.football && match.football.keyEvents.filter((e) => e.type === "GOAL").length > 0 && (
            <div className="flex flex-wrap justify-center gap-1.5 text-[10px] text-slate-300">
              {match.football.keyEvents
                .filter((e) => e.type === "GOAL")
                .slice(-3)
                .map((e, i) => (
                  <span key={i} className="rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono">
                    ⚽ {e.player} {e.minute}
                  </span>
                ))}
            </div>
          )}
        </div>

        {/* Team B */}
        <div className="flex items-center justify-start gap-3.5 md:flex-row-reverse md:text-right sm:gap-4">
          <TeamBadge team={match.teamB} />
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2 md:justify-end">
              {match.teamB.ranking && (
                <span className="hidden font-mono text-[10px] text-slate-400 sm:inline">{match.teamB.ranking}</span>
              )}
              <span className="font-display text-base font-bold text-white sm:text-xl">
                {match.teamB.shortName}
              </span>
            </div>
            <div className="mt-0.5 flex items-baseline gap-2 font-mono tabular md:justify-end">
              {match.sport === "cricket" && (
                <span className="text-sm text-slate-300 sm:text-base">{match.subScoreB}</span>
              )}
              <motion.span
                key={match.shortScoreB}
                initial={{ scale: 1.09, color: "#67e8f9" }}
                animate={{ scale: 1, color: "#f8fafc" }}
                transition={{ duration: 0.35 }}
                className="text-3xl font-bold tracking-tight sm:text-4xl"
              >
                {match.shortScoreB || (match.status === "UPCOMING" ? "" : "—")}
              </motion.span>
            </div>
            {match.sport === "football" && match.football && (
              <div className="mt-0.5 text-[11px] font-mono text-slate-300">
                xG {match.football.xgB.toFixed(2)} • Poss {match.football.possessionB}%
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Win Probability Split Bar (hidden before kickoff on upcoming fixtures) */}
      {!isUpcoming && (
        <div className="mt-5">
          <div className="mb-1.5 flex items-center justify-between font-mono text-[11px] tabular">
            <span className="font-semibold text-emerald-300">
              {isCompleted ? "FINAL OUTCOME • " : "WIN PROB • "}
              {match.teamA.code} {displayProbA}%
            </span>
            {drawProb > 0 && <span className="text-slate-400">DRAW {drawProb}%</span>}
            <span className="font-semibold text-cyan-300">
              {match.teamB.code} {displayProbB}%
            </span>
          </div>
          <div className="flex h-2 w-full overflow-hidden rounded-full bg-white/10">
            <div
              className="h-full bg-gradient-to-r from-emerald-500 to-emerald-300 transition-all duration-700"
              style={{ width: `${displayProbA}%` }}
            />
            {drawProb > 0 && (
              <div className="h-full bg-slate-500/70 transition-all duration-700" style={{ width: `${drawProb}%` }} />
            )}
            <div
              className="h-full bg-gradient-to-r from-cyan-400 to-blue-500 transition-all duration-700"
              style={{ width: `${displayProbB}%` }}
            />
          </div>
        </div>
      )}

      {/* Google Metadata Chips + Form + H2H */}
      <div className="mt-4 flex flex-col gap-3 border-t border-white/10 pt-3.5 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex flex-wrap items-center gap-2 text-[11px] text-slate-300">
          {match.meta.toss && (
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1">
              🪙 {match.meta.toss}
            </span>
          )}
          {match.meta.pitchReport && (
            <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1">
              🏏 {match.meta.pitchReport.split(";")[0]}
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1">
            <Wind className="h-3 w-3 text-cyan-400" />
            {match.meta.temp} • {match.meta.weather}
          </span>
          {match.meta.rainProb && (
            <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1">
              <CloudRain className="h-3 w-3 text-sky-400" />
              Rain {match.meta.rainProb}
            </span>
          )}
          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1">
            <Users className="h-3 w-3 text-violet-300" />
            {match.meta.officials}
          </span>
          <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1">
            <Tv className="h-3 w-3 text-emerald-300" />
            {match.meta.broadcast.slice(0, 2).join(" • ")}
          </span>
        </div>

        <div className="flex flex-wrap items-center gap-3">
          <FormStrip form={match.teamA.form} label={match.teamA.code} />
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-1 font-mono text-[10px] text-slate-300 tabular">
            H2H: {match.teamA.code} {match.h2h.teamAWins}–{match.h2h.teamBWins} {match.teamB.code}
            {match.h2h.draws > 0 ? ` (${match.h2h.draws}D)` : ""}
          </span>
          <button
            onClick={() => onAskAi(`Who is most likely to win ${match.teamA.shortName} vs ${match.teamB.shortName} right now and why?`)}
            className="inline-flex items-center gap-1 rounded-full border border-violet-400/40 bg-violet-500/15 px-2.5 py-1 text-[11px] font-semibold text-violet-200 transition hover:bg-violet-500/25"
          >
            <Sparkles className="h-3 w-3" />
            AI Verdict
          </button>
          {onOpenReactions && (
            <button
              onClick={onOpenReactions}
              className="inline-flex items-center gap-1 rounded-full border border-amber-400/45 bg-amber-500/15 px-2.5 py-1 text-[11px] font-semibold text-amber-200 shadow-[0_0_12px_rgba(245,158,11,0.18)] transition hover:bg-amber-500/25 active:scale-95"
            >
              <Flame className="h-3 w-3" />
              {isLive ? "Live Reactions" : isCompleted ? "Fan Reactions" : "Pre-Match Chat"}
            </button>
          )}
        </div>
      </div>
    </section>
  );
}
