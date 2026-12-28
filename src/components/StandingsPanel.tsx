"use client";

import { useState } from "react";
import { Calendar, Newspaper, ShieldAlert, Trophy, Tv } from "lucide-react";
import type { LeagueStandings, Match } from "@/types/sports";
import { cn, formatMatchDate, formatMatchTime } from "@/lib/format";

interface StandingsPanelProps {
  match: Match;
  allStandings: LeagueStandings[];
  allMatches: Match[];
  onSelectMatch: (id: string) => void;
  timeZone: string;
}

export function StandingsPanel({ match, allStandings, allMatches, onSelectMatch, timeZone }: StandingsPanelProps) {
  const [tab, setTab] = useState<"table" | "fixtures" | "info" | "news">("table");

  const activeStanding =
    allStandings.find((s) => s.leagueId === match.leagueId) ||
    allStandings.find((s) => s.sport === match.sport) ||
    allStandings[0];

  const fixtures = allMatches.filter((m) => m.sport === match.sport);

  return (
    <section className="liquid-glass rounded-3xl p-4 sm:p-5" aria-label="Standings, Fixtures and Match Metadata">
      <div className="mb-4 flex flex-wrap items-center justify-between gap-2">
        <div className="flex flex-wrap items-center gap-1.5">
          {([
            { id: "table", label: "Standings", icon: Trophy },
            { id: "fixtures", label: "Fixtures", icon: Calendar },
            { id: "info", label: "Match Info", icon: Tv },
            { id: "news", label: "News & Injuries", icon: Newspaper },
          ] as const).map((t) => {
            const Icon = t.icon;
            return (
              <button
                key={t.id}
                onClick={() => setTab(t.id)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold transition",
                  tab === t.id
                    ? "border-cyan-400/55 bg-cyan-500/20 text-cyan-200"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:text-white"
                )}
              >
                <Icon className="h-3.5 w-3.5" />
                {t.label}
              </button>
            );
          })}
        </div>
        {tab === "table" && activeStanding && (
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
            {activeStanding.leagueName} • {activeStanding.source === "espn-live" ? "Live ESPN" : activeStanding.season}
          </span>
        )}
      </div>

      {tab === "table" && activeStanding && (
        <div className="overflow-x-auto">
          <table className="w-full min-w-[460px] border-collapse text-left text-xs">
            <thead>
              <tr className="border-b border-white/10 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                <th className="py-2 pr-2 font-medium">#</th>
                <th className="py-2 pr-3 font-medium">Team</th>
                <th className="px-2 py-2 text-right font-medium">P</th>
                <th className="px-2 py-2 text-right font-medium">W</th>
                {activeStanding.columns.hasDraw && <th className="px-2 py-2 text-right font-medium">D</th>}
                <th className="px-2 py-2 text-right font-medium">L</th>
                <th className="px-2 py-2 text-right font-medium">{activeStanding.columns.metricTitle}</th>
                <th className="py-2 pl-2 text-right font-medium">PTS</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {activeStanding.rows.map((r) => {
                const isMatchTeam = r.code === match.teamA.code || r.code === match.teamB.code;
                return (
                  <tr
                    key={`${r.rank}-${r.code}`}
                    className={cn(
                      "transition",
                      isMatchTeam ? "bg-emerald-500/12" : "hover:bg-white/[0.04]"
                    )}
                  >
                    <td className="py-2.5 pr-2 font-mono text-slate-400 tabular">{r.rank}</td>
                    <td className="py-2.5 pr-3">
                      <div className="flex items-center gap-2 font-semibold text-white">
                        {r.logoUrl && (
                          // eslint-disable-next-line @next/next/no-img-element
                          <img src={r.logoUrl} alt="" className="h-4.5 w-4.5 object-contain" />
                        )}
                        <span className="truncate">{r.name}</span>
                      </div>
                    </td>
                    <td className="px-2 py-2.5 text-right font-mono text-slate-300 tabular">{r.played}</td>
                    <td className="px-2 py-2.5 text-right font-mono text-emerald-300 tabular">{r.won}</td>
                    {activeStanding.columns.hasDraw && (
                      <td className="px-2 py-2.5 text-right font-mono text-slate-400 tabular">{r.drawn}</td>
                    )}
                    <td className="px-2 py-2.5 text-right font-mono text-rose-300 tabular">{r.lost}</td>
                    <td className="px-2 py-2.5 text-right font-mono text-cyan-300 tabular">{r.metricValue}</td>
                    <td className="py-2.5 pl-2 text-right font-mono font-bold text-white tabular">{r.points}</td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}

      {tab === "fixtures" && (
        <div className="grid gap-2.5 sm:grid-cols-2">
          {fixtures.slice(0, 8).map((fx) => (
            <button
              key={fx.id}
              onClick={() => onSelectMatch(fx.id)}
              className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/45 p-3 text-left transition hover:border-cyan-400/40 hover:bg-white/[0.04]"
            >
              <div className="min-w-0">
                <div className="font-mono text-[10px] text-cyan-300">
                  {fx.leagueShort} • {fx.status === "UPCOMING" ? `${formatMatchDate(fx.startTimeIso, timeZone)} ${formatMatchTime(fx.startTimeIso, timeZone)}` : fx.status}
                </div>
                <div className="truncate text-sm font-semibold text-white">{fx.teamA.shortName} vs {fx.teamB.shortName}</div>
                <div className="truncate text-[11px] text-slate-400">{fx.meta.venue}</div>
              </div>
              <div className="shrink-0 font-mono text-xs font-bold text-emerald-300 tabular">
                {fx.status === "UPCOMING" ? "Preview" : `${fx.shortScoreA}${fx.sport === "football" ? `–${fx.shortScoreB}` : ""}`}
              </div>
            </button>
          ))}
        </div>
      )}

      {tab === "info" && (
        <div className="grid gap-3 text-xs sm:grid-cols-2">
          {[
            { label: "Venue", value: `${match.meta.venue}, ${match.meta.city}` },
            { label: "Series / Stage", value: `${match.meta.series || match.leagueName}${match.meta.stage ? ` • ${match.meta.stage}` : ""}` },
            { label: "Officials", value: match.meta.officials },
            { label: "Weather", value: `${match.meta.temp} • ${match.meta.weather}` },
            { label: "Capacity / Attendance", value: `${match.meta.capacity || "—"} ${match.meta.attendance ? `(Att: ${match.meta.attendance})` : ""}` },
            { label: "Broadcast Partners", value: match.meta.broadcast.join(", ") },
            { label: "Head-to-Head", value: `${match.h2h.played} played • ${match.teamA.code} ${match.h2h.teamAWins} / ${match.teamB.code} ${match.h2h.teamBWins} / ${match.h2h.draws}D` },
            { label: "Surface / Pitch", value: match.meta.pitchReport || match.meta.surface || "Standard" },
          ].map((row) => (
            <div key={row.label} className="rounded-2xl border border-white/10 bg-slate-950/45 p-3">
              <div className="font-mono text-[10px] uppercase tracking-wider text-slate-400">{row.label}</div>
              <div className="mt-1 text-sm font-medium text-white">{row.value}</div>
            </div>
          ))}
        </div>
      )}

      {tab === "news" && (
        <div className="space-y-3">
          {(match.news ?? [
            `${match.teamA.shortName} and ${match.teamB.shortName} lock horns in ${match.leagueName}.`,
            "Weather & broadcast schedules updated automatically for your timezone.",
          ]).map((headline, idx) => (
            <div key={idx} className="rounded-2xl border border-white/10 bg-slate-950/45 p-3 text-sm text-slate-200">
              {headline}
            </div>
          ))}
          {match.injuries && match.injuries.length > 0 && (
            <div className="rounded-2xl border border-amber-400/25 bg-amber-500/10 p-3">
              <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-wider text-amber-200">
                <ShieldAlert className="h-3.5 w-3.5" /> Team Availability / Injuries
              </div>
              <div className="flex flex-wrap gap-2">
                {match.injuries.map((inj, i) => (
                  <span key={i} className="rounded-full bg-slate-950/60 px-2.5 py-1 text-xs text-slate-200">
                    <strong>{inj.team}</strong>: {inj.player} — <span className="text-amber-300">{inj.status}</span>
                  </span>
                ))}
              </div>
            </div>
          )}
        </div>
      )}
    </section>
  );
}
