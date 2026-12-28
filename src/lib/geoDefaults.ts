export interface CountryDefault {
  code: string;
  name: string;
  nationalTeam: string;
  footballNationalTeam: string;
  timeZone: string;
}

export const COUNTRY_DEFAULTS: Record<string, CountryDefault> = {
  IN: { code: "IN", name: "India", nationalTeam: "India", footballNationalTeam: "India", timeZone: "Asia/Kolkata" },
  AU: { code: "AU", name: "Australia", nationalTeam: "Australia", footballNationalTeam: "Australia", timeZone: "Australia/Sydney" },
  GB: { code: "GB", name: "United Kingdom", nationalTeam: "England", footballNationalTeam: "England", timeZone: "Europe/London" },
  PK: { code: "PK", name: "Pakistan", nationalTeam: "Pakistan", footballNationalTeam: "Pakistan", timeZone: "Asia/Karachi" },
  ZA: { code: "ZA", name: "South Africa", nationalTeam: "South Africa", footballNationalTeam: "South Africa", timeZone: "Africa/Johannesburg" },
  NZ: { code: "NZ", name: "New Zealand", nationalTeam: "New Zealand", footballNationalTeam: "New Zealand", timeZone: "Pacific/Auckland" },
  LK: { code: "LK", name: "Sri Lanka", nationalTeam: "Sri Lanka", footballNationalTeam: "Sri Lanka", timeZone: "Asia/Colombo" },
  BD: { code: "BD", name: "Bangladesh", nationalTeam: "Bangladesh", footballNationalTeam: "Bangladesh", timeZone: "Asia/Dhaka" },
  AF: { code: "AF", name: "Afghanistan", nationalTeam: "Afghanistan", footballNationalTeam: "Afghanistan", timeZone: "Asia/Kabul" },
  ZW: { code: "ZW", name: "Zimbabwe", nationalTeam: "Zimbabwe", footballNationalTeam: "Zimbabwe", timeZone: "Africa/Harare" },
  IE: { code: "IE", name: "Ireland", nationalTeam: "Ireland", footballNationalTeam: "Ireland", timeZone: "Europe/Dublin" },
  JM: { code: "JM", name: "Jamaica", nationalTeam: "West Indies", footballNationalTeam: "Jamaica", timeZone: "America/Jamaica" },
  BB: { code: "BB", name: "Barbados", nationalTeam: "West Indies", footballNationalTeam: "Barbados", timeZone: "America/Barbados" },
  TT: { code: "TT", name: "Trinidad & Tobago", nationalTeam: "West Indies", footballNationalTeam: "Trinidad and Tobago", timeZone: "America/Port_of_Spain" },
  US: { code: "US", name: "United States", nationalTeam: "USA", footballNationalTeam: "USA", timeZone: "America/New_York" },
  NP: { code: "NP", name: "Nepal", nationalTeam: "Nepal", footballNationalTeam: "Nepal", timeZone: "Asia/Kathmandu" },
  AE: { code: "AE", name: "UAE", nationalTeam: "UAE", footballNationalTeam: "UAE", timeZone: "Asia/Dubai" },
  BR: { code: "BR", name: "Brazil", nationalTeam: "India", footballNationalTeam: "Brazil", timeZone: "America/Sao_Paulo" },
  AR: { code: "AR", name: "Argentina", nationalTeam: "India", footballNationalTeam: "Argentina", timeZone: "America/Argentina/Buenos_Aires" },
  ES: { code: "ES", name: "Spain", nationalTeam: "England", footballNationalTeam: "Spain", timeZone: "Europe/Madrid" },
  FR: { code: "FR", name: "France", nationalTeam: "England", footballNationalTeam: "France", timeZone: "Europe/Paris" },
  DE: { code: "DE", name: "Germany", nationalTeam: "England", footballNationalTeam: "Germany", timeZone: "Europe/Berlin" },
  IT: { code: "IT", name: "Italy", nationalTeam: "England", footballNationalTeam: "Italy", timeZone: "Europe/Rome" },
  PT: { code: "PT", name: "Portugal", nationalTeam: "England", footballNationalTeam: "Portugal", timeZone: "Europe/Lisbon" },
  NL: { code: "NL", name: "Netherlands", nationalTeam: "Netherlands", footballNationalTeam: "Netherlands", timeZone: "Europe/Amsterdam" },
};

export function inferCountryFromTimezone(tz?: string): CountryDefault {
  const t = (tz || "").toLowerCase();
  if (t.includes("kolkata") || t.includes("calcutta")) return COUNTRY_DEFAULTS.IN;
  if (t.includes("sydney") || t.includes("melbourne") || t.includes("brisbane") || t.includes("perth") || t.includes("adelaide")) return COUNTRY_DEFAULTS.AU;
  if (t.includes("london")) return COUNTRY_DEFAULTS.GB;
  if (t.includes("karachi")) return COUNTRY_DEFAULTS.PK;
  if (t.includes("johannesburg")) return COUNTRY_DEFAULTS.ZA;
  if (t.includes("auckland")) return COUNTRY_DEFAULTS.NZ;
  if (t.includes("colombo")) return COUNTRY_DEFAULTS.LK;
  if (t.includes("dhaka")) return COUNTRY_DEFAULTS.BD;
  if (t.includes("kathmandu")) return COUNTRY_DEFAULTS.NP;
  if (t.includes("dubai")) return COUNTRY_DEFAULTS.AE;
  if (t.includes("sao_paulo")) return COUNTRY_DEFAULTS.BR;
  if (t.includes("buenos_aires")) return COUNTRY_DEFAULTS.AR;
  if (t.includes("madrid")) return COUNTRY_DEFAULTS.ES;
  if (t.includes("paris")) return COUNTRY_DEFAULTS.FR;
  if (t.includes("berlin")) return COUNTRY_DEFAULTS.DE;
  if (t.includes("rome")) return COUNTRY_DEFAULTS.IT;
  if (t.includes("new_york") || t.includes("los_angeles") || t.includes("chicago")) return COUNTRY_DEFAULTS.US;
  return COUNTRY_DEFAULTS.IN;
}

export const NATIONAL_TEAM_OPTIONS = [
  "India",
  "Australia",
  "England",
  "South Africa",
  "New Zealand",
  "Pakistan",
  "Sri Lanka",
  "West Indies",
  "Bangladesh",
  "Afghanistan",
  "Ireland",
  "Zimbabwe",
  "Nepal",
  "Brazil",
  "Argentina",
  "France",
  "Spain",
  "Germany",
  "Portugal",
  "USA",
];

export const CLUB_LEAGUE_OPTIONS = {
  cricket: [
    "Royal Challengers Bengaluru",
    "Mumbai Indians",
    "Chennai Super Kings",
    "Kolkata Knight Riders",
    "Sunrisers Hyderabad",
    "Rajasthan Royals",
    "Delhi Capitals",
    "Punjab Kings",
    "Gujarat Titans",
    "Lucknow Super Giants",
    "Sydney Sixers",
    "Perth Scorchers",
    "Lahore Qalandars",
  ],
  football: [
    "Manchester City",
    "Arsenal",
    "Liverpool",
    "Manchester United",
    "Chelsea",
    "Real Madrid",
    "FC Barcelona",
    "Bayern Munich",
    "Paris Saint-Germain",
    "Inter Milan",
    "Mohun Bagan SG",
    "Bengaluru FC",
  ],
};

export interface UserProfile {
  onboarded: boolean;
  email?: string;
  displayName?: string;
  countryCode: string;
  countryName: string;
  favSport: "all" | "cricket" | "football";
  favNationalTeam: string;
  favNationalCricket: string;
  favNationalFootball: string;
  favClubs: string[];
  updatedAt: string;
}

export function matchMatchesFavorite(
  match: { teamA: { name: string; code: string; shortName: string }; teamB: { name: string; code: string; shortName: string }; title: string; leagueName: string },
  favTeam: string
): boolean {
  if (!favTeam) return false;
  const f = favTeam.toLowerCase();
  const hay = `${match.teamA.name} ${match.teamA.shortName} ${match.teamA.code} ${match.teamB.name} ${match.teamB.shortName} ${match.teamB.code} ${match.title} ${match.leagueName}`.toLowerCase();
  if (hay.includes(f)) return true;
  if (f === "royal challengers bengaluru" && (hay.includes("rcb") || hay.includes("bangalore"))) return true;
  if (f === "chennai super kings" && hay.includes("csk")) return true;
  if (f === "mumbai indians" && hay.includes("mi")) return true;
  if (f === "kolkata knight riders" && hay.includes("kkr")) return true;
  if (f === "sunrisers hyderabad" && hay.includes("srh")) return true;
  if (f === "rajasthan royals" && hay.includes("rr")) return true;
  if (f === "paris saint-germain" && hay.includes("psg")) return true;
  if (f === "fc barcelona" && hay.includes("barcelona")) return true;
  return false;
}
