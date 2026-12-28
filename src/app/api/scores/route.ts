import { NextRequest, NextResponse } from "next/server";
import type { LeagueStandings, Match, MatchStatus, StandingRow } from "@/types/sports";

export const dynamic = "force-dynamic";

const FOOTBALL_FEEDS = [
  { id: "epl", slug: "eng.1", name: "Premier League", short: "PL", intl: false, standings: true },
  { id: "laliga", slug: "esp.1", name: "La Liga", short: "LA LIGA", intl: false, standings: true },
  { id: "ucl", slug: "uefa.champions", name: "UEFA Champions League", short: "UCL", intl: true, standings: true },
  { id: "uel", slug: "uefa.europa", name: "UEFA Europa League", short: "UEL", intl: true, standings: false },
  { id: "seriea", slug: "ita.1", name: "Serie A", short: "SERIE A", intl: false, standings: true },
  { id: "bundesliga", slug: "ger.1", name: "Bundesliga", short: "BUNDES", intl: false, standings: true },
  { id: "ligue1", slug: "fra.1", name: "Ligue 1", short: "LIGUE 1", intl: false, standings: true },
  { id: "facup", slug: "eng.fa", name: "FA Cup", short: "FA CUP", intl: false, standings: false },
  { id: "ned", slug: "ned.1", name: "Eredivisie", short: "EREDIV", intl: false, standings: true },
  { id: "por", slug: "por.1", name: "Primeira Liga", short: "LIGA PT", intl: false, standings: false },
  { id: "bra", slug: "bra.1", name: "Brasileirão", short: "BRAZIL", intl: false, standings: false },
  { id: "ksa", slug: "ksa.1", name: "Saudi Pro League", short: "SAUDI", intl: false, standings: false },
  { id: "mls", slug: "usa.1", name: "Major League Soccer", short: "MLS", intl: false, standings: false },
  { id: "isl", slug: "ind.1", name: "Indian Super League", short: "ISL", intl: false, standings: true },
  { id: "conmebol", slug: "fifa.worldq.conmebol", name: "World Cup Qualifiers (CONMEBOL)", short: "WCQ", intl: true, standings: false },
  { id: "fifa", slug: "fifa.friendly", name: "FIFA International", short: "FIFA", intl: true, standings: false },
];

// Server-side SWR caches to eliminate repeated 24-request ESPN cold waits
const LIVE_FRESH_MS = 30_000;
const LIVE_STALE_MS = 5 * 60_000;
const PAST_TTL_MS = 60 * 60_000;
const STANDINGS_TTL_MS = 5 * 60_000;

const scoreCache = new Map<string, { payload: string; ts: number }>();
const scoreInFlight = new Map<string, Promise<string>>();
let cachedStandings: { rows: LeagueStandings[]; ts: number } | null = null;
let standingsInFlight: Promise<LeagueStandings[]> | null = null;

interface EspnCompetitor {
  homeAway?: string;
  score?: string;
  form?: string;
  records?: Array<{ summary?: string }>;
  team?: {
    abbreviation?: string;
    displayName?: string;
    shortDisplayName?: string;
    color?: string;
    alternateColor?: string;
    logo?: string;
  };
}

interface EspnEvent {
  id: string;
  name?: string;
  date?: string;
  competitions?: Array<{
    venue?: { fullName?: string; address?: { city?: string } };
    attendance?: number;
    broadcasts?: Array<{ names?: string[] }>;
    competitors?: EspnCompetitor[];
    details?: Array<{
      clock?: { displayValue?: string };
      type?: { text?: string };
      athletesInvolved?: Array<{ displayName?: string }>;
      team?: { id?: string };
    }>;
  }>;
  status?: {
    displayClock?: string;
    type?: { state?: string; completed?: boolean; shortDetail?: string; detail?: string };
  };
}

function mapStatus(state?: string, shortDetail?: string): MatchStatus {
  if (state === "in") {
    if (shortDetail?.toUpperCase() === "HT") return "HT";
    return "LIVE";
  }
  if (state === "post") return "FT";
  return "UPCOMING";
}

function parseForm(formStr?: string): ("W" | "L" | "D" | "N")[] {
  if (!formStr) return ["W", "D", "W", "L", "W"];
  return formStr
    .toUpperCase()
    .split("")
    .slice(-5)
    .map((c) => (c === "W" || c === "L" || c === "D" ? c : "N"));
}

async function fetchLeagueEvents(feed: (typeof FOOTBALL_FEEDS)[number], dateParam?: string): Promise<Match[]> {
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const qs = dateParam && /^\d{8}$/.test(dateParam) ? `?dates=${dateParam}` : "";
    const res = await fetch(`https://site.api.espn.com/apis/site/v2/sports/soccer/${feed.slug}/scoreboard${qs}`, {
      signal: controller.signal,
      next: { revalidate: dateParam ? 3600 : 45 },
    });
    clearTimeout(timer);
    if (!res.ok) return [];
    const data = (await res.json()) as { events?: EspnEvent[] };
    const events = data.events ?? [];

    return events.slice(0, 6).map((ev) => {
      const comp = ev.competitions?.[0];
      const home = comp?.competitors?.find((c) => c.homeAway === "home") ?? comp?.competitors?.[0];
      const away = comp?.competitors?.find((c) => c.homeAway === "away") ?? comp?.competitors?.[1];
      const status = mapStatus(ev.status?.type?.state, ev.status?.type?.shortDetail);
      const scoreA = home?.score ?? "0";
      const scoreB = away?.score ?? "0";
      const clock = ev.status?.displayClock || ev.status?.type?.shortDetail || "";
      const codeA = home?.team?.abbreviation || "HOME";
      const codeB = away?.team?.abbreviation || "AWAY";
      const nameA = home?.team?.displayName || codeA;
      const nameB = away?.team?.displayName || codeB;
      const shortA = home?.team?.shortDisplayName || nameA;
      const shortB = away?.team?.shortDisplayName || nameB;
      const numA = Number(scoreA) || 0;
      const numB = Number(scoreB) || 0;
      const winProbA =
        status === "FT"
          ? numA > numB
            ? 100
            : numA < numB
              ? 0
              : 50
          : numA > numB
            ? 68
            : numA < numB
              ? 22
              : 44;
      const broadcasts = comp?.broadcasts?.flatMap((b) => b.names ?? []) ?? [];
      const venue = comp?.venue?.fullName || `${feed.name} Stadium`;
      const city = comp?.venue?.address?.city || "";
      const recA = home?.records?.[0]?.summary;
      const recB = away?.records?.[0]?.summary;

      return {
        id: `espn-${feed.id}-${ev.id}`,
        sport: "football",
        leagueId: feed.id,
        leagueName: feed.name,
        leagueShort: feed.short,
        isInternational: feed.intl,
        gender: `${feed.name} ${nameA} ${nameB}`.toLowerCase().includes("women") ? "women" : "men",
        source: "espn-live",
        status,
        startTimeIso: ev.date || new Date().toISOString(),
        title: `${nameA} vs ${nameB} — ${feed.name}`,
        shortScoreA: status === "UPCOMING" ? "vs" : scoreA,
        subScoreA: status === "UPCOMING" ? clock || "Scheduled" : status === "LIVE" ? `${clock} LIVE` : status,
        shortScoreB: status === "UPCOMING" ? "" : scoreB,
        subScoreB: status === "UPCOMING" ? city || feed.short : "ESPN Live Feed",
        statusLine:
          status === "LIVE"
            ? `${clock} • Live ${feed.name} feed via ESPN`
            : status === "FT"
              ? `Full Time • ${ev.status?.type?.detail || "Final"}`
              : `${ev.status?.type?.detail || "Upcoming fixture"}`,
        bubbleTicker:
          status === "UPCOMING"
            ? `${codeA} vs ${codeB} • ${feed.short}`
            : `${codeA} ${scoreA}–${scoreB} ${codeB} • ${status === "LIVE" ? clock : status}`,
        bubbleDetail: `${feed.name} • ${venue}`,
        teamA: {
          code: codeA,
          name: nameA,
          shortName: shortA,
          color: home?.team?.color ? `#${home.team.color}` : "#10b981",
          accent: home?.team?.alternateColor ? `#${home.team.alternateColor}` : "#06b6d4",
          logoUrl: home?.team?.logo,
          form: parseForm(home?.form),
          ranking: recA ? `Rec ${recA}` : undefined,
        },
        teamB: {
          code: codeB,
          name: nameB,
          shortName: shortB,
          color: away?.team?.color ? `#${away.team.color}` : "#3b82f6",
          accent: away?.team?.alternateColor ? `#${away.team.alternateColor}` : "#8b5cf6",
          logoUrl: away?.team?.logo,
          form: parseForm(away?.form),
          ranking: recB ? `Rec ${recB}` : undefined,
        },
        winProbA,
        winProbB: Math.max(0, 100 - winProbA),
        winProbTimeline: [
          { label: "Start", a: 45, b: 30 },
          { label: clock || "Now", a: winProbA, b: Math.max(0, 100 - winProbA) },
        ],
        h2h: { played: 0, teamAWins: 0, teamBWins: 0, draws: 0, recent: ["Live metadata synced via ESPN"] },
        meta: {
          venue,
          city,
          attendance: comp?.attendance ? comp.attendance.toLocaleString() : undefined,
          weather: "Live venue feed",
          temp: "—",
          officials: "Click match for full ESPN summary",
          broadcast: broadcasts.length > 0 ? broadcasts : ["League Broadcast"],
          series: feed.name,
        },
        commentary: (comp?.details ?? []).slice(0, 12).map((d, idx) => ({
          id: `ed-${ev.id}-${idx}`,
          stamp: d.clock?.displayValue || `${idx + 1}'`,
          badge: d.type?.text?.toUpperCase().includes("GOAL")
            ? "GOAL"
            : d.type?.text?.toUpperCase().includes("RED")
              ? "RC"
              : d.type?.text?.toUpperCase().includes("YELLOW")
                ? "YC"
                : "INFO",
          tone: d.type?.text?.toUpperCase().includes("GOAL")
            ? "emerald"
            : d.type?.text?.toUpperCase().includes("RED")
              ? "crimson"
              : d.type?.text?.toUpperCase().includes("YELLOW")
                ? "amber"
                : "cyan",
          title: d.type?.text || "Key Moment",
          text: `${d.athletesInvolved?.map((a) => a.displayName).filter(Boolean).join(", ") || "Action"} (${d.type?.text || "Event"})`,
          category: d.type?.text?.toUpperCase().includes("GOAL")
            ? "goal"
            : d.type?.text?.toUpperCase().includes("CARD")
              ? "card"
              : "info",
        })),
        espnLeagueSlug: feed.slug,
        espnEventId: ev.id,
      } satisfies Match;
    });
  } catch {
    return [];
  }
}

async function fetchLeagueStanding(feed: (typeof FOOTBALL_FEEDS)[number]): Promise<LeagueStandings | null> {
  if (!feed.standings) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 2500);
    const res = await fetch(`https://site.api.espn.com/apis/v2/sports/soccer/${feed.slug}/standings`, {
      signal: controller.signal,
      next: { revalidate: 300 },
    });
    clearTimeout(timer);
    if (!res.ok) return null;
    const data = (await res.json()) as {
      children?: Array<{
        season?: { displayName?: string };
        standings?: {
          entries?: Array<{
            team?: { abbreviation?: string; displayName?: string; logos?: Array<{ href?: string }> };
            stats?: Array<{ name?: string; value?: number; displayValue?: string }>;
          }>;
        };
      }>;
    };
    const entries = data.children?.[0]?.standings?.entries ?? [];
    if (entries.length === 0) return null;

    const getStat = (stats: Array<{ name?: string; value?: number; displayValue?: string }> | undefined, name: string) =>
      stats?.find((s) => s.name === name);

    const rows: StandingRow[] = entries.slice(0, 12).map((e, i) => ({
      rank: Number(getStat(e.stats, "rank")?.value) || i + 1,
      code: e.team?.abbreviation || "TM",
      name: e.team?.displayName || "Team",
      played: Number(getStat(e.stats, "gamesPlayed")?.value) || 0,
      won: Number(getStat(e.stats, "wins")?.value) || 0,
      drawn: Number(getStat(e.stats, "ties")?.value) || 0,
      lost: Number(getStat(e.stats, "losses")?.value) || 0,
      metricLabel: "GD",
      metricValue: getStat(e.stats, "pointDifferential")?.displayValue || "0",
      points: Number(getStat(e.stats, "points")?.value) || 0,
      form: ["W", "D", "W", "L", "W"],
      logoUrl: e.team?.logos?.[0]?.href,
    }));

    return {
      leagueId: feed.id,
      leagueName: feed.name,
      sport: "football",
      season: data.children?.[0]?.season?.displayName || "2026/27",
      columns: { metricTitle: "GD", hasDraw: true },
      source: "espn-live",
      rows,
    };
  } catch {
    return null;
  }
}

async function getStandingsCached(): Promise<LeagueStandings[]> {
  if (cachedStandings && Date.now() - cachedStandings.ts < STANDINGS_TTL_MS) {
    return cachedStandings.rows;
  }
  if (standingsInFlight) return standingsInFlight;
  standingsInFlight = Promise.all(FOOTBALL_FEEDS.filter((f) => f.standings).map(fetchLeagueStanding))
    .then((raw) => {
      const rows = raw.filter((s): s is LeagueStandings => s !== null);
      if (rows.length > 0) cachedStandings = { rows, ts: Date.now() };
      return rows;
    })
    .finally(() => {
      standingsInFlight = null;
    });
  return standingsInFlight;
}

async function refreshScoresPayload(validDate?: string): Promise<string> {
  const skipStandings = Boolean(validDate);
  const [eventGroups, standings] = await Promise.all([
    Promise.all(FOOTBALL_FEEDS.map((f) => fetchLeagueEvents(f, validDate))),
    skipStandings ? Promise.resolve([] as LeagueStandings[]) : getStandingsCached(),
  ]);

  const matches = eventGroups.flat();
  const payload = JSON.stringify({
    ok: true,
    date: validDate || null,
    fetchedAt: new Date().toISOString(),
    leaguesQueried: FOOTBALL_FEEDS.length,
    liveCount: matches.filter((m) => m.status === "LIVE").length,
    totalEspnMatches: matches.length,
    matches,
    standings,
  });

  const key = validDate || "LIVE";
  if (scoreCache.size > 40) {
    const oldest = scoreCache.keys().next().value;
    if (oldest) scoreCache.delete(oldest);
  }
  scoreCache.set(key, { payload, ts: Date.now() });
  return payload;
}

export async function GET(req: NextRequest) {
  const dateParam = req.nextUrl.searchParams.get("date")?.replace(/-/g, "").trim() || "";
  const validDate = /^\d{8}$/.test(dateParam) ? dateParam : undefined;
  const key = validDate || "LIVE";
  const cacheControl = validDate
    ? "public, s-maxage=3600, stale-while-revalidate=7200"
    : "public, s-maxage=30, stale-while-revalidate=120";

  const hit = scoreCache.get(key);
  const age = hit ? Date.now() - hit.ts : Infinity;
  const freshMs = validDate ? PAST_TTL_MS : LIVE_FRESH_MS;
  const staleMs = validDate ? PAST_TTL_MS * 2 : LIVE_STALE_MS;

  if (hit && age < freshMs) {
    return new NextResponse(hit.payload, {
      status: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": cacheControl, "X-PulsePitch-Cache": "HIT" },
    });
  }

  // SWR: return stale live scores instantly while refreshing in the background
  if (hit && age < staleMs) {
    if (!scoreInFlight.has(key)) {
      const p = refreshScoresPayload(validDate).finally(() => scoreInFlight.delete(key));
      scoreInFlight.set(key, p);
    }
    return new NextResponse(hit.payload, {
      status: 200,
      headers: { "Content-Type": "application/json", "Cache-Control": cacheControl, "X-PulsePitch-Cache": "STALE" },
    });
  }

  let promise = scoreInFlight.get(key);
  if (!promise) {
    promise = refreshScoresPayload(validDate).finally(() => scoreInFlight.delete(key));
    scoreInFlight.set(key, promise);
  }
  const payload = await promise;
  return new NextResponse(payload, {
    status: 200,
    headers: { "Content-Type": "application/json", "Cache-Control": cacheControl, "X-PulsePitch-Cache": "MISS" },
  });
}
