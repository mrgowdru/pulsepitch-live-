"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Calendar,
  ChevronDown,
  ChevronLeft,
  ChevronRight,
  Database,
  Layers,
  List,
  Loader2,
  Plane,
  Search,
  Trophy,
  Zap,
} from "lucide-react";
import type { Match } from "@/types/sports";
import type { CricsheetIndexItem } from "@/lib/cricsheetParser";
import type { ArchiveViewMode, CricketSeriesSummary } from "@/lib/seriesGrouper";
import { getCachedData, setCachedData } from "@/lib/consentCache";
import { cn } from "@/lib/format";
import { LeaguePointsTable, type CricketStandingRow } from "./LeaguePointsTable";
import { SeasonProgressionChart, type ProgressionPoint, type SeasonMetric } from "./SeasonProgressionChart";

interface ArchiveExplorerProps {
  onLoadMatch: (match: Match) => void;
  viewMode: ArchiveViewMode;
  onViewModeChange: (mode: ArchiveViewMode) => void;
  externalQuery?: string | null;
  onClearExternalQuery?: () => void;
  perfCacheEnabled: boolean;
}

const ARCHIVE_LEAGUES = ["ALL", "T20I", "ODI", "TEST", "IPL", "BBL", "PSL", "WPL", "CPL", "SA20", "100"];

function shiftIsoDate(iso: string, deltaDays: number): string {
  const d = new Date(`${iso}T12:00:00Z`);
  d.setUTCDate(d.getUTCDate() + deltaDays);
  return d.toISOString().slice(0, 10);
}

interface ArchiveApiResponse {
  ok?: boolean;
  view?: ArchiveViewMode;
  totalIndexed?: number;
  totalSeriesIndexed?: number;
  totalMatched?: number;
  totalMatchesInSeries?: number;
  totalPages?: number;
  years?: string[];
  items?: CricsheetIndexItem[];
  series?: CricketSeriesSummary[];
}

function formatDateSpan(start: string, end: string): string {
  if (start === end) return start;
  return `${start} → ${end}`;
}

export function ArchiveExplorer({
  onLoadMatch,
  viewMode,
  onViewModeChange,
  externalQuery,
  onClearExternalQuery,
  perfCacheEnabled,
}: ArchiveExplorerProps) {
  const [tab, setTab] = useState<"cricket" | "football">("cricket");

  // Cricket archive state
  const [q, setQ] = useState("");
  const [league, setLeague] = useState("ALL");
  const [year, setYear] = useState("ALL");
  const [gender, setGender] = useState<"all" | "men" | "women">("all");
  const [seriesType, setSeriesType] = useState<"all" | "bilateral" | "tournament">("all");
  const [page, setPage] = useState(1);
  const [years, setYears] = useState<string[]>([]);
  const [items, setItems] = useState<CricsheetIndexItem[]>([]);
  const [seriesList, setSeriesList] = useState<CricketSeriesSummary[]>([]);
  const [expandedSeriesId, setExpandedSeriesId] = useState<string | null>(null);
  const [totalIndexed, setTotalIndexed] = useState(0);
  const [totalSeriesIndexed, setTotalSeriesIndexed] = useState(0);
  const [totalMatched, setTotalMatched] = useState(0);
  const [totalMatchesInSeries, setTotalMatchesInSeries] = useState(0);
  const [totalPages, setTotalPages] = useState(1);
  const [loadingList, setLoadingList] = useState(false);
  const [servedFromCache, setServedFromCache] = useState(false);
  const [loadingMatchId, setLoadingMatchId] = useState<string | null>(null);
  const [slowLoadHint, setSlowLoadHint] = useState(false);
  const [cricError, setCricError] = useState<string | null>(null);
  const slowTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Season Points Table / ICC Format Rankings + 1v1 Comparison Graph state
  const standingsLeague = league === "ALL" ? (seriesType === "bilateral" ? "T20I" : "IPL") : league;
  const [standingsYear, setStandingsYear] = useState<string>("");
  const [standingsYears, setStandingsYears] = useState<string[]>([]);
  const [standingsRows, setStandingsRows] = useState<CricketStandingRow[]>([]);
  const [standingsIsIntl, setStandingsIsIntl] = useState(false);
  const [standingsTotalMatches, setStandingsTotalMatches] = useState(0);
  const [standingsLoading, setStandingsLoading] = useState(false);
  const [progressions, setProgressions] = useState<Record<string, ProgressionPoint[]>>({});
  const [graphTeamA, setGraphTeamA] = useState("");
  const [graphTeamB, setGraphTeamB] = useState("");
  const [graphMetric, setGraphMetric] = useState<SeasonMetric>("points");

  // Football date picker state
  const todayIso = new Date().toISOString().slice(0, 10);
  const [fbDate, setFbDate] = useState(todayIso);
  const [fbMatches, setFbMatches] = useState<Match[]>([]);
  const [fbLoading, setFbLoading] = useState(false);

  // Sync external series search query (e.g. clicking Series badge on HeroScoreboard)
  useEffect(() => {
    if (!externalQuery) return;
    setTab("cricket");
    onViewModeChange("series");
    setQ(externalQuery);
    setLeague("ALL");
    setYear("ALL");
    setSeriesType("all");
    setPage(1);
    onClearExternalQuery?.();
  }, [externalQuery, onClearExternalQuery, onViewModeChange]);

  const applyArchiveData = useCallback((data: ArchiveApiResponse, fromCache: boolean) => {
    if (!data.ok) return;
    setServedFromCache(fromCache);
    setItems(data.items ?? []);
    const nextSeries = data.series ?? [];
    setSeriesList(nextSeries);
    if (nextSeries.length > 0) {
      setExpandedSeriesId((curr) => (curr && nextSeries.some((s) => s.id === curr) ? curr : nextSeries[0].id));
    }
    setTotalIndexed(data.totalIndexed ?? 0);
    if (typeof data.totalSeriesIndexed === "number") setTotalSeriesIndexed(data.totalSeriesIndexed);
    setTotalMatched(data.totalMatched ?? 0);
    setTotalMatchesInSeries(data.totalMatchesInSeries ?? data.totalMatched ?? 0);
    setTotalPages(data.totalPages ?? 1);
    if (data.years && data.years.length > 0) setYears(data.years);
  }, []);

  // Keep standings year synced when user picks a specific year in the top dropdown; reset when league changes
  useEffect(() => {
    setStandingsYear(year !== "ALL" ? year : "");
  }, [year, standingsLeague]);

  const [standingsRetry, setStandingsRetry] = useState(0);
  const [archiveRetry, setArchiveRetry] = useState(0);
  const [standingsError, setStandingsError] = useState<string | null>(null);

  const fetchCricketIndex = useCallback(
    async (nextPage: number, attempt = 0) => {
      const limit = viewMode === "series" ? "9" : "12";
      const params = new URLSearchParams({
        view: viewMode,
        seriesType,
        q,
        league,
        year,
        gender,
        page: String(nextPage),
        limit,
      });
      const cacheKey = `archive:${params.toString()}`;
      const cached = getCachedData<ArchiveApiResponse>(cacheKey);
      if (cached && cached.ok && (cached.totalIndexed ?? 0) > 0) {
        applyArchiveData(cached, true);
        setLoadingList(false);
        setCricError(null);
        return;
      }

      setLoadingList(true);
      setServedFromCache(false);
      setCricError(null);
      try {
        const res = await fetch(`/api/archive/cricket?${params.toString()}`, { cache: "no-store" });
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        const data = (await res.json()) as ArchiveApiResponse;
        if (data.ok) {
          applyArchiveData(data, res.headers.get("X-PulsePitch-Cache") === "HIT");
          if ((data.totalIndexed ?? 0) > 0) setCachedData(cacheKey, data, 15 * 60 * 1000);
        } else {
          throw new Error("Archive returned empty state");
        }
      } catch {
        if (attempt < 1) {
          setTimeout(() => fetchCricketIndex(nextPage, attempt + 1), 600);
          return;
        }
        setCricError("Archive data failed to load. Please click Retry.");
      } finally {
        setLoadingList(false);
      }
    },
    [viewMode, seriesType, q, league, year, gender, applyArchiveData]
  );

  useEffect(() => {
    if (tab !== "cricket") return;
    const t = setTimeout(() => fetchCricketIndex(page), q ? 160 : 0);
    return () => clearTimeout(t);
  }, [tab, page, q, archiveRetry, fetchCricketIndex]);

  // Fetch real Points Table / ICC Rankings + match-by-match progression data from Cricsheet
  useEffect(() => {
    if (tab !== "cricket") return;
    interface StandingsApiRes {
      ok?: boolean;
      year?: string;
      years?: string[];
      isInternationalFormat?: boolean;
      totalMatches?: number;
      standings?: CricketStandingRow[];
      progressions?: Record<string, ProgressionPoint[]>;
    }
    const params = new URLSearchParams({
      league: standingsLeague,
      year: standingsYear || "",
      gender,
    });
    const cacheKey = `standings:${params.toString()}`;
    const apply = (data: StandingsApiRes) => {
      if (!data.ok) return;
      const rows = data.standings ?? [];
      setStandingsRows(rows);
      setStandingsYears(data.years ?? []);
      setStandingsIsIntl(Boolean(data.isInternationalFormat));
      setStandingsTotalMatches(data.totalMatches ?? 0);
      setProgressions(data.progressions ?? {});
      if (data.year && !standingsYear) setStandingsYear(data.year);
      if (rows.length > 0) {
        setGraphTeamA((curr) => (curr && rows.some((r) => r.team === curr) ? curr : rows[0].team));
        setGraphTeamB((curr) => {
          if (curr && rows.some((r) => r.team === curr) && curr !== rows[0].team) return curr;
          return rows[1]?.team ?? "";
        });
      } else {
        setGraphTeamA("");
        setGraphTeamB("");
      }
    };

    const cached = getCachedData<StandingsApiRes>(cacheKey);
    if (cached && cached.ok && (cached.years?.length ?? 0) > 0) {
      apply(cached);
      setStandingsLoading(false);
      setStandingsError(null);
      return;
    }

    let cancelled = false;
    setStandingsLoading(true);
    setStandingsError(null);
    const loadStandings = async (attempt = 0) => {
      try {
        const r = await fetch(`/api/archive/cricket/standings?${params.toString()}`, { cache: "no-store" });
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        const data = (await r.json()) as StandingsApiRes;
        if (cancelled) return;
        if (data.ok) {
          apply(data);
          if ((data.years?.length ?? 0) > 0) setCachedData(cacheKey, data, 15 * 60 * 1000);
        } else {
          throw new Error("Empty standings response");
        }
      } catch {
        if (cancelled) return;
        if (attempt < 1) {
          setTimeout(() => loadStandings(attempt + 1), 600);
          return;
        }
        setStandingsError("Standings failed to load.");
      } finally {
        if (!cancelled) setStandingsLoading(false);
      }
    };
    loadStandings();
    return () => {
      cancelled = true;
    };
  }, [tab, standingsLeague, standingsYear, gender, standingsRetry]);

  const openCricketMatch = async (id: string) => {
    const cacheKey = `match:${id}`;
    const cachedMatch = getCachedData<Match>(cacheKey);
    if (cachedMatch) {
      onLoadMatch(cachedMatch);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }

    setLoadingMatchId(id);
    setSlowLoadHint(false);
    setCricError(null);
    if (slowTimerRef.current) clearTimeout(slowTimerRef.current);
    slowTimerRef.current = setTimeout(() => setSlowLoadHint(true), 1200);

    try {
      const res = await fetch(`/api/archive/cricket/match?id=${encodeURIComponent(id)}`);
      const data = (await res.json()) as { ok?: boolean; match?: Match; error?: string };
      if (data.ok && data.match) {
        setCachedData(cacheKey, data.match, 24 * 60 * 60 * 1000);
        onLoadMatch(data.match);
        window.scrollTo({ top: 0, behavior: "smooth" });
      } else {
        setCricError(data.error || "Failed to load scorecard.");
      }
    } catch {
      setCricError("Network error while loading scorecard.");
    } finally {
      if (slowTimerRef.current) clearTimeout(slowTimerRef.current);
      setLoadingMatchId(null);
      setSlowLoadHint(false);
    }
  };

  const fetchFootballByDate = useCallback(async (dateIso: string) => {
    const yyyymmdd = dateIso.replace(/-/g, "");
    const cacheKey = `scores:${yyyymmdd}`;
    const cached = getCachedData<Match[]>(cacheKey);
    if (cached) {
      setFbMatches(cached);
      setFbLoading(false);
      return;
    }
    setFbLoading(true);
    try {
      const res = await fetch(`/api/scores?date=${yyyymmdd}`);
      const data = (await res.json()) as { ok?: boolean; matches?: Match[] };
      if (data.ok) {
        const list = data.matches ?? [];
        setFbMatches(list);
        setCachedData(cacheKey, list, 60 * 60 * 1000);
      }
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
      {/* Top Header */}
      <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex items-center gap-2.5">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-amber-400/35 bg-amber-500/15 text-amber-300">
            <Database className="h-4.5 w-4.5" />
          </div>
          <div>
            <div className="flex flex-wrap items-center gap-2">
              <h2 className="font-display text-lg font-bold text-white">Historical Match Archive</h2>
              {(servedFromCache || perfCacheEnabled) && (
                <span
                  title={perfCacheEnabled ? "Performance cookies caching active for faster repeat loads" : "Served from server edge cache"}
                  className="inline-flex items-center gap-1 rounded-full border border-emerald-400/30 bg-emerald-500/12 px-2 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-emerald-300"
                >
                  <Zap className="h-2.5 w-2.5" />
                  {servedFromCache ? "Instant Cache" : "Fast Cache On"}
                </span>
              )}
            </div>
            <p className="font-mono text-[10px] uppercase tracking-wider text-slate-400">
              {totalIndexed > 0
                ? `${totalIndexed.toLocaleString()} Matches • ${totalSeriesIndexed.toLocaleString()} Grouped Series & Tournaments`
                : "All Past Cricsheet Series & ESPN Football Matchdays"}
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
          {/* Controls Row 1: Search + Per Series / Per Match Toggle + Men's / Women's + Year */}
          <div className="flex flex-col gap-2.5 xl:flex-row xl:items-center">
            <div className="relative flex-1">
              <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
              <input
                type="search"
                value={q}
                onChange={(e) => {
                  setQ(e.target.value);
                  setPage(1);
                }}
                placeholder="Search any series or match (e.g. India tour of Australia, Sri Lanka, Ashes, RCB)..."
                className="w-full rounded-full border border-white/12 bg-slate-950/60 py-2 pl-9 pr-4 text-xs text-white placeholder-slate-400 outline-none focus:border-amber-400/60 sm:text-sm"
              />
            </div>

            <div className="flex flex-wrap items-center gap-2">
              {/* Per Series vs Per Match Toggle */}
              <div
                className="flex shrink-0 items-center rounded-full border border-emerald-400/30 bg-slate-950/75 p-0.5 shadow-[0_0_16px_rgba(16,185,129,0.14)]"
                role="group"
                aria-label="View results per series or per match"
              >
                <button
                  onClick={() => {
                    onViewModeChange("series");
                    setPage(1);
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition",
                    viewMode === "series"
                      ? "bg-emerald-500/30 text-emerald-100 shadow-[0_0_12px_rgba(16,185,129,0.28)]"
                      : "text-slate-400 hover:text-white"
                  )}
                >
                  <Layers className="h-3.5 w-3.5" />
                  Per Series
                </button>
                <button
                  onClick={() => {
                    onViewModeChange("match");
                    setPage(1);
                  }}
                  className={cn(
                    "inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-semibold transition",
                    viewMode === "match"
                      ? "bg-cyan-500/28 text-cyan-100 shadow-[0_0_12px_rgba(6,182,212,0.28)]"
                      : "text-slate-400 hover:text-white"
                  )}
                >
                  <List className="h-3.5 w-3.5" />
                  Per Match
                </button>
              </div>

              {/* Men's / Women's Filter */}
              <div
                className="flex shrink-0 items-center rounded-full border border-white/12 bg-slate-950/70 p-0.5"
                role="group"
                aria-label="Filter archive by Men's or Women's"
              >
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
          </div>

          {/* Controls Row 2: League Pills + Series Type Filter (when in Per Series mode) */}
          <div className="flex flex-wrap items-center gap-1.5 overflow-x-auto no-scrollbar">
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

            {viewMode === "series" && (
              <>
                <span className="mx-1 h-4 w-px shrink-0 bg-white/15" aria-hidden="true" />
                {([
                  { id: "all", label: "All Series" },
                  { id: "bilateral", label: "Bilateral Tours" },
                  { id: "tournament", label: "Tournaments / Leagues" },
                ] as const).map((st) => (
                  <button
                    key={st.id}
                    onClick={() => {
                      setSeriesType(st.id);
                      setPage(1);
                    }}
                    className={cn(
                      "shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] font-semibold tracking-wider transition",
                      seriesType === st.id
                        ? "border-emerald-400/55 bg-emerald-500/20 text-emerald-200"
                        : "border-white/10 bg-white/[0.03] text-slate-400 hover:text-white"
                    )}
                  >
                    {st.label}
                  </button>
                ))}
              </>
            )}

            <span className="ml-auto shrink-0 font-mono text-[10px] text-slate-400 tabular">
              {loadingList
                ? "Loading..."
                : viewMode === "series"
                  ? `${totalMatched.toLocaleString()} series (${totalMatchesInSeries.toLocaleString()} matches)`
                  : `${totalMatched.toLocaleString()} matches`}
            </span>
          </div>

          {(cricError || standingsError) && (
            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border border-red-400/35 bg-red-500/15 px-3 py-2 text-xs text-red-200">
              <span>{cricError || standingsError}</span>
              <button
                onClick={() => {
                  setCricError(null);
                  setStandingsError(null);
                  setArchiveRetry((n) => n + 1);
                  setStandingsRetry((n) => n + 1);
                }}
                className="rounded-full border border-red-300/40 bg-red-500/25 px-3 py-0.5 font-mono text-[10px] font-bold text-white hover:bg-red-500/40"
              >
                Retry
              </button>
            </div>
          )}

          {slowLoadHint && loadingMatchId && (
            <div className="flex items-center gap-2 rounded-xl border border-cyan-400/30 bg-cyan-500/12 px-3 py-2 text-xs text-cyan-200">
              <Loader2 className="h-3.5 w-3.5 animate-spin" />
              Fetching official Cricsheet archive bundle for this format (cached for instant repeat loads)...
            </div>
          )}

          {/* SIDE-BY-SIDE: Left = League Points Table / ICC Rankings | Right = Match & Series Results */}
          <div className="grid gap-4 lg:grid-cols-[360px_1fr] lg:items-start">
            <LeaguePointsTable
              league={standingsLeague}
              year={standingsYear || standingsYears[0] || "ALL"}
              years={standingsYears}
              onYearChange={(y) => {
                setStandingsYear(y);
                setYear(y);
                setPage(1);
              }}
              isInternationalFormat={standingsIsIntl}
              rows={standingsRows}
              totalMatches={standingsTotalMatches}
              loading={standingsLoading}
              teamA={graphTeamA}
              teamB={graphTeamB}
              onSelectTeamA={(team) => {
                setGraphTeamA(team);
                if (graphTeamB === team) setGraphTeamB("");
              }}
              onSelectTeamB={setGraphTeamB}
            />

            <div className="min-w-0 space-y-3">
          {/* Loading Skeleton */}
          {loadingList ? (
            <div className="grid gap-2.5 sm:grid-cols-2">
              {Array.from({ length: viewMode === "series" ? 6 : 8 }).map((_, i) => (
                <div
                  key={i}
                  className="h-32 animate-pulse rounded-2xl border border-white/8 bg-white/[0.04] p-3.5"
                >
                  <div className="h-3.5 w-20 rounded-full bg-white/10" />
                  <div className="mt-3 h-4 w-3/4 rounded-full bg-white/10" />
                  <div className="mt-2 h-3 w-1/2 rounded-full bg-white/8" />
                  <div className="mt-5 h-3 w-2/5 rounded-full bg-white/8" />
                </div>
              ))}
            </div>
          ) : viewMode === "series" ? (
            /* PER SERIES VIEW */
            seriesList.length === 0 ? (
              <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-8 text-center text-sm text-slate-400">
                No cricket series matched your filters. Try switching to <strong className="text-emerald-300">All Series</strong> or clearing your search.
              </div>
            ) : (
              <div className="space-y-3">
                {seriesList.map((series) => {
                  const isExpanded = expandedSeriesId === series.id;
                  const isBilateral = series.kind === "bilateral";
                  return (
                    <div
                      key={series.id}
                      className={cn(
                        "overflow-hidden rounded-2xl border transition",
                        isExpanded
                          ? "border-emerald-400/45 bg-slate-950/65 shadow-[0_0_24px_rgba(16,185,129,0.12)]"
                          : "border-white/10 bg-slate-950/45 hover:border-amber-400/40"
                      )}
                    >
                      {/* Series Header Card */}
                      <button
                        onClick={() => setExpandedSeriesId(isExpanded ? null : series.id)}
                        className="flex w-full flex-col gap-2.5 p-4 text-left sm:flex-row sm:items-center sm:justify-between"
                      >
                        <div className="min-w-0 flex-1 space-y-1.5">
                          <div className="flex flex-wrap items-center gap-1.5">
                            <span className="rounded-full border border-amber-400/35 bg-amber-500/15 px-2 py-0.5 font-mono text-[9px] font-bold uppercase text-amber-200">
                              {series.leagueShort}
                            </span>
                            {series.gender === "women" && (
                              <span className="rounded-full border border-pink-400/35 bg-pink-500/15 px-1.5 py-0.5 font-mono text-[9px] font-bold uppercase text-pink-200">
                                W
                              </span>
                            )}
                            <span
                              className={cn(
                                "rounded-full border px-2 py-0.5 font-mono text-[9px] font-bold uppercase",
                                isBilateral
                                  ? "border-cyan-400/35 bg-cyan-500/12 text-cyan-200"
                                  : "border-violet-400/35 bg-violet-500/12 text-violet-200"
                              )}
                            >
                              {series.formatLabel}
                            </span>
                            {isBilateral && series.tourTeam && series.homeTeam && (
                              <span className="inline-flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.04] px-2 py-0.5 font-mono text-[9px] text-slate-300">
                                <Plane className="h-2.5 w-2.5 text-cyan-300" />
                                Tour: {series.tourTeam} → Home: {series.homeTeam}
                              </span>
                            )}
                            <span className="font-mono text-[10px] text-slate-400 tabular">
                              {formatDateSpan(series.startDate, series.endDate)}
                            </span>
                          </div>

                          <div className="font-display text-sm font-bold text-white sm:text-base">
                            {series.title}
                          </div>

                          {isBilateral && (
                            <div className="flex flex-wrap items-center gap-2 font-mono text-[11px]">
                              <span className="rounded-lg border border-white/10 bg-slate-900/75 px-2 py-0.5 text-white tabular">
                                {series.teamA}{" "}
                                <strong className="text-emerald-300">{series.winsA}</strong>
                                {" – "}
                                <strong className="text-cyan-300">{series.winsB}</strong>{" "}
                                {series.teamB}
                              </span>
                              {series.draws > 0 && (
                                <span className="text-slate-400">
                                  {series.draws} {series.draws === 1 ? "Draw" : "Draws"}
                                </span>
                              )}
                              {series.noResults > 0 && (
                                <span className="text-slate-400">{series.noResults} NR</span>
                              )}
                            </div>
                          )}
                        </div>

                        <div className="flex shrink-0 items-center gap-2.5 sm:flex-col sm:items-end">
                          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-3 py-1 font-mono text-[11px] font-bold text-emerald-200">
                            <Trophy className="h-3 w-3 text-amber-300" />
                            {series.resultSummary}
                          </span>
                          <span className="inline-flex items-center gap-1 font-mono text-[10px] text-slate-400">
                            {isExpanded ? "Hide" : "Show"} {series.matchCount}{" "}
                            {series.matchCount === 1 ? "match" : "matches"}
                            <ChevronDown
                              className={cn("h-3.5 w-3.5 transition-transform", isExpanded && "rotate-180")}
                            />
                          </span>
                        </div>
                      </button>

                      {/* Expanded Match List Inside Series */}
                      <AnimatePresence initial={false}>
                        {isExpanded && (
                          <motion.div
                            initial={{ height: 0, opacity: 0 }}
                            animate={{ height: "auto", opacity: 1 }}
                            exit={{ height: 0, opacity: 0 }}
                            transition={{ duration: 0.22 }}
                            className="overflow-hidden border-t border-white/10"
                          >
                            <div className="grid gap-2 bg-slate-950/50 p-3 sm:grid-cols-2 lg:grid-cols-3">
                              {series.matches.map((item) => {
                                const isBusy = loadingMatchId === item.id;
                                return (
                                  <button
                                    key={item.id}
                                    onClick={() => openCricketMatch(item.id)}
                                    disabled={isBusy}
                                    className="group flex flex-col justify-between gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] p-3 text-left transition hover:border-emerald-400/45 hover:bg-white/[0.07] disabled:opacity-60"
                                  >
                                    <div className="flex items-center justify-between gap-2">
                                      <span className="rounded-md border border-cyan-400/30 bg-cyan-500/12 px-1.5 py-0.5 font-mono text-[9px] font-bold text-cyan-200 tabular">
                                        {isBilateral
                                          ? `${series.matchCount > 1 ? `Match ${item.matchNumber}/${series.matchCount}` : "Only Match"}`
                                          : `M${item.matchNumber}`}
                                      </span>
                                      <span className="font-mono text-[10px] text-slate-400 tabular">
                                        {item.date}
                                      </span>
                                    </div>
                                    <div className="text-xs font-bold text-white transition group-hover:text-emerald-200">
                                      {item.teamA} vs {item.teamB}
                                    </div>
                                    <div className="truncate text-[11px] font-medium text-emerald-300">
                                      {isBusy ? "Loading full scorecard..." : item.result}
                                    </div>
                                    <div className="flex items-center justify-between gap-2 border-t border-white/[0.06] pt-1.5 text-[10px] text-slate-400">
                                      <span className="truncate">{item.venue || item.city}</span>
                                      {isBusy ? (
                                        <Loader2 className="h-3 w-3 shrink-0 animate-spin text-emerald-300" />
                                      ) : (
                                        <span className="shrink-0 font-mono text-amber-300">Open →</span>
                                      )}
                                    </div>
                                  </button>
                                );
                              })}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  );
                })}
              </div>
            )
          ) : items.length === 0 ? (
            <div className="rounded-2xl border border-white/10 bg-slate-950/40 p-8 text-center text-sm text-slate-400">
              No past cricket matches matched your search.
            </div>
          ) : (
            /* PER MATCH VIEW */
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
                      <div className="text-sm font-bold text-white transition group-hover:text-amber-200">
                        {item.teamA} vs {item.teamB}
                      </div>
                      <div className="mt-0.5 truncate text-[10px] text-slate-400">{item.event}</div>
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
          </div>

          {/* FULL-WIDTH HORIZONTAL GRAPH BELOW TABLE & RESULTS (1 Team or 1v1 Team Comparison) */}
          <SeasonProgressionChart
            league={standingsLeague}
            year={standingsYear || standingsYears[0] || "ALL"}
            teams={standingsRows.map((r) => r.team)}
            teamA={graphTeamA}
            teamB={graphTeamB}
            onTeamAChange={(t) => {
              setGraphTeamA(t);
              if (graphTeamB === t) setGraphTeamB("");
            }}
            onTeamBChange={setGraphTeamB}
            metric={graphMetric}
            onMetricChange={setGraphMetric}
            progressions={progressions}
            isInternationalFormat={standingsIsIntl}
          />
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
            <div className="grid gap-2.5 sm:grid-cols-2 lg:grid-cols-3">
              {Array.from({ length: 6 }).map((_, i) => (
                <div key={i} className="h-20 animate-pulse rounded-2xl border border-white/8 bg-white/[0.04]" />
              ))}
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
