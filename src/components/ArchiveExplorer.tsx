"use client";

import { useCallback, useEffect, useState } from "react";
import { Calendar, ChevronLeft, ChevronRight, Database, Loader2, Search } from "lucide-react";
import type { Match } from "@/types/sports";
import type { CricsheetIndexItem } from "@/lib/cricsheetParser";
import { cn } from "@/lib/format";

interface ArchiveExplorerProps {
  onLoadMatch: (match: Match) => void;
}

const ARCHIVE_LEAGUES = ["ALL", "IPL", "BBL", "PSL", "WPL", "CPL", "SA20", "100", "T20I", "ODI", "TEST"];

function shiftIsoDate(iso: string, deltaDays: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + deltaDays);
  return d.toISOString().slice(0, 10);
}

export function ArchiveExplorer({ onLoadMatch }: ArchiveExplorerProps) {
  const [tab, setTab] = useState<"cricket" | "football">("cricket");

  // Cricket archive state
  const [q, setQ] = useState("");
  const [league, setLeague] = useState("ALL");
  const [year, setYear] = useState("ALL");
  const [gender, setGender] = useState<"all" | "men" | "women">("all");
  const [page, setPage] = useState(1);
  const [years, setYears] = useState<string[]>([]);
  const [items, setItems] = useState<CricsheetIndexItem[]>([]);
  const [totalIndexed, setTotalIndexed] = useState(0);
  const [totalMatched, setTotalMatched] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingList, setLoadingList] = useState(false);
  const [loadingMatchId, setLoadingMatchId] = useState<string | null>(null);
  const [cricError, setCricError] = useState<string | null>(null);

  // Football date picker state
  const todayIso = new Date().toISOString().slice(0, 10);
  const [fbDate, setFbDate] = useState(todayIso);
  const [fbMatches, setFbMatches] = useState<Match[]>([]);
  const [fbLoading, setFbLoading] = useState(false);

  const fetchCricketIndex = useCallback(async (nextPage: number) => {
    setLoadingList(true);
    setCricError(null);
    try {
      const params = new URLSearchParams({
        q,
        league,
        year,
        gender,
        page: String(nextPage),
        limit: "12",
      });
      const res = await fetch(`/api/archive/cricket?${params.toString()}`);
      const data = (await res.json()) as {
        ok?: boolean;
        totalIndexed?: number;
        totalMatched?: number;
        totalPages?: number;
        years?: string[];
        items?: CricsheetIndexItem[];
      };
      if (data.ok) {
        setItems(data.items ?? []);
        setTotalIndexed(data.totalIndexed ?? 0);
        setTotalMatched(data.totalMatched ?? 0);
        setTotalPages(data.totalPages ?? 1);
        if (data.years && data.years.length > 0) setYears(data.years);
      }
    } catch {
      setCricError("Could not reach archive API.");
    } finally {
      setLoadingList(false);
    }
  }, [q, league, year, gender]);

  useEffect(() => {
    if (tab !== "cricket") return;
    const t = setTimeout(() => fetchCricketIndex(page), 180);
    return () => clearTimeout(t);
  }, [tab, page, fetchCricketIndex]);

  const openCricketMatch = async (id: string) => {
    setLoadingMatchId(id);
    setCricError(null);
    try {
      const res = await fetch(`/api/archive/cricket/match?id=${encodeURIComponent(id)}`);
      const data = (await res.json()) as { ok?: boolean; match?: Match; error?: string };
      if (data.ok && data.match) {
        onLoadMatch(data.match);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setCricError(data.error || "Failed to load scorecard.");
      }
    } catch {
      setCricError("Network error while loading scorecard.");
    } finally {
      setLoadingMatchId(null);
    }
  };

  const fetchFootballByDate = useCallback(async (dateIso: string) => {
    setFbLoading(true);
    try {
      const yyyymmdd = dateIso.replace(/-/g, "");
      const res = await fetch(`/api/scores?date=${yyyymmdd}`);
      const data = (await res.json()) as { ok?: boolean; matches?: Match[] };
      if (data.ok) setFbMatches(data.matches ?? []);
    } catch {
      setFbMatches([]);
    } finally {
      setFbLoading(false);
    }
  }, []);

  useEffect(() => {
    if (tab === "football") {
      fetchFootballByDate(fbDate);
    }
  }, [tab, fbDate, fetchFootballByDate]);

  return (
    <section
      id="archive"
      aria-label="Historical Match Archive Explorer"
      className="liquid-glass rounded-3xl p-4 sm:p-6"
    >
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/15 text-amber-300">
            <Database className="h-4.5 w-4.5" />
          </div>
          <div>
            <h2 className="font-display text-lg font-bold text-white">Historical Match Archive</h2>
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              {totalIndexed > 0
                ? `${totalIndexed.toLocaleString()} Cricsheet Matches Indexed • ESPN Past Matchdays`
                : "All Past Cricsheet Cricket & ESPN Football Matchdays"}
            </p>
          </div>
        </div>

        <div className="flex items-center gap-1.5">
          <button
            onClick={() => setTab("cricket")}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
              tab === "cricket"
                ? "border-amber-400/55 bg-amber-500/20 text-amber-200"
                : "border-white/10 bg-white/[0.04] text-slate-300 hover:text-white"
            )}
          >
            🏏 Cricket Archive
          </button>
          <button
            onClick={() => setTab("football")}
            className={cn(
              "rounded-full border px-3.5 py-1.5 text-xs font-semibold transition",
              tab === "football"
                ? "border-sky-400/55 bg-sky-500/20 text-sky-200"
                : "border-white/10 bg-white/[0.04] text-slate-300 hover:text-white"
            )}
          >
            ⚽ Football by Date
          </button>
        </div>
      </div>

      {tab === "cricket" ? (
        <div className="space-y-4">
          {/* Controls */}
          <div className="flex flex-col gap-2.5 lg:flex-row lg:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(1);
                }}
                placeholder="Search any past match (e.g. India, Kohli, Wankhede, RCB, Final, Ashes)..."
                className="w-full rounded-full border border-white/12 bg-slate-950/60 py-2 pl-9 pr-4 text-xs text-white placeholder-slate-400 outline-none focus:border-amber-400/60 sm:text-sm"
              />
            </div>

            <div className="flex shrink-0 items-center rounded-full border border-white/12 bg-slate-950/70 p-0.5" role="group" aria-label="Filter archive by Men's or Women's">
              {([
                { id: "all", label: "All" },
                { id: "men", label: "Men's" },
                { id: "women", label: "Women's" },
              ] as const).map((g) => (
                <button
                  key={g.id}
                  onClick={() => {
                    setGender(g.id);
                    setPage(1);
                  }}
                  className={cn(
                    "rounded-full px-3 py-1 text-xs font-semibold transition",
                    gender === g.id
                      ? g.id === "women"
                        ? "bg-pink-500/30 text-pink-100"
                        : "bg-amber-500/28 text-amber-100"
                      : "text-slate-400 hover:text-white"
                  )}
                >
                  {g.label}
                </button>
              ))}
            </div>

            <select
              value={year}
              onChange={(e) => {
                setYear(e.target.value);
                setPage(1);
              }}
              aria-label="Filter archive by year"
              className="rounded-full border border-white/12 bg-slate-950/70 px-3.5 py-2 font-mono text-xs text-white outline-none focus:border-amber-400/60"
            >
              <option value="ALL">All Years</option>
              {years.map((y) => (
                <option key={y} value={y}>
                  {y}
                </option>
              ))}
            </select>
          </div>

          {/* League Pills */}
          <div className="flex items-center gap-1.5 overflow-x-auto no-scrollbar">
            {ARCHIVE_LEAGUES.map((l) => (
              <button
                key={l}
                onClick={() => {
                  setLeague(l);
                  setPage(1);
                }}
                className={cn(
                  "shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider transition",
                  league === l
                    ? "border-amber-400/55 bg-amber-500/20 text-amber-200"
                    : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
                )}
              >
                {l}
              </button>
            ))}
            <span className="ml-auto shrink-0 font-mono text-[10px] text-slate-400 tabular">
              {totalMatched.toLocaleString()} matches
            </span>
          </div>

          {cricError && (
            <div className="rounded-xl border border-red-400/35 bg-red-500/15 px-3 py-2 text-xs text-red-200">
              {cricError}
            </div>
          )}

          {/* Match Grid */}
          {loadingList ? (
            <div className="flex items-center justify-center gap-2 py-10 text-xs text-slate-300">
              <Loader2 className="h-4 w-4 animate-spin text-amber-300" />
              Searching Cricsheet archive...
            </div>
          ) : items.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-8 text-center text-sm text-slate-400">
              No past cricket matches matched your search.
            </div>
          ) : (
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {items.map((item) => {
                const isBusy = loadingMatchId === item.id;
                return (
                  <button
                    key={item.id}
                    onClick={() => openCricketMatch(item.id)}
                    disabled={isBusy}
                    className="group flex flex-col justify-between gap-2 rounded-2xl border border-white/10 bg-slate-950/45 p-3.5 text-left transition hover:border-amber-400/45 hover:bg-white/[0.05] disabled:opacity-60"
                  >
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-1.5">
                        <span className="rounded-full border border-amber-400/30 bg-amber-500/12 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-amber-200">
                          {item.leagueShort}
                        </span>
                        {item.gender === "women" && (
                          <span className="rounded-full border border-pink-400/35 bg-pink-500/15 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-pink-200">
                            W
                          </span>
                        )}
                      </div>
                      <span className="font-mono text-[10px] text-slate-400 tabular">{item.date}</span>
                    </div>
                    <div>
                      <div className="text-sm font-bold text-white group-hover:text-amber-200 transition">
                        {item.teamA} vs {item.teamB}
                      </div>
                      <div className="mt-0.5 truncate text-[11px] text-emerald-300">
                        {isBusy ? "Loading full scorecard..." : item.result}
                      </div>
                    </div>
                    <div className="flex items-center justify-between gap-2 border-t border-white/[0.06] pt-2 text-[10px] text-slate-400">
                      <span className="truncate">{item.venue || item.city || item.event}</span>
                      {isBusy ? (
                        <Loader2 className="h-3 w-3 shrink-0 animate-spin text-amber-300" />
                      ) : (
                        <span className="shrink-0 font-mono text-amber-300">Open →</span>
                      )}
                    </div>
                  </button>
                );
              })}
            </div>
          )}

          {/* Pagination */}
          {totalPages > 1 && (
            <div className="flex items-center justify-between pt-1">
              <button
                onClick={() => setPage((p) => Math.max(1, p - 1))}
                disabled={page <= 1}
                className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-xs text-slate-200 transition hover:bg-white/10 disabled:opacity-35"
              >
                <ChevronLeft className="h-3.5 w-3.5" /> Prev
              </button>
              <span className="font-mono text-xs text-slate-300 tabular">
                Page {page} of {totalPages.toLocaleString()}
              </span>
              <button
                onClick={() => setPage((p) => Math.min(totalPages, p + 1))}
                disabled={page >= totalPages}
                className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/5 px-3 py-1.5 text-xs text-slate-200 transition hover:bg-white/10 disabled:opacity-35"
              >
                Next <ChevronRight className="h-3.5 w-3.5" />
              </button>
            </div>
          )}
        </div>
      ) : (
        <div className="space-y-4">
          <div className="flex flex-wrap items-center justify-between gap-2.5">
            <div className="flex flex-wrap items-center gap-2">
              <button
                onClick={() => setFbDate((d) => shiftIsoDate(d, -1))}
                className="inline-flex h-9 items-center gap-1 rounded-full border border-white/12 bg-white/5 px-3 text-xs text-slate-200 hover:bg-white/10"
              >
                <ChevronLeft className="h-3.5 w-3.5" /> Prev Day
              </button>
              <div className="relative flex items-center rounded-full border border-sky-400/40 bg-slate-950/70 px-3 py-1.5">
                <Calendar className="mr-2 h-3.5 w-3.5 text-sky-400" />
                <input
                  type="date"
                  value={fbDate}
                  onChange={(e) => setFbDate(e.target.value)}
                  aria-label="Pick football matchday date"
                  className="bg-transparent font-mono text-xs text-white outline-none [color-scheme:dark]"
                />
              </div>
              <button
                onClick={() => setFbDate((d) => shiftIsoDate(d, 1))}
                className="inline-flex h-9 items-center gap-1 rounded-full border border-white/12 bg-white/5 px-3 text-xs text-slate-200 hover:bg-white/10"
              >
                Next Day <ChevronRight className="h-3.5 w-3.5" />
              </button>
              <button
                onClick={() => setFbDate(todayIso)}
                className="rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3 py-1.5 text-xs font-semibold text-emerald-200 hover:bg-emerald-500/20"
              >
                Today
              </button>
            </div>
            <span className="font-mono text-[11px] text-sky-300 tabular">
              {fbMatches.length} ESPN matches across 16 leagues
            </span>
          </div>

          {fbLoading ? (
            <div className="flex items-center justify-center gap-2 py-10 text-xs text-slate-300">
              <Loader2 className="h-4 w-4 animate-spin text-sky-400" />
              Fetching ESPN fixtures for {fbDate}...
            </div>
          ) : fbMatches.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-8 text-center text-sm text-slate-400">
              No scheduled matches found on {fbDate}. Try another matchday (e.g. a weekend!).
            </div>
          ) : (
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {fbMatches.map((m) => (
                <button
                  key={m.id}
                  onClick={() => {
                    onLoadMatch(m);
                    window.scrollTo({ top: 0, behavior: "smooth" });
                  }}
                  className="flex items-center justify-between gap-3 rounded-2xl border border-white/10 bg-slate-950/45 p-3.5 text-left transition hover:border-sky-400/45 hover:bg-white/[0.05]"
                >
                  <div className="min-w-0">
                    <div className="flex items-center gap-1.5 font-mono text-[10px] text-sky-300">
                      <span>{m.leagueShort}</span>
                      <span>•</span>
                      <span>{m.status}</span>
                    </div>
                    <div className="truncate text-sm font-bold text-white">
                      {m.teamA.shortName} vs {m.teamB.shortName}
                    </div>
                    <div className="truncate text-[11px] text-slate-400">{m.meta.venue}</div>
                  </div>
                  <div className="shrink-0 rounded-xl border border-white/10 bg-slate-900/80 px-2.5 py-1 font-mono text-sm font-bold text-emerald-300 tabular">
                    {m.status === "UPCOMING" ? "vs" : `${m.shortScoreA}–${m.shortScoreB}`}
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>
      )}
    </section>
  );
}
