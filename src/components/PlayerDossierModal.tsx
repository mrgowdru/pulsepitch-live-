"use client";

import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Bar,
  BarChart,
  CartesianGrid,
  ResponsiveContainer,
  Tooltip,
  XAxis,
  YAxis,
} from "recharts";
import { Activity, Loader2, X } from "lucide-react";
import type { AggregatedCricketPlayer, CricketStatBucket } from "@/app/api/players/cricket/route";
import type { FootballRosterPlayer } from "@/data/footballPlayers";
import { getJerseysForTeams, type JerseySkin } from "@/lib/jerseys";
import { PlayerHologram3D } from "./PlayerHologram3D";
import { cn } from "@/lib/format";

export type DossierTarget =
  | { sport: "cricket"; playerId: string; playerName: string; fallbackTeams?: string[] }
  | { sport: "football"; player: FootballRosterPlayer };

interface PlayerDossierModalProps {
  target: DossierTarget | null;
  onClose: () => void;
}

const MONTH_LABELS: Record<string, string> = {
  "2026-01": "Jan",
  "2026-02": "Feb",
  "2026-03": "Mar",
  "2026-04": "Apr",
  "2026-05": "May",
  "2026-06": "Jun",
  "2026-07": "Jul",
  "2026-08": "Aug",
  "2026-09": "Sep",
  "2026-10": "Oct",
  "2026-11": "Nov",
  "2026-12": "Dec",
};

const KNOWN_NUMBERS: Record<string, number> = {
  "virat kohli": 18,
  "v kohli": 18,
  "rohit sharma": 45,
  "rg sharma": 45,
  "ms dhoni": 7,
  "jasprit bumrah": 93,
  "jj bumrah": 93,
  "hardik pandya": 33,
  "suryakumar yadav": 63,
  "shubman gill": 77,
  "yashasvi jaiswal": 64,
  "rishabh pant": 17,
  "kl rahul": 1,
  "ravindra jadeja": 8,
  "pat cummins": 30,
  "mitchell starc": 56,
  "steve smith": 49,
  "travis head": 62,
  "glenn maxwell": 32,
  "joe root": 66,
  "ben stokes": 55,
  "jos buttler": 63,
  "babar azam": 56,
  "kane williamson": 22,
  "ab de villiers": 17,
  "chris gayle": 333,
  "smriti mandhana": 18,
  "harmanpreet kaur": 7,
};

function fmtOvers(balls: number): string {
  return `${Math.floor(balls / 6)}.${balls % 6}`;
}

export function PlayerDossierModal({ target, onClose }: PlayerDossierModalProps) {
  const [cricketData, setCricketData] = useState<AggregatedCricketPlayer | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [tab, setTab] = useState<"months" | "career" | "formats">("months");
  const [selectedMonth, setSelectedMonth] = useState<string>("2026-12");
  const [selectedJersey, setSelectedJersey] = useState<JerseySkin | null>(null);
  const [aiInsight, setAiInsight] = useState<string | null>(null);
  const [aiLoading, setAiLoading] = useState(false);

  useEffect(() => {
    if (!target) return;
    setTab("months");
    setAiInsight(null);
    setError(null);
    if (target.sport === "cricket") {
      setLoading(true);
      setCricketData(null);
      fetch(`/api/players/cricket?id=${encodeURIComponent(target.playerId)}`)
        .then((r) => r.json())
        .then((d: { ok?: boolean; player?: AggregatedCricketPlayer; error?: string }) => {
          if (d.ok && d.player) {
            setCricketData(d.player);
            const activeMonths = Object.keys(d.player.months).sort();
            setSelectedMonth(activeMonths.includes("2026-12") ? "2026-12" : activeMonths[activeMonths.length - 1] || "2026-12");
            const jerseys = getJerseysForTeams(d.player.teams);
            setSelectedJersey(jerseys[0]);
          } else {
            setError(d.error || "Player stats not found in Cricsheet index.");
            const fallbackJerseys = getJerseysForTeams(target.fallbackTeams || ["India"]);
            setSelectedJersey(fallbackJerseys[0]);
          }
        })
        .catch(() => setError("Failed to fetch player record."))
        .finally(() => setLoading(false));
    } else {
      setLoading(false);
      setSelectedMonth("2026-12");
      const jerseys = getJerseysForTeams(target.player.teams);
      setSelectedJersey(jerseys[0]);
    }
  }, [target]);

  const teams = useMemo(() => {
    if (!target) return [];
    if (target.sport === "football") return target.player.teams;
    return cricketData?.teams ?? target.fallbackTeams ?? ["India"];
  }, [target, cricketData]);

  const availableJerseys = useMemo(() => getJerseysForTeams(teams), [teams]);
  const activeJersey = selectedJersey && availableJerseys.some((j) => j.id === selectedJersey.id)
    ? selectedJersey
    : availableJerseys[0];

  const playerName =
    target?.sport === "football"
      ? target.player.name
      : cricketData?.name ?? target?.playerName ?? "";

  const squadNumber =
    target?.sport === "football"
      ? target.player.number
      : KNOWN_NUMBERS[playerName.toLowerCase()] ?? KNOWN_NUMBERS[cricketData?.rawName.toLowerCase() || ""] ?? 18;

  const monthlyChartRows = useMemo(() => {
    const keys = Object.keys(MONTH_LABELS);
    if (target?.sport === "football") {
      return keys.map((mk) => ({
        monthKey: mk,
        label: MONTH_LABELS[mk],
        primary: target.player.months[mk]?.g ?? 0,
        secondary: target.player.months[mk]?.a ?? 0,
      }));
    }
    return keys.map((mk) => ({
      monthKey: mk,
      label: MONTH_LABELS[mk],
      primary: cricketData?.months[mk]?.r ?? 0,
      secondary: cricketData?.months[mk]?.w ?? 0,
    }));
  }, [target, cricketData]);

  const activeCricketMonth: CricketStatBucket | null =
    target?.sport === "cricket" && cricketData ? cricketData.months[selectedMonth] ?? null : null;

  const fetchAiScout = async (signal?: AbortSignal) => {
    if (!target) return;
    const reportKey = `${target.sport}:${target.sport === "cricket" ? target.playerId : target.player.id}:${selectedMonth}`;
    try {
      const rawCache = window.sessionStorage.getItem("pp_session_ai_reports");
      const cache: Record<string, string> = rawCache ? JSON.parse(rawCache) : {};
      if (cache[reportKey] && !signal) {
        setAiInsight(cache[reportKey]);
        return;
      }
    } catch {}

    setAiLoading(true);
    try {
      let userKey = "";
      try {
        userKey = window.sessionStorage.getItem("pp_user_ai_key") || "";
      } catch {}
      const summary =
        target.sport === "cricket" && cricketData
          ? `Career: ${cricketData.career.r} runs, Avg ${cricketData.career.avg}, SR ${cricketData.career.sr}, ${cricketData.career.w} wkts. 2026: ${cricketData.year2026.r} runs, ${cricketData.year2026.f6} 6s, ${cricketData.year2026.f4} 4s. ${selectedMonth}: ${activeCricketMonth ? `${activeCricketMonth.r} runs (${activeCricketMonth.b}b), Avg ${activeCricketMonth.avg}, SR ${activeCricketMonth.sr}, 6s:${activeCricketMonth.f6}, 4s:${activeCricketMonth.f4}, 1s:${activeCricketMonth.s1}, 2s:${activeCricketMonth.s2}, dots:${activeCricketMonth.dots}` : "No matches played"}.`
          : target.sport === "football"
            ? `Career: ${target.player.career.g} goals, ${target.player.career.a} assists in ${target.player.career.m} apps. 2026: ${target.player.year2026.g}G ${target.player.year2026.a}A.`
            : "";
      const res = await fetch("/api/players/ai-stats", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          ...(userKey ? { "x-user-ai-key": userKey } : {}),
        },
        body: JSON.stringify({
          name: playerName,
          sport: target.sport,
          teams,
          statsSummary: summary,
          monthLabel: `${MONTH_LABELS[selectedMonth] || selectedMonth} 2026`,
        }),
        signal,
      });
      const d = (await res.json()) as { insight?: string };
      const text = d.insight || "No scouting report available.";
      setAiInsight(text);
      try {
        const rawCache = window.sessionStorage.getItem("pp_session_ai_reports");
        const cache: Record<string, string> = rawCache ? JSON.parse(rawCache) : {};
        cache[reportKey] = text;
        window.sessionStorage.setItem("pp_session_ai_reports", JSON.stringify(cache));
      } catch {}
    } catch (err) {
      if (err instanceof DOMException && err.name === "AbortError") return;
      setAiInsight("Scouting report temporarily unavailable. Verified stats on screen remain accurate.");
    } finally {
      setAiLoading(false);
    }
  };

  // Auto-fetch scouting summary in the background on player open (session-only; cleared on app exit)
  useEffect(() => {
    if (!target || loading || error) return;
    if (target.sport === "cricket" && !cricketData) return;
    const ac = new AbortController();
    fetchAiScout(ac.signal);
    return () => ac.abort();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [target, cricketData, selectedMonth, loading, error]);

  return (
    <AnimatePresence>
      {target && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[95] flex items-center justify-center bg-[#02050c]/88 p-2 backdrop-blur-xl sm:p-4"
        >
          <motion.div
            role="dialog"
            aria-label={`${playerName} full player dossier`}
            initial={{ opacity: 0, scale: 0.96, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            className="liquid-glass-modal flex h-[94vh] w-full max-w-[1440px] flex-col overflow-hidden rounded-3xl border border-cyan-400/35 p-4 sm:p-5"
          >
            {/* Header Bar */}
            <div className="mb-3 flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <span className="rounded-full border border-emerald-400/40 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-bold uppercase text-emerald-200">
                    {target.sport === "cricket" ? cricketData?.role ?? "PLAYER" : target.player.position}
                  </span>
                  <span className="rounded-full border border-white/12 bg-white/[0.05] px-2.5 py-0.5 font-mono text-[10px] text-slate-300">
                    #{squadNumber} • {activeJersey.team}
                  </span>
                </div>
                <h2 className="mt-1 font-display text-xl font-extrabold text-white sm:text-2xl">
                  {playerName}
                </h2>
              </div>

              <div className="flex items-center gap-2">
                <button
                  onClick={() => fetchAiScout()}
                  disabled={aiLoading}
                  className="inline-flex items-center gap-1.5 rounded-full border border-cyan-400/45 bg-cyan-500/15 px-3.5 py-1.5 text-xs font-bold text-cyan-100 transition hover:bg-cyan-500/25 disabled:opacity-50"
                >
                  {aiLoading ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <Activity className="h-3.5 w-3.5" />}
                  Scouting Report
                </button>
                <button
                  onClick={onClose}
                  aria-label="Close player dossier"
                  className="flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/5 text-slate-200 hover:bg-white/12 hover:text-white"
                >
                  <X className="h-4.5 w-4.5" />
                </button>
              </div>
            </div>

            {/* Body Split: LEFT 1/4 = 3D Crossed-Arms Hologram + Jersey Picker | RIGHT 3/4 = Full Stats Sheet */}
            <div className="flex min-h-0 flex-1 flex-col gap-4 overflow-y-auto lg:grid lg:grid-cols-[1fr_3fr] lg:overflow-hidden">
              {/* LEFT 1/4 */}
              <div className="shrink-0 lg:h-full lg:min-h-0 lg:overflow-y-auto">
                <PlayerHologram3D
                  playerName={playerName}
                  squadNumber={squadNumber}
                  sport={target.sport}
                  jersey={activeJersey}
                  availableJerseys={availableJerseys}
                  onSelectJersey={setSelectedJersey}
                />
              </div>

              {/* RIGHT 3/4 */}
              <div className="min-w-0 space-y-4 overflow-y-auto pr-1">
                {loading ? (
                  <div className="flex h-64 items-center justify-center gap-2 text-sm text-slate-300">
                    <Loader2 className="h-5 w-5 animate-spin text-emerald-400" />
                    Loading exact ball-by-ball monthly records...
                  </div>
                ) : error ? (
                  <div className="rounded-2xl border border-amber-400/35 bg-amber-500/12 p-5 text-sm text-amber-100">
                    {error}
                  </div>
                ) : (
                  <>
                    {/* Performance Analyst Scouting Note (white-labeled, auto-wiped on exit) */}
                    {aiInsight && (
                      <div className="rounded-2xl border border-cyan-400/35 bg-cyan-500/10 p-3.5 text-xs leading-relaxed text-slate-200">
                        <div className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase text-cyan-200">
                          <Activity className="h-3.5 w-3.5" /> Performance Analyst
                        </div>
                        <div className="whitespace-pre-wrap">{aiInsight}</div>
                      </div>
                    )}

                    {/* Top Career + 2026 KPI Strip */}
                    {target.sport === "cricket" && cricketData && (
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-4 xl:grid-cols-6">
                        {[
                          { label: "Career Runs", val: cricketData.career.r.toLocaleString(), tone: "text-emerald-300" },
                          { label: "Career Avg", val: cricketData.career.avg.toFixed(2), tone: "text-white" },
                          { label: "Career SR", val: cricketData.career.sr.toFixed(1), tone: "text-cyan-300" },
                          { label: "100s / 50s", val: `${cricketData.career.f100} / ${cricketData.career.f50}`, tone: "text-amber-300" },
                          { label: "2026 Runs", val: cricketData.year2026.r.toLocaleString(), tone: "text-emerald-300" },
                          { label: "Career Wkts", val: String(cricketData.career.w), tone: "text-violet-300" },
                        ].map((kpi) => (
                          <div key={kpi.label} className="rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-center">
                            <div className={cn("font-mono text-lg font-extrabold tabular", kpi.tone)}>{kpi.val}</div>
                            <div className="font-mono text-[9px] uppercase tracking-wider text-slate-400">{kpi.label}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {target.sport === "football" && (
                      <div className="grid grid-cols-2 gap-2.5 sm:grid-cols-5">
                        {[
                          { label: "Career Apps", val: String(target.player.career.m), tone: "text-white" },
                          { label: "Career Goals", val: String(target.player.career.g), tone: "text-emerald-300" },
                          { label: "Career Assists", val: String(target.player.career.a), tone: "text-cyan-300" },
                          { label: "2026 G / A", val: `${target.player.year2026.g} / ${target.player.year2026.a}`, tone: "text-amber-300" },
                          { label: "Avg Rating", val: target.player.career.rating.toFixed(1), tone: "text-violet-300" },
                        ].map((kpi) => (
                          <div key={kpi.label} className="rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-center">
                            <div className={cn("font-mono text-lg font-extrabold tabular", kpi.tone)}>{kpi.val}</div>
                            <div className="font-mono text-[9px] uppercase tracking-wider text-slate-400">{kpi.label}</div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* Section Tabs */}
                    <div className="flex flex-wrap items-center gap-1.5">
                      {([
                        { id: "months", label: "All 12 Months (2026)" },
                        { id: "career", label: "Career & 2026 Totals" },
                        ...(target.sport === "cricket" ? [{ id: "formats", label: "Format Breakdown" }] : []),
                      ] as const).map((t) => (
                        <button
                          key={t.id}
                          onClick={() => setTab(t.id as "months" | "career" | "formats")}
                          className={cn(
                            "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
                            tab === t.id
                              ? "border-emerald-400/55 bg-emerald-500/20 text-emerald-100"
                              : "border-white/10 bg-white/[0.04] text-slate-300 hover:text-white"
                          )}
                        >
                          {t.label}
                        </button>
                      ))}
                    </div>

                    {/* TAB 1: ALL 12 MONTHS + SELECTED MONTH DETAIL */}
                    {tab === "months" && (
                      <div className="space-y-4">
                        {/* 12-Month Picker Pills */}
                        <div className="flex items-center gap-1.5 overflow-x-auto pb-1 no-scrollbar">
                          {Object.entries(MONTH_LABELS).map(([mk, lbl]) => {
                            const hasData =
                              target.sport === "football"
                                ? Boolean(target.player.months[mk])
                                : Boolean(cricketData?.months[mk]);
                            const active = selectedMonth === mk;
                            return (
                              <button
                                key={mk}
                                onClick={() => setSelectedMonth(mk)}
                                className={cn(
                                  "shrink-0 rounded-full border px-3 py-1 font-mono text-[11px] font-bold transition",
                                  active
                                    ? "border-cyan-400/65 bg-cyan-500/25 text-white"
                                    : hasData
                                      ? "border-white/15 bg-white/[0.05] text-slate-200 hover:border-emerald-400/40"
                                      : "border-white/5 bg-white/[0.02] text-slate-500"
                                )}
                              >
                                {lbl} 26
                              </button>
                            );
                          })}
                        </div>

                        {/* Exact Selected Month Detail Card (e.g. December 2026: 6s, 4s, Singles, Doubles, Dot Balls, Avg, SR!) */}
                        {target.sport === "cricket" && (
                          <div className="rounded-2xl border border-emerald-400/30 bg-slate-950/60 p-4">
                            <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
                              <h3 className="font-display text-sm font-bold text-white">
                                {MONTH_LABELS[selectedMonth]} 2026 — Exact Ball-by-Ball Performance
                              </h3>
                              <span className="font-mono text-[10px] text-emerald-300">
                                Source: Cricsheet Official Deliveries
                              </span>
                            </div>
                            {!activeCricketMonth ? (
                              <p className="py-4 text-center text-xs text-slate-400">
                                {playerName} had no recorded Cricsheet matches in {MONTH_LABELS[selectedMonth]} 2026. Pick another highlighted month above!
                              </p>
                            ) : (
                              <div className="space-y-3">
                                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                                  {[
                                    { l: "Matches / Inn", v: `${activeCricketMonth.m} / ${activeCricketMonth.inn}` },
                                    { l: "Runs (Balls)", v: `${activeCricketMonth.r} (${activeCricketMonth.b})` },
                                    { l: "Average", v: activeCricketMonth.avg.toFixed(2) },
                                    { l: "Strike Rate", v: activeCricketMonth.sr.toFixed(1) },
                                    { l: "High Score", v: `${activeCricketMonth.hs}${activeCricketMonth.hsNo ? "*" : ""}` },
                                    { l: "100s / 50s", v: `${activeCricketMonth.f100} / ${activeCricketMonth.f50}` },
                                  ].map((c) => (
                                    <div key={c.l} className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-center">
                                      <div className="font-mono text-sm font-bold text-white tabular">{c.v}</div>
                                      <div className="text-[9px] uppercase text-slate-400">{c.l}</div>
                                    </div>
                                  ))}
                                </div>

                                {/* Scoring Shot Breakdown: 6s, 4s, Singles, Doubles, Triples, Dot Balls */}
                                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                                  {[
                                    { l: "Sixes (6s)", v: activeCricketMonth.f6, cls: "border-emerald-400/35 bg-emerald-500/12 text-emerald-200" },
                                    { l: "Fours (4s)", v: activeCricketMonth.f4, cls: "border-cyan-400/35 bg-cyan-500/12 text-cyan-200" },
                                    { l: "Singles (1s)", v: activeCricketMonth.s1, cls: "border-sky-400/35 bg-sky-500/12 text-sky-200" },
                                    { l: "Doubles (2s)", v: activeCricketMonth.s2, cls: "border-violet-400/35 bg-violet-500/12 text-violet-200" },
                                    { l: "Triples (3s)", v: activeCricketMonth.s3, cls: "border-amber-400/35 bg-amber-500/12 text-amber-200" },
                                    { l: "Dot Balls (0s)", v: activeCricketMonth.dots, cls: "border-rose-400/35 bg-rose-500/12 text-rose-200" },
                                  ].map((c) => (
                                    <div key={c.l} className={cn("rounded-xl border p-2.5 text-center", c.cls)}>
                                      <div className="font-mono text-base font-extrabold tabular">{c.v}</div>
                                      <div className="text-[9px] font-semibold uppercase opacity-90">{c.l}</div>
                                    </div>
                                  ))}
                                </div>

                                {activeCricketMonth.bb > 0 && (
                                  <div className="flex flex-wrap items-center gap-3 rounded-xl border border-white/10 bg-white/[0.03] px-3 py-2 font-mono text-[11px] text-slate-200">
                                    <span className="text-violet-300 font-bold">Bowling:</span>
                                    <span>{activeCricketMonth.w} Wkts</span>
                                    <span>• {fmtOvers(activeCricketMonth.bb)} Ov</span>
                                    <span>• {activeCricketMonth.rc} Runs</span>
                                    <span>• Econ {activeCricketMonth.econ.toFixed(2)}</span>
                                    <span>• {activeCricketMonth.md} Maidens</span>
                                  </div>
                                )}
                              </div>
                            )}
                          </div>
                        )}

                        {target.sport === "football" && (() => {
                          const fm = target.player.months[selectedMonth];
                          return (
                            <div className="rounded-2xl border border-sky-400/30 bg-slate-950/60 p-4">
                              <h3 className="mb-3 font-display text-sm font-bold text-white">
                                {MONTH_LABELS[selectedMonth]} 2026 — Monthly Match Output
                              </h3>
                              {fm ? (
                                <div className="grid grid-cols-3 gap-2 sm:grid-cols-6">
                                  {[
                                    { l: "Matches", v: String(fm.m) },
                                    { l: "Goals", v: String(fm.g) },
                                    { l: "Assists", v: String(fm.a) },
                                    { l: "Shots", v: String(fm.sh) },
                                    { l: "Pass Acc", v: `${fm.passAcc}%` },
                                    { l: "Avg Rating", v: fm.rating.toFixed(1) },
                                  ].map((c) => (
                                    <div key={c.l} className="rounded-xl border border-white/10 bg-white/[0.04] p-2.5 text-center">
                                      <div className="font-mono text-base font-bold text-sky-200 tabular">{c.v}</div>
                                      <div className="text-[9px] uppercase text-slate-400">{c.l}</div>
                                    </div>
                                  ))}
                                </div>
                              ) : (
                                <p className="text-xs text-slate-400">No matches in {MONTH_LABELS[selectedMonth]} 2026.</p>
                              )}
                            </div>
                          );
                        })()}

                        {/* 12-Month Bar Chart */}
                        <div className="rounded-2xl border border-white/10 bg-slate-950/55 p-4">
                          <div className="mb-2 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                            2026 Monthly Trend ({target.sport === "cricket" ? "Runs Scored" : "Goals Scored"})
                          </div>
                          <div className="h-[210px] w-full">
                            <ResponsiveContainer width="100%" height="100%">
                              <BarChart data={monthlyChartRows}>
                                <CartesianGrid stroke="rgba(255,255,255,0.06)" strokeDasharray="3 3" />
                                <XAxis dataKey="label" stroke="#94a3b8" fontSize={11} />
                                <YAxis stroke="#94a3b8" fontSize={11} />
                                <Tooltip
                                  contentStyle={{
                                    background: "rgba(7,12,24,0.95)",
                                    border: "1px solid rgba(255,255,255,0.16)",
                                    borderRadius: "12px",
                                    fontSize: "11px",
                                  }}
                                />
                                <Bar
                                  dataKey="primary"
                                  name={target.sport === "cricket" ? "Runs" : "Goals"}
                                  fill="#10b981"
                                  radius={[6, 6, 0, 0]}
                                />
                              </BarChart>
                            </ResponsiveContainer>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* TAB 2: CAREER & 2026 FULL COMPARISON */}
                    {tab === "career" && target.sport === "cricket" && cricketData && (
                      <div className="grid gap-3 sm:grid-cols-2">
                        {[
                          { title: "2026 Full Year Total", b: cricketData.year2026, accent: "border-cyan-400/35" },
                          { title: "All-Time Career (Cricsheet Verified)", b: cricketData.career, accent: "border-emerald-400/35" },
                        ].map(({ title, b, accent }) => (
                          <div key={title} className={cn("rounded-2xl border bg-slate-950/60 p-4", accent)}>
                            <h3 className="mb-3 font-display text-sm font-bold text-white">{title}</h3>
                            <div className="grid grid-cols-2 gap-2 font-mono text-xs tabular">
                              {[
                                ["Matches", b.m],
                                ["Innings", b.inn],
                                ["Runs", b.r.toLocaleString()],
                                ["Balls Faced", b.b.toLocaleString()],
                                ["Average", b.avg.toFixed(2)],
                                ["Strike Rate", b.sr.toFixed(1)],
                                ["100s / 50s", `${b.f100} / ${b.f50}`],
                                ["High Score", `${b.hs}${b.hsNo ? "*" : ""}`],
                                ["Sixes (6s)", b.f6.toLocaleString()],
                                ["Fours (4s)", b.f4.toLocaleString()],
                                ["Singles (1s)", b.s1.toLocaleString()],
                                ["Doubles (2s)", b.s2.toLocaleString()],
                                ["Triples (3s)", b.s3.toLocaleString()],
                                ["Dot Balls (0s)", b.dots.toLocaleString()],
                                ["Wickets", b.w],
                                ["Economy", b.econ.toFixed(2)],
                              ].map(([k, v]) => (
                                <div key={String(k)} className="flex items-center justify-between rounded-lg bg-white/[0.04] px-2.5 py-1.5">
                                  <span className="text-[10px] text-slate-400">{k}</span>
                                  <span className="font-bold text-white">{v}</span>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}

                    {/* TAB 3: FORMAT BREAKDOWN (Cricket) */}
                    {tab === "formats" && target.sport === "cricket" && cricketData && (
                      <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
                        {Object.entries(cricketData.formats).map(([fmt, b]) => (
                          <div key={fmt} className="rounded-2xl border border-white/12 bg-slate-950/60 p-3.5">
                            <div className="mb-2 flex items-center justify-between">
                              <span className="rounded-full bg-amber-500/20 px-2.5 py-0.5 font-mono text-[10px] font-bold text-amber-200">{fmt}</span>
                              <span className="font-mono text-[10px] text-slate-400">{b.m} matches</span>
                            </div>
                            <div className="space-y-1 font-mono text-xs tabular">
                              <div className="flex justify-between"><span className="text-slate-400">Runs</span><span className="font-bold text-emerald-300">{b.r.toLocaleString()}</span></div>
                              <div className="flex justify-between"><span className="text-slate-400">Avg / SR</span><span className="text-white">{b.avg.toFixed(1)} / {b.sr.toFixed(1)}</span></div>
                              <div className="flex justify-between"><span className="text-slate-400">6s / 4s</span><span className="text-cyan-300">{b.f6} / {b.f4}</span></div>
                              <div className="flex justify-between"><span className="text-slate-400">1s / 2s / 0s</span><span className="text-slate-200">{b.s1} / {b.s2} / {b.dots}</span></div>
                              {b.w > 0 && <div className="flex justify-between"><span className="text-slate-400">Wkts / Econ</span><span className="text-violet-300">{b.w} / {b.econ.toFixed(2)}</span></div>}
                            </div>
                          </div>
                        ))}
                      </div>
                    )}
                  </>
                )}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
