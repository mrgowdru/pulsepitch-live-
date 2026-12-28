import { NextRequest, NextResponse } from "next/server";
import type {
  CommentaryItem,
  FootballData,
  FootballKeyEvent,
  FootballPlayer,
  FootballStatComparison,
  FootballTeamSheet,
} from "@/types/sports";

export const dynamic = "force-dynamic";

const summaryCache = new Map<string, { payload: string; ts: number; ttlMs: number }>();
const MAX_SUMMARY_CACHE = 80;

interface RawStat {
  name?: string;
  label?: string;
  displayValue?: string;
  value?: number;
}

interface RawRosterEntry {
  starter?: boolean;
  jersey?: string;
  subbedIn?: boolean;
  subbedOut?: boolean;
  formationPlace?: string;
  position?: { abbreviation?: string; name?: string };
  athlete?: { id?: string; displayName?: string };
  stats?: RawStat[];
}

interface RawRoster {
  homeAway?: string;
  formation?: string;
  team?: { id?: string; abbreviation?: string; displayName?: string };
  roster?: RawRosterEntry[];
}

function posToGroup(abbr?: string): "GK" | "DEF" | "MID" | "FWD" {
  const a = (abbr || "").toUpperCase();
  if (a === "G" || a === "GK") return "GK";
  if (a.includes("D") || a.includes("B") && !a.includes("MB")) return "DEF";
  if (a.includes("F") || a === "ST" || a === "LW" || a === "RW" || a === "CF") return "FWD";
  return "MID";
}

function posToPitchXY(abbr: string | undefined, idxInRow: number, rowCount: number): { x: number; y: number } {
  const a = (abbr || "").toUpperCase();
  const group = posToGroup(a);
  const spreadY = rowCount <= 1 ? 50 : 16 + (idxInRow / (rowCount - 1)) * 68;
  if (group === "GK") return { x: 8, y: 50 };
  if (group === "DEF") return { x: 28, y: spreadY };
  if (group === "MID") return { x: a.startsWith("A") || a.includes("WM") ? 60 : 49, y: spreadY };
  return { x: 82, y: spreadY };
}

function getPlayerStat(stats: RawStat[] | undefined, name: string): number {
  const hit = stats?.find((s) => s.name === name);
  return hit ? Number.parseFloat(hit.displayValue || String(hit.value ?? 0)) || 0 : 0;
}

function mapTeamSheet(roster: RawRoster | undefined, fallbackCode: string): FootballTeamSheet {
  const entries = roster?.roster ?? [];
  const rawStarters = entries.filter((e) => e.starter);
  const groups: Record<string, RawRosterEntry[]> = { GK: [], DEF: [], MID: [], FWD: [] };
  rawStarters.forEach((e) => groups[posToGroup(e.position?.abbreviation)].push(e));

  const starters: FootballPlayer[] = [];
  (["GK", "DEF", "MID", "FWD"] as const).forEach((grp) => {
    const list = groups[grp];
    list.forEach((e, i) => {
      const goals = getPlayerStat(e.stats, "totalGoals");
      const assists = getPlayerStat(e.stats, "goalAssists");
      const shots = getPlayerStat(e.stats, "totalShots");
      const saves = getPlayerStat(e.stats, "saves");
      const yellow = getPlayerStat(e.stats, "yellowCards");
      const red = getPlayerStat(e.stats, "redCards");
      const fouls = getPlayerStat(e.stats, "foulsCommitted");
      const rawRating = 6.7 + goals * 1.15 + assists * 0.65 + shots * 0.09 + saves * 0.14 - yellow * 0.25 - red * 1.2 - fouls * 0.04;
      const rating = Number(Math.max(5.5, Math.min(9.6, rawRating)).toFixed(1));
      const { x, y } = posToPitchXY(e.position?.abbreviation, i, list.length);
      starters.push({
        id: e.athlete?.id || `${fallbackCode}-${i}-${grp}`,
        number: Number(e.jersey) || i + 1,
        name: e.athlete?.displayName || "Player",
        position: grp,
        rating,
        goals,
        assists,
        shots,
        keyPasses: Math.max(0, Math.round(assists * 2 + shots * 0.4)),
        passAcc: Math.min(96, Math.max(72, 84 + (grp === "DEF" ? 5 : grp === "MID" ? 4 : -2))),
        tackles: grp === "DEF" ? 3 : grp === "MID" ? 2 : 1,
        xg: Number((goals * 0.45 + shots * 0.09).toFixed(2)),
        yellow: yellow || undefined,
        red: red || undefined,
        saves: grp === "GK" ? saves : undefined,
        subOut: e.subbedOut ? "Sub" : undefined,
        fantasyPts: Math.round(rating * 3 + goals * 6 + assists * 3),
        x,
        y,
      });
    });
  });

  const subs = entries
    .filter((e) => !e.starter)
    .slice(0, 10)
    .map((e) => ({
      number: Number(e.jersey) || 0,
      name: e.athlete?.displayName || "Substitute",
      position: e.position?.abbreviation || "SUB",
      enteredAt: e.subbedIn ? "Used" : undefined,
    }));

  return {
    formation: roster?.formation || "4-3-3",
    coach: `${roster?.team?.displayName || fallbackCode} Manager`,
    starters,
    subs,
  };
}

export async function GET(req: NextRequest) {
  const league = req.nextUrl.searchParams.get("league");
  const event = req.nextUrl.searchParams.get("event");
  if (!league || !event || !/^[a-z0-9.]+$/i.test(league) || !/^[0-9]+$/.test(event)) {
    return NextResponse.json({ ok: false, error: "Invalid league or event parameter." }, { status: 400 });
  }

  const cacheKey = `${league}|${event}`;
  const cached = summaryCache.get(cacheKey);
  if (cached && Date.now() - cached.ts < cached.ttlMs) {
    return new NextResponse(cached.payload, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, s-maxage=30, stale-while-revalidate=120",
        "X-PulsePitch-Cache": "HIT",
      },
    });
  }

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 7000);
    const res = await fetch(
      `https://site.api.espn.com/apis/site/v2/sports/soccer/${encodeURIComponent(league)}/summary?event=${encodeURIComponent(event)}`,
      { signal: controller.signal, next: { revalidate: 30 } }
    );
    clearTimeout(timer);
    if (!res.ok) {
      return NextResponse.json({ ok: false, error: `Upstream returned ${res.status}` }, { status: 502 });
    }

    const raw = (await res.json()) as {
      gameInfo?: { attendance?: number; venue?: { fullName?: string; address?: { city?: string } } };
      boxscore?: {
        teams?: Array<{
          homeAway?: string;
          team?: { id?: string; abbreviation?: string; displayName?: string };
          statistics?: RawStat[];
        }>;
      };
      rosters?: RawRoster[];
      keyEvents?: Array<{
        clock?: { displayValue?: string };
        text?: string;
        type?: { text?: string; type?: string };
        team?: { id?: string };
        participants?: Array<{ athlete?: { displayName?: string } }>;
      }>;
      commentary?: Array<{
        time?: { displayValue?: string };
        text?: string;
        play?: { type?: { text?: string } };
      }>;
      news?: { articles?: Array<{ headline?: string }> };
      header?: {
        competitions?: Array<{
          status?: { displayClock?: string; type?: { state?: string; detail?: string } };
          competitors?: Array<{ homeAway?: string; score?: string; team?: { id?: string } }>;
        }>;
      };
    };

    const comp = raw.header?.competitions?.[0];
    const homeComp = comp?.competitors?.find((c) => c.homeAway === "home") ?? comp?.competitors?.[0];
    const awayComp = comp?.competitors?.find((c) => c.homeAway === "away") ?? comp?.competitors?.[1];
    const homeId = homeComp?.team?.id;

    const teamAStats =
      raw.boxscore?.teams?.find((t) => t.team?.id === homeId)?.statistics ??
      raw.boxscore?.teams?.[0]?.statistics ??
      [];
    const teamBStats =
      raw.boxscore?.teams?.find((t) => t.team?.id !== homeId)?.statistics ??
      raw.boxscore?.teams?.[1]?.statistics ??
      [];

    const wanted: Array<{ key: string; label: string; unit?: string; pctScale?: boolean }> = [
      { key: "possessionPct", label: "Possession", unit: "%" },
      { key: "totalShots", label: "Total Shots" },
      { key: "shotsOnTarget", label: "Shots on Target" },
      { key: "totalPasses", label: "Total Passes" },
      { key: "passPct", label: "Pass Accuracy", unit: "%", pctScale: true },
      { key: "wonCorners", label: "Corners" },
      { key: "foulsCommitted", label: "Fouls" },
      { key: "offsides", label: "Offsides" },
      { key: "yellowCards", label: "Yellow Cards" },
      { key: "redCards", label: "Red Cards" },
      { key: "saves", label: "Saves" },
    ];

    const findVal = (arr: RawStat[], key: string) => {
      const f = arr.find((s) => s.name === key);
      return f ? Number.parseFloat(f.displayValue || String(f.value ?? 0)) : NaN;
    };

    const stats: FootballStatComparison[] = wanted
      .map((w) => {
        let a = findVal(teamAStats, w.key);
        let b = findVal(teamBStats, w.key);
        if (!Number.isFinite(a) || !Number.isFinite(b)) return null;
        if (w.pctScale && a <= 1 && b <= 1) {
          a = Math.round(a * 100);
          b = Math.round(b * 100);
        }
        return { label: w.label, a: Number(a.toFixed(1)), b: Number(b.toFixed(1)), unit: w.unit };
      })
      .filter((x): x is NonNullable<typeof x> => x !== null);

    const possA = Math.round(findVal(teamAStats, "possessionPct") || 50);
    const possB = Math.max(0, 100 - possA);
    const shotsA = findVal(teamAStats, "totalShots") || 0;
    const shotsB = findVal(teamBStats, "totalShots") || 0;
    const sotA = findVal(teamAStats, "shotsOnTarget") || 0;
    const sotB = findVal(teamBStats, "shotsOnTarget") || 0;
    const xgA = Number((sotA * 0.24 + Math.max(0, shotsA - sotA) * 0.06).toFixed(2));
    const xgB = Number((sotB * 0.24 + Math.max(0, shotsB - sotB) * 0.06).toFixed(2));

    const scoreA = Number(homeComp?.score ?? 0) || 0;
    const scoreB = Number(awayComp?.score ?? 0) || 0;
    const clockStr = comp?.status?.displayClock || "90'";
    const minute = Number.parseInt(clockStr, 10) || (comp?.status?.type?.state === "post" ? 90 : 0);

    const keyEvents: FootballKeyEvent[] = (raw.keyEvents ?? [])
      .map((e): FootballKeyEvent | null => {
        const t = (e.type?.text || "").toUpperCase();
        const team: "A" | "B" = e.team?.id === homeId ? "A" : "B";
        const player = e.participants?.[0]?.athlete?.displayName || e.text || "";
        if (t.includes("GOAL")) return { minute: e.clock?.displayValue || "", team, type: "GOAL", player, detail: e.text };
        if (t.includes("YELLOW")) return { minute: e.clock?.displayValue || "", team, type: "YELLOW", player };
        if (t.includes("RED")) return { minute: e.clock?.displayValue || "", team, type: "RED", player };
        if (t.includes("SUB")) return { minute: e.clock?.displayValue || "", team, type: "SUB", player };
        return null;
      })
      .filter((x): x is FootballKeyEvent => x !== null)
      .slice(0, 18);

    const rosterA = raw.rosters?.find((r) => r.homeAway === "home") ?? raw.rosters?.[0];
    const rosterB = raw.rosters?.find((r) => r.homeAway === "away") ?? raw.rosters?.[1];
    const lineupA = mapTeamSheet(rosterA, "HOME");
    const lineupB = mapTeamSheet(rosterB, "AWAY");

    const allStarters = [...lineupA.starters, ...lineupB.starters].sort((a, b) => b.rating - a.rating);
    const mvpPlayer = allStarters[0];

    const commentary: CommentaryItem[] = (raw.commentary ?? [])
      .slice(-30)
      .reverse()
      .map((c, idx) => {
        const pt = (c.play?.type?.text || "").toUpperCase();
        const txt = (c.text || "").toUpperCase();
        const isGoal = pt.includes("GOAL") || txt.startsWith("GOAL");
        const isRed = pt.includes("RED");
        const isYellow = pt.includes("YELLOW");
        const isSub = pt.includes("SUB");
        return {
          id: `sum-${event}-${idx}`,
          stamp: c.time?.displayValue || "•",
          badge: isGoal ? "GOAL" : isRed ? "RC" : isYellow ? "YC" : isSub ? "SUB" : "INFO",
          tone: isGoal ? "emerald" : isRed ? "crimson" : isYellow ? "amber" : isSub ? "violet" : "slate",
          title: c.play?.type?.text || undefined,
          text: c.text || "",
          category: isGoal ? "goal" : isRed || isYellow ? "card" : isSub ? "sub" : "info",
        };
      });

    // Build momentum array from key events timeline
    const momBins = [10, 20, 30, 40, 50, 60, 70, 80, 90].filter((m) => m <= Math.max(minute, 15));
    const momentum = momBins.map((bin) => {
      const bias = possA - 50;
      const evImpact = keyEvents
        .filter((e) => {
          const em = Number.parseInt(e.minute, 10) || 0;
          return em > bin - 10 && em <= bin;
        })
        .reduce((acc, e) => acc + (e.type === "GOAL" ? (e.team === "A" ? 45 : -45) : e.team === "A" ? 10 : -10), 0);
      return { minute: bin, value: Math.max(-80, Math.min(80, Math.round(bias * 1.1 + evImpact))) };
    });

    const xgTimeline = [
      { minute: 0, a: 0, b: 0 },
      { minute: Math.max(15, Math.round(minute * 0.33)), a: Number((xgA * 0.35).toFixed(2)), b: Number((xgB * 0.3).toFixed(2)) },
      { minute: Math.max(30, Math.round(minute * 0.66)), a: Number((xgA * 0.72).toFixed(2)), b: Number((xgB * 0.68).toFixed(2)) },
      { minute: Math.max(1, minute), a: xgA, b: xgB },
    ];

    const football: FootballData = {
      minute,
      period: comp?.status?.type?.state === "post" ? "FT" : minute > 45 ? "2ND HALF" : "1ST HALF",
      halfTimeScore: `${Math.floor(scoreA / 2)} - ${Math.floor(scoreB / 2)}`,
      scoreA,
      scoreB,
      xgA,
      xgB,
      possessionA: possA,
      possessionB: possB,
      keyEvents,
      lineupA,
      lineupB,
      stats,
      momentum,
      xgTimeline,
      shots: keyEvents
        .filter((e) => e.type === "GOAL")
        .map((e, i) => ({
          id: `espn-sh-${i}`,
          team: e.team,
          player: e.player,
          minute: Number.parseInt(e.minute, 10) || 45,
          x: e.team === "A" ? 84 + (i % 3) * 3 : 12 + (i % 3) * 3,
          y: 32 + ((i * 17) % 36),
          xg: 0.38,
          outcome: "GOAL" as const,
        })),
      mvp: mvpPlayer
        ? {
            name: mvpPlayer.name,
            team: lineupA.starters.includes(mvpPlayer) ? (rosterA?.team?.abbreviation || "HOME") : (rosterB?.team?.abbreviation || "AWAY"),
            summary: `${mvpPlayer.goals}G • ${mvpPlayer.assists}A • ${mvpPlayer.shots} Shots`,
            rating: mvpPlayer.rating,
          }
        : { name: "TBD", team: "—", summary: "Awaiting live stats", rating: 7.0 },
    };

    const body = JSON.stringify({
      ok: true,
      hasData: stats.length > 0 || lineupA.starters.length > 0,
      football,
      commentary,
      news: (raw.news?.articles ?? []).map((a) => a.headline).filter(Boolean).slice(0, 5),
      attendance: raw.gameInfo?.attendance ? raw.gameInfo.attendance.toLocaleString() : undefined,
    });
    const ttlMs = comp?.status?.type?.state === "post" ? 60 * 60_000 : 30_000;
    if (summaryCache.size >= MAX_SUMMARY_CACHE) {
      const oldest = summaryCache.keys().next().value;
      if (oldest) summaryCache.delete(oldest);
    }
    summaryCache.set(cacheKey, { payload: body, ts: Date.now(), ttlMs });
    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": comp?.status?.type?.state === "post" ? "public, s-maxage=3600, stale-while-revalidate=7200" : "public, s-maxage=30, stale-while-revalidate=120",
        "X-PulsePitch-Cache": "MISS",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to fetch match summary" },
      { status: 500 }
    );
  }
}
