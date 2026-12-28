import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { CricsheetIndexItem } from "@/lib/cricsheetParser";
import { groupCricketSeries, serializeSeries, type CricketSeriesSummary } from "@/lib/seriesGrouper";

export const dynamic = "force-dynamic";

interface IndexedMatch extends CricsheetIndexItem {
  _hay: string;
  _gender: "men" | "women";
}

let cachedIndex: IndexedMatch[] | null = null;
let cachedSeries: CricketSeriesSummary[] | null = null;
let cachedYears: string[] | null = null;
const responseCache = new Map<string, { payload: string; ts: number }>();
const MAX_CACHE_ENTRIES = 120;
const CACHE_TTL_MS = 10 * 60 * 1000;

function ensureLoaded() {
  if (cachedIndex && cachedSeries && cachedYears) return;
  const p = path.join(process.cwd(), "src", "data", "cricsheetIndex.json");
  if (!fs.existsSync(p)) {
    cachedIndex = [];
    cachedSeries = [];
    cachedYears = [];
    return;
  }
  const rawList = JSON.parse(fs.readFileSync(p, "utf-8")) as CricsheetIndexItem[];
  const yearSet = new Set<string>();
  cachedIndex = rawList.map((m) => {
    yearSet.add(m.year);
    const _gender: "men" | "women" =
      m.gender === "women" || m.gender === "men"
        ? m.gender
        : m.event.toLowerCase().includes("women") || m.leagueId === "wpl"
          ? "women"
          : "men";
    return {
      ...m,
      gender: _gender,
      _gender,
      _hay: `${m.teamA} ${m.teamB} ${m.event} ${m.venue} ${m.city} ${m.winner} ${m.date} ${m.leagueShort}`.toLowerCase(),
    };
  });
  cachedYears = Array.from(yearSet).sort((a, b) => b.localeCompare(a)).slice(0, 25);
  cachedSeries = groupCricketSeries(cachedIndex);
}

export async function GET(req: NextRequest) {
  ensureLoaded();
  const index = cachedIndex!;
  const allSeries = cachedSeries!;
  const years = cachedYears!;

  const view = (req.nextUrl.searchParams.get("view") || "match").trim().toLowerCase() === "series" ? "series" : "match";
  const seriesType = (req.nextUrl.searchParams.get("seriesType") || "all").trim().toLowerCase();
  const q = (req.nextUrl.searchParams.get("q") || "").trim().toLowerCase();
  const league = (req.nextUrl.searchParams.get("league") || "ALL").trim().toUpperCase();
  const year = (req.nextUrl.searchParams.get("year") || "ALL").trim();
  const gender = (req.nextUrl.searchParams.get("gender") || "all").trim().toLowerCase();
  const page = Math.max(1, Number.parseInt(req.nextUrl.searchParams.get("page") || "1", 10) || 1);
  const defaultLimit = view === "series" ? 9 : 18;
  const limit = Math.min(60, Math.max(6, Number.parseInt(req.nextUrl.searchParams.get("limit") || String(defaultLimit), 10) || defaultLimit));

  const cacheKey = `${view}|${seriesType}|${q}|${league}|${year}|${gender}|${page}|${limit}`;
  const hit = responseCache.get(cacheKey);
  if (hit && Date.now() - hit.ts < CACHE_TTL_MS) {
    return new NextResponse(hit.payload, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, s-maxage=600, stale-while-revalidate=1800",
        "X-PulsePitch-Cache": "HIT",
      },
    });
  }

  let payloadObj: Record<string, unknown>;

  if (view === "series") {
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    const filteredSeries = allSeries.filter((s) => {
      if (gender === "men" || gender === "women") {
        if (s.gender !== gender) return false;
      }
      if (seriesType === "bilateral" && s.kind !== "bilateral") return false;
      if (seriesType === "tournament" && s.kind === "bilateral") return false;
      if (league !== "ALL" && s.leagueShort.toUpperCase() !== league && s.leagueId.toUpperCase() !== league) {
        return false;
      }
      if (year !== "ALL" && !s.years.includes(year)) return false;
      if (tokens.length > 0) {
        const hay = s._hay || "";
        for (const tok of tokens) {
          if (!hay.includes(tok)) return false;
        }
      }
      return true;
    });

    const totalMatched = filteredSeries.length;
    const totalMatchesInSeries = filteredSeries.reduce((sum, s) => sum + s.matchCount, 0);
    const start = (page - 1) * limit;
    const slice = filteredSeries.slice(start, start + limit).map(serializeSeries);

    payloadObj = {
      ok: true,
      view: "series",
      totalIndexed: index.length,
      totalSeriesIndexed: allSeries.length,
      totalMatched,
      totalMatchesInSeries,
      page,
      totalPages: Math.max(1, Math.ceil(totalMatched / limit)),
      years,
      series: slice,
      items: [],
    };
  } else {
    const tokens = q ? q.split(/\s+/).filter(Boolean) : [];
    const filtered = index.filter((m) => {
      if (gender === "men" || gender === "women") {
        if (m._gender !== gender) return false;
      }
      if (league !== "ALL" && m.leagueShort.toUpperCase() !== league && m.leagueId.toUpperCase() !== league) {
        return false;
      }
      if (year !== "ALL" && m.year !== year) return false;
      if (tokens.length > 0) {
        for (const tok of tokens) {
          if (!m._hay.includes(tok)) return false;
        }
      }
      return true;
    });

    const total = filtered.length;
    const start = (page - 1) * limit;
    const items = filtered.slice(start, start + limit).map((m) => {
      const { _hay, _gender, ...clean } = m;
      void _hay;
      void _gender;
      return clean;
    });

    payloadObj = {
      ok: true,
      view: "match",
      totalIndexed: index.length,
      totalSeriesIndexed: allSeries.length,
      totalMatched: total,
      totalMatchesInSeries: total,
      page,
      totalPages: Math.max(1, Math.ceil(total / limit)),
      years,
      items,
      series: [],
    };
  }

  const payload = JSON.stringify(payloadObj);
  if (responseCache.size >= MAX_CACHE_ENTRIES) {
    const oldestKey = responseCache.keys().next().value;
    if (oldestKey) responseCache.delete(oldestKey);
  }
  responseCache.set(cacheKey, { payload, ts: Date.now() });

  return new NextResponse(payload, {
    status: 200,
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": "public, s-maxage=600, stale-while-revalidate=1800",
      "X-PulsePitch-Cache": "MISS",
    },
  });
}
