import { PlayerProfile } from "@/types/sports";

export const PLAYER_PROFILES: Record<string, PlayerProfile> = {
  "suryakumar yadav": {
    name: "Suryakumar Yadav",
    team: "India",
    sport: "cricket",
    role: "Top/Middle-Order Batter",
    age: 36,
    battingStyle: "Right-hand bat",
    bowlingStyle: "Right-arm offbreak",
    bio: "Widely regarded as T20 cricket's most inventive 360-degree stroke maker, dominating pace and spin with extraordinary strike rotation and boundary range.",
    career: [
      { label: "Matches", value: "84" },
      { label: "Runs", value: "2,670" },
      { label: "Strike Rate", value: "169.4" },
      { label: "Average", value: "42.3" },
      { label: "100s / 50s", value: "4 / 22" },
    ],
    recentForm: [
      { opp: "AUS", stat: "67*", score: 67 },
      { opp: "ENG", stat: "48", score: 48 },
      { opp: "SA", stat: "82*", score: 82 },
      { opp: "NZ", stat: "21", score: 21 },
      { opp: "WI", stat: "56", score: 56 },
    ],
  },
  "yashasvi jaiswal": {
    name: "Yashasvi Jaiswal",
    team: "India",
    sport: "cricket",
    role: "Opening Batter",
    age: 24,
    battingStyle: "Left-hand bat",
    bio: "Fearless powerplay aggressor who attacks hard lengths early and converts starts into match-defining scores across formats.",
    career: [
      { label: "Matches", value: "28" },
      { label: "Runs", value: "914" },
      { label: "Strike Rate", value: "164.8" },
      { label: "Average", value: "38.1" },
      { label: "100s / 50s", value: "1 / 7" },
    ],
    recentForm: [
      { opp: "AUS", stat: "42", score: 42 },
      { opp: "ENG", stat: "66", score: 66 },
      { opp: "SA", stat: "31", score: 31 },
      { opp: "NZ", stat: "54", score: 54 },
      { opp: "WI", stat: "84*", score: 84 },
    ],
  },
  "mitchell starc": {
    name: "Mitchell Starc",
    team: "Australia",
    sport: "cricket",
    role: "Left-Arm Fast Bowler",
    age: 36,
    bowlingStyle: "Left-arm fast",
    bio: "Lethal swing bowler with scorching 150 km/h pace, renowned for toe-crushing yorkers in the powerplay and death overs.",
    career: [
      { label: "Matches", value: "69" },
      { label: "Wickets", value: "84" },
      { label: "Economy", value: "7.82" },
      { label: "Best", value: "4/20" },
    ],
    recentForm: [
      { opp: "IND", stat: "2/39", score: 78 },
      { opp: "ENG", stat: "3/28", score: 92 },
      { opp: "SA", stat: "1/36", score: 54 },
      { opp: "NZ", stat: "2/31", score: 80 },
    ],
  },
  "erling haaland": {
    name: "Erling Haaland",
    team: "Manchester City",
    sport: "football",
    role: "Centre-Forward (No. 9)",
    age: 26,
    preferredFoot: "Left",
    marketValue: "€200M",
    bio: "Relentless penalty-box predator combining sprint speed, aerial dominance, and elite expected-goals overperformance.",
    career: [
      { label: "PL Apps", value: "94" },
      { label: "Goals", value: "89" },
      { label: "Assists", value: "16" },
      { label: "xG/90", value: "0.91" },
    ],
    recentForm: [
      { opp: "ARS", stat: "8.9", score: 89 },
      { opp: "CHE", stat: "8.4", score: 84 },
      { opp: "LIV", stat: "7.6", score: 76 },
      { opp: "TOT", stat: "9.1", score: 91 },
    ],
  },
  "jude bellingham": {
    name: "Jude Bellingham",
    team: "Real Madrid",
    sport: "football",
    role: "Attacking Midfielder",
    age: 23,
    preferredFoot: "Right",
    marketValue: "€180M",
    bio: "Box-to-box powerhouse with late-arriving striker instincts, elite pressing intelligence, and big-match clutch mentality.",
    career: [
      { label: "LaLiga Apps", value: "58" },
      { label: "Goals", value: "31" },
      { label: "Assists", value: "18" },
      { label: "Avg Rating", value: "8.24" },
    ],
    recentForm: [
      { opp: "BAR", stat: "9.2", score: 92 },
      { opp: "ATM", stat: "7.9", score: 79 },
      { opp: "SEV", stat: "8.5", score: 85 },
    ],
  },
};

export function getPlayerProfile(name: string, team: string, sport: "cricket" | "football", fallbackRole?: string): PlayerProfile {
  const clean = name.replace(/\s*(\(c\)|\(wk\)|\*)/gi, "").trim().toLowerCase();
  if (PLAYER_PROFILES[clean]) return PLAYER_PROFILES[clean];
  return {
    name: name.replace(/\s*\*/g, "").trim(),
    team,
    sport,
    role: fallbackRole || (sport === "cricket" ? "Squad Player" : "First-Team Player"),
    bio: `Active matchday contributor for ${team} in PulsePitch Live telemetry. Full season & head-to-head splits synchronize from the match center.`,
    career:
      sport === "cricket"
        ? [
            { label: "Format", value: "T20 / ODI" },
            { label: "Form Index", value: "84 / 100" },
            { label: "Impact Rank", value: "Top 15%" },
          ]
        : [
            { label: "Avg Rating", value: "7.5" },
            { label: "Form Index", value: "82 / 100" },
            { label: "Role Fit", value: "Starter" },
          ],
    recentForm: [
      { opp: "M1", stat: sport === "cricket" ? "34" : "7.2", score: 72 },
      { opp: "M2", stat: sport === "cricket" ? "49" : "7.8", score: 78 },
      { opp: "M3", stat: sport === "cricket" ? "28" : "7.1", score: 71 },
      { opp: "NOW", stat: sport === "cricket" ? "Live" : "7.6", score: 76 },
    ],
  };
}
