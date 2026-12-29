"use client";

import { useState } from "react";
import { Award, Layers, Users } from "lucide-react";
import type { CricketInnings, Match } from "@/types/sports";
import { cn } from "@/lib/format";

interface CricketScorecardProps {
  match: Match;
  onSelectPlayer: (name: string, team: string, role?: string) => void;
}

function InningsBlock({
  innings,
  bowlingTeamCode,
  isLive,
  onSelectPlayer,
}: {
  innings: CricketInnings;
  bowlingTeamCode: string;
  isLive: boolean;
  onSelectPlayer: (name: string, team: string, role?: string) => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <span
            className={cn(
              "h-2.5 w-2.5 rounded-full",
              isLive ? "bg-emerald-400 shadow-[0_0_8px_#10b981]" : "bg-slate-400"
            )}
          />
          <h3 className="font-display text-sm font-bold text-white sm:text-base">{innings.label}</h3>
        </div>
        <div className="font-mono text-sm font-bold text-emerald-300 tabular">
          {innings.runs}/{innings.wickets}{" "}
          <span className="text-xs font-normal text-slate-400">
            ({innings.overs} ov • RR {innings.runRate.toFixed(2)})
          </span>
        </div>
      </div>

      {/* Batting Table */}
      <div className="overflow-x-auto">
        <table className="w-full min-w-[500px] border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-white/10 font-mono text-[10px] uppercase tracking-wider text-slate-400">
              <th className="py-2 pr-3 font-medium">Batter</th>
              <th className="px-2 py-2 text-right font-medium">R</th>
              <th className="px-2 py-2 text-right font-medium">B</th>
              <th className="px-2 py-2 text-right font-medium">4s</th>
              <th className="px-2 py-2 text-right font-medium">6s</th>
              <th className="px-2 py-2 text-right font-medium">SR</th>
              <th className="py-2 pl-2 text-right font-medium">FP</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {innings.batters.map((b) => {
              // Strip trailing "*" from Cricsheet display names so we never duplicate "* NOT OUT not out"
              const cleanName = b.name.replace(/\s*\*$/, "").trim();
              const isRedundantNotOut = !b.isOut && b.dismissal.trim().toLowerCase() === "not out";
              return (
                <tr
                  key={b.id}
                  onClick={() => onSelectPlayer(cleanName, innings.teamName, b.role)}
                  className="cursor-pointer transition hover:bg-white/[0.04]"
                >
                  <td className="py-2.5 pr-3">
                    <div className="flex items-center gap-1.5 font-semibold text-white">
                      <span className="transition hover:text-emerald-300">{cleanName}</span>
                      {!b.isOut && (
                        <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] font-semibold uppercase text-emerald-300">
                          {isLive && b.isOnStrike ? "ON STRIKE" : "NOT OUT"}
                        </span>
                      )}
                    </div>
                    {!isRedundantNotOut && (
                      <div className="text-[11px] text-slate-400">{b.dismissal}</div>
                    )}
                  </td>
                  <td
                    className={cn(
                      "px-2 py-2.5 text-right font-mono font-bold tabular",
                      !b.isOut ? "text-emerald-300" : "text-white"
                    )}
                  >
                    {b.runs}
                  </td>
                  <td className="px-2 py-2.5 text-right font-mono text-slate-300 tabular">{b.balls}</td>
                  <td className="px-2 py-2.5 text-right font-mono text-slate-300 tabular">{b.fours}</td>
                  <td className="px-2 py-2.5 text-right font-mono text-slate-300 tabular">{b.sixes}</td>
                  <td
                    className={cn(
                      "px-2 py-2.5 text-right font-mono tabular",
                      b.sr >= 160 ? "text-cyan-300" : "text-slate-300"
                    )}
                  >
                    {b.sr.toFixed(1)}
                  </td>
                  <td className="py-2.5 pl-2 text-right font-mono text-[11px] text-violet-300 tabular">
                    {b.fantasyPts}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Extras & Partnerships */}
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-white/10 bg-slate-950/45 px-3.5 py-2.5 text-xs">
        <div className="font-mono text-slate-300 tabular">
          <strong className="text-white">Extras:</strong> {innings.extras.total}{" "}
          <span className="text-slate-400">
            (b {innings.extras.b}, lb {innings.extras.lb}, w {innings.extras.w}, nb {innings.extras.nb})
          </span>
        </div>
        {innings.partnerships.length > 0 && (
          <div className="font-mono text-cyan-300 tabular">
            {isLive ? "Current Partnership: " : "Final Partnership: "}
            {innings.partnerships[innings.partnerships.length - 1].runs} (
            {innings.partnerships[innings.partnerships.length - 1].balls}b)
          </div>
        )}
      </div>

      {innings.didNotBat.length > 0 && (
        <div className="text-xs text-slate-400">
          <span className="font-semibold text-slate-300">
            {isLive ? "Yet to bat: " : "Did not bat: "}
          </span>
          {innings.didNotBat.join(", ")}
        </div>
      )}

      {/* Fall of Wickets */}
      {innings.fallOfWickets.length > 0 && (
        <div className="space-y-1.5">
          <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">Fall of Wickets</div>
          <div className="flex flex-wrap gap-1.5">
            {innings.fallOfWickets.map((f) => (
              <span
                key={f.wicket}
                className="rounded-lg border border-red-400/25 bg-red-500/10 px-2 py-1 font-mono text-[10px] text-red-200 tabular"
              >
                {f.score} ({f.batter}, {f.over})
              </span>
            ))}
          </div>
        </div>
      )}

      {/* Bowling Table */}
      <div className="overflow-x-auto pt-2">
        <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
          Bowling ({bowlingTeamCode})
        </div>
        <table className="w-full min-w-[460px] border-collapse text-left text-xs sm:text-sm">
          <thead>
            <tr className="border-b border-white/10 font-mono text-[10px] uppercase tracking-wider text-slate-400">
              <th className="py-2 pr-3 font-medium">Bowler</th>
              <th className="px-2 py-2 text-right font-medium">O</th>
              <th className="px-2 py-2 text-right font-medium">M</th>
              <th className="px-2 py-2 text-right font-medium">R</th>
              <th className="px-2 py-2 text-right font-medium">W</th>
              <th className="px-2 py-2 text-right font-medium">Econ</th>
              <th className="py-2 pl-2 text-right font-medium">Dots</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-white/[0.06]">
            {innings.bowlers.map((bw) => (
              <tr
                key={bw.id}
                onClick={() => onSelectPlayer(bw.name, bowlingTeamCode, "Bowler")}
                className="cursor-pointer transition hover:bg-white/[0.04]"
              >
                <td className="py-2.5 pr-3">
                  <div className="flex items-center gap-1.5 font-medium text-white transition hover:text-cyan-300">
                    {bw.name}
                    {isLive && bw.isBowling && (
                      <span className="h-2 w-2 rounded-full bg-red-400 animate-pulse" title="Currently bowling" />
                    )}
                  </div>
                </td>
                <td className="px-2 py-2.5 text-right font-mono text-slate-300 tabular">{bw.overs}</td>
                <td className="px-2 py-2.5 text-right font-mono text-slate-300 tabular">{bw.maidens}</td>
                <td className="px-2 py-2.5 text-right font-mono text-slate-300 tabular">{bw.runs}</td>
                <td
                  className={cn(
                    "px-2 py-2.5 text-right font-mono font-bold tabular",
                    bw.wickets >= 2 ? "text-emerald-300" : "text-white"
                  )}
                >
                  {bw.wickets}
                </td>
                <td
                  className={cn(
                    "px-2 py-2.5 text-right font-mono tabular",
                    bw.econ <= 8 ? "text-cyan-300" : "text-slate-300"
                  )}
                >
                  {bw.econ.toFixed(2)}
                </td>
                <td className="py-2.5 pl-2 text-right font-mono text-slate-400 tabular">{bw.dots}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}

export function CricketScorecard({ match, onSelectPlayer }: CricketScorecardProps) {
  const inningsList = match.cricket?.innings ?? [];
  const [viewMode, setViewMode] = useState<"0" | "1" | "both">("0");
  const isLive = match.status === "LIVE";

  if (!match.cricket || inningsList.length === 0) {
    return (
      <div className="liquid-glass rounded-3xl p-6 text-center">
        <Users className="mx-auto mb-2 h-6 w-6 text-slate-400" />
        <h3 className="font-display text-base font-bold text-white">Pre-Match Squads &amp; Scorecard</h3>
        <p className="mt-1 text-sm text-slate-400">
          Playing XI and ball-by-ball scorecard activate automatically at the toss ({match.meta.venue}).
        </p>
      </div>
    );
  }

  return (
    <section
      className="liquid-glass rounded-3xl p-4 sm:p-6"
      aria-label={isLive ? "Live Cricket Scorecard" : "Final Match Scorecard"}
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          {inningsList.map((inn, idx) => (
            <button
              key={inn.teamCode + idx}
              onClick={() => setViewMode(String(idx) as "0" | "1")}
              className={cn(
                "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
                viewMode === String(idx)
                  ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.2)]"
                  : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white"
              )}
            >
              {inn.teamCode} ({inn.runs}/{inn.wickets})
            </button>
          ))}
          {inningsList.length > 1 && (
            <button
              onClick={() => setViewMode("both")}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition",
                viewMode === "both"
                  ? "border-cyan-400/60 bg-cyan-500/20 text-cyan-200"
                  : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white"
              )}
            >
              <Layers className="h-3.5 w-3.5" />
              Both Teams
            </button>
          )}
        </div>

        {/* MVP / Player of the Match Badge */}
        <button
          onClick={() => onSelectPlayer(match.cricket!.mvp.name, match.cricket!.mvp.team, "Player of the Match")}
          className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/12 px-3 py-1 text-xs font-medium text-amber-200 transition hover:bg-amber-500/20"
        >
          <Award className="h-3.5 w-3.5 text-amber-300" />
          <span className="font-semibold">{isLive ? "MVP:" : "POTM:"}</span> {match.cricket.mvp.name}
          <span className="hidden font-mono text-[11px] text-amber-300 sm:inline">
            ({match.cricket.mvp.summary})
          </span>
        </button>
      </div>

      <div className={cn(viewMode === "both" ? "space-y-8 divide-y divide-white/10" : "")}>
        {viewMode === "both"
          ? inningsList.map((inn, idx) => (
              <div key={idx} className={idx > 0 ? "pt-6" : ""}>
                <InningsBlock
                  innings={inn}
                  bowlingTeamCode={inn.teamCode === match.teamA.code ? match.teamB.code : match.teamA.code}
                  isLive={isLive}
                  onSelectPlayer={onSelectPlayer}
                />
              </div>
            ))
          : (() => {
              const selected = inningsList[Number(viewMode)] || inningsList[0];
              return (
                <InningsBlock
                  innings={selected}
                  bowlingTeamCode={selected.teamCode === match.teamA.code ? match.teamB.code : match.teamA.code}
                  isLive={isLive}
                  onSelectPlayer={onSelectPlayer}
                />
              );
            })()}
      </div>

      <p className="mt-4 text-[11px] text-slate-400">
        Tip: Click any batter or bowler row to open their 3D jersey profile &amp; monthly/career ball-by-ball records.
      </p>
    </section>
  );
}
