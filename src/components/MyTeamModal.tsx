"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Eye, Plus, Search, Trash2, Trophy, X } from "lucide-react";
import { FOOTBALL_STARS, type FootballRosterPlayer } from "@/data/footballPlayers";
import type { DossierTarget } from "./PlayerDossierModal";
import { cn } from "@/lib/format";

export interface SavedCricketPick {
  id: string;
  name: string;
  rawName: string;
  role: "BAT" | "AR" | "BOWL";
  teams: string[];
  careerRuns: number;
  careerWickets: number;
}

export interface SavedFootballPick {
  id: string;
  name: string;
  position: "GK" | "DEF" | "MID" | "FWD";
  teams: string[];
}

interface CricketPoolRow {
  id: string;
  name: string;
  rawName: string;
  gender: "men" | "women";
  role: "BAT" | "AR" | "BOWL";
  teams: string[];
  careerRuns: number;
  careerWickets: number;
  careerAvg: number;
  careerSR: number;
  year2026Runs: number;
  year2026Wickets: number;
}

interface MyTeamModalProps {
  open: boolean;
  onClose: () => void;
  cricketTeam: SavedCricketPick[];
  footballTeam: SavedFootballPick[];
  onCricketTeamChange: (next: SavedCricketPick[]) => void;
  onFootballTeamChange: (next: SavedFootballPick[]) => void;
  onOpenDossier: (target: DossierTarget) => void;
}

const CRICKET_LIMITS = { BAT: 5, AR: 2, BOWL: 4 };
const FOOTBALL_LIMITS = { GK: 1, DEF: 4, MID: 3, FWD: 3 };

export function MyTeamModal({
  open,
  onClose,
  cricketTeam,
  footballTeam,
  onCricketTeamChange,
  onFootballTeamChange,
  onOpenDossier,
}: MyTeamModalProps) {
  const [sportTab, setSportTab] = useState<"cricket" | "football">("cricket");
  const [q, setQ] = useState("");
  const [roleFilter, setRoleFilter] = useState<string>("ALL");
  const [cricketPool, setCricketPool] = useState<CricketPoolRow[]>([]);

  useEffect(() => {
    if (!open || sportTab !== "cricket") return;
    const params = new URLSearchParams({ q, role: roleFilter, limit: "36" });
    fetch(`/api/players/cricket?${params.toString()}`)
      .then((r) => r.json())
      .then((d: { ok?: boolean; players?: CricketPoolRow[] }) => {
        if (d.ok) setCricketPool(d.players ?? []);
      })
      .catch(() => {});
  }, [open, sportTab, q, roleFilter]);

  const countCricket = (r: "BAT" | "AR" | "BOWL") => cricketTeam.filter((p) => p.role === r).length;
  const countFootball = (r: "GK" | "DEF" | "MID" | "FWD") => footballTeam.filter((p) => p.position === r).length;

  const addCricketPlayer = (row: CricketPoolRow) => {
    if (cricketTeam.some((p) => p.id === row.id)) return;
    if (cricketTeam.length >= 11) return;
    if (countCricket(row.role) >= CRICKET_LIMITS[row.role]) return;
    onCricketTeamChange([
      ...cricketTeam,
      {
        id: row.id,
        name: row.name,
        rawName: row.rawName,
        role: row.role,
        teams: row.teams,
        careerRuns: row.careerRuns,
        careerWickets: row.careerWickets,
      },
    ]);
  };

  const addFootballPlayer = (fp: FootballRosterPlayer) => {
    if (footballTeam.some((p) => p.id === fp.id)) return;
    if (footballTeam.length >= 11) return;
    if (countFootball(fp.position) >= FOOTBALL_LIMITS[fp.position]) return;
    onFootballTeamChange([
      ...footballTeam,
      { id: fp.id, name: fp.name, position: fp.position, teams: fp.teams },
    ]);
  };

  const filteredFootball = FOOTBALL_STARS.filter((p) => {
    if (roleFilter !== "ALL" && p.position !== roleFilter) return false;
    if (!q.trim()) return true;
    return `${p.name} ${p.nationality} ${p.teams.join(" ")}`.toLowerCase().includes(q.toLowerCase());
  });

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[90] flex items-center justify-center bg-[#02050c]/85 p-2 backdrop-blur-xl sm:p-4"
        >
          <motion.div
            role="dialog"
            aria-label="My Team Dream XI Builder"
            initial={{ opacity: 0, scale: 0.95, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.95, y: 12 }}
            className="liquid-glass-modal flex h-[92vh] w-full max-w-6xl flex-col overflow-hidden rounded-3xl border border-emerald-400/35 p-4 sm:p-5"
          >
            {/* Header */}
            <div className="mb-3 flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <Trophy className="h-5 w-5 text-amber-300" />
                <div>
                  <h2 className="font-display text-lg font-bold text-white">My Team — Dream XI Builder</h2>
                  <p className="font-mono text-[10px] text-slate-400">
                    Separate Cricket &amp; Football XIs • Click any player for 3D Hologram, Jersey Switcher &amp; Monthly Stats
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex rounded-full border border-white/12 bg-slate-950/70 p-0.5">
                  <button
                    onClick={() => {
                      setSportTab("cricket");
                      setRoleFilter("ALL");
                      setQ("");
                    }}
                    className={cn(
                      "rounded-full px-3.5 py-1 text-xs font-bold transition",
                      sportTab === "cricket" ? "bg-emerald-500/30 text-emerald-100" : "text-slate-400 hover:text-white"
                    )}
                  >
                    🏏 Cricket XI ({cricketTeam.length}/11)
                  </button>
                  <button
                    onClick={() => {
                      setSportTab("football");
                      setRoleFilter("ALL");
                      setQ("");
                    }}
                    className={cn(
                      "rounded-full px-3.5 py-1 text-xs font-bold transition",
                      sportTab === "football" ? "bg-sky-500/30 text-sky-100" : "text-slate-400 hover:text-white"
                    )}
                  >
                    ⚽ Football XI ({footballTeam.length}/11)
                  </button>
                </div>
                <button
                  onClick={onClose}
                  aria-label="Close My Team"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-300 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              </div>
            </div>

            {/* Role Quota Pills */}
            <div className="mb-3 flex shrink-0 flex-wrap items-center gap-2 font-mono text-[11px]">
              {sportTab === "cricket" ? (
                <>
                  <span className="rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-0.5 text-emerald-200">
                    Batters: {countCricket("BAT")}/{CRICKET_LIMITS.BAT}
                  </span>
                  <span className="rounded-full border border-amber-400/35 bg-amber-500/12 px-2.5 py-0.5 text-amber-200">
                    All-Rounders: {countCricket("AR")}/{CRICKET_LIMITS.AR}
                  </span>
                  <span className="rounded-full border border-cyan-400/35 bg-cyan-500/12 px-2.5 py-0.5 text-cyan-200">
                    Bowlers: {countCricket("BOWL")}/{CRICKET_LIMITS.BOWL}
                  </span>
                </>
              ) : (
                <>
                  <span className="rounded-full border border-amber-400/35 bg-amber-500/12 px-2.5 py-0.5 text-amber-200">
                    GK: {countFootball("GK")}/{FOOTBALL_LIMITS.GK}
                  </span>
                  <span className="rounded-full border border-sky-400/35 bg-sky-500/12 px-2.5 py-0.5 text-sky-200">
                    DEF: {countFootball("DEF")}/{FOOTBALL_LIMITS.DEF}
                  </span>
                  <span className="rounded-full border border-violet-400/35 bg-violet-500/12 px-2.5 py-0.5 text-violet-200">
                    MID: {countFootball("MID")}/{FOOTBALL_LIMITS.MID}
                  </span>
                  <span className="rounded-full border border-emerald-400/35 bg-emerald-500/12 px-2.5 py-0.5 text-emerald-200">
                    FWD: {countFootball("FWD")}/{FOOTBALL_LIMITS.FWD}
                  </span>
                </>
              )}
            </div>

            {/* Body Split: Left = Your Selected XI | Right = Player Search Pool */}
            <div className="grid min-h-0 flex-1 gap-4 overflow-y-auto lg:grid-cols-[1fr_1.25fr] lg:overflow-hidden">
              {/* LEFT: Selected XI */}
              <div className="flex min-h-0 flex-col rounded-2xl border border-white/10 bg-slate-950/55 p-3">
                <h3 className="mb-2 font-display text-xs font-bold uppercase tracking-wider text-slate-300">
                  Your {sportTab === "cricket" ? "Cricket" : "Football"} XI ({sportTab === "cricket" ? cricketTeam.length : footballTeam.length}/11)
                </h3>
                <div className="flex-1 space-y-1.5 overflow-y-auto pr-1">
                  {sportTab === "cricket" ? (
                    cricketTeam.length === 0 ? (
                      <div className="rounded-xl border border-dashed border-white/12 p-6 text-center text-xs text-slate-400">
                        Pick up to 5 Batters, 2 All-Rounders &amp; 4 Bowlers from the player pool →
                      </div>
                    ) : (
                      cricketTeam.map((p) => (
                        <div key={p.id} className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
                          <button
                            onClick={() => onOpenDossier({ sport: "cricket", playerId: p.id, playerName: p.name, fallbackTeams: p.teams })}
                            className="min-w-0 flex-1 text-left"
                          >
                            <div className="flex items-center gap-1.5">
                              <span className="rounded bg-emerald-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-emerald-200">{p.role}</span>
                              <span className="truncate text-xs font-bold text-white hover:text-cyan-200">{p.name}</span>
                            </div>
                            <div className="truncate font-mono text-[10px] text-slate-400">
                              {p.careerRuns.toLocaleString()} runs • {p.careerWickets} wkts • Click for 3D stats
                            </div>
                          </button>
                          <div className="flex items-center gap-1">
                            <button
                              onClick={() => onOpenDossier({ sport: "cricket", playerId: p.id, playerName: p.name, fallbackTeams: p.teams })}
                              aria-label={`View ${p.name} 3D dossier`}
                              className="rounded-lg bg-cyan-500/15 p-1.5 text-cyan-300 hover:bg-cyan-500/25"
                            >
                              <Eye className="h-3.5 w-3.5" />
                            </button>
                            <button
                              onClick={() => onCricketTeamChange(cricketTeam.filter((x) => x.id !== p.id))}
                              aria-label={`Remove ${p.name}`}
                              className="rounded-lg bg-red-500/12 p-1.5 text-red-300 hover:bg-red-500/25"
                            >
                              <Trash2 className="h-3.5 w-3.5" />
                            </button>
                          </div>
                        </div>
                      ))
                    )
                  ) : footballTeam.length === 0 ? (
                    <div className="rounded-xl border border-dashed border-white/12 p-6 text-center text-xs text-slate-400">
                      Pick 1 GK, 4 DEF, 3 MID &amp; 3 FWD from the player pool →
                    </div>
                  ) : (
                    footballTeam.map((p) => (
                      <div key={p.id} className="flex items-center justify-between gap-2 rounded-xl border border-white/10 bg-white/[0.04] px-3 py-2">
                        <button
                          onClick={() => {
                            const full = FOOTBALL_STARS.find((f) => f.id === p.id);
                            if (full) onOpenDossier({ sport: "football", player: full });
                          }}
                          className="min-w-0 flex-1 text-left"
                        >
                          <div className="flex items-center gap-1.5">
                            <span className="rounded bg-sky-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-sky-200">{p.position}</span>
                            <span className="truncate text-xs font-bold text-white hover:text-cyan-200">{p.name}</span>
                          </div>
                          <div className="truncate font-mono text-[10px] text-slate-400">
                            {p.teams.slice(0, 2).join(" / ")} • Click for 3D stats
                          </div>
                        </button>
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => {
                              const full = FOOTBALL_STARS.find((f) => f.id === p.id);
                              if (full) onOpenDossier({ sport: "football", player: full });
                            }}
                            aria-label={`View ${p.name} 3D dossier`}
                            className="rounded-lg bg-cyan-500/15 p-1.5 text-cyan-300 hover:bg-cyan-500/25"
                          >
                            <Eye className="h-3.5 w-3.5" />
                          </button>
                          <button
                            onClick={() => onFootballTeamChange(footballTeam.filter((x) => x.id !== p.id))}
                            aria-label={`Remove ${p.name}`}
                            className="rounded-lg bg-red-500/12 p-1.5 text-red-300 hover:bg-red-500/25"
                          >
                            <Trash2 className="h-3.5 w-3.5" />
                          </button>
                        </div>
                      </div>
                    ))
                  )}
                </div>
              </div>

              {/* RIGHT: Searchable Player Pool */}
              <div className="flex min-h-0 flex-col rounded-2xl border border-white/10 bg-slate-950/55 p-3">
                <div className="mb-2.5 flex flex-wrap items-center gap-2">
                  <div className="relative flex-1">
                    <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="search"
                      value={q}
                      onChange={(e) => setQ(e.target.value)}
                      placeholder={sportTab === "cricket" ? "Search Kohli, Rohit, Bumrah, Cummins, Root..." : "Search Messi, Ronaldo, Mbappé, Haaland, Chhetri..."}
                      className="w-full rounded-full border border-white/12 bg-slate-900/80 py-1.5 pl-8 pr-3 text-xs text-white placeholder-slate-500 outline-none focus:border-emerald-400/60"
                    />
                  </div>
                  <div className="flex gap-1">
                    {(sportTab === "cricket" ? ["ALL", "BAT", "AR", "BOWL"] : ["ALL", "GK", "DEF", "MID", "FWD"]).map((r) => (
                      <button
                        key={r}
                        onClick={() => setRoleFilter(r)}
                        className={cn(
                          "rounded-full border px-2 py-1 font-mono text-[9px] font-bold",
                          roleFilter === r
                            ? "border-emerald-400/55 bg-emerald-500/20 text-emerald-100"
                            : "border-white/10 text-slate-400 hover:text-white"
                        )}
                      >
                        {r}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="flex-1 space-y-1.5 overflow-y-auto pr-1">
                  {sportTab === "cricket"
                    ? cricketPool.map((row) => {
                        const already = cricketTeam.some((p) => p.id === row.id);
                        const full = countCricket(row.role) >= CRICKET_LIMITS[row.role];
                        return (
                          <div key={row.id} className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2 transition hover:border-white/20">
                            <button
                              onClick={() => onOpenDossier({ sport: "cricket", playerId: row.id, playerName: row.name, fallbackTeams: row.teams })}
                              className="min-w-0 flex-1 text-left"
                            >
                              <div className="flex items-center gap-1.5">
                                <span className="rounded bg-white/10 px-1.5 py-0.5 font-mono text-[9px] font-bold text-amber-200">{row.role}</span>
                                <span className="truncate text-xs font-bold text-white hover:text-cyan-200">{row.name}</span>
                                {row.gender === "women" && (
                                  <span className="rounded bg-pink-500/20 px-1 py-0.5 font-mono text-[8px] font-bold text-pink-200">W</span>
                                )}
                              </div>
                              <div className="truncate font-mono text-[10px] text-slate-400">
                                {row.teams.slice(0, 2).join(" • ")} | {row.careerRuns.toLocaleString()}R • SR {row.careerSR} • {row.careerWickets}W
                              </div>
                            </button>
                            <button
                              disabled={already || full}
                              onClick={() => addCricketPlayer(row)}
                              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-emerald-500/20 px-2.5 py-1 font-mono text-[10px] font-bold text-emerald-200 transition hover:bg-emerald-500/35 disabled:opacity-35"
                            >
                              <Plus className="h-3 w-3" />
                              {already ? "Added" : full ? "Full" : "Add"}
                            </button>
                          </div>
                        );
                      })
                    : filteredFootball.map((fp) => {
                        const already = footballTeam.some((p) => p.id === fp.id);
                        const full = countFootball(fp.position) >= FOOTBALL_LIMITS[fp.position];
                        return (
                          <div key={fp.id} className="flex items-center justify-between gap-2 rounded-xl border border-white/8 bg-white/[0.03] px-3 py-2 transition hover:border-white/20">
                            <button
                              onClick={() => onOpenDossier({ sport: "football", player: fp })}
                              className="min-w-0 flex-1 text-left"
                            >
                              <div className="flex items-center gap-1.5">
                                <span className="rounded bg-sky-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-sky-200">{fp.position}</span>
                                <span className="truncate text-xs font-bold text-white hover:text-cyan-200">{fp.name}</span>
                              </div>
                              <div className="truncate font-mono text-[10px] text-slate-400">
                                {fp.teams.slice(0, 3).join(" • ")} | {fp.career.g}G {fp.career.a}A
                              </div>
                            </button>
                            <button
                              disabled={already || full}
                              onClick={() => addFootballPlayer(fp)}
                              className="inline-flex shrink-0 items-center gap-1 rounded-full bg-sky-500/20 px-2.5 py-1 font-mono text-[10px] font-bold text-sky-200 transition hover:bg-sky-500/35 disabled:opacity-35"
                            >
                              <Plus className="h-3 w-3" />
                              {already ? "Added" : full ? "Full" : "Add"}
                            </button>
                          </div>
                        );
                      })}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
