import type { CricsheetIndexItem } from "@/lib/cricsheetParser";

export type ArchiveViewMode = "series" | "match";

export interface SeriesMatchItem extends CricsheetIndexItem {
  matchNumber: number;
}

export interface CricketSeriesSummary {
  id: string;
  title: string;
  event: string;
  kind: "bilateral" | "tournament" | "league";
  leagueId: string;
  leagueShort: string;
  gender: "men" | "women";
  teamA: string;
  teamB: string;
  homeTeam?: string;
  tourTeam?: string;
  startDate: string;
  endDate: string;
  year: string;
  years: string[];
  matchCount: number;
  winsA: number;
  winsB: number;
  draws: number;
  ties: number;
  noResults: number;
  resultSummary: string;
  winner?: string;
  formatLabel: string;
  matches: SeriesMatchItem[];
  _hay?: string;
}

const FRANCHISE_LEAGUES = new Set(["IPL", "BBL", "PSL", "WPL", "CPL", "SA20", "100"]);

const GENERIC_BILATERAL_EVENTS = new Set([
  "icc women's championship",
  "icc world test championship",
  "icc cricket world cup super league",
  "t20i",
  "odi",
  "test",
  "one-day international",
  "test series",
  "t20i series",
  "odi series",
  "the ashes",
  "border-gavaskar trophy",
  "anthony de mello trophy",
  "pataudi trophy",
  "wisden trophy",
  "frank worrell trophy",
  "trans-tasman trophy",
  "chappell-hadlee trophy",
]);

function dateMs(iso: string): number {
  const t = Date.parse(`${iso}T12:00:00Z`);
  return Number.isFinite(t) ? t : 0;
}

function daysBetween(a: string, b: string): number {
  return Math.abs(dateMs(b) - dateMs(a)) / 86_400_000;
}

function parseTourTeams(event: string): { tourTeam: string; homeTeam: string } | null {
  const match = event.match(/^(.+?)\s+(?:tour of|in)\s+(.+?)(?:\s*\(.*\))?$/i);
  if (!match) return null;
  const clean = (s: string) => s.replace(/\s+(women|men|a)$/i, "").replace(/,\s*\d{4}.*$/, "").trim();
  const tourTeam = clean(match[1]);
  const homeTeam = clean(match[2]);
  if (!tourTeam || !homeTeam) return null;
  return { tourTeam, homeTeam };
}

function isBilateralItem(item: CricsheetIndexItem): boolean {
  if (FRANCHISE_LEAGUES.has(item.leagueShort.toUpperCase())) return false;
  const ev = (item.event || "").trim().toLowerCase();
  if (!ev) return true;
  if (/\btour of\b/i.test(ev)) return true;
  if (/^[a-z\s.'()-]+\s+(?:in|v|vs\.?)\s+[a-z\s.'()-]+(?:\s*\(.*\)|\s+\d{4}.*)?$/i.test(ev) && !/world cup|asia cup|league|trophy|qualifier|tournament|tri-?nation|tri-?series/i.test(ev)) {
    return true;
  }
  if (GENERIC_BILATERAL_EVENTS.has(ev)) return true;
  // Exclude obvious multi-team tournaments
  if (/world cup|twenty20|world t20|champions trophy|asia cup|tri-?nation|tri-?series|qualifier|emerging|kwibuka|premier cup|continental|tournament|league 2|trophy|challenge/i.test(ev)) {
    return false;
  }
  return false;
}

function formatNameForShort(leagueShort: string): string {
  const s = leagueShort.toUpperCase();
  if (s === "TEST") return "Test";
  if (s === "ODI") return "ODI";
  if (s === "T20I") return "T20I";
  if (s === "100") return "Hundred";
  return s;
}

function inferGender(item: CricsheetIndexItem): "men" | "women" {
  if (item.gender === "women" || item.gender === "men") return item.gender;
  return item.event.toLowerCase().includes("women") || item.leagueId === "wpl" ? "women" : "men";
}

function canonicalTeamMatch(candidate: string, target: string): boolean {
  const a = candidate.trim().toLowerCase();
  const b = target.trim().toLowerCase();
  return a === b || a.includes(b) || b.includes(a);
}

function buildSeriesSummary(
  group: CricsheetIndexItem[],
  kind: "bilateral" | "tournament" | "league",
  indexNum: number
): CricketSeriesSummary {
  const sorted = [...group].sort((a, b) => a.date.localeCompare(b.date) || a.id.localeCompare(b.id));
  const first = sorted[0];
  const last = sorted[sorted.length - 1];
  const gender = inferGender(first);
  const leagueShort = first.leagueShort.toUpperCase();
  const fmtName = formatNameForShort(leagueShort);
  const event = first.event || `${first.teamA} vs ${first.teamB}`;
  const years = Array.from(new Set(sorted.map((m) => m.year))).sort();
  const year = last.year;

  const matches: SeriesMatchItem[] = sorted.map((m, idx) => ({
    ...m,
    gender: inferGender(m),
    matchNumber: idx + 1,
  }));

  if (kind === "bilateral") {
    const parsedTour = parseTourTeams(event);
    let homeTeam = parsedTour?.homeTeam;
    let tourTeam = parsedTour?.tourTeam;

    let teamA = first.teamA;
    let teamB = first.teamB;
    if (homeTeam && tourTeam) {
      // Align with exact team names used in the Cricsheet matches
      const matchedHome = [first.teamA, first.teamB].find((t) => canonicalTeamMatch(t, homeTeam!));
      const matchedTour = [first.teamA, first.teamB].find((t) => canonicalTeamMatch(t, tourTeam!));
      if (matchedHome && matchedTour && matchedHome !== matchedTour) {
        homeTeam = matchedHome;
        tourTeam = matchedTour;
        teamA = matchedHome;
        teamB = matchedTour;
      }
    } else {
      const pair = [first.teamA, first.teamB].sort();
      teamA = pair[0];
      teamB = pair[1];
    }

    let winsA = 0;
    let winsB = 0;
    let draws = 0;
    let ties = 0;
    let noResults = 0;

    for (const m of sorted) {
      if (m.winner) {
        if (m.winner === teamA) winsA += 1;
        else if (m.winner === teamB) winsB += 1;
      } else {
        const res = (m.result || "").toLowerCase();
        if (res.includes("draw")) draws += 1;
        else if (res.includes("tie")) ties += 1;
        else if (res.includes("no result") || res.includes("abandon")) noResults += 1;
      }
    }

    const extras: string[] = [];
    if (draws > 0) extras.push(`${draws} ${draws === 1 ? "draw" : "draws"}`);
    if (ties > 0) extras.push(`${ties} ${ties === 1 ? "tie" : "ties"}`);
    if (noResults > 0) extras.push(`${noResults} NR`);
    const extraStr = extras.length > 0 ? ` (${extras.join(", ")})` : "";

    let winner: string | undefined;
    let resultSummary: string;
    if (winsA > winsB) {
      winner = teamA;
      resultSummary = `${teamA} won ${winsA}–${winsB}${extraStr}`;
    } else if (winsB > winsA) {
      winner = teamB;
      resultSummary = `${teamB} won ${winsB}–${winsA}${extraStr}`;
    } else if (winsA === 0 && winsB === 0) {
      if (draws > 0) resultSummary = `Series drawn 0–0${extraStr}`;
      else if (ties > 0) resultSummary = `Series tied${extraStr}`;
      else resultSummary = `No result${extraStr}`;
    } else {
      resultSummary = `Series drawn ${winsA}–${winsB}${extraStr}`;
    }

    const countLabel =
      sorted.length === 1 ? `Only ${fmtName}` : `${sorted.length}-Match ${fmtName} Series`;
    const baseTitle =
      parsedTour
        ? event
        : gender === "women" && !/women/i.test(event)
          ? `${teamA} vs ${teamB} (Women)`
          : `${teamA} vs ${teamB}`;
    const title =
      parsedTour || /\btour of\b/i.test(event)
        ? `${baseTitle} — ${countLabel}`
        : `${baseTitle} — ${countLabel}${event && !GENERIC_BILATERAL_EVENTS.has(event.toLowerCase()) ? ` (${event})` : ""}`;

    const slugTeams = [teamA, teamB].sort().join("-").toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const id = `series|${gender}|${leagueShort}|${slugTeams}|${first.date}|${indexNum}`;
    const teamHay = Array.from(new Set(sorted.flatMap((m) => [m.teamA, m.teamB, m.venue, m.city, m.winner]))).join(" ");

    return {
      id,
      title,
      event,
      kind,
      leagueId: first.leagueId,
      leagueShort,
      gender,
      teamA,
      teamB,
      homeTeam,
      tourTeam,
      startDate: first.date,
      endDate: last.date,
      year,
      years,
      matchCount: sorted.length,
      winsA,
      winsB,
      draws,
      ties,
      noResults,
      resultSummary,
      winner,
      formatLabel: countLabel,
      matches,
      _hay: `${title} ${event} ${teamHay} ${leagueShort} ${years.join(" ")} ${resultSummary}`.toLowerCase(),
    };
  }

  // Tournament or Franchise League
  const yearLabel = years.length > 1 ? `${years[0]}–${years[years.length - 1].slice(-2)}` : years[0];
  const title = event.includes(yearLabel) || /\b20\d\d\b/.test(event) ? event : `${event} ${yearLabel}`;
  const finalMatch = last;
  const winner = finalMatch.winner || undefined;
  const resultSummary =
    sorted.length === 1
      ? finalMatch.result
      : winner
        ? `Latest/Final: ${winner} won (${sorted.length} matches)`
        : `${sorted.length} matches • ${finalMatch.result}`;

  const uniqueTeams = Array.from(new Set(sorted.flatMap((m) => [m.teamA, m.teamB])));
  const id = `event|${gender}|${leagueShort}|${event.toLowerCase().replace(/[^a-z0-9]+/g, "-")}|${first.date}|${indexNum}`;
  const hay = `${title} ${event} ${uniqueTeams.join(" ")} ${sorted.map((m) => `${m.venue} ${m.city}`).join(" ")} ${leagueShort} ${years.join(" ")}`.toLowerCase();

  return {
    id,
    title,
    event,
    kind,
    leagueId: first.leagueId,
    leagueShort,
    gender,
    teamA: finalMatch.teamA,
    teamB: finalMatch.teamB,
    startDate: first.date,
    endDate: last.date,
    year,
    years,
    matchCount: sorted.length,
    winsA: 0,
    winsB: 0,
    draws: 0,
    ties: 0,
    noResults: 0,
    resultSummary,
    winner,
    formatLabel:
      kind === "league"
        ? `${sorted.length}-Match Season`
        : `${sorted.length}-Match ${fmtName} Tournament`,
    matches,
    _hay: hay,
  };
}

/**
 * Groups raw Cricsheet match records into bilateral tour series (3-match / 5-match / etc.),
 * multi-team tournaments, and franchise league seasons, sorted newest-ended first.
 */
export function groupCricketSeries(items: CricsheetIndexItem[]): CricketSeriesSummary[] {
  const bilateralBuckets = new Map<string, CricsheetIndexItem[]>();
  const eventBuckets = new Map<string, CricsheetIndexItem[]>();

  for (const m of items) {
    const gender = inferGender(m);
    const lShort = m.leagueShort.toUpperCase();
    if (isBilateralItem(m)) {
      const pair = [m.teamA, m.teamB].sort().join("||").toLowerCase();
      const evLower = (m.event || "").trim().toLowerCase();
      // Keep explicit "tour of" / "X in Y" series isolated from generic ICC umbrella events
      const evTag = /\b(tour of|in)\b/i.test(evLower) ? evLower : "__bilateral__";
      const key = `${gender}|${lShort}|${pair}|${evTag}`;
      const list = bilateralBuckets.get(key);
      if (list) list.push(m);
      else bilateralBuckets.set(key, [m]);
    } else {
      const evKey = (m.event || lShort).trim().toLowerCase();
      const key = `${gender}|${lShort}|${evKey}`;
      const list = eventBuckets.get(key);
      if (list) list.push(m);
      else eventBuckets.set(key, [m]);
    }
  }

  const series: CricketSeriesSummary[] = [];
  let seq = 0;

  // Split bilateral buckets by format-appropriate gap (handles 2, 3, 4, 5-match series cleanly)
  bilateralBuckets.forEach((bucket) => {
    const sorted = [...bucket].sort((a, b) => a.date.localeCompare(b.date));
    const lShort = sorted[0].leagueShort.toUpperCase();
    const maxGapDays = lShort === "TEST" ? 65 : lShort === "ODI" ? 35 : 30;
    let current: CricsheetIndexItem[] = [sorted[0]];
    for (let i = 1; i < sorted.length; i++) {
      if (daysBetween(sorted[i - 1].date, sorted[i].date) > maxGapDays) {
        series.push(buildSeriesSummary(current, "bilateral", seq++));
        current = [sorted[i]];
      } else {
        current.push(sorted[i]);
      }
    }
    series.push(buildSeriesSummary(current, "bilateral", seq++));
  });

  // Split tournaments / franchise leagues into seasons (gap > 120 days)
  eventBuckets.forEach((bucket) => {
    const sorted = [...bucket].sort((a, b) => a.date.localeCompare(b.date));
    const isLeague = FRANCHISE_LEAGUES.has(sorted[0].leagueShort.toUpperCase());
    const maxGapDays = 120;
    let current: CricsheetIndexItem[] = [sorted[0]];
    for (let i = 1; i < sorted.length; i++) {
      if (daysBetween(sorted[i - 1].date, sorted[i].date) > maxGapDays) {
        series.push(buildSeriesSummary(current, isLeague ? "league" : "tournament", seq++));
        current = [sorted[i]];
      } else {
        current.push(sorted[i]);
      }
    }
    series.push(buildSeriesSummary(current, isLeague ? "league" : "tournament", seq++));
  });

  // Newest completed series first
  series.sort((a, b) => b.endDate.localeCompare(a.endDate) || b.matchCount - a.matchCount);
  return series;
}

/**
 * Strips internal `_hay` and `_gender` index fields from both the series and every nested match before serializing to clients.
 */
export function serializeSeries(s: CricketSeriesSummary): Omit<CricketSeriesSummary, "_hay"> {
  const { _hay, matches, ...rest } = s;
  void _hay;
  const cleanMatches = matches.map((m) => {
    const copy = { ...(m as SeriesMatchItem & { _hay?: string; _gender?: string }) };
    delete copy._hay;
    delete copy._gender;
    return copy;
  });
  return { ...rest, matches: cleanMatches };
}
