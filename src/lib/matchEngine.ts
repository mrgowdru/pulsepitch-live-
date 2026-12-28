import { Match } from "@/types/sports";
import { ballsToOvers } from "@/lib/format";

/**
 * Advances a simulated live match by one realistic event (ball in cricket, minute tick in football)
 * while keeping scorecards, overs, SR, economy, worm, and win probability strictly consistent.
 * Real ESPN-live matches are untouched here because they update via /api/scores polling.
 */
export function advanceSimulatedMatch(match: Match): { updated: Match; alert?: { title: string; body: string; kind: "wicket" | "goal" | "milestone" | "ft" } } {
  if (match.status !== "LIVE" || match.source !== "simulated-live") {
    return { updated: match };
  }

  // Deep clone minimal mutable trees
  const m: Match = JSON.parse(JSON.stringify(match));

  if (m.sport === "cricket" && m.cricket) {
    const c = m.cricket;
    const inn = c.innings[0];
    if (!inn || inn.wickets >= 10 || inn.ballsFaced >= c.totalOvers * 6) {
      return { updated: m };
    }
    if (c.target && inn.runs >= c.target) {
      m.status = "FT";
      m.statusLine = `${inn.teamCode} won by ${10 - inn.wickets} wickets!`;
      m.winProbA = 100;
      m.winProbB = 0;
      m.bubbleDetail = `${inn.teamCode} won by ${10 - inn.wickets}w!`;
      return {
        updated: m,
        alert: { title: "Match Result", body: m.statusLine, kind: "ft" },
      };
    }

    // Weighted ball outcome for exciting finish
    const roll = Math.random();
    let runs = 1;
    let isWicket = false;
    let badge = "1";
    let tone: "emerald" | "cyan" | "crimson" | "slate" = "slate";
    let text = "Worked cleanly into the gap for a quick single.";
    let category: "boundary" | "wicket" | "info" = "info";

    if (roll < 0.14) {
      runs = 0; badge = "•"; tone = "slate";
      text = "Good length right on the corridor, tapped back to the bowler. Dot ball builds pressure!";
    } else if (roll < 0.44) {
      runs = 1; badge = "1"; tone = "slate";
      text = "Rotated smoothly to deep mid-wicket for a comfortable single.";
    } else if (roll < 0.62) {
      runs = 2; badge = "2"; tone = "slate";
      text = "Crisp punch through extra cover — sharp running fetches a brace!";
    } else if (roll < 0.80) {
      runs = 4; badge = "4"; tone = "cyan"; category = "boundary";
      text = "FOUR! Finds the gap past backward point — lightning fast outfield!";
    } else if (roll < 0.92) {
      runs = 6; badge = "6"; tone = "emerald"; category = "boundary";
      text = "SIX! Picked the slower ball early and launched straight over long-on!";
    } else {
      runs = 0; isWicket = true; badge = "W"; tone = "crimson"; category = "wicket";
      text = "WICKET! Leading edge loops high and safely taken in the ring! Huge twist!";
    }

    inn.ballsFaced += 1;
    inn.runs += runs;
    if (isWicket) inn.wickets += 1;
    inn.overs = ballsToOvers(inn.ballsFaced);
    inn.runRate = Number(((inn.runs / inn.ballsFaced) * 6).toFixed(2));
    c.crr = inn.runRate;

    // Update striker batter
    const striker = inn.batters.find((b) => b.isOnStrike) || inn.batters.find((b) => !b.isOut);
    if (striker) {
      striker.runs += runs;
      striker.balls += 1;
      if (runs === 4) striker.fours += 1;
      if (runs === 6) striker.sixes += 1;
      striker.sr = striker.balls > 0 ? Number(((striker.runs / striker.balls) * 100).toFixed(1)) : 0;
      if (isWicket) {
        striker.isOut = true;
        striker.isOnStrike = false;
        striker.dismissal = "c mid-off b bowler";
        inn.fallOfWickets.push({
          wicket: inn.wickets,
          score: `${inn.runs}/${inn.wickets}`,
          batter: striker.name.replace("*", "").trim(),
          over: inn.overs,
        });
        const nextName = inn.didNotBat.shift();
        if (nextName) {
          inn.batters.push({
            id: `sub-${Date.now()}`,
            name: `${nextName} *`,
            role: "Batter",
            dismissal: "not out",
            runs: 0,
            balls: 0,
            fours: 0,
            sixes: 0,
            sr: 0,
            isOut: false,
            isOnStrike: true,
            fantasyPts: 4,
          });
        }
      }
    }

    // Rotate strike on odd runs
    if (!isWicket && runs % 2 === 1) {
      const active = inn.batters.filter((b) => !b.isOut);
      if (active.length >= 2) {
        const s = active.find((b) => b.isOnStrike);
        const n = active.find((b) => !b.isOnStrike);
        if (s && n) {
          s.isOnStrike = false;
          s.isNonStrike = true;
          n.isOnStrike = true;
          n.isNonStrike = false;
        }
      }
    }

    // Update current bowler
    const bowler = inn.bowlers.find((b) => b.isBowling) || inn.bowlers[0];
    if (bowler) {
      bowler.ballsBowled += 1;
      bowler.runs += runs;
      if (runs === 0) bowler.dots += 1;
      if (isWicket) bowler.wickets += 1;
      bowler.overs = ballsToOvers(bowler.ballsBowled);
      bowler.econ = Number(((bowler.runs / bowler.ballsBowled) * 6).toFixed(2));
    }

    // Update overByOver
    const currentOverIdx = Math.ceil(inn.ballsFaced / 6);
    const existingOver = inn.overByOver.find((o) => o.over === currentOverIdx);
    if (existingOver) {
      existingOver.runs += runs;
      if (isWicket) existingOver.wickets += 1;
      existingOver.cumulative = inn.runs;
    } else {
      inn.overByOver.push({ over: currentOverIdx, runs, wickets: isWicket ? 1 : 0, cumulative: inn.runs });
      c.currentOverBalls = [];
    }
    c.currentOverBalls = [...c.currentOverBalls.slice(-5), badge];

    // Update Death phase dynamically
    const deathPhase = inn.phases[inn.phases.length - 1];
    if (deathPhase && deathPhase.name === "Death") {
      deathPhase.runs += runs;
      if (isWicket) deathPhase.wickets += 1;
      deathPhase.overs = `16–${inn.overs}`;
    }

    // Keep MVP summary live if striker is MVP
    if (striker && c.mvp.name.toLowerCase().includes(striker.name.replace("*", "").trim().split(" ")[0].toLowerCase())) {
      c.mvp.summary = `${striker.runs}${striker.isOut ? "" : "*"} (${striker.balls}) • SR ${striker.sr.toFixed(1)}`;
    }

    // Equation & Win probability
    const ballsLeft = c.totalOvers * 6 - inn.ballsFaced;
    const runsNeeded = c.target ? Math.max(0, c.target - inn.runs) : 0;
    if (c.target) {
      if (runsNeeded <= 0) {
        m.status = "FT";
        m.statusLine = `${inn.teamCode} won by ${10 - inn.wickets} wickets!`;
        m.winProbA = 100;
        m.winProbB = 0;
      } else if (ballsLeft <= 0 || inn.wickets >= 10) {
        m.status = "FT";
        m.statusLine = `${m.teamB.code} won by ${runsNeeded - 1} runs!`;
        m.winProbA = 0;
        m.winProbB = 100;
      } else {
        c.rrr = Number(((runsNeeded / ballsLeft) * 6).toFixed(2));
        c.equation = `${inn.teamCode} need ${runsNeeded} off ${ballsLeft} ball${ballsLeft === 1 ? "" : "s"}`;
        m.statusLine = `${c.equation} • CRR ${c.crr.toFixed(2)} • RRR ${c.rrr.toFixed(2)}`;
        const delta = runs >= 4 ? 5 : isWicket ? -12 : runs === 0 ? -4 : runs;
        m.winProbA = Math.min(97, Math.max(5, m.winProbA + delta));
        m.winProbB = 100 - m.winProbA;
      }
    }

    m.shortScoreA = `${inn.runs}/${inn.wickets}`;
    m.subScoreA = `(${inn.overs} ov)`;
    m.bubbleTicker = `${inn.teamCode} ${inn.runs}/${inn.wickets} • ${inn.overs}`;
    m.bubbleDetail = c.equation || m.statusLine;
    m.winProbTimeline = [...m.winProbTimeline.slice(-10), { label: inn.overs, a: m.winProbA, b: m.winProbB }];

    m.commentary.unshift({
      id: `live-${Date.now()}`,
      stamp: inn.overs,
      overNumber: currentOverIdx,
      badge,
      tone,
      title: `${bowler?.name ?? "Bowler"} to ${striker?.name.replace("*", "").trim() ?? "Batter"}${isWicket ? " — OUT!" : runs >= 4 ? ` — ${runs === 6 ? "SIX!" : "FOUR!"}` : ""}`,
      text,
      category,
      team: "A",
    });
    m.commentary = m.commentary.slice(0, 30);

    if (isWicket) {
      return { updated: m, alert: { title: `WICKET • ${inn.teamCode}`, body: `${inn.runs}/${inn.wickets} (${inn.overs}) — ${striker?.name.replace("*", "").trim()} departs`, kind: "wicket" } };
    }
    if (m.status === "FT") {
      return { updated: m, alert: { title: "FINAL RESULT", body: m.statusLine, kind: "ft" } };
    }
    if (striker && (striker.runs === 50 || striker.runs === 100)) {
      return { updated: m, alert: { title: `MILESTONE • ${striker.runs}`, body: `${striker.name.replace("*", "").trim()} reaches ${striker.runs}!`, kind: "milestone" } };
    }
    return { updated: m };
  }

  if (m.sport === "football" && m.football) {
    const f = m.football;
    if (f.minute >= 90) {
      m.status = "FT";
      f.period = "FT";
      m.winProbA = f.scoreA > f.scoreB ? 100 : f.scoreA < f.scoreB ? 0 : 50;
      m.winProbB = 100 - m.winProbA;
      m.statusLine = `Full Time • ${m.teamA.code} ${f.scoreA}–${f.scoreB} ${m.teamB.code}`;
      m.bubbleTicker = `${m.teamA.code} ${f.scoreA}–${f.scoreB} ${m.teamB.code} • FT`;
      m.bubbleDetail = `FT • xG ${f.xgA.toFixed(2)}–${f.xgB.toFixed(2)}`;
      return { updated: m, alert: { title: "FULL TIME", body: m.statusLine, kind: "ft" } };
    }
    f.minute += 1;
    const roll = Math.random();
    const momSwing = Math.round((Math.random() - 0.45) * 65);
    f.momentum = [...f.momentum.slice(-17), { minute: f.minute, value: momSwing }];
    f.xgA = Number((f.xgA + (momSwing > 20 ? 0.04 : 0.01)).toFixed(2));
    f.xgB = Number((f.xgB + (momSwing < -20 ? 0.04 : 0.01)).toFixed(2));
    f.xgTimeline = [...f.xgTimeline.slice(-10), { minute: f.minute, a: f.xgA, b: f.xgB }];

    // Sync Team Stats Comparison xG row dynamically
    const xgStat = f.stats.find((s) => s.label.toLowerCase().includes("xg"));
    if (xgStat) {
      xgStat.a = f.xgA;
      xgStat.b = f.xgB;
    }

    m.subScoreA = `${f.minute}' LIVE`;
    m.subScoreB = `xG ${f.xgA.toFixed(2)} - ${f.xgB.toFixed(2)}`;
    m.bubbleTicker = `${m.teamA.code} ${f.scoreA}–${f.scoreB} ${m.teamB.code} • ${f.minute}'`;
    m.bubbleDetail = `${f.mvp.name} • xG ${f.xgA.toFixed(2)}–${f.xgB.toFixed(2)}`;

    if (roll > 0.94) {
      const teamAscores = Math.random() > 0.46;
      if (teamAscores) {
        f.scoreA += 1;
        m.shortScoreA = String(f.scoreA);
        m.winProbA = Math.min(92, m.winProbA + 16);
        m.winProbB = Math.max(3, Math.min(m.winProbB - 10, 95 - m.winProbA));
      } else {
        f.scoreB += 1;
        m.shortScoreB = String(f.scoreB);
        m.winProbB = Math.min(90, m.winProbB + 16);
        m.winProbA = Math.max(3, Math.min(m.winProbA - 10, 95 - m.winProbB));
      }
      const scorer = teamAscores
        ? f.lineupA.starters[f.lineupA.starters.length - 1]?.name ?? m.teamA.shortName
        : f.lineupB.starters[f.lineupB.starters.length - 1]?.name ?? m.teamB.shortName;
      m.commentary.unshift({
        id: `fg-${Date.now()}`,
        stamp: `${f.minute}'`,
        badge: "GOAL",
        tone: teamAscores ? "emerald" : "crimson",
        title: `GOAL! ${m.teamA.code} ${f.scoreA}–${f.scoreB} ${m.teamB.code} — ${scorer}`,
        text: `Clinical finish inside the box sends the stadium wild! Huge momentum shift in minute ${f.minute}.`,
        category: "goal",
        team: teamAscores ? "A" : "B",
      });
      m.statusLine = `${f.minute}' • GOAL ${scorer}! ${m.teamA.code} ${f.scoreA}–${f.scoreB} ${m.teamB.code}`;
      m.bubbleDetail = `${scorer} ${f.minute}' • xG ${f.xgA.toFixed(2)}–${f.xgB.toFixed(2)}`;
      return { updated: m, alert: { title: `GOAL • ${teamAscores ? m.teamA.code : m.teamB.code}`, body: m.statusLine, kind: "goal" } };
    }

    if (roll < 0.22) {
      const aLines = [
        `${m.teamA.shortName} sustain high press around the penalty arc, forcing a hasty clearance.`,
        `Quick one-touch triangle down the left flank wins ${m.teamA.shortName} a dangerous throw-in.`,
        `Crisp diagonal switch stretches the back four — crowd roaring for a breakthrough!`,
        `Smart tactical recovery in midfield snuffs out the counterattack early.`,
      ];
      const bLines = [
        `${m.teamB.shortName} break swiftly down the right wing, winning space near the corner flag.`,
        `Dangerous whipped cross into the six-yard box — punched away cleanly by the keeper!`,
        `Sharp turn between the lines draws a foul in promising shooting territory.`,
        `${m.teamB.shortName} push numbers forward with late overlapping runs on the far post.`,
      ];
      const pool = momSwing >= 0 ? aLines : bLines;
      m.commentary.unshift({
        id: `fi-${Date.now()}`,
        stamp: `${f.minute}'`,
        badge: "INFO",
        tone: "slate",
        text: pool[f.minute % pool.length],
        category: "info",
      });
    }
    m.commentary = m.commentary.slice(0, 28);
    return { updated: m };
  }

  return { updated: m };
}
