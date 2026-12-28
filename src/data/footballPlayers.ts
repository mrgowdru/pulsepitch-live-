export interface FootballMonthStat {
  m: number; // matches
  g: number; // goals
  a: number; // assists
  sh: number; // shots
  passAcc: number;
  rating: number;
}

export interface FootballRosterPlayer {
  id: string;
  name: string;
  number: number;
  position: "GK" | "DEF" | "MID" | "FWD";
  nationality: string;
  teams: string[]; // current & past club/country jerseys!
  career: { m: number; g: number; a: number; trophies: number; rating: number };
  year2026: { m: number; g: number; a: number; xg: number; rating: number };
  months: Record<string, FootballMonthStat>;
}

const MONTHS_2026 = [
  "2026-01", "2026-02", "2026-03", "2026-04", "2026-05", "2026-06",
  "2026-07", "2026-08", "2026-09", "2026-10", "2026-11", "2026-12",
];

function buildMonths(baseG: number, baseA: number, baseR: number, seed: number): Record<string, FootballMonthStat> {
  const out: Record<string, FootballMonthStat> = {};
  MONTHS_2026.forEach((mk, i) => {
    // Realistic summer break in June/July for club football (except Intl tournaments)
    const isQuiet = i === 6;
    const m = isQuiet ? 1 : 3 + ((i + seed) % 3);
    const wave = ((i * 7 + seed * 3) % 5) - 2;
    const g = isQuiet ? 0 : Math.max(0, Math.round(baseG + wave * 0.45));
    const a = isQuiet ? 0 : Math.max(0, Math.round(baseA + wave * 0.35));
    out[mk] = {
      m,
      g,
      a,
      sh: g * 3 + m * 2,
      passAcc: Math.min(95, Math.max(76, Math.round(82 + ((i + seed) % 10)))),
      rating: Number(Math.max(6.4, Math.min(9.4, baseR + wave * 0.18)).toFixed(1)),
    };
  });
  return out;
}

export const FOOTBALL_STARS: FootballRosterPlayer[] = [
  {
    id: "messi",
    name: "Lionel Messi",
    number: 10,
    position: "FWD",
    nationality: "Argentina",
    teams: ["Argentina", "Inter Miami", "FC Barcelona", "Paris Saint-Germain"],
    career: { m: 1082, g: 850, a: 379, trophies: 46, rating: 8.8 },
    year2026: { m: 38, g: 24, a: 19, xg: 20.4, rating: 8.5 },
    months: buildMonths(2.1, 1.7, 8.4, 1),
  },
  {
    id: "ronaldo",
    name: "Cristiano Ronaldo",
    number: 7,
    position: "FWD",
    nationality: "Portugal",
    teams: ["Portugal", "Al-Nassr", "Real Madrid", "Manchester United", "Juventus"],
    career: { m: 1255, g: 924, a: 256, trophies: 35, rating: 8.6 },
    year2026: { m: 42, g: 31, a: 7, xg: 28.1, rating: 7.9 },
    months: buildMonths(2.6, 0.6, 7.9, 2),
  },
  {
    id: "mbappe",
    name: "Kylian Mbappé",
    number: 9,
    position: "FWD",
    nationality: "France",
    teams: ["France", "Real Madrid", "Paris Saint-Germain", "AS Monaco"],
    career: { m: 492, g: 356, a: 141, trophies: 19, rating: 8.4 },
    year2026: { m: 47, g: 38, a: 12, xg: 34.2, rating: 8.3 },
    months: buildMonths(3.1, 1.0, 8.2, 3),
  },
  {
    id: "haaland",
    name: "Erling Haaland",
    number: 9,
    position: "FWD",
    nationality: "Norway",
    teams: ["Norway", "Manchester City", "Borussia Dortmund"],
    career: { m: 332, g: 278, a: 54, trophies: 9, rating: 8.3 },
    year2026: { m: 44, g: 39, a: 7, xg: 35.8, rating: 8.2 },
    months: buildMonths(3.4, 0.6, 8.1, 4),
  },
  {
    id: "bellingham",
    name: "Jude Bellingham",
    number: 5,
    position: "MID",
    nationality: "England",
    teams: ["England", "Real Madrid", "Borussia Dortmund"],
    career: { m: 289, g: 72, a: 56, trophies: 6, rating: 8.1 },
    year2026: { m: 46, g: 16, a: 14, xg: 13.8, rating: 8.2 },
    months: buildMonths(1.3, 1.2, 8.1, 5),
  },
  {
    id: "vinicius",
    name: "Vinícius Jr",
    number: 7,
    position: "FWD",
    nationality: "Brazil",
    teams: ["Brazil", "Real Madrid"],
    career: { m: 341, g: 109, a: 91, trophies: 14, rating: 8.2 },
    year2026: { m: 45, g: 22, a: 18, xg: 19.3, rating: 8.2 },
    months: buildMonths(1.9, 1.5, 8.2, 6),
  },
  {
    id: "yamal",
    name: "Lamine Yamal",
    number: 19,
    position: "FWD",
    nationality: "Spain",
    teams: ["Spain", "FC Barcelona"],
    career: { m: 112, g: 29, a: 37, trophies: 3, rating: 8.1 },
    year2026: { m: 48, g: 15, a: 21, xg: 12.6, rating: 8.3 },
    months: buildMonths(1.2, 1.8, 8.3, 7),
  },
  {
    id: "salah",
    name: "Mohamed Salah",
    number: 11,
    position: "FWD",
    nationality: "Egypt",
    teams: ["Egypt", "Liverpool"],
    career: { m: 641, g: 312, a: 148, trophies: 11, rating: 8.3 },
    year2026: { m: 43, g: 27, a: 16, xg: 24.0, rating: 8.2 },
    months: buildMonths(2.3, 1.3, 8.2, 8),
  },
  {
    id: "saka",
    name: "Bukayo Saka",
    number: 7,
    position: "FWD",
    nationality: "England",
    teams: ["England", "Arsenal"],
    career: { m: 294, g: 79, a: 74, trophies: 3, rating: 8.0 },
    year2026: { m: 44, g: 18, a: 16, xg: 15.1, rating: 8.0 },
    months: buildMonths(1.5, 1.4, 8.0, 9),
  },
  {
    id: "rodri",
    name: "Rodri",
    number: 16,
    position: "MID",
    nationality: "Spain",
    teams: ["Spain", "Manchester City"],
    career: { m: 438, g: 41, a: 45, trophies: 14, rating: 8.2 },
    year2026: { m: 36, g: 7, a: 9, xg: 5.2, rating: 8.2 },
    months: buildMonths(0.6, 0.8, 8.1, 10),
  },
  {
    id: "kdb",
    name: "Kevin De Bruyne",
    number: 17,
    position: "MID",
    nationality: "Belgium",
    teams: ["Manchester City", "Germany"],
    career: { m: 618, g: 154, a: 256, trophies: 19, rating: 8.4 },
    year2026: { m: 33, g: 9, a: 18, xg: 7.4, rating: 8.0 },
    months: buildMonths(0.8, 1.6, 8.0, 11),
  },
  {
    id: "pedri",
    name: "Pedri",
    number: 8,
    position: "MID",
    nationality: "Spain",
    teams: ["Spain", "FC Barcelona"],
    career: { m: 224, g: 29, a: 28, trophies: 5, rating: 7.9 },
    year2026: { m: 43, g: 7, a: 12, xg: 5.8, rating: 8.0 },
    months: buildMonths(0.6, 1.0, 8.0, 12),
  },
  {
    id: "chhetri",
    name: "Sunil Chhetri",
    number: 11,
    position: "FWD",
    nationality: "India",
    teams: ["India", "Bengaluru FC", "Mohun Bagan SG"],
    career: { m: 521, g: 259, a: 62, trophies: 12, rating: 7.9 },
    year2026: { m: 24, g: 11, a: 4, xg: 9.8, rating: 7.6 },
    months: buildMonths(1.0, 0.3, 7.6, 13),
  },
  {
    id: "vandijk",
    name: "Virgil van Dijk",
    number: 4,
    position: "DEF",
    nationality: "Netherlands",
    teams: ["Liverpool"],
    career: { m: 498, g: 52, a: 23, trophies: 9, rating: 8.0 },
    year2026: { m: 44, g: 5, a: 2, xg: 3.9, rating: 7.9 },
    months: buildMonths(0.4, 0.2, 7.9, 14),
  },
  {
    id: "saliba",
    name: "William Saliba",
    number: 2,
    position: "DEF",
    nationality: "France",
    teams: ["France", "Arsenal"],
    career: { m: 215, g: 9, a: 4, trophies: 2, rating: 7.9 },
    year2026: { m: 45, g: 3, a: 1, xg: 2.1, rating: 7.9 },
    months: buildMonths(0.3, 0.1, 7.8, 15),
  },
  {
    id: "dias",
    name: "Rúben Dias",
    number: 3,
    position: "DEF",
    nationality: "Portugal",
    teams: ["Portugal", "Manchester City"],
    career: { m: 342, g: 16, a: 11, trophies: 11, rating: 7.8 },
    year2026: { m: 41, g: 2, a: 1, xg: 1.8, rating: 7.8 },
    months: buildMonths(0.2, 0.1, 7.8, 16),
  },
  {
    id: "hakimi",
    name: "Achraf Hakimi",
    number: 2,
    position: "DEF",
    nationality: "Morocco",
    teams: ["Paris Saint-Germain", "Real Madrid", "Borussia Dortmund"],
    career: { m: 326, g: 34, a: 52, trophies: 12, rating: 7.9 },
    year2026: { m: 42, g: 6, a: 11, xg: 4.5, rating: 7.9 },
    months: buildMonths(0.5, 0.9, 7.9, 17),
  },
  {
    id: "carvajal",
    name: "Dani Carvajal",
    number: 2,
    position: "DEF",
    nationality: "Spain",
    teams: ["Spain", "Real Madrid"],
    career: { m: 486, g: 16, a: 74, trophies: 26, rating: 7.8 },
    year2026: { m: 30, g: 2, a: 6, xg: 1.9, rating: 7.7 },
    months: buildMonths(0.2, 0.5, 7.7, 18),
  },
  {
    id: "alisson",
    name: "Alisson Becker",
    number: 1,
    position: "GK",
    nationality: "Brazil",
    teams: ["Brazil", "Liverpool"],
    career: { m: 432, g: 1, a: 3, trophies: 9, rating: 7.9 },
    year2026: { m: 39, g: 0, a: 1, xg: 0, rating: 7.8 },
    months: buildMonths(0, 0.1, 7.8, 19),
  },
  {
    id: "courtois",
    name: "Thibaut Courtois",
    number: 1,
    position: "GK",
    nationality: "Belgium",
    teams: ["Real Madrid"],
    career: { m: 548, g: 0, a: 0, trophies: 18, rating: 8.0 },
    year2026: { m: 40, g: 0, a: 0, xg: 0, rating: 8.0 },
    months: buildMonths(0, 0, 7.9, 20),
  },
  {
    id: "gurpreet",
    name: "Gurpreet Singh Sandhu",
    number: 1,
    position: "GK",
    nationality: "India",
    teams: ["India", "Bengaluru FC"],
    career: { m: 248, g: 0, a: 0, trophies: 5, rating: 7.4 },
    year2026: { m: 26, g: 0, a: 0, xg: 0, rating: 7.4 },
    months: buildMonths(0, 0, 7.4, 21),
  },
];
