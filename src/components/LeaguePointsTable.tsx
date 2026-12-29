"use client";

import { Trophy } from "lucide-react";
import { cn } from "@/lib/format";

export interface CricketStandingRow {
  rank: number;
  team: string;
  played: number;
  won: number;
  lost: number;
  tied: number;
  draw: number;
  nr: number;
  points: number;
  winPct: number;
  nrrProxy: number;
  rating: number;
  form: ("W" | "L" | "D" | "N")[];
}

interface LeaguePointsTableProps {
  league: string;
  year: string;
  years: string[];
  onYearChange: (y: string) => void;
  isInternationalFormat: boolean;
  rows: CricketStandingRow[];
  totalMatches: number;
  loading: boolean;
  teamA: string;
  teamB: string;
  onSelectTeamA: (team: string) => void;
  onSelectTeamB: (team: string) => void;
}

function shortTeam(name: string): string {
  return name
    .replace("Royal Challengers Bengaluru", "RCB")
    .replace("Royal Challengers Bangalore", "RCB")
    .replace("Chennai Super Kings", "CSK")
    .replace("Mumbai Indians", "MI")
    .replace("Kolkata Knight Riders", "KKR")
    .replace("Sunrisers Hyderabad", "SRH")
    .replace("Rajasthan Royals", "RR")
    .replace("Lucknow Super Giants", "LSG")
    .replace("Punjab Kings", "PBKS")
    .replace("Delhi Capitals", "DC")
    .replace("Gujarat Titans", "GT")
    .replace("Sydney Sixers", "Sixers")
    .replace("Perth Scorchers", "Scorchers")
    .replace("Melbourne Stars", "Stars")
    .replace("Melbourne Renegades", "Renegades")
    .replace("Brisbane Heat", "Heat")
    .replace("Adelaide Strikers", "Strikers")
    .replace("Hobart Hurricanes", "Hurricanes")
    .replace("Sydney Thunder", "Thunder");
}

export function LeaguePointsTable({
  league,
  year,
  years,
  onYearChange,
  isInternationalFormat,
  rows,
  totalMatches,
  loading,
  teamA,
  teamB,
  onSelectTeamA,
  onSelectTeamB,
}: LeaguePointsTableProps) {
  return (
    <aside
      aria-label="League Points Table and ICC Rankings"
      className="flex flex-col rounded-2xl border border-white/12 bg-slate-950/55 p-3.5"
    >
      {/* Header + Season Year Selector */}
      <div className="mb-3 flex flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-2.5">
        <div className="flex items-center gap-2">
          <Trophy className="h-4 w-4 text-amber-300" />
          <div>
            <h3 className="font-display text-sm font-bold text-white">
              {league} {isInternationalFormat ? "ICC Rankings" : "Points Table"}
            </h3>
            <p className="font-mono text-[9px] uppercase tracking-wider text-slate-400">
              {loading
                ? "Loading seasons..."
                : `${years.length} ${years.length === 1 ? "season" : "seasons"} • ${totalMatches} matches`}
            </p>
          </div>
        </div>

        <select
          value={year}
          onChange={(e) => onYearChange(e.target.value)}
          aria-label="Choose season year for points table"
          className="rounded-full border border-amber-400/40 bg-slate-900/90 px-2.5 py-1 font-mono text-[11px] font-bold text-amber-200 outline-none focus:border-emerald-400/60"
        >
          {years.map((y) => (
            <option key={y} value={y} className="bg-[#0b1222] text-white">
              {y}
            </option>
          ))}
          <option value="ALL" className="bg-[#0b1222] text-white">
            All Years
          </option>
        </select>
      </div>

      {/* Color legend for clicking rows */}
      <div className="mb-2 flex items-center justify-between gap-2 font-mono text-[9px] text-slate-400">
        <span>Click team → graph</span>
        <div className="flex items-center gap-2">
          <span className="inline-flex items-center gap-1 text-emerald-300">
            <span className="h-2 w-2 rounded-full bg-[#10b981]" /> T1
          </span>
          <span className="inline-flex items-center gap-1 text-amber-300">
            <span className="h-2 w-2 rounded-full bg-[#f59e0b]" /> VS
          </span>
        </div>
      </div>

      {loading ? (
        <div className="space-y-2 py-2">
          {Array.from({ length: 8 }).map((_, i) => (
            <div key={i} className="h-8 animate-pulse rounded-lg bg-white/[0.05]" />
          ))}
        </div>
      ) : rows.length === 0 ? (
        <div className="py-8 text-center text-xs text-slate-400">
          No standings data for this filter.
        </div>
      ) : (
        <div className="max-h-[460px] overflow-x-auto overflow-y-auto pr-0.5">
          <table className="w-full border-collapse text-left text-[11px]">
            <thead className="sticky top-0 bg-[#080f1e]">
              <tr className="border-b border-white/10 font-mono text-[9px] uppercase tracking-wider text-slate-400">
                <th className="py-1.5 pr-1 font-medium">#</th>
                <th className="py-1.5 pr-1 font-medium">Team</th>
                <th className="px-1 py-1.5 text-right font-medium">P</th>
                <th className="px-1 py-1.5 text-right font-medium">W</th>
                <th className="px-1 py-1.5 text-right font-medium">L</th>
                <th className="px-1 py-1.5 text-right font-medium">NRR*</th>
                <th className="py-1.5 pl-1 text-right font-medium">
                  {isInternationalFormat ? "RTG" : "PTS"}
                </th>
                <th className="py-1.5 pl-1.5 text-right font-medium" aria-label="Compare 1v1">
                  VS
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/[0.06]">
              {rows.map((r) => {
                const isA = r.team === teamA;
                const isB = r.team === teamB;
                return (
                  <tr
                    key={r.team}
                    className={cn(
                      "transition",
                      isA
                        ? "bg-emerald-500/18"
                        : isB
                          ? "bg-amber-500/16"
                          : "hover:bg-white/[0.05]"
                    )}
                  >
                    <td className="py-2 pr-1 font-mono text-slate-400 tabular">{r.rank}</td>
                    <td className="py-2 pr-1">
                      <button
                        onClick={() => onSelectTeamA(r.team)}
                        title={`Set ${r.team} as primary graph team`}
                        className={cn(
                          "max-w-[116px] truncate text-left font-semibold transition",
                          isA ? "text-emerald-200" : isB ? "text-amber-200" : "text-white hover:text-emerald-200"
                        )}
                      >
                        {shortTeam(r.team)}
                      </button>
                    </td>
                    <td className="px-1 py-2 text-right font-mono text-slate-300 tabular">{r.played}</td>
                    <td className="px-1 py-2 text-right font-mono text-emerald-300 tabular">{r.won}</td>
                    <td className="px-1 py-2 text-right font-mono text-slate-400 tabular">{r.lost}</td>
                    <td
                      className={cn(
                        "px-1 py-2 text-right font-mono tabular",
                        r.nrrProxy >= 0 ? "text-cyan-300" : "text-rose-300"
                      )}
                    >
                      {r.nrrProxy >= 0 ? "+" : ""}
                      {r.nrrProxy.toFixed(2)}
                    </td>
                    <td className="py-2 pl-1 text-right font-mono font-bold text-white tabular">
                      {isInternationalFormat ? r.rating : r.points}
                    </td>
                    <td className="py-2 pl-1.5 text-right">
                      <button
                        onClick={() => onSelectTeamB(isB ? "" : r.team)}
                        disabled={isA}
                        title={isA ? "Already primary team" : isB ? "Remove from 1v1 comparison" : `Compare ${r.team} 1v1`}
                        className={cn(
                          "rounded px-1.5 py-0.5 font-mono text-[9px] font-bold transition disabled:opacity-25",
                          isB
                            ? "bg-amber-500/35 text-amber-100"
                            : "bg-white/[0.06] text-slate-400 hover:bg-amber-500/20 hover:text-amber-200"
                        )}
                      >
                        {isB ? "✓" : "vs"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      )}
    </aside>
  );
}
