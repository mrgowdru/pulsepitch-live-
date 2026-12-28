"use client";

import { useMemo } from "react";
import {
  CartesianGrid,
  Legend,
  Line,
  LineChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { TrendingUp } from "lucide-react";
import { cn } from "@/lib/format";

export type SeasonMetric = "rank" | "points" | "wins" | "nrrProxy";

export interface ProgressionPoint {
  matchNum: number;
  date: string;
  opponent: string;
  result: string;
  points: number;
  wins: number;
  rank: number;
  nrrProxy: number;
}

interface SeasonProgressionChartProps {
  league: string;
  year: string;
  teams: string[];
  teamA: string;
  teamB: string;
  onTeamAChange: (t: string) => void;
  onTeamBChange: (t: string) => void;
  metric: SeasonMetric;
  onMetricChange: (m: SeasonMetric) => void;
  progressions: Record<string, ProgressionPoint[]>;
  isInternationalFormat: boolean;
}

const COLOR_A = "#10b981"; // Emerald
const COLOR_B = "#f59e0b"; // Amber

const METRIC_OPTIONS: Array<{ id: SeasonMetric; label: string; color: string }> = [
  { id: "rank", label: "Standings Rank", color: "#a78bfa" },
  { id: "points", label: "Points", color: "#10b981" },
  { id: "wins", label: "Wins", color: "#06b6d4" },
  { id: "nrrProxy", label: "Net Run Rate*", color: "#f59e0b" },
];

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
    .replace("Gujarat Titans", "GT");
}

export function SeasonProgressionChart({
  league,
  year,
  teams,
  teamA,
  teamB,
  onTeamAChange,
  onTeamBChange,
  metric,
  onMetricChange,
  progressions,
  isInternationalFormat,
}: SeasonProgressionChartProps) {
  const chartData = useMemo(() => {
    const seqA = progressions[teamA] ?? [];
    const seqB = teamB ? progressions[teamB] ?? [] : [];
    const maxLen = Math.max(seqA.length, seqB.length);
    const rows: Array<Record<string, string | number | undefined>> = [];
    for (let i = 0; i < maxLen; i++) {
      const a = seqA[i];
      const b = seqB[i];
      rows.push({
        match: `M${i + 1}`,
        aVal: a ? a[metric] : undefined,
        bVal: b ? b[metric] : undefined,
        aDate: a?.date,
        aOpp: a?.opponent,
        aRes: a?.result,
        bDate: b?.date,
        bOpp: b?.opponent,
        bRes: b?.result,
      });
    }
    return rows;
  }, [progressions, teamA, teamB, metric]);

  const metricMeta = METRIC_OPTIONS.find((m) => m.id === metric)!;

  return (
    <div className="mt-4 rounded-2xl border border-white/12 bg-slate-950/55 p-4 sm:p-5">
      <div className="mb-3 flex flex-col gap-3 lg:flex-row lg:items-center lg:justify-between">
        <div className="flex items-center gap-2.5">
          <div className="flex h-8 w-8 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
            <TrendingUp className="h-4 w-4" />
          </div>
          <div>
            <h3 className="font-display text-sm font-bold text-white sm:text-base">
              {league} {year === "ALL" ? "All Years" : year} — Season {isInternationalFormat ? "Ranking" : "Standings"} &amp; 1v1 Comparison Graph
            </h3>
            <p className="font-mono text-[10px] text-slate-400">
              Compare 1 team or 1v1 across every match • *NRR proxy derived from real Cricsheet win/loss margins
            </p>
          </div>
        </div>

        {/* Team A & Team B 1v1 Pickers */}
        <div className="flex flex-wrap items-center gap-2">
          <div className="flex items-center gap-1.5 rounded-full border border-emerald-400/45 bg-emerald-500/10 px-2.5 py-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#10b981]" />
            <select
              value={teamA}
              onChange={(e) => onTeamAChange(e.target.value)}
              aria-label="Select primary team for season graph"
              className="max-w-[150px] bg-transparent font-mono text-xs font-semibold text-emerald-100 outline-none"
            >
              {teams.map((t) => (
                <option key={t} value={t} className="bg-[#0b1222] text-white">
                  {shortTeam(t)}
                </option>
              ))}
            </select>
          </div>

          <span className="font-mono text-[10px] font-bold text-slate-500">VS</span>

          <div className="flex items-center gap-1.5 rounded-full border border-amber-400/45 bg-amber-500/10 px-2.5 py-1">
            <span className="h-2.5 w-2.5 rounded-full bg-[#f59e0b]" />
            <select
              value={teamB}
              onChange={(e) => onTeamBChange(e.target.value)}
              aria-label="Select second team for 1v1 comparison"
              className="max-w-[150px] bg-transparent font-mono text-xs font-semibold text-amber-100 outline-none"
            >
              <option value="" className="bg-[#0b1222] text-slate-300">
                Single Team
              </option>
              {teams
                .filter((t) => t !== teamA)
                .map((t) => (
                  <option key={t} value={t} className="bg-[#0b1222] text-white">
                    {shortTeam(t)}
                  </option>
                ))}
            </select>
          </div>
        </div>
      </div>

      {/* Colored Metric Switcher */}
      <div className="mb-3 flex flex-wrap items-center gap-1.5">
        {METRIC_OPTIONS.map((opt) => {
          const active = metric === opt.id;
          return (
            <button
              key={opt.id}
              onClick={() => onMetricChange(opt.id)}
              className={cn(
                "inline-flex items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-wider transition",
                active
                  ? "border-white/35 bg-white/12 text-white shadow-sm"
                  : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
              )}
            >
              <span className="h-2 w-2 rounded-full" style={{ backgroundColor: opt.color }} />
              {opt.label}
            </button>
          );
        })}
      </div>

      {/* Full-Width Horizontal Chart */}
      {chartData.length === 0 ? (
        <div className="flex h-52 items-center justify-center text-xs text-slate-400">
          Select a league or international format above to view season progression.
        </div>
      ) : (
        <div className="h-[270px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart data={chartData} margin={{ top: 10, right: 20, left: 0, bottom: 4 }}>
              <CartesianGrid stroke="rgba(255,255,255,0.07)" strokeDasharray="3 3" />
              <XAxis
                dataKey="match"
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={{ stroke: "rgba(255,255,255,0.12)" }}
              />
              <YAxis
                stroke="#94a3b8"
                fontSize={11}
                tickLine={false}
                axisLine={false}
                reversed={metric === "rank"}
                allowDecimals={metric === "nrrProxy"}
                domain={metric === "rank" ? [1, "auto"] : ["auto", "auto"]}
                tickFormatter={(v) => (metric === "rank" ? `#${v}` : String(v))}
              />
              <Tooltip
                contentStyle={{
                  background: "rgba(7, 12, 24, 0.94)",
                  border: "1px solid rgba(255,255,255,0.18)",
                  borderRadius: "14px",
                  fontSize: "11px",
                  color: "#f8fafc",
                }}
                formatter={(value, name, props) => {
                  const isA = name === shortTeam(teamA);
                  const payload = props.payload as Record<string, string | number | undefined>;
                  const opp = isA ? payload.aOpp : payload.bOpp;
                  const date = isA ? payload.aDate : payload.bDate;
                  const valText =
                    metric === "rank"
                      ? `#${value}`
                      : metric === "nrrProxy"
                        ? `${Number(value) >= 0 ? "+" : ""}${Number(value).toFixed(3)}`
                        : String(value);
                  return [`${valText} (${date || ""} vs ${opp ? shortTeam(String(opp)) : "—"})`, String(name)];
                }}
                labelFormatter={(lbl) => `${metricMeta.label} • ${lbl}`}
              />
              <Legend wrapperStyle={{ fontSize: "11px", paddingTop: "6px" }} />
              <Line
                type="monotone"
                dataKey="aVal"
                name={shortTeam(teamA)}
                stroke={COLOR_A}
                strokeWidth={3}
                dot={{ r: 3.5, fill: COLOR_A, strokeWidth: 0 }}
                activeDot={{ r: 6, fill: COLOR_A, stroke: "#fff", strokeWidth: 1.5 }}
                connectNulls
              />
              {teamB && (
                <Line
                  type="monotone"
                  dataKey="bVal"
                  name={shortTeam(teamB)}
                  stroke={COLOR_B}
                  strokeWidth={3}
                  dot={{ r: 3.5, fill: COLOR_B, strokeWidth: 0 }}
                  activeDot={{ r: 6, fill: COLOR_B, stroke: "#fff", strokeWidth: 1.5 }}
                  connectNulls
                />
              )}
            </LineChart>
          </ResponsiveContainer>
        </div>
      )}
    </div>
  );
}
