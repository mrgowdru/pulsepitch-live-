"use client";

import {
  Area,
  AreaChart,
  Bar,
  BarChart,
  CartesianGrid,
  Cell,
  Line,
  LineChart,
  ReferenceLine,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity, BarChart3, Target, TrendingUp } from "lucide-react";
import type { Match } from "@/types/sports";

interface AnalyticsPanelProps {
  match: Match;
}

const tooltipStyle = {
  backgroundColor: "rgba(9, 14, 28, 0.92)",
  border: "1px solid rgba(255,255,255,0.16)",
  borderRadius: "12px",
  color: "#f8fafc",
  fontSize: "12px",
  backdropFilter: "blur(12px)",
};

export function AnalyticsPanel({ match }: AnalyticsPanelProps) {
  const isLive = match.status === "LIVE";
  const isUpcoming = match.status === "UPCOMING";
  const isCompleted = match.status === "FT";

  // Issue #6: Do NOT display score-based analytics before play begins
  if (isUpcoming) {
    return (
      <section aria-label="Pre-Match Analytics Preview" className="liquid-glass rounded-3xl p-6 text-center">
        <BarChart3 className="mx-auto mb-2 h-6 w-6 text-cyan-400" />
        <h2 className="font-display text-lg font-bold text-white">Pre-Match Preview &amp; Analytics</h2>
        <p className="mx-auto mt-1 max-w-lg text-xs text-slate-300 sm:text-sm">
          Score-based charts ({match.sport === "cricket" ? "Manhattan, Worm, Phase Breakdown & Scoring Zones" : "xG Race, Attack Momentum & Shot Map"}) stay hidden until play begins.
        </p>
        <div className="mt-4 inline-flex flex-wrap items-center justify-center gap-2 font-mono text-[11px]">
          <span className="rounded-full border border-cyan-400/35 bg-cyan-500/12 px-3 py-1 text-cyan-200">
            Status: UPCOMING
          </span>
          <span className="rounded-full border border-white/12 bg-white/[0.04] px-3 py-1 text-slate-300">
            Venue: {match.meta.venue}
          </span>
          {match.h2h.played > 0 && (
            <span className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-3 py-1 text-emerald-200">
              H2H: {match.teamA.code} {match.h2h.teamAWins}–{match.h2h.teamBWins} {match.teamB.code}
            </span>
          )}
        </div>
      </section>
    );
  }

  if (match.sport === "cricket" && match.cricket) {
    const innA = match.cricket.innings[0];
    const innB = match.cricket.innings[1];
    if (!innA) return null;
    const wormData = (innB ? innB.overByOver : innA.overByOver).map((entry) => {
      const matchA = innA.overByOver.find((o) => o.over === entry.over);
      const matchB = innB?.overByOver.find((o) => o.over === entry.over);
      return {
        over: `${entry.over}`,
        [innA.teamCode]: matchA?.cumulative ?? null,
        ...(innB ? { [innB.teamCode]: matchB?.cumulative ?? null } : {}),
      };
    });

    return (
      <section aria-label="Match Analytics Graphs" className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div className="flex items-center gap-2">
            <BarChart3 className="h-5 w-5 text-emerald-400" />
            <h2 className="font-display text-xl font-bold tracking-tight text-white">
              {isCompleted ? "Match Recap Analytics" : "Match Analytics"}
            </h2>
          </div>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest ${
              isLive
                ? "border-red-400/45 bg-red-500/15 text-red-300"
                : "border-white/15 bg-white/[0.06] text-slate-300"
            }`}
          >
            {isLive ? "LIVE TELEMETRY" : "FINAL ARCHIVE SNAPSHOT • FROZEN"}
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Manhattan Runs Per Over */}
          <div className="liquid-glass rounded-3xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-white">Manhattan — Runs Per Over</h3>
              <span className="font-mono text-[11px] text-emerald-300">{innA.teamCode} • Red = WKT • Cyan = 12+</span>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={innA.overByOver} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="over" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} cursor={{ fill: "rgba(255,255,255,0.05)" }} />
                  <Bar dataKey="runs" radius={[6, 6, 0, 0]} name="Runs">
                    {innA.overByOver.map((entry, idx) => (
                      <Cell
                        key={idx}
                        fill={entry.wickets > 0 ? "#ef4444" : entry.runs >= 12 ? "#06b6d4" : "#10b981"}
                      />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Worm Progression */}
          <div className="liquid-glass rounded-3xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-white">Cumulative Worm Progression</h3>
              <div className="flex items-center gap-3 font-mono text-[11px]">
                <span className="flex items-center gap-1 text-emerald-300">
                  <span className="h-2 w-2 rounded-full bg-emerald-400" /> {innA.teamCode}
                </span>
                {innB && (
                  <span className="flex items-center gap-1 text-cyan-300">
                    <span className="h-2 w-2 rounded-full bg-cyan-400" /> {innB.teamCode}
                  </span>
                )}
              </div>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={wormData} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="over" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="monotone" dataKey={innA.teamCode} stroke="#10b981" strokeWidth={2.8} dot={false} connectNulls />
                  {innB && (
                    <Line type="monotone" dataKey={innB.teamCode} stroke="#06b6d4" strokeWidth={2.2} strokeDasharray="5 4" dot={false} connectNulls />
                  )}
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Win Probability Timeline */}
          <div className="liquid-glass rounded-3xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="flex items-center gap-1.5 font-display text-sm font-bold text-white">
                <TrendingUp className="h-4 w-4 text-cyan-400" />
                {isCompleted ? "Historical Win Probability" : "Win Probability Timeline"}
              </h3>
              <span className="font-mono text-[11px] font-bold text-emerald-300 tabular">
                {isCompleted ? `Final: ${match.teamA.code} ${match.winProbA}%` : `${match.teamA.code} ${match.winProbA}%`}
              </span>
            </div>
            <div className="h-52 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart data={match.winProbTimeline} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
                  <defs>
                    <linearGradient id="winGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="5%" stopColor="#10b981" stopOpacity={0.45} />
                      <stop offset="95%" stopColor="#10b981" stopOpacity={0.02} />
                    </linearGradient>
                  </defs>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="label" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <YAxis domain={[0, 100]} stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <ReferenceLine y={50} stroke="rgba(255,255,255,0.2)" strokeDasharray="4 4" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Area type="monotone" dataKey="a" name={`${match.teamA.code} %`} stroke="#10b981" strokeWidth={2.5} fill="url(#winGrad)" />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Phase Comparison & Scoring Zones */}
          <div className="liquid-glass rounded-3xl p-4 sm:p-5 space-y-5">
            <div>
              <h3 className="mb-3 font-display text-sm font-bold text-white">Phase Comparison</h3>
              <div className="space-y-3">
                {innA.phases.map((p, i) => {
                  const other = innB?.phases[i];
                  const total = p.runs + (other?.runs ?? p.runs);
                  const pctA = total > 0 ? (p.runs / total) * 100 : 50;
                  return (
                    <div key={p.name}>
                      <div className="mb-1 flex justify-between font-mono text-[11px] tabular">
                        <span className="text-slate-300">{p.name} ({p.overs})</span>
                        <span>
                          <strong className="text-emerald-300">{innA.teamCode} {p.runs}/{p.wickets}</strong>
                          {other && (
                            <span className="text-slate-400"> • <span className="text-cyan-300">{innB.teamCode} {other.runs}/{other.wickets}</span></span>
                          )}
                        </span>
                      </div>
                      <div className="flex h-2 overflow-hidden rounded-full bg-white/10">
                        <div className="bg-emerald-400" style={{ width: `${pctA}%` }} />
                        {other && <div className="bg-cyan-400" style={{ width: `${100 - pctA}%` }} />}
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            <div className="border-t border-white/10 pt-3">
              <div className="mb-2 flex items-center justify-between">
                <span className="font-display text-xs font-bold text-white">Wagon Scoring Zones ({innA.teamCode})</span>
                <span className="font-mono text-[10px] text-slate-400">Run Distribution</span>
              </div>
              <div className="grid grid-cols-5 gap-1.5">
                {innA.scoringZones.map((z) => (
                  <div key={z.zone} className="rounded-xl border border-white/10 bg-white/[0.04] p-2 text-center">
                    <div className="font-mono text-sm font-bold text-emerald-300 tabular">{z.pct}%</div>
                    <div className="truncate text-[9px] text-slate-400">{z.zone}</div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>
    );
  }

  /* ==================== FOOTBALL ANALYTICS ==================== */
  if (match.sport === "football" && match.football) {
    const fb = match.football;
    return (
      <section aria-label="Football Analytics Graphs" className="space-y-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Activity className="h-5 w-5 text-cyan-400" />
            <h2 className="font-display text-xl font-bold tracking-tight text-white">
              {isCompleted ? "Full-Time Match Analytics" : "Match Analytics"}
            </h2>
          </div>
          <span
            className={`rounded-full border px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase tracking-widest ${
              isLive
                ? "border-red-400/45 bg-red-500/15 text-red-300"
                : "border-white/15 bg-white/[0.06] text-slate-300"
            }`}
          >
            {isLive ? "LIVE xG • MOMENTUM" : "FINAL ARCHIVE • FROZEN"}
          </span>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          {/* Match Momentum */}
          <div className="liquid-glass rounded-3xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-white">Attack Pressure Momentum</h3>
              <span className="font-mono text-[11px] text-slate-300">
                <span className="text-emerald-300">+{match.teamA.code}</span> / <span className="text-rose-300">-{match.teamB.code}</span>
              </span>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <BarChart data={fb.momentum} margin={{ top: 10, right: 8, left: -20, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="minute" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}'`} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <ReferenceLine y={0} stroke="rgba(255,255,255,0.25)" />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Bar dataKey="value" radius={[4, 4, 4, 4]} name="Pressure">
                    {fb.momentum.map((entry, idx) => (
                      <Cell key={idx} fill={entry.value >= 0 ? "#10b981" : "#f43f5e"} />
                    ))}
                  </Bar>
                </BarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Expected Goals (xG) Timeline */}
          <div className="liquid-glass rounded-3xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-white">Expected Goals (xG) Race</h3>
              <div className="font-mono text-[11px] tabular">
                <span className="text-emerald-300">{match.teamA.code} {fb.xgA.toFixed(2)}</span> •{" "}
                <span className="text-cyan-300">{match.teamB.code} {fb.xgB.toFixed(2)}</span>
              </div>
            </div>
            <div className="h-56 w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={fb.xgTimeline} margin={{ top: 10, right: 8, left: -16, bottom: 0 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
                  <XAxis dataKey="minute" stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} tickFormatter={(v) => `${v}'`} />
                  <YAxis stroke="#64748b" fontSize={11} tickLine={false} axisLine={false} />
                  <Tooltip contentStyle={tooltipStyle} />
                  <Line type="stepAfter" dataKey="a" name={`${match.teamA.code} xG`} stroke="#10b981" strokeWidth={2.8} dot={{ r: 3 }} />
                  <Line type="stepAfter" dataKey="b" name={`${match.teamB.code} xG`} stroke="#06b6d4" strokeWidth={2.4} dot={{ r: 3 }} />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* Dual-Bar Team Match Stats */}
          <div className="liquid-glass rounded-3xl p-4 sm:p-5">
            <h3 className="mb-3 font-display text-sm font-bold text-white">Team Stats Comparison</h3>
            <div className="space-y-3">
              {fb.stats.map((s) => {
                const total = s.a + s.b || 1;
                const pctA = (s.a / total) * 100;
                return (
                  <div key={s.label}>
                    <div className="mb-1 flex items-center justify-between font-mono text-xs tabular">
                      <span className="font-bold text-emerald-300">{s.a}{s.unit ?? ""}</span>
                      <span className="font-sans text-[11px] text-slate-300">{s.label}</span>
                      <span className="font-bold text-cyan-300">{s.b}{s.unit ?? ""}</span>
                    </div>
                    <div className="flex h-2 gap-1 overflow-hidden rounded-full bg-white/10">
                      <div className="h-full rounded-l-full bg-gradient-to-r from-emerald-500 to-emerald-300" style={{ width: `${pctA}%` }} />
                      <div className="h-full rounded-r-full bg-gradient-to-r from-cyan-400 to-blue-500" style={{ width: `${100 - pctA}%` }} />
                    </div>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Shot Map Pitch */}
          <div className="liquid-glass rounded-3xl p-4 sm:p-5">
            <div className="mb-3 flex items-center justify-between">
              <h3 className="font-display text-sm font-bold text-white flex items-center gap-1.5">
                <Target className="h-4 w-4 text-emerald-400" /> Shot Map (Circle size = xG)
              </h3>
              <span className="font-mono text-[10px] text-slate-400">Green = Goal</span>
            </div>
            <div className="relative h-56 w-full overflow-hidden rounded-2xl border border-emerald-400/20 bg-gradient-to-r from-[#07261f] via-[#092e25] to-[#07261f]">
              <div className="pointer-events-none absolute inset-3 rounded-lg border border-white/15" />
              <div className="pointer-events-none absolute inset-y-3 left-1/2 w-px bg-white/15" />
              <div className="pointer-events-none absolute left-1/2 top-1/2 h-16 w-16 -translate-x-1/2 -translate-y-1/2 rounded-full border border-white/15" />
              <div className="pointer-events-none absolute inset-y-[24%] left-3 w-12 border-r border-y border-white/15" />
              <div className="pointer-events-none absolute inset-y-[24%] right-3 w-12 border-l border-y border-white/15" />

              {fb.shots.map((sh) => {
                const size = Math.max(12, Math.min(28, sh.xg * 44));
                return (
                  <div
                    key={sh.id}
                    style={{
                      left: `${sh.x}%`,
                      top: `${sh.y}%`,
                      width: `${size}px`,
                      height: `${size}px`,
                    }}
                    title={`${sh.minute}' ${sh.player} — ${sh.outcome} (${sh.xg.toFixed(2)} xG)`}
                    className={`absolute -translate-x-1/2 -translate-y-1/2 rounded-full border-2 shadow-lg transition hover:scale-125 ${
                      sh.outcome === "GOAL"
                        ? "border-white bg-emerald-400 shadow-[0_0_16px_#10b981]"
                        : sh.team === "A"
                          ? "border-emerald-300/80 bg-emerald-500/40"
                          : "border-cyan-300/80 bg-cyan-500/40"
                    }`}
                  />
                );
              })}
            </div>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="liquid-glass rounded-3xl p-6 text-center">
      <BarChart3 className="mx-auto mb-2 h-6 w-6 text-cyan-400" />
      <h2 className="font-display text-base font-bold text-white">Win Probability & Pre-Match Model</h2>
      <div className="mt-4 h-44 w-full">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={match.winProbTimeline}>
            <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.06)" vertical={false} />
            <XAxis dataKey="label" stroke="#64748b" fontSize={11} />
            <YAxis domain={[0, 100]} stroke="#64748b" fontSize={11} />
            <Tooltip contentStyle={tooltipStyle} />
            <Area type="monotone" dataKey="a" name={`${match.teamA.code} %`} stroke="#10b981" fill="rgba(16,185,129,0.22)" />
          </AreaChart>
        </ResponsiveContainer>
      </div>
    </section>
  );
}
