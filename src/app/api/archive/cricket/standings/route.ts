import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { CricsheetIndexItem } from "@/lib/cricsheetParser";

export const dynamic = "force-dynamic";

interface StandingEntry {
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

interface ProgressionPoint {
  matchNum: number;
  date: string;
  opponent: string;
  result: string;
  points: number;
  wins: number;
  rank: number;
  nrrProxy: number;
}

let cachedIndex: CricsheetIndexItem[] | null = null;
const responseCache = new Map<string, { payload: string; ts: number }>();
const CACHE_TTL_MS = 10 * 60 * 1000;
const MAX_CACHE = 160;

function loadIndex(): CricsheetIndexItem[] {
  if (cachedIndex) return cachedIndex;
  const p = path.join(process.cwd(), "src", "data", "cricsheetIndex.json");
  if (!fs.existsSync(p)) return [];
  cachedIndex = JSON.parse(fs.readFileSync(p, "utf-8")) as CricsheetIndexItem[];
  return cachedIndex;
}

function inferGender(m: CricsheetIndexItem): "men" | "women" {
  if (m.gender === "women" || m.gender === "men") return m.gender;
  return m.event.toLowerCase().includes("women") || m.leagueId === "wpl" ? "women" : "men";
}

function parseMarginDelta(result: string, isWinner: boolean, leagueShort: string): number {
  const r = (result || "").toLowerCase();
  const runsMatch = r.match(/by\s+(\d+)\s+runs?/);
  const wktsMatch = r.match(/by\s+(\d+)\s+wkts?/);
  const divisor = leagueShort === "TEST" ? 250 : leagueShort === "ODI" ? 50 : 20;
  let mag = 0.2;
  if (runsMatch) {
    mag = Math.min(2.2, Number(runsMatch[1]) / divisor);
  } else if (wktsMatch) {
    mag = Math.min(1.6, Number(wktsMatch[1]) * 0.16);
  }
  return isWinner ? mag : -mag;
}

export async function GET(req: NextRequest) {
  const index = loadIndex();
  const league = (req.nextUrl.searchParams.get("league") || "IPL").trim().toUpperCase();
  const year = (req.nextUrl.searchParams.get("year") || "").trim();
  const gender = (req.nextUrl.searchParams.get("gender") || "all").trim().toLowerCase();

  const cacheKey = `${league}|${year}|${gender}`;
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

  // Filter by league & gender first to compute available years for this league/format
  const pool = index.filter((m) => {
    if (gender === "men" || gender === "women") {
      if (inferGender(m) !== gender) return false;
    }
    if (league !== "ALL" && m.leagueShort.toUpperCase() !== league && m.leagueId.toUpperCase() !== league) {
      return false;
    }
    return true;
  });

  const years = Array.from(new Set(pool.map((m) => m.year))).sort((a, b) => b.localeCompare(a));
  const activeYear = year === "ALL" ? "ALL" : year && years.includes(year) ? year : years[0] || "ALL";
  const seasonMatches = (activeYear === "ALL" ? pool : pool.filter((m) => m.year === activeYear))
    .slice()
    .sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));

  const isInternationalFormat = ["T20I", "ODI", "TEST"].includes(league);
  const winPts = league === "TEST" ? 12 : 2;
  const drawPts = league === "TEST" ? 4 : 1;

  interface TeamAcc {
    team: string;
    played: number;
    won: number;
    lost: number;
    tied: number;
    draw: number;
    nr: number;
    points: number;
    marginSum: number;
    form: ("W" | "L" | "D" | "N")[];
    timeline: Array<{ matchNum: number; date: string; opponent: string; result: string; points: number; wins: number; nrrProxy: number }>;
  }

  const map = new Map<string, TeamAcc>();
  const ensure = (team: string): TeamAcc => {
    let acc = map.get(team);
    if (!acc) {
      acc = { team, played: 0, won: 0, lost: 0, tied: 0, draw: 0, nr: 0, points: 0, marginSum: 0, form: [], timeline: [] };
      map.set(team, acc);
    }
    return acc;
  };

  // Track running ranks after each matchday for progression graph
  const rankSnapshots: Map<string, Array<{ date: string; rank: number }>> = new Map();

  for (const m of seasonMatches) {
    const a = ensure(m.teamA);
    const b = ensure(m.teamB);
    a.played += 1;
    b.played += 1;

    const rLower = (m.result || "").toLowerCase();
    if (m.winner === m.teamA) {
      a.won += 1;
      a.points += winPts;
      a.marginSum += parseMarginDelta(m.result, true, league);
      a.form.push("W");
      b.lost += 1;
      b.marginSum += parseMarginDelta(m.result, false, league);
      b.form.push("L");
    } else if (m.winner === m.teamB) {
      b.won += 1;
      b.points += winPts;
      b.marginSum += parseMarginDelta(m.result, true, league);
      b.form.push("W");
      a.lost += 1;
      a.marginSum += parseMarginDelta(m.result, false, league);
      a.form.push("L");
    } else if (rLower.includes("draw")) {
      a.draw += 1;
      b.draw += 1;
      a.points += drawPts;
      b.points += drawPts;
      a.form.push("D");
      b.form.push("D");
    } else if (rLower.includes("tie")) {
      a.tied += 1;
      b.tied += 1;
      a.points += drawPts;
      b.points += drawPts;
      a.form.push("D");
      b.form.push("D");
    } else {
      a.nr += 1;
      b.nr += 1;
      a.points += 1;
      b.points += 1;
      a.form.push("N");
      b.form.push("N");
    }

    const nrrA = Number((a.marginSum / Math.max(1, a.played)).toFixed(3));
    const nrrB = Number((b.marginSum / Math.max(1, b.played)).toFixed(3));

    a.timeline.push({
      matchNum: a.played,
      date: m.date,
      opponent: m.teamB,
      result: m.result,
      points: a.points,
      wins: a.won,
      nrrProxy: nrrA,
    });
    b.timeline.push({
      matchNum: b.played,
      date: m.date,
      opponent: m.teamA,
      result: m.result,
      points: b.points,
      wins: b.won,
      nrrProxy: nrrB,
    });

    // Compute instantaneous ranks across currently active teams for accurate standings chart
    const sortedNow = Array.from(map.values()).sort(
      (x, y) =>
        y.points - x.points ||
        y.marginSum / Math.max(1, y.played) - x.marginSum / Math.max(1, x.played) ||
        y.won - x.won
    );
    const rankA = sortedNow.findIndex((t) => t.team === m.teamA) + 1;
    const rankB = sortedNow.findIndex((t) => t.team === m.teamB) + 1;
    if (!rankSnapshots.has(m.teamA)) rankSnapshots.set(m.teamA, []);
    if (!rankSnapshots.has(m.teamB)) rankSnapshots.set(m.teamB, []);
    rankSnapshots.get(m.teamA)!.push({ date: m.date, rank: rankA });
    rankSnapshots.get(m.teamB)!.push({ date: m.date, rank: rankB });
  }

  const standings: StandingEntry[] = Array.from(map.values())
    .map((t) => {
      const nrrProxy = Number((t.marginSum / Math.max(1, t.played)).toFixed(3));
      const winPct = Number(((t.won / Math.max(1, t.played)) * 100).toFixed(1));
      const rating = Math.round(((t.won * 2 + t.draw + t.tied) / Math.max(1, t.played * 2)) * 125 + Math.max(-10, Math.min(12, nrrProxy * 8)));
      return {
        rank: 0,
        team: t.team,
        played: t.played,
        won: t.won,
        lost: t.lost,
        tied: t.tied,
        draw: t.draw,
        nr: t.nr,
        points: t.points,
        winPct,
        nrrProxy,
        rating: Math.max(0, rating),
        form: t.form.slice(-5),
      };
    })
    .sort((a, b) =>
      isInternationalFormat
        ? b.rating - a.rating || b.points - a.points || b.winPct - a.winPct
        : b.points - a.points || b.nrrProxy - a.nrrProxy || b.won - a.won
    )
    .map((entry, idx) => ({ ...entry, rank: idx + 1 }));

  const progressions: Record<string, ProgressionPoint[]> = {};
  for (const t of map.values()) {
    const snaps = rankSnapshots.get(t.team) ?? [];
    progressions[t.team] = t.timeline.map((pt, i) => ({
      ...pt,
      rank: snaps[i]?.rank ?? 1,
    }));
  }

  const payload = JSON.stringify({
    ok: true,
    league,
    year: activeYear,
    gender,
    isInternationalFormat,
    years,
    totalMatches: seasonMatches.length,
    standings: standings.slice(0, isInternationalFormat ? 24 : 16),
    progressions,
  });

  if (responseCache.size >= MAX_CACHE) {
    const oldest = responseCache.keys().next().value;
    if (oldest) responseCache.delete(oldest);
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
