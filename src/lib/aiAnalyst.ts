import { Match } from "@/types/sports";

export function buildMatchContextPrompt(match: Match): string {
  const base = [
    `Match: ${match.title} (${match.leagueName})`,
    `Status: ${match.status} — ${match.statusLine}`,
    `Venue: ${match.meta.venue}, ${match.meta.city} | Weather: ${match.meta.weather} ${match.meta.temp}`,
    `Win Probability: ${match.teamA.code} ${match.winProbA}% vs ${match.teamB.code} ${match.winProbB}%`,
    `Head-to-Head: ${match.h2h.played} played (${match.teamA.code} ${match.h2h.teamAWins}, ${match.teamB.code} ${match.h2h.teamBWins}, Draws ${match.h2h.draws})`,
  ];

  if (match.sport === "cricket" && match.cricket) {
    const inn = match.cricket.innings[0];
    base.push(
      `Score: ${match.teamA.code} ${match.shortScoreA} ${match.subScoreA} vs ${match.teamB.code} ${match.shortScoreB} ${match.subScoreB}`,
      `CRR: ${match.cricket.crr} | RRR: ${match.cricket.rrr ?? "N/A"} | Toss: ${match.meta.toss ?? "N/A"}`,
      `MVP: ${match.cricket.mvp.name} (${match.cricket.mvp.summary})`,
      `Active Batters: ${inn.batters.filter((b) => !b.isOut).map((b) => `${b.name} ${b.runs}(${b.balls}) SR ${b.sr}`).join(", ")}`,
      `Bowlers: ${inn.bowlers.slice(0, 4).map((b) => `${b.name} ${b.wickets}/${b.runs} (${b.overs})`).join(", ")}`,
      `Recent Commentary: ${match.commentary.slice(0, 3).map((c) => `${c.stamp}: ${c.text}`).join(" | ")}`
    );
  } else if (match.sport === "football" && match.football) {
    base.push(
      `Score: ${match.teamA.code} ${match.football.scoreA} - ${match.football.scoreB} ${match.teamB.code} (${match.football.minute}')`,
      `xG: ${match.football.xgA} vs ${match.football.xgB} | Possession: ${match.football.possessionA}% vs ${match.football.possessionB}%`,
      `MVP: ${match.football.mvp.name} (${match.football.mvp.summary}, rating ${match.football.mvp.rating})`,
      `Key Events: ${match.football.keyEvents.map((e) => `${e.minute} ${e.type} ${e.player}`).join(", ")}`,
      `Recent Commentary: ${match.commentary.slice(0, 3).map((c) => `${c.stamp}: ${c.text}`).join(" | ")}`
    );
  }
  return base.join("\n");
}

/**
 * Intelligent zero-key local fallback analyst so AI chat answers real questions
 * directly from live match telemetry even before a Google AI Studio key is added.
 */
export function localMatchAnalyst(question: string, match: Match): string {
  const q = question.toLowerCase();

  if (q.includes("who") && (q.includes("win") || q.includes("prob") || q.includes("predict") || q.includes("chance"))) {
    return `**Live Win Probability — ${match.teamA.code} ${match.winProbA}% vs ${match.teamB.code} ${match.winProbB}%**\n\n• **Momentum:** ${match.statusLine}\n• **Head-to-Head edge:** ${match.h2h.teamAWins}–${match.h2h.teamBWins} (${match.h2h.draws} draws) across ${match.h2h.played} meetings.\n• **Tactical factor:** ${
      match.sport === "cricket"
        ? `${match.meta.pitchReport || "Degrading dew/surface dynamics favor controlled strokeplay."} With CRR at ${match.cricket?.crr.toFixed(2)} vs RRR ${match.cricket?.rrr?.toFixed(2) ?? "—"}, wickets in hand are decisive.`
        : `xG stands at ${match.football?.xgA.toFixed(2)} vs ${match.football?.xgB.toFixed(2)} with ${match.football?.possessionA}%–${match.football?.possessionB}% possession. Quality of final-third entries heavily favors ${match.winProbA >= match.winProbB ? match.teamA.name : match.teamB.name}.`
    }`;
  }

  if (q.includes("mvp") || q.includes("best") || q.includes("top player") || q.includes("fantasy") || q.includes("captain")) {
    if (match.sport === "cricket" && match.cricket) {
      const topBat = [...match.cricket.innings[0].batters].sort((a, b) => b.fantasyPts - a.fantasyPts)[0];
      const topBowl = [...match.cricket.innings[0].bowlers].sort((a, b) => b.fantasyPts - a.fantasyPts)[0];
      return `**Top Performer & Fantasy Impact**\n\n• **Match MVP:** ${match.cricket.mvp.name} (${match.cricket.mvp.team}) — ${match.cricket.mvp.summary} (**${match.cricket.mvp.points} FP**)\n• **Best Batter Impact:** ${topBat?.name.replace("*", "")} — ${topBat?.runs}(${topBat?.balls}), SR ${topBat?.sr}\n• **Best Bowler Impact:** ${topBowl?.name} — ${topBowl?.wickets}/${topBowl?.runs} (${topBowl?.overs} ov, Econ ${topBowl?.econ})`;
    }
    if (match.sport === "football" && match.football) {
      const all = [...match.football.lineupA.starters, ...match.football.lineupB.starters].sort((a, b) => b.rating - a.rating);
      return `**Top Performers & Match Ratings**\n\n• **Match MVP:** ${match.football.mvp.name} (${match.football.mvp.team}) — ${match.football.mvp.summary} (**${match.football.mvp.rating}**)\n• **Top 3 Ratings:** ${all.slice(0, 3).map((p) => `${p.name} (${p.rating})`).join(", ")}`;
    }
  }

  if (q.includes("score") || q.includes("equation") || q.includes("status") || q.includes("update") || q.includes("summary")) {
    return `**${match.title} — ${match.status}**\n\n• **Scoreline:** ${match.sport === "cricket" ? `${match.teamA.code} ${match.shortScoreA} ${match.subScoreA} vs ${match.teamB.code} ${match.shortScoreB} ${match.subScoreB}` : `${match.teamA.code} ${match.shortScoreA} – ${match.shortScoreB} ${match.teamB.code} (${match.subScoreA})`}\n• **Key Read:** ${match.statusLine}\n• **Latest moment (${match.commentary[0]?.stamp ?? "—"}):** ${match.commentary[0]?.text ?? "Awaiting next event."}`;
  }

  if (q.includes("pitch") || q.includes("weather") || q.includes("venue") || q.includes("stadium") || q.includes("watch") || q.includes("broadcast") || q.includes("tv")) {
    return `**Venue & Broadcast Metadata**\n\n• **Stadium:** ${match.meta.venue}, ${match.meta.city}${match.meta.capacity ? ` (Cap: ${match.meta.capacity})` : ""}\n• **Weather:** ${match.meta.weather} • ${match.meta.temp}${match.meta.rainProb ? ` • Rain chance ${match.meta.rainProb}` : ""}\n• **Conditions:** ${match.meta.pitchReport || match.meta.surface || "Standard match conditions"}\n• **Officials:** ${match.meta.officials}\n• **Where to watch:** ${match.meta.broadcast.join(", ")}`;
  }

  if (q.includes("xg") || q.includes("stat") || q.includes("compare") || q.includes("phase") || q.includes("momentum")) {
    if (match.sport === "cricket" && match.cricket) {
      const inn = match.cricket.innings[0];
      return `**Phase Breakdown — ${inn.teamCode}**\n\n${inn.phases.map((p) => `• **${p.name} (${p.overs} ov):** ${p.runs}/${p.wickets}`).join("\n")}\n\n• **Current Run Rate:** ${match.cricket.crr.toFixed(2)}${match.cricket.rrr ? ` | **Required:** ${match.cricket.rrr.toFixed(2)}` : ""}\n• **Extras conceded:** ${inn.extras.total} (w ${inn.extras.w}, lb ${inn.extras.lb}, b ${inn.extras.b}, nb ${inn.extras.nb})`;
    }
    if (match.sport === "football" && match.football) {
      return `**Underlying Stats — ${match.teamA.code} vs ${match.teamB.code}**\n\n${match.football.stats.slice(0, 6).map((s) => `• **${s.label}:** ${s.a}${s.unit ?? ""} vs ${s.b}${s.unit ?? ""}`).join("\n")}`;
    }
  }

  return `**PulsePitch Analyst (${match.teamA.code} vs ${match.teamB.code})**\n\n• **Live Status:** ${match.statusLine}\n• **Win Prob:** ${match.teamA.code} ${match.winProbA}% / ${match.teamB.code} ${match.winProbB}%\n• **Latest event (${match.commentary[0]?.stamp ?? "—"}):** ${match.commentary[0]?.text ?? "Pre-match buildup underway."}\n\n_Tip: Tap the key icon above to connect a free Google AI Studio Gemini API key (\`gemini-3.5-flash-lite\` / \`gemini-3.8-flash\` / \`gemini-helium\`) for open-ended tactical breakdowns!_`;
}
