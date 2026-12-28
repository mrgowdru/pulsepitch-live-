import type {
  CommentaryItem,
  CricketBatter,
  CricketBowler,
  CricketInnings,
  FallOfWicket,
  Match,
  Partnership,
} from "@/types/sports";

export interface CricsheetIndexItem {
  id: string;
  zip: string;
  entry: string;
  date: string;
  year: string;
  leagueId: string;
  leagueShort: string;
  event: string;
  fmt: string;
  teamA: string;
  teamB: string;
  winner: string;
  result: string;
  venue: string;
  city: string;
  gender?: "men" | "women";
}

const TEAM_COLORS: Record<string, string> = {
  India: "#10b981",
  Australia: "#f59e0b",
  England: "#3b82f6",
  "South Africa": "#22c55e",
  Pakistan: "#16a34a",
  "New Zealand": "#94a3b8",
  "West Indies": "#a855f7",
  "Sri Lanka": "#0ea5e9",
  Bangladesh: "#14b8a6",
  Afghanistan: "#2563eb",
  Zimbabwe: "#ef4444",
  Ireland: "#22c55e",
  "Mumbai Indians": "#3b82f6",
  "Chennai Super Kings": "#eab308",
  "Royal Challengers Bengaluru": "#ef4444",
  "Royal Challengers Bangalore": "#ef4444",
  "Kolkata Knight Riders": "#8b5cf6",
  "Sunrisers Hyderabad": "#f97316",
  "Rajasthan Royals": "#ec4899",
  "Delhi Capitals": "#2563eb",
  "Punjab Kings": "#dc2626",
  "Gujarat Titans": "#0ea5e9",
  "Lucknow Super Giants": "#06b6d4",
  "Sydney Sixers": "#ec4899",
  "Perth Scorchers": "#f97316",
  "Melbourne Stars": "#10b981",
  "Brisbane Heat": "#06b6d4",
  "Adelaide Strikers": "#3b82f6",
  "Hobart Hurricanes": "#8b5cf6",
  "Sydney Thunder": "#84cc16",
  "Melbourne Renegades": "#ef4444",
  "Lahore Qalandars": "#22c55e",
  "Karachi Kings": "#3b82f6",
  "Islamabad United": "#ef4444",
  "Peshawar Zalmi": "#eab308",
};

const SPECIAL_CODES: Record<string, string> = {
  "Royal Challengers Bengaluru": "RCB",
  "Royal Challengers Bangalore": "RCB",
  "Chennai Super Kings": "CSK",
  "Mumbai Indians": "MI",
  "Kolkata Knight Riders": "KKR",
  "Sunrisers Hyderabad": "SRH",
  "Rajasthan Royals": "RR",
  "Delhi Capitals": "DC",
  "Punjab Kings": "PBKS",
  "Gujarat Titans": "GT",
  "Lucknow Super Giants": "LSG",
  "West Indies": "WI",
  "South Africa": "SA",
  "New Zealand": "NZ",
  "Sri Lanka": "SL",
  "United States of America": "USA",
  "United Arab Emirates": "UAE",
  "Papua New Guinea": "PNG",
  "Sunrisers Eastern Cape": "SEC",
  "MI Cape Town": "MICT",
  "Paarl Royals": "PR",
  "Pretoria Capitals": "PC",
  "Durban's Super Giants": "DSG",
  "Joburg Super Kings": "JSK",
};

function makeCode(name: string): string {
  if (SPECIAL_CODES[name]) return SPECIAL_CODES[name];
  const words = name.split(/[^A-Za-z]+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  if (words.length === 2) return (words[0][0] + words[1].slice(0, 2)).toUpperCase();
  return words.slice(0, 4).map((w) => w[0]).join("").toUpperCase();
}

function shortName(name: string): string {
  return name
    .replace("Royal Challengers Bengaluru", "RCB")
    .replace("Royal Challengers Bangalore", "RCB")
    .replace("Chennai Super Kings", "CSK")
    .replace("Mumbai Indians", "MI")
    .replace("Kolkata Knight Riders", "KKR")
    .replace("Sunrisers Hyderabad", "SRH")
    .replace("Rajasthan Royals", "RR")
    .replace("Lucknow Super Giants", "LSG")
    .replace("United States of America", "USA")
    .replace("United Arab Emirates", "UAE");
}

function ballsToOvers(balls: number, perOver: number): string {
  return `${Math.floor(balls / perOver)}.${balls % perOver}`;
}

interface RawDelivery {
  batter?: string;
  non_striker?: string;
  bowler?: string;
  extras?: { wides?: number; noballs?: number; byes?: number; legbyes?: number; penalty?: number };
  runs?: { batter?: number; extras?: number; total?: number; non_boundary?: boolean };
  wickets?: Array<{
    kind?: string;
    player_out?: string;
    fielders?: Array<{ name?: string }>;
  }>;
}

interface RawCricsheet {
  info?: {
    dates?: string[];
    gender?: string;
    match_type?: string;
    team_type?: string;
    overs?: number;
    teams?: string[];
    players?: Record<string, string[]>;
    venue?: string;
    city?: string;
    toss?: { winner?: string; decision?: string };
    outcome?: { winner?: string; by?: { runs?: number; wickets?: number }; result?: string };
    officials?: { umpires?: string[]; tv_umpires?: string[]; match_referees?: string[] };
    player_of_match?: string[];
    event?: { name?: string; match_number?: number | string; stage?: string };
  };
  innings?: Array<{
    team?: string;
    overs?: Array<{ over?: number; deliveries?: RawDelivery[] }>;
  }>;
}

function fmtDismissal(kind: string, fielders: string[], bowler: string): string {
  const f = fielders.join(", ");
  if (kind === "caught") return f ? `c ${f} b ${bowler}` : `c & b ${bowler}`;
  if (kind === "caught and bowled") return `c & b ${bowler}`;
  if (kind === "bowled") return `b ${bowler}`;
  if (kind === "lbw") return `lbw b ${bowler}`;
  if (kind === "stumped") return `st ${f} b ${bowler}`;
  if (kind === "run out") return f ? `run out (${f})` : "run out";
  if (kind === "hit wicket") return `hit wkt b ${bowler}`;
  return `${kind} b ${bowler}`;
}

export function parseCricsheetMatch(raw: RawCricsheet, meta: CricsheetIndexItem): Match {
  const info = raw.info ?? {};
  const inningsRaw = raw.innings ?? [];
  const teams = info.teams ?? [meta.teamA, meta.teamB];
  const ballsPerOver = meta.leagueId === "hundred" ? 5 : 6;
  const rawType = (info.match_type || "T20").toUpperCase();
  const fmt: "T20I" | "ODI" | "TEST" | "T20" | "HUNDRED" =
    meta.leagueId === "hundred"
      ? "HUNDRED"
      : rawType === "TEST"
        ? "TEST"
        : rawType === "ODI"
          ? "ODI"
          : info.team_type === "international"
            ? "T20I"
            : "T20";
  const totalOvers = fmt === "ODI" ? 50 : fmt === "TEST" ? 90 : Number(info.overs) || 20;

  // For Tests take the last 2 completed innings for clear chase/result visualization, else first 2
  const selectedRawInnings =
    fmt === "TEST" && inningsRaw.length > 2 ? inningsRaw.slice(-2) : inningsRaw.slice(0, 2);

  const parsedInnings: CricketInnings[] = [];
  let commentary: CommentaryItem[] = [];

  selectedRawInnings.forEach((inn, innIdx) => {
    const tName = inn.team || teams[innIdx % 2] || "Team";
    const tCode = makeCode(tName);
    const batOrder: string[] = [];
    const batStats = new Map<string, { r: number; b: number; f4: number; f6: number; out: boolean; d: string }>();
    const bowlOrder: string[] = [];
    const bowlStats = new Map<string, { balls: number; runs: number; wkts: number; dots: number; wides: number; nbs: number; maidens: number }>();
    const extras = { total: 0, b: 0, lb: 0, w: 0, nb: 0, p: 0 };
    let totalRuns = 0;
    let totalWkts = 0;
    let legalBalls = 0;
    const fow: FallOfWicket[] = [];
    const partnerships: Partnership[] = [];
    let partRuns = 0;
    let partBalls = 0;
    let partBatters = new Set<string>();
    const obo: Array<{ over: number; runs: number; wickets: number; cumulative: number }> = [];
    const innEvents: CommentaryItem[] = [];

    const ensureBat = (name: string) => {
      if (!batStats.has(name)) {
        batOrder.push(name);
        batStats.set(name, { r: 0, b: 0, f4: 0, f6: 0, out: false, d: "not out" });
      }
      return batStats.get(name)!;
    };
    const ensureBowl = (name: string) => {
      if (!bowlStats.has(name)) {
        bowlOrder.push(name);
        bowlStats.set(name, { balls: 0, runs: 0, wkts: 0, dots: 0, wides: 0, nbs: 0, maidens: 0 });
      }
      return bowlStats.get(name)!;
    };

    for (const ov of inn.overs ?? []) {
      const overNum = (ov.over ?? 0) + 1;
      let overRuns = 0;
      let overWkts = 0;
      let overBowlRuns = 0;
      let overLegal = 0;
      let overBowler = "";

      (ov.deliveries ?? []).forEach((deliv, dIdx) => {
        const batter = deliv.batter || "Batter";
        const nonStriker = deliv.non_striker || "";
        const bowler = deliv.bowler || "Bowler";
        overBowler = bowler;
        const bs = ensureBat(batter);
        if (nonStriker) ensureBat(nonStriker);
        const bws = ensureBowl(bowler);
        partBatters.add(batter);
        if (nonStriker) partBatters.add(nonStriker);

        const rBat = deliv.runs?.batter ?? 0;
        const rExt = deliv.runs?.extras ?? 0;
        const rTot = deliv.runs?.total ?? 0;
        const ext = deliv.extras ?? {};
        const isWide = ext.wides !== undefined;
        const isNb = ext.noballs !== undefined;
        const isLegal = !isWide && !isNb;

        totalRuns += rTot;
        overRuns += rTot;
        partRuns += rTot;
        extras.total += rExt;
        if (ext.wides) {
          extras.w += ext.wides;
          bws.wides += ext.wides;
        }
        if (ext.noballs) {
          extras.nb += ext.noballs;
          bws.nbs += ext.noballs;
        }
        if (ext.byes) extras.b += ext.byes;
        if (ext.legbyes) extras.lb += ext.legbyes;
        if (ext.penalty) extras.p += ext.penalty;

        if (isLegal) {
          legalBalls += 1;
          overLegal += 1;
          partBalls += 1;
          bws.balls += 1;
        }
        if (!isWide) bs.b += 1;

        bs.r += rBat;
        if (!deliv.runs?.non_boundary) {
          if (rBat === 4) bs.f4 += 1;
          else if (rBat === 6) bs.f6 += 1;
        }

        const bowlCharge = Math.max(0, rTot - (ext.byes ?? 0) - (ext.legbyes ?? 0) - (ext.penalty ?? 0));
        bws.runs += bowlCharge;
        overBowlRuns += bowlCharge;
        if (isLegal && rTot === 0) bws.dots += 1;

        const stamp = `${overNum - 1}.${Math.min(overLegal, ballsPerOver)}`;
        if (deliv.wickets && deliv.wickets.length > 0) {
          for (const w of deliv.wickets) {
            totalWkts += 1;
            overWkts += 1;
            const pOut = w.player_out || batter;
            const outBat = ensureBat(pOut);
            outBat.out = true;
            const fielders = (w.fielders ?? []).map((f) => f.name || "").filter(Boolean);
            outBat.d = fmtDismissal(w.kind || "out", fielders, bowler);
            if (!["run out", "retired hurt", "retired out", "obstructing the field"].includes(w.kind || "")) {
              bws.wkts += 1;
            }
            fow.push({ wicket: totalWkts, score: `${totalRuns}/${totalWkts}`, batter: pOut, over: stamp });
            partnerships.push({
              wickets: String(totalWkts),
              batters: Array.from(partBatters).slice(0, 2).join(" • "),
              runs: partRuns,
              balls: partBalls,
            });
            partRuns = 0;
            partBalls = 0;
            partBatters = new Set();
            innEvents.push({
              id: `${meta.id}-i${innIdx}-w${totalWkts}`,
              stamp,
              overNumber: overNum,
              badge: "W",
              tone: "crimson",
              title: `OUT! ${pOut} — ${outBat.d}`,
              text: `${bowler} strikes! ${tCode} ${totalRuns}/${totalWkts} (${stamp} ov).`,
              category: "wicket",
              team: innIdx === 0 ? "B" : "A",
            });
          }
        } else if (rBat === 4 || rBat === 6) {
          innEvents.push({
            id: `${meta.id}-i${innIdx}-o${overNum}-d${dIdx}`,
            stamp,
            overNumber: overNum,
            badge: String(rBat),
            tone: rBat === 6 ? "emerald" : "cyan",
            title: `${bowler} to ${batter} — ${rBat === 6 ? "SIX!" : "FOUR!"}`,
            text: `${batter} hits a ${rBat} off ${bowler}! ${tCode} now ${totalRuns}/${totalWkts}.`,
            category: "boundary",
            team: innIdx === 0 ? "A" : "B",
          });
        }
      });

      if (overBowler && overLegal >= ballsPerOver && overBowlRuns === 0) {
        bowlStats.get(overBowler)!.maidens += 1;
      }
      obo.push({ over: overNum, runs: overRuns, wickets: overWkts, cumulative: totalRuns });
    }

    if (partRuns > 0 || partBalls > 0) {
      partnerships.push({
        wickets: `${totalWkts + 1}*`,
        batters: Array.from(partBatters).slice(0, 2).join(" • "),
        runs: partRuns,
        balls: partBalls,
      });
    }

    const rr = legalBalls > 0 ? Number(((totalRuns / legalBalls) * ballsPerOver).toFixed(2)) : 0;
    const batters: CricketBatter[] = batOrder.map((bn, i) => {
      const bs = batStats.get(bn)!;
      const sr = bs.b > 0 ? Number(((bs.r / bs.b) * 100).toFixed(1)) : 0;
      return {
        id: `${meta.id}-b-${innIdx}-${i}`,
        name: bs.out ? bn : `${bn} *`,
        role: "Batter",
        dismissal: bs.d,
        runs: bs.r,
        balls: bs.b,
        fours: bs.f4,
        sixes: bs.f6,
        sr,
        isOut: bs.out,
        fantasyPts: bs.r + bs.f4 + bs.f6 * 2 + (bs.r >= 50 ? 8 : bs.r >= 30 ? 4 : 0),
      };
    });

    const bowlers: CricketBowler[] = bowlOrder.map((bwn, i) => {
      const bw = bowlStats.get(bwn)!;
      const econ = bw.balls > 0 ? Number(((bw.runs / bw.balls) * ballsPerOver).toFixed(2)) : 0;
      return {
        id: `${meta.id}-bw-${innIdx}-${i}`,
        name: bwn,
        overs: ballsToOvers(bw.balls, ballsPerOver),
        ballsBowled: bw.balls,
        maidens: bw.maidens,
        runs: bw.runs,
        wickets: bw.wkts,
        econ,
        dots: bw.dots,
        wides: bw.wides,
        noBalls: bw.nbs,
        fantasyPts: bw.wkts * 25 + bw.maidens * 12 + (bw.dots >= 8 ? 4 : 0),
      };
    });

    const squad = info.players?.[tName] ?? [];
    const didNotBat = squad.filter((p) => !batStats.has(p));
    const ppEnd = fmt === "ODI" ? 10 : fmt === "TEST" ? 20 : 6;
    const midEnd = fmt === "ODI" ? 40 : fmt === "TEST" ? 60 : 15;
    const pp = obo.filter((o) => o.over <= ppEnd);
    const md = obo.filter((o) => o.over > ppEnd && o.over <= midEnd);
    const dt = obo.filter((o) => o.over > midEnd);

    parsedInnings.push({
      teamCode: tCode,
      teamName: tName,
      label: `${tCode} ${fmt === "TEST" ? "Innings" : innIdx === 0 ? "1st Innings" : "2nd Innings"}`,
      runs: totalRuns,
      wickets: totalWkts,
      overs: ballsToOvers(legalBalls, ballsPerOver),
      ballsFaced: legalBalls,
      runRate: rr,
      extras,
      batters,
      didNotBat,
      bowlers,
      fallOfWickets: fow,
      partnerships: partnerships.slice(0, 8),
      overByOver: obo,
      phases: [
        { name: "Opening", overs: `1–${ppEnd}`, runs: pp.reduce((a, b) => a + b.runs, 0), wickets: pp.reduce((a, b) => a + b.wickets, 0) },
        { name: "Middle", overs: `${ppEnd + 1}–${midEnd}`, runs: md.reduce((a, b) => a + b.runs, 0), wickets: md.reduce((a, b) => a + b.wickets, 0) },
        { name: "Closing", overs: `${midEnd + 1}–${obo.length}`, runs: dt.reduce((a, b) => a + b.runs, 0), wickets: dt.reduce((a, b) => a + b.wickets, 0) },
      ],
      scoringZones: [
        { zone: "Fine Leg", runs: Math.round(totalRuns * 0.16), pct: 16 },
        { zone: "Deep Mid", runs: Math.round(totalRuns * 0.25), pct: 25 },
        { zone: "Long On", runs: Math.round(totalRuns * 0.19), pct: 19 },
        { zone: "Extra Cover", runs: Math.round(totalRuns * 0.22), pct: 22 },
        { zone: "Point / 3rd", runs: Math.round(totalRuns * 0.18), pct: 18 },
      ],
    });

    if (innIdx === selectedRawInnings.length - 1 || commentary.length === 0) {
      commentary = innEvents.slice(-18).reverse();
    }
  });

  const inn1 = parsedInnings[0];
  const inn2 = parsedInnings[1];
  const teamAName = inn2 ? inn2.teamName : inn1?.teamName || meta.teamA;
  const teamBName = inn2 ? inn1.teamName : (teams.find((t) => t !== teamAName) || meta.teamB);
  const codeA = makeCode(teamAName);
  const codeB = makeCode(teamBName);
  const scoreA = inn2 ? `${inn2.runs}/${inn2.wickets}` : inn1 ? `${inn1.runs}/${inn1.wickets}` : "—";
  const subA = inn2 ? `(${inn2.overs} ov)` : inn1 ? `(${inn1.overs} ov)` : "";
  const scoreB = inn2 && inn1 ? `${inn1.runs}/${inn1.wickets}` : "—";
  const subB = inn2 && inn1 ? `(${inn1.overs} ov)` : "";

  const outcome = info.outcome ?? {};
  const winner = outcome.winner || "";
  const statusLine = meta.result || (winner ? `${shortName(winner)} won` : "Completed");
  const wpA = winner ? (winner === teamAName ? 100 : 0) : 50;
  const wpB = 100 - wpA;

  const targetInn = inn2 || inn1;
  const wpTimeline = [{ label: "Start", a: 50, b: 50 }];
  if (targetInn && targetInn.overByOver.length > 0) {
    const step = Math.max(1, Math.floor(targetInn.overByOver.length / 6));
    targetInn.overByOver.filter((_, i) => i % step === 0).forEach((o) => {
      const other = inn2 && inn1 ? inn1.overByOver.find((x) => x.over === o.over)?.cumulative ?? o.cumulative : o.over * 7;
      const est = Math.max(10, Math.min(92, Math.round(50 + (o.cumulative - other) * 1.1)));
      wpTimeline.push({ label: `${o.over} ov`, a: est, b: 100 - est });
    });
  }
  wpTimeline.push({ label: "FT", a: wpA, b: wpB });

  const pom = info.player_of_match?.[0] || targetInn?.batters[0]?.name.replace(" *", "") || "Top Performer";
  let pomSummary = `Player of the Match (${meta.date})`;
  let pomTeam = winner ? makeCode(winner) : codeA;
  for (const pi of parsedInnings) {
    const bt = pi.batters.find((b) => b.name.replace(" *", "") === pom);
    if (bt && bt.runs >= 20) {
      pomSummary = `${bt.runs}${bt.isOut ? "" : "*"} (${bt.balls}) • SR ${bt.sr}`;
      pomTeam = pi.teamCode;
    }
    const bw = pi.bowlers.find((b) => b.name === pom);
    if (bw && bw.wickets >= 2) {
      pomSummary = `${bw.wickets}/${bw.runs} (${bw.overs} ov)`;
      pomTeam = pi.teamCode;
    }
  }

  const umpires = (info.officials?.umpires ?? []).slice(0, 2).join(", ");
  const tv = (info.officials?.tv_umpires ?? []).slice(0, 1).join(", ");
  const tossStr = info.toss?.winner
    ? `${makeCode(info.toss.winner)} won toss, chose to ${(info.toss.decision || "bat").replace(/^./, (c) => c.toUpperCase())}`
    : "Toss recorded";

  return {
    id: `cricsheet-${meta.id}`,
    sport: "cricket",
    leagueId: meta.leagueId,
    leagueName: info.event?.name || meta.event,
    leagueShort: meta.leagueShort,
    isInternational: info.team_type === "international",
    gender:
      info.gender?.toLowerCase() === "female" || meta.gender === "women" || meta.leagueId === "wpl"
        ? "women"
        : "men",
    source: "cricsheet",
    status: "FT",
    startTimeIso: `${meta.date}T14:00:00Z`,
    title: `${shortName(teamAName)} vs ${shortName(teamBName)} — ${info.event?.name || meta.event}`,
    shortScoreA: scoreA,
    subScoreA: subA,
    shortScoreB: scoreB,
    subScoreB: subB,
    statusLine: `${statusLine} • ${meta.date} (Cricsheet Verified)`,
    bubbleTicker: `${codeA} ${scoreA} vs ${codeB} ${scoreB}`,
    bubbleDetail: statusLine,
    teamA: {
      code: codeA,
      name: teamAName,
      shortName: shortName(teamAName),
      color: TEAM_COLORS[teamAName] || "#10b981",
      accent: "#06b6d4",
      form: winner === teamAName ? ["W", "W", "L", "W", "W"] : ["L", "W", "L", "W", "L"],
    },
    teamB: {
      code: codeB,
      name: teamBName,
      shortName: shortName(teamBName),
      color: TEAM_COLORS[teamBName] || "#3b82f6",
      accent: "#8b5cf6",
      form: winner === teamBName ? ["W", "W", "L", "W", "W"] : ["L", "W", "L", "W", "L"],
    },
    winProbA: wpA,
    winProbB: wpB,
    winProbTimeline: wpTimeline,
    h2h: { played: 0, teamAWins: winner === teamAName ? 1 : 0, teamBWins: winner === teamBName ? 1 : 0, draws: 0, recent: [`Cricsheet #${meta.id} (${meta.date})`] },
    meta: {
      venue: info.venue || meta.venue || "Cricket Ground",
      city: info.city || meta.city || "",
      weather: `Played ${meta.date}`,
      temp: "Archive",
      toss: tossStr,
      officials: `Umpires: ${umpires || "Board"}${tv ? ` • TV: ${tv}` : ""}`,
      broadcast: ["Cricsheet Official Data"],
      stage: info.event?.stage || (info.event?.match_number ? `Match ${info.event.match_number}` : fmt),
      series: info.event?.name || meta.event,
    },
    news: [
      `Loaded on-demand from Cricsheet archive (#${meta.id}).`,
      `Player of the Match: ${pom} (${pomSummary}).`,
      `Result: ${statusLine}.`,
    ],
    cricket: {
      format: fmt,
      totalOvers,
      target: inn2 && inn1 ? inn1.runs + 1 : undefined,
      equation: statusLine,
      crr: targetInn?.runRate ?? 0,
      currentOverBalls: [],
      battingTeam: "A",
      innings: inn2 && inn1 ? [inn2, inn1] : inn1 ? [inn1] : [],
      mvp: { name: pom, team: pomTeam, summary: pomSummary, points: 98 },
    },
    commentary: commentary.length > 0 ? commentary : [{ id: `${meta.id}-ft`, stamp: "FT", badge: "FT", tone: "emerald", text: statusLine, category: "info" }],
  };
}
