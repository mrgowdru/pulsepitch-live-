import { LeagueInfo } from "@/types/sports";

export const LEAGUES: LeagueInfo[] = [
  // Cricket — International & Global Leagues
  { id: "icc", name: "ICC International", short: "ICC", sport: "cricket", country: "World", isInternational: true, badgeColor: "#10b981" },
  { id: "ipl", name: "Indian Premier League", short: "IPL", sport: "cricket", country: "India", isInternational: false, badgeColor: "#3b82f6" },
  { id: "wpl", name: "Women's Premier League", short: "WPL", sport: "cricket", country: "India", isInternational: false, badgeColor: "#ec4899" },
  { id: "bbl", name: "Big Bash League", short: "BBL", sport: "cricket", country: "Australia", isInternational: false, badgeColor: "#22c55e" },
  { id: "psl", name: "Pakistan Super League", short: "PSL", sport: "cricket", country: "Pakistan", isInternational: false, badgeColor: "#06b6d4" },
  { id: "cpl", name: "Caribbean Premier League", short: "CPL", sport: "cricket", country: "West Indies", isInternational: false, badgeColor: "#f59e0b" },
  { id: "sa20", name: "SA20 League", short: "SA20", sport: "cricket", country: "South Africa", isInternational: false, badgeColor: "#eab308" },
  { id: "hundred", name: "The Hundred", short: "100", sport: "cricket", country: "England", isInternational: false, badgeColor: "#8b5cf6" },
  { id: "ranji", name: "Ranji Trophy", short: "RANJI", sport: "cricket", country: "India", isInternational: false, badgeColor: "#14b8a6" },

  // Football — International & Global Leagues
  { id: "fifa", name: "FIFA International", short: "FIFA", sport: "football", country: "World", isInternational: true, badgeColor: "#06b6d4", espnSlug: "fifa.friendly" },
  { id: "ucl", name: "UEFA Champions League", short: "UCL", sport: "football", country: "Europe", isInternational: true, badgeColor: "#6366f1", espnSlug: "uefa.champions" },
  { id: "uel", name: "UEFA Europa League", short: "UEL", sport: "football", country: "Europe", isInternational: true, badgeColor: "#f97316", espnSlug: "uefa.europa" },
  { id: "epl", name: "Premier League", short: "EPL", sport: "football", country: "England", isInternational: false, badgeColor: "#a855f7", espnSlug: "eng.1" },
  { id: "laliga", name: "La Liga", short: "LALIGA", sport: "football", country: "Spain", isInternational: false, badgeColor: "#ef4444", espnSlug: "esp.1" },
  { id: "seriea", name: "Serie A", short: "SERIE A", sport: "football", country: "Italy", isInternational: false, badgeColor: "#3b82f6", espnSlug: "ita.1" },
  { id: "bundesliga", name: "Bundesliga", short: "BUNDES", sport: "football", country: "Germany", isInternational: false, badgeColor: "#f43f5e", espnSlug: "ger.1" },
  { id: "ligue1", name: "Ligue 1", short: "LIGUE 1", sport: "football", country: "France", isInternational: false, badgeColor: "#0ea5e9", espnSlug: "fra.1" },
  { id: "mls", name: "Major League Soccer", short: "MLS", sport: "football", country: "USA", isInternational: false, badgeColor: "#10b981", espnSlug: "usa.1" },
  { id: "isl", name: "Indian Super League", short: "ISL", sport: "football", country: "India", isInternational: false, badgeColor: "#22d3ee", espnSlug: "ind.1" },
];

export const FEATURED_LEAGUE_CHIPS = ["ALL", "ICC", "IPL", "WPL", "BBL", "PSL", "CPL", "SA20", "100", "EPL", "UCL", "UEL", "LALIGA", "SERIE A", "BUNDES", "LIGUE 1", "FA CUP", "EREDIV", "SAUDI", "BRAZIL", "MLS", "FIFA", "ISL"];
