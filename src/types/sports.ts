export type Sport = "cricket" | "football";
export type GenderFilter = "all" | "men" | "women";
export type MatchStatus = "LIVE" | "UPCOMING" | "FT" | "INNINGS BREAK" | "HT" | "STUMPS";
export type PhysicsMode = "full" | "subtle" | "off";

export interface TeamInfo {
  code: string;
  name: string;
  shortName: string;
  color: string;
  accent: string;
  logoUrl?: string;
  form: ("W" | "L" | "D" | "N")[];
  ranking?: string;
}

export interface HeadToHead {
  played: number;
  teamAWins: number;
  teamBWins: number;
  draws: number;
  recent: string[];
}

export interface MatchMeta {
  venue: string;
  city: string;
  capacity?: string;
  weather: string;
  temp: string;
  rainProb?: string;
  pitchReport?: string;
  surface?: string;
  attendance?: string;
  toss?: string;
  officials: string;
  broadcast: string[];
  stage?: string;
  series?: string;
}

/* ==================== CRICKET TYPES ==================== */

export interface CricketBatter {
  id: string;
  name: string;
  role: string;
  dismissal: string;
  runs: number;
  balls: number;
  fours: number;
  sixes: number;
  sr: number;
  isOut: boolean;
  isOnStrike?: boolean;
  isNonStrike?: boolean;
  fantasyPts: number;
}

export interface CricketBowler {
  id: string;
  name: string;
  overs: string;
  ballsBowled: number;
  maidens: number;
  runs: number;
  wickets: number;
  econ: number;
  dots: number;
  wides: number;
  noBalls: number;
  isBowling?: boolean;
  fantasyPts: number;
}

export interface FallOfWicket {
  wicket: number;
  score: string;
  batter: string;
  over: string;
}

export interface Partnership {
  wickets: string;
  batters: string;
  runs: number;
  balls: number;
}

export interface CricketInnings {
  teamCode: string;
  teamName: string;
  label: string;
  runs: number;
  wickets: number;
  overs: string;
  ballsFaced: number;
  runRate: number;
  extras: { total: number; b: number; lb: number; w: number; nb: number; p: number };
  batters: CricketBatter[];
  didNotBat: string[];
  bowlers: CricketBowler[];
  fallOfWickets: FallOfWicket[];
  partnerships: Partnership[];
  overByOver: { over: number; runs: number; wickets: number; cumulative: number }[];
  phases: { name: string; overs: string; runs: number; wickets: number }[];
  scoringZones: { zone: string; runs: number; pct: number }[];
}

export interface CricketData {
  format: "T20I" | "ODI" | "TEST" | "T20" | "HUNDRED";
  totalOvers: number;
  target?: number;
  equation?: string;
  crr: number;
  rrr?: number;
  currentOverBalls: string[];
  battingTeam: "A" | "B";
  innings: CricketInnings[];
  mvp: { name: string; team: string; summary: string; points: number };
}

/* ==================== FOOTBALL TYPES ==================== */

export interface FootballPlayer {
  id: string;
  number: number;
  name: string;
  position: "GK" | "DEF" | "MID" | "FWD";
  rating: number;
  goals: number;
  assists: number;
  shots: number;
  keyPasses: number;
  passAcc: number;
  tackles: number;
  xg: number;
  yellow?: number;
  red?: number;
  saves?: number;
  subOut?: string;
  subIn?: string;
  fantasyPts: number;
  x: number; // 0-100 pitch x (left to right for home attacking right)
  y: number; // 0-100 pitch y (top to bottom)
}

export interface FootballTeamSheet {
  formation: string;
  coach: string;
  starters: FootballPlayer[];
  subs: { number: number; name: string; position: string; enteredAt?: string; rating?: number }[];
}

export interface FootballKeyEvent {
  minute: string;
  team: "A" | "B";
  type: "GOAL" | "PEN" | "OG" | "YELLOW" | "RED" | "SUB" | "VAR";
  player: string;
  detail?: string;
}

export interface FootballStatComparison {
  label: string;
  a: number;
  b: number;
  unit?: string;
}

export interface FootballShot {
  id: string;
  team: "A" | "B";
  player: string;
  minute: number;
  x: number; // 0-100
  y: number; // 0-100
  xg: number;
  outcome: "GOAL" | "SAVED" | "BLOCKED" | "MISS";
}

export interface FootballData {
  minute: number;
  addedTime?: number;
  period: "1ST HALF" | "HT" | "2ND HALF" | "ET" | "PEN" | "FT" | "PRE";
  halfTimeScore: string;
  scoreA: number;
  scoreB: number;
  xgA: number;
  xgB: number;
  possessionA: number;
  possessionB: number;
  keyEvents: FootballKeyEvent[];
  lineupA: FootballTeamSheet;
  lineupB: FootballTeamSheet;
  stats: FootballStatComparison[];
  momentum: { minute: number; value: number }[]; // + Team A pressure, - Team B pressure
  xgTimeline: { minute: number; a: number; b: number }[];
  shots: FootballShot[];
  mvp: { name: string; team: string; summary: string; rating: number };
}

/* ==================== SHARED MATCH TYPE ==================== */

export interface CommentaryItem {
  id: string;
  stamp: string; // "18.2" or "78'"
  overNumber?: number;
  overSummary?: string;
  badge: string; // "6", "4", "W", "•", "1", "GOAL", "YC", "RC", "SUB", "VAR", "CHANCE"
  tone: "emerald" | "cyan" | "crimson" | "amber" | "violet" | "slate";
  title?: string;
  text: string;
  category: "boundary" | "wicket" | "goal" | "card" | "sub" | "info";
  team?: "A" | "B";
}

export interface WinProbPoint {
  label: string;
  a: number;
  b: number;
}

export interface Match {
  id: string;
  sport: Sport;
  leagueId: string;
  leagueName: string;
  leagueShort: string;
  isInternational: boolean;
  gender?: "men" | "women";
  source: "espn-live" | "cricketdata-live" | "simulated-live" | "archive-demo" | "cricsheet";
  status: MatchStatus;
  startTimeIso: string;
  title: string;
  shortScoreA: string;
  subScoreA: string;
  shortScoreB: string;
  subScoreB: string;
  statusLine: string;
  bubbleTicker: string;
  bubbleDetail: string;
  teamA: TeamInfo;
  teamB: TeamInfo;
  winProbA: number;
  winProbB: number;
  winProbTimeline: WinProbPoint[];
  h2h: HeadToHead;
  meta: MatchMeta;
  commentary: CommentaryItem[];
  cricket?: CricketData;
  football?: FootballData;
  news?: string[];
  injuries?: { team: string; player: string; status: string }[];
  espnLeagueSlug?: string;
  espnEventId?: string;
}

export interface LeagueInfo {
  id: string;
  name: string;
  short: string;
  sport: Sport;
  country: string;
  isInternational: boolean;
  badgeColor: string;
  espnSlug?: string;
}

export interface StandingRow {
  rank: number;
  code: string;
  name: string;
  played: number;
  won: number;
  drawn: number;
  lost: number;
  metricLabel: string; // NRR for cricket or GD for football
  metricValue: string;
  points: number;
  form: ("W" | "L" | "D")[];
  logoUrl?: string;
}

export interface LeagueStandings {
  leagueId: string;
  leagueName: string;
  sport: Sport;
  season: string;
  columns: { metricTitle: string; hasDraw: boolean };
  source: "espn-live" | "curated";
  rows: StandingRow[];
}

export interface PlayerProfile {
  name: string;
  team: string;
  sport: Sport;
  role: string;
  age?: number;
  battingStyle?: string;
  bowlingStyle?: string;
  preferredFoot?: string;
  marketValue?: string;
  bio: string;
  career: { label: string; value: string }[];
  recentForm: { opp: string; stat: string; score: number }[];
}

export interface AlertSettings {
  enabled: boolean;
  browserPush: boolean;
  wickets: boolean;
  milestones: boolean;
  goals: boolean;
  redCards: boolean;
  fullTime: boolean;
  matchStart: boolean;
}
