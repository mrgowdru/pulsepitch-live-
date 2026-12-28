import { NextResponse } from "next/server";
import type { Match, MatchStatus } from "@/types/sports";

export const dynamic = "force-dynamic";

// Quota-safe settings for CricketData.org free tier (100 hits/day max)
const CACHE_TTL_MS = 15 * 60 * 1000; // 15 minutes => max ~96 hits/day
const DAILY_HIT_CAP = 90; // safety buffer below 100

let cachedPayload: { data: { ok: true; configured: true; matches: Match[]; fetchedAt: string; hitsToday: number }; ts: number } | null = null;
let hitDateKey = "";
let hitsToday = 0;

interface CricApiScore {
  r?: number;
  w?: number;
  o?: number;
  inning?: string;
}

interface CricApiMatch {
  id?: string;
  name?: string;
  matchType?: string;
  status?: string;
  venue?: string;
  date?: string;
  dateTimeGMT?: string;
  teams?: string[];
  teamInfo?: Array<{ name?: string; shortname?: string; img?: string }>;
  score?: CricApiScore[];
  matchStarted?: boolean;
  matchEnded?: boolean;
  series_id?: string;
}

function makeCode(name: string): string {
  const words = name.split(/[^A-Za-z]+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return words.slice(0, 3).map((w) => w[0]).join("").toUpperCase();
}

function normalizeMatch(m: CricApiMatch): Match | null {
  if (!m.id || !m.teams || m.teams.length < 2) return null;
  const teamAName = m.teams[0];
  const teamBName = m.teams[1];
  const infoA = m.teamInfo?.find((t) => t.name === teamAName);
  const infoB = m.teamInfo?.find((t) => t.name === teamBName);
  const codeA = infoA?.shortname || makeCode(teamAName);
  const codeB = infoB?.shortname || makeCode(teamBName);

  const status: MatchStatus = m.matchStarted && !m.matchEnded ? "LIVE" : m.matchEnded ? "FT" : "UPCOMING";
  const sc = m.score ?? [];
  const innA = sc.find((s) => (s.inning || "").toLowerCase().includes(teamAName.toLowerCase())) || sc[0];
  const innB = sc.find((s) => s !== innA && (s.inning || "").toLowerCase().includes(teamBName.toLowerCase())) || sc[1];

  const fmtScore = (s?: CricApiScore) => (s ? `${s.r ?? 0}/${s.w ?? 0}` : "—");
  const fmtOv = (s?: CricApiScore) => (s && s.o !== undefined ? `(${s.o} ov)` : "");
  const rawType = (m.matchType || "T20").toUpperCase();
  const fmt = rawType === "TEST" ? "TEST" : rawType === "ODI" ? "ODI" : "T20I";
  const isWomen = (m.name || "").toLowerCase().includes("women");
  const activeInn = sc[sc.length - 1];
  const crr = activeInn && activeInn.o && activeInn.o > 0 ? Number(((activeInn.r ?? 0) / activeInn.o).toFixed(2)) : 0;

  return {
    id: `cd-${m.id}`,
    sport: "cricket",
    leagueId: rawType === "T20" || rawType === "ODI" || rawType === "TEST" ? "icc" : "ipl",
    leagueName: m.name || `${teamAName} vs ${teamBName}`,
    leagueShort: fmt,
    isInternational: ["T20", "ODI", "TEST"].includes(rawType),
    gender: isWomen ? "women" : "men",
    source: "cricketdata-live",
    status,
    startTimeIso: m.dateTimeGMT ? `${m.dateTimeGMT}Z` : m.date || new Date().toISOString(),
    title: m.name || `${teamAName} vs ${teamBName}`,
    shortScoreA: fmtScore(innA),
    subScoreA: fmtOv(innA),
    shortScoreB: fmtScore(innB),
    subScoreB: fmtOv(innB),
    statusLine: m.status || (status === "LIVE" ? "Live match in progress" : status === "FT" ? "Match ended" : "Upcoming match"),
    bubbleTicker: `${codeA} ${fmtScore(innA)} vs ${codeB} ${fmtScore(innB)}`,
    bubbleDetail: m.status || m.venue || "Live CricketData Feed",
    teamA: {
      code: codeA,
      name: teamAName,
      shortName: teamAName,
      color: "#10b981",
      accent: "#06b6d4",
      logoUrl: infoA?.img,
      form: ["W", "W", "L", "W", "W"],
    },
    teamB: {
      code: codeB,
      name: teamBName,
      shortName: teamBName,
      color: "#3b82f6",
      accent: "#8b5cf6",
      logoUrl: infoB?.img,
      form: ["L", "W", "L", "W", "L"],
    },
    winProbA: 50,
    winProbB: 50,
    winProbTimeline: [{ label: status, a: 50, b: 50 }],
    h2h: { played: 0, teamAWins: 0, teamBWins: 0, draws: 0, recent: ["Live metadata via CricketData.org"] },
    meta: {
      venue: m.venue || "International Venue",
      city: "",
      weather: "Live CricketData feed",
      temp: "—",
      officials: "Match officials",
      broadcast: ["CricketData.org Live"],
      stage: status === "LIVE" ? "Live" : fmt,
      series: m.name,
    },
    commentary: [
      {
        id: `cd-com-${m.id}`,
        stamp: status === "LIVE" ? "LIVE" : status,
        badge: status === "LIVE" ? "INFO" : status,
        tone: status === "LIVE" ? "emerald" : "slate",
        title: m.name,
        text: m.status || "Live score update received from CricketData.org.",
        category: "info",
      },
    ],
    cricket: {
      format: fmt,
      totalOvers: fmt === "ODI" ? 50 : fmt === "TEST" ? 90 : 20,
      equation: m.status,
      crr,
      currentOverBalls: [],
      battingTeam: "A",
      innings: [],
      mvp: { name: "Live Scorecard", team: codeA, summary: "Detailed ball-by-ball loads when match ends in Cricsheet", points: 0 },
    },
  };
}

export async function GET() {
  const apiKey = process.env.CRICKET_API_KEY?.trim();
  if (!apiKey) {
    return NextResponse.json(
      {
        ok: true,
        configured: false,
        matches: [],
        message: "Add CRICKET_API_KEY in Vercel Environment Variables to enable real-time live cricket scores.",
      },
      {
        status: 200,
        headers: { "Cache-Control": "public, s-maxage=300, stale-while-revalidate=600" },
      }
    );
  }

  const todayKey = new Date().toISOString().slice(0, 10);
  if (hitDateKey !== todayKey) {
    hitDateKey = todayKey;
    hitsToday = 0;
  }

  if (cachedPayload && Date.now() - cachedPayload.ts < CACHE_TTL_MS) {
    return NextResponse.json(cachedPayload.data, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800",
        "X-PulsePitch-Cache": "HIT",
      },
    });
  }

  if (hitsToday >= DAILY_HIT_CAP) {
    return NextResponse.json(
      cachedPayload?.data ?? { ok: true, configured: true, matches: [], quotaReached: true },
      {
        status: 200,
        headers: { "Cache-Control": "public, s-maxage=1800", "X-PulsePitch-Cache": "QUOTA_GUARD" },
      }
    );
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 4500);
    const res = await fetch(
      `https://api.cricapi.com/v1/currentMatches?apikey=${encodeURIComponent(apiKey)}&offset=0`,
      { signal: controller.signal }
    );
    clearTimeout(timer);
    if (!res.ok) {
      return NextResponse.json({ ok: false, configured: true, matches: [], error: `Upstream ${res.status}` }, { status: 200 });
    }
    hitsToday += 1;
    const json = (await res.json()) as { data?: CricApiMatch[]; status?: string };
    const matches = (json.data ?? []).map(normalizeMatch).filter((x): x is Match => x !== null);
    const data = {
      ok: true as const,
      configured: true as const,
      matches,
      fetchedAt: new Date().toISOString(),
      hitsToday,
    };
    cachedPayload = { data, ts: Date.now() };
    return NextResponse.json(data, {
      status: 200,
      headers: {
        "Cache-Control": "public, s-maxage=900, stale-while-revalidate=1800",
        "X-PulsePitch-Cache": "MISS",
      },
    });
  } catch {
    return NextResponse.json(
      cachedPayload?.data ?? { ok: false, configured: true, matches: [], error: "CricketData timeout" },
      { status: 200 }
    );
  }
}
