"use client";

import { useState } from "react";
import { Award, Shield } from "lucide-react";
import type { FootballPlayer, Match } from "@/types/sports";
import { cn } from "@/lib/format";

interface FootballLineupsProps {
  match: Match;
  onSelectPlayer: (name: string, team: string, role?: string) => void;
}

function ratingBadgeColor(r: number): string {
  if (r >= 8.5) return "bg-emerald-400 text-[#050914]";
  if (r >= 7.8) return "bg-cyan-400 text-[#050914]";
  if (r >= 7.2) return "bg-sky-500/80 text-white";
  return "bg-slate-600 text-slate-100";
}

function PitchPlot({
  players,
  teamColor,
  teamName,
  onSelectPlayer,
}: {
  players: FootballPlayer[];
  teamColor: string;
  teamName: string;
  onSelectPlayer: (name: string, team: string, role?: string) => void;
}) {
  return (
    <div className="relative h-[380px] w-full overflow-hidden rounded-2xl border border-emerald-400/20 bg-gradient-to-b from-[#07261f] via-[#092e25] to-[#061e1a] sm:h-[420px]">
      {/* Pitch markings */}
      <div className="pointer-events-none absolute inset-3 rounded-xl border border-white/15" />
      <div className="pointer-events-none absolute inset-x-3 top-1/2 h-px bg-white/15" />
      <div className="pointer-events-none absolute left-1/2 top-1/2 h-24 w-24 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
      <div className="pointer-events-none absolute inset-x-[24%] top-3 h-14 border-b border-x border-white/15" />
      <div className="pointer-events-none absolute inset-x-[24%] bottom-3 h-14 border-t border-x border-white/15" />

      {/* Players plotted bottom (GK) to top (FWD) */}
      {players.map((p) => (
        <button
          key={p.id}
          onClick={() => onSelectPlayer(p.name, teamName, p.position)}
          style={{
            left: `${p.y}%`,
            top: `${100 - p.x}%`,
          }}
          className="group absolute flex -translate-x-1/2 -translate-y-1/2 flex-col items-center gap-0.5 transition hover:z-10 hover:scale-110"
        >
          <div className="relative">
            <div
              className="flex h-9 w-9 items-center justify-center rounded-full border-2 border-white/75 font-mono text-xs font-bold text-white shadow-lg sm:h-10 sm:w-10"
              style={{
                background: `linear-gradient(145deg, ${teamColor}dd, rgba(5,9,20,0.92))`,
                boxShadow: `0 0 18px ${teamColor}55`,
              }}
            >
              {p.number}
            </div>
            <span
              className={cn(
                "absolute -right-2.5 -top-2 rounded-full px-1.5 py-0.5 font-mono text-[9px] font-bold tabular shadow",
                ratingBadgeColor(p.rating)
              )}
            >
              {p.rating.toFixed(1)}
            </span>
          </div>
          <span className="max-w-[78px] truncate rounded bg-slate-950/75 px-1.5 py-0.5 text-[10px] font-semibold text-white backdrop-blur-sm">
            {p.name.split(" ").pop()}
          </span>
        </button>
      ))}
    </div>
  );
}

export function FootballLineups({ match, onSelectPlayer }: FootballLineupsProps) {
  const [teamTab, setTeamTab] = useState<"A" | "B" | "both">("A");
  const fb = match.football;

  if (!fb) {
    return (
      <div className="liquid-glass rounded-3xl p-6 text-center">
        <Shield className="mx-auto mb-2 h-6 w-6 text-slate-400" />
        <h3 className="font-display text-base font-bold text-white">Lineups & Player Telemetry</h3>
        <p className="mt-1 text-sm text-slate-400">
          {match.source === "espn-live"
            ? "This live ESPN feed reports core scores & metadata. Full match summary is syncing in the Analytics tab."
            : "Starting XI formations publish 60 minutes prior to kickoff."}
        </p>
      </div>
    );
  }

  const activeSheet = teamTab === "B" ? fb.lineupB : fb.lineupA;
  const activeTeam = teamTab === "B" ? match.teamB : match.teamA;

  const allPlayers = [
    ...fb.lineupA.starters.map((p) => ({ ...p, teamCode: match.teamA.code, teamName: match.teamA.name })),
    ...fb.lineupB.starters.map((p) => ({ ...p, teamCode: match.teamB.code, teamName: match.teamB.name })),
  ].sort((a, b) => b.rating - a.rating);

  return (
    <section className="liquid-glass rounded-3xl p-4 sm:p-6" aria-label="Football Lineups and Player Stats">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setTeamTab("A")}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
              teamTab === "A"
                ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-200"
                : "border-white/10 bg-white/[0.04] text-slate-300 hover:text-white"
            )}
          >
            {match.teamA.code} ({fb.lineupA.formation})
          </button>
          <button
            onClick={() => setTeamTab("B")}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
              teamTab === "B"
                ? "border-cyan-400/60 bg-cyan-500/20 text-cyan-200"
                : "border-white/10 bg-white/[0.04] text-slate-300 hover:text-white"
            )}
          >
            {match.teamB.code} ({fb.lineupB.formation})
          </button>
          <button
            onClick={() => setTeamTab("both")}
            className={cn(
              "rounded-full border px-3 py-1.5 text-xs font-semibold transition",
              teamTab === "both"
                ? "border-violet-400/60 bg-violet-500/20 text-violet-200"
                : "border-white/10 bg-white/[0.04] text-slate-300 hover:text-white"
            )}
          >
            All Ratings
          </button>
        </div>

        <button
          onClick={() => onSelectPlayer(fb.mvp.name, fb.mvp.team, "Match MVP")}
          className="inline-flex items-center gap-1.5 rounded-full border border-amber-400/35 bg-amber-500/12 px-3 py-1 text-xs font-medium text-amber-200 transition hover:bg-amber-500/20"
        >
          <Award className="h-3.5 w-3.5 text-amber-300" />
          <span className="font-semibold">MVP:</span> {fb.mvp.name} ({fb.mvp.rating.toFixed(1)})
        </button>
      </div>

      {teamTab !== "both" ? (
        <div className="grid gap-5 lg:grid-cols-[1.05fr_1fr]">
          <div>
            <div className="mb-2 flex items-center justify-between text-xs text-slate-300">
              <span className="font-semibold text-white">{activeTeam.name} • {activeSheet.formation}</span>
              <span className="text-slate-400">Coach: {activeSheet.coach}</span>
            </div>
            <PitchPlot
              players={activeSheet.starters}
              teamColor={activeTeam.color}
              teamName={activeTeam.name}
              onSelectPlayer={onSelectPlayer}
            />
          </div>

          <div className="space-y-3">
            <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              Starting XI Performance
            </div>
            <div className="max-h-[340px] divide-y divide-white/[0.06] overflow-y-auto pr-1">
              {[...activeSheet.starters]
                .sort((a, b) => b.rating - a.rating)
                .map((p) => (
                  <button
                    key={p.id}
                    onClick={() => onSelectPlayer(p.name, activeTeam.name, p.position)}
                    className="flex w-full items-center justify-between gap-2 py-2.5 text-left transition hover:bg-white/[0.04]"
                  >
                    <div className="flex items-center gap-2.5">
                      <span className="w-6 font-mono text-xs text-slate-400 tabular">{p.number}</span>
                      <div>
                        <div className="text-sm font-semibold text-white">
                          {p.name}{" "}
                          <span className="text-[10px] font-mono text-slate-400">{p.position}</span>
                        </div>
                        <div className="text-[11px] text-slate-400 font-mono tabular">
                          {p.goals > 0 ? `${p.goals}G ` : ""}
                          {p.assists > 0 ? `${p.assists}A ` : ""}
                          {p.saves ? `${p.saves} Saves ` : ""}
                          {p.passAcc}% Pass • {p.xg > 0 ? `${p.xg.toFixed(2)} xG` : `${p.tackles} Tackles`}
                        </div>
                      </div>
                    </div>
                    <span className={cn("rounded-lg px-2 py-0.5 font-mono text-xs font-bold tabular", ratingBadgeColor(p.rating))}>
                      {p.rating.toFixed(1)}
                    </span>
                  </button>
                ))}
            </div>

            {activeSheet.subs.length > 0 && (
              <div className="rounded-xl border border-white/10 bg-slate-950/45 p-3">
                <div className="mb-1.5 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                  Substitutes
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {activeSheet.subs.map((s) => (
                    <span
                      key={s.number}
                      className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-slate-200"
                    >
                      #{s.number} {s.name} {s.enteredAt ? `(${s.enteredAt})` : ""}
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      ) : (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[540px] border-collapse text-left text-xs sm:text-sm">
            <thead>
              <tr className="border-b border-white/10 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                <th className="py-2 pr-3 font-medium">Player</th>
                <th className="px-2 py-2 text-center font-medium">Team</th>
                <th className="px-2 py-2 text-right font-medium">G / A</th>
                <th className="px-2 py-2 text-right font-medium">SH</th>
                <th className="px-2 py-2 text-right font-medium">KP</th>
                <th className="px-2 py-2 text-right font-medium">Pass%</th>
                <th className="px-2 py-2 text-right font-medium">xG</th>
                <th className="py-2 pl-2 text-right font-medium">Rating</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {allPlayers.slice(0, 14).map((p) => (
                <tr
                  key={`${p.teamCode}-${p.id}`}
                  onClick={() => onSelectPlayer(p.name, p.teamName, p.position)}
                  className="cursor-pointer transition hover:bg-white/[0.04]"
                >
                  <td className="py-2.5 pr-3 font-semibold text-white">{p.name}</td>
                  <td className="px-2 py-2.5 text-center font-mono text-[11px] text-slate-300">{p.teamCode}</td>
                  <td className="px-2 py-2.5 text-right font-mono text-slate-200 tabular">{p.goals} / {p.assists}</td>
                  <td className="px-2 py-2.5 text-right font-mono text-slate-300 tabular">{p.shots}</td>
                  <td className="px-2 py-2.5 text-right font-mono text-slate-300 tabular">{p.keyPasses}</td>
                  <td className="px-2 py-2.5 text-right font-mono text-slate-300 tabular">{p.passAcc}%</td>
                  <td className="px-2 py-2.5 text-right font-mono text-cyan-300 tabular">{p.xg.toFixed(2)}</td>
                  <td className="py-2.5 pl-2 text-right">
                    <span className={cn("inline-block rounded-lg px-2 py-0.5 font-mono text-xs font-bold tabular", ratingBadgeColor(p.rating))}>
                      {p.rating.toFixed(1)}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}
