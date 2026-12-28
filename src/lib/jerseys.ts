export interface JerseySkin {
  id: string;
  team: string;
  label: string;
  shortCode: string;
  primary: string;
  secondary: string;
  accent: string;
  textColor: string;
  pattern: "solid" | "stripes" | "sash" | "gradient" | "retro" | "split";
}

const KNOWN_JERSEYS: Record<string, JerseySkin[]> = {
  India: [
    { id: "ind-blue", team: "India", label: "India Blue (ODI/T20I)", shortCode: "IND", primary: "#1d4ed8", secondary: "#0284c7", accent: "#f97316", textColor: "#ffffff", pattern: "gradient" },
    { id: "ind-test", team: "India", label: "India Test (Whites)", shortCode: "IND", primary: "#f1f5f9", secondary: "#e2e8f0", accent: "#1d4ed8", textColor: "#0f172a", pattern: "solid" },
    { id: "ind-retro", team: "India", label: "India Retro (Navy)", shortCode: "IND", primary: "#0f2a5f", secondary: "#1e3a8a", accent: "#22d3ee", textColor: "#ffffff", pattern: "stripes" },
  ],
  "Royal Challengers Bengaluru": [
    { id: "rcb-red", team: "Royal Challengers Bengaluru", label: "RCB Red & Black", shortCode: "RCB", primary: "#b91c1c", secondary: "#111827", accent: "#f59e0b", textColor: "#fef3c7", pattern: "split" },
    { id: "rcb-green", team: "Royal Challengers Bengaluru", label: "RCB Go Green", shortCode: "RCB", primary: "#059669", secondary: "#064e3b", accent: "#facc15", textColor: "#ffffff", pattern: "gradient" },
  ],
  "Royal Challengers Bangalore": [
    { id: "rcb-classic", team: "Royal Challengers Bangalore", label: "RCB Classic Red/Gold", shortCode: "RCB", primary: "#991b1b", secondary: "#0f172a", accent: "#eab308", textColor: "#fef08a", pattern: "gradient" },
  ],
  "Chennai Super Kings": [
    { id: "csk-yellow", team: "Chennai Super Kings", label: "CSK Whistle Podu", shortCode: "CSK", primary: "#eab308", secondary: "#ca8a04", accent: "#1d4ed8", textColor: "#0f172a", pattern: "solid" },
  ],
  "Mumbai Indians": [
    { id: "mi-blue", team: "Mumbai Indians", label: "MI Blue & Gold", shortCode: "MI", primary: "#1e40af", secondary: "#1d4ed8", accent: "#f59e0b", textColor: "#ffffff", pattern: "gradient" },
  ],
  "Kolkata Knight Riders": [
    { id: "kkr-purple", team: "Kolkata Knight Riders", label: "KKR Purple & Gold", shortCode: "KKR", primary: "#4c1d95", secondary: "#2e1065", accent: "#facc15", textColor: "#fef08a", pattern: "gradient" },
  ],
  "Sunrisers Hyderabad": [
    { id: "srh-orange", team: "Sunrisers Hyderabad", label: "SRH Orange Army", shortCode: "SRH", primary: "#ea580c", secondary: "#111827", accent: "#facc15", textColor: "#ffffff", pattern: "split" },
  ],
  "Rajasthan Royals": [
    { id: "rr-pink", team: "Rajasthan Royals", label: "RR Royal Pink", shortCode: "RR", primary: "#db2777", secondary: "#1e3a8a", accent: "#f8fafc", textColor: "#ffffff", pattern: "gradient" },
  ],
  "Delhi Capitals": [
    { id: "dc-blue", team: "Delhi Capitals", label: "DC Blue & Red", shortCode: "DC", primary: "#1d4ed8", secondary: "#dc2626", accent: "#f8fafc", textColor: "#ffffff", pattern: "split" },
  ],
  "Punjab Kings": [
    { id: "pbks-red", team: "Punjab Kings", label: "PBKS Crimson", shortCode: "PBKS", primary: "#dc2626", secondary: "#991b1b", accent: "#fbbf24", textColor: "#ffffff", pattern: "gradient" },
  ],
  "Gujarat Titans": [
    { id: "gt-navy", team: "Gujarat Titans", label: "GT Navy & Gold", shortCode: "GT", primary: "#0f172a", secondary: "#1e293b", accent: "#d4af37", textColor: "#fef3c7", pattern: "solid" },
  ],
  "Lucknow Super Giants": [
    { id: "lsg-navy", team: "Lucknow Super Giants", label: "LSG Royal Blue", shortCode: "LSG", primary: "#0369a1", secondary: "#1e3a8a", accent: "#f97316", textColor: "#ffffff", pattern: "gradient" },
  ],
  Australia: [
    { id: "aus-gold", team: "Australia", label: "Australia Gold", shortCode: "AUS", primary: "#f59e0b", secondary: "#ca8a04", accent: "#15803d", textColor: "#0f172a", pattern: "solid" },
    { id: "aus-test", team: "Australia", label: "Australia Baggy White", shortCode: "AUS", primary: "#f1f5f9", secondary: "#e2e8f0", accent: "#166534", textColor: "#0f172a", pattern: "solid" },
  ],
  England: [
    { id: "eng-blue", team: "England", label: "England Royal/Red", shortCode: "ENG", primary: "#1e3a8a", secondary: "#dc2626", accent: "#f8fafc", textColor: "#ffffff", pattern: "gradient" },
    { id: "eng-test", team: "England", label: "England Test White", shortCode: "ENG", primary: "#f1f5f9", secondary: "#cbd5e1", accent: "#1e3a8a", textColor: "#0f172a", pattern: "solid" },
  ],
  "South Africa": [
    { id: "sa-green", team: "South Africa", label: "Proteas Green", shortCode: "SA", primary: "#15803d", secondary: "#166534", accent: "#facc15", textColor: "#fef08a", pattern: "solid" },
  ],
  "New Zealand": [
    { id: "nz-black", team: "New Zealand", label: "Black Caps", shortCode: "NZ", primary: "#111827", secondary: "#1f2937", accent: "#2dd4bf", textColor: "#ffffff", pattern: "solid" },
  ],
  Pakistan: [
    { id: "pak-green", team: "Pakistan", label: "Pakistan Green", shortCode: "PAK", primary: "#065f46", secondary: "#047857", accent: "#d9f99d", textColor: "#ffffff", pattern: "gradient" },
  ],
  "Sri Lanka": [
    { id: "sl-blue", team: "Sri Lanka", label: "Sri Lanka Blue/Gold", shortCode: "SL", primary: "#1e3a8a", secondary: "#0f172a", accent: "#facc15", textColor: "#fef08a", pattern: "sash" },
  ],
  "West Indies": [
    { id: "wi-maroon", team: "West Indies", label: "Windies Maroon", shortCode: "WI", primary: "#7f1d1d", secondary: "#450a0a", accent: "#facc15", textColor: "#fef08a", pattern: "gradient" },
  ],
  Bangladesh: [
    { id: "ban-green", team: "Bangladesh", label: "Tigers Green", shortCode: "BAN", primary: "#047857", secondary: "#065f46", accent: "#dc2626", textColor: "#ffffff", pattern: "solid" },
  ],
  Afghanistan: [
    { id: "afg-blue", team: "Afghanistan", label: "Afghanistan Blue", shortCode: "AFG", primary: "#1d4ed8", secondary: "#1e40af", accent: "#dc2626", textColor: "#ffffff", pattern: "gradient" },
  ],
  // Football national & club jerseys
  Argentina: [
    { id: "arg-home", team: "Argentina", label: "Albiceleste Stripes", shortCode: "ARG", primary: "#38bdf8", secondary: "#f8fafc", accent: "#facc15", textColor: "#0f172a", pattern: "stripes" },
  ],
  "FC Barcelona": [
    { id: "bar-home", team: "FC Barcelona", label: "Blaugrana", shortCode: "BAR", primary: "#1d4ed8", secondary: "#991b1b", accent: "#facc15", textColor: "#fef08a", pattern: "stripes" },
  ],
  "Paris Saint-Germain": [
    { id: "psg-home", team: "Paris Saint-Germain", label: "PSG Navy/Red", shortCode: "PSG", primary: "#0f172a", secondary: "#dc2626", accent: "#f8fafc", textColor: "#ffffff", pattern: "sash" },
  ],
  "Inter Miami": [
    { id: "mia-pink", team: "Inter Miami", label: "Inter Miami Pink", shortCode: "MIA", primary: "#f472b6", secondary: "#ec4899", accent: "#0f172a", textColor: "#0f172a", pattern: "solid" },
  ],
  Portugal: [
    { id: "por-red", team: "Portugal", label: "Portugal Crimson", shortCode: "POR", primary: "#b91c1c", secondary: "#14532d", accent: "#facc15", textColor: "#fef08a", pattern: "split" },
  ],
  "Real Madrid": [
    { id: "rma-white", team: "Real Madrid", label: "Los Blancos White", shortCode: "RMA", primary: "#f8fafc", secondary: "#e2e8f0", accent: "#f59e0b", textColor: "#0f172a", pattern: "solid" },
    { id: "rma-purple", team: "Real Madrid", label: "Real Madrid Away Purple", shortCode: "RMA", primary: "#4c1d95", secondary: "#3b0764", accent: "#f8fafc", textColor: "#ffffff", pattern: "gradient" },
  ],
  "Manchester United": [
    { id: "mun-red", team: "Manchester United", label: "Red Devils Home", shortCode: "MUN", primary: "#dc2626", secondary: "#991b1b", accent: "#111827", textColor: "#ffffff", pattern: "solid" },
  ],
  Juventus: [
    { id: "juv-bw", team: "Juventus", label: "Bianconeri Stripes", shortCode: "JUV", primary: "#f8fafc", secondary: "#0f172a", accent: "#f59e0b", textColor: "#0f172a", pattern: "stripes" },
  ],
  "Al-Nassr": [
    { id: "nas-gold", team: "Al-Nassr", label: "Al-Nassr Yellow/Blue", shortCode: "NAS", primary: "#facc15", secondary: "#1d4ed8", accent: "#0f172a", textColor: "#0f172a", pattern: "split" },
  ],
  "Manchester City": [
    { id: "mci-sky", team: "Manchester City", label: "Man City Sky Blue", shortCode: "MCI", primary: "#38bdf8", secondary: "#0284c7", accent: "#ffffff", textColor: "#0f172a", pattern: "gradient" },
  ],
  Arsenal: [
    { id: "ars-red", team: "Arsenal", label: "Arsenal Red & White", shortCode: "ARS", primary: "#dc2626", secondary: "#f8fafc", accent: "#facc15", textColor: "#ffffff", pattern: "split" },
  ],
  Liverpool: [
    { id: "liv-red", team: "Liverpool", label: "Liverpool Reds", shortCode: "LIV", primary: "#b91c1c", secondary: "#7f1d1d", accent: "#facc15", textColor: "#ffffff", pattern: "solid" },
  ],
  France: [
    { id: "fra-blue", team: "France", label: "Les Bleus", shortCode: "FRA", primary: "#1e3a8a", secondary: "#1d4ed8", accent: "#ef4444", textColor: "#ffffff", pattern: "gradient" },
  ],
  Brazil: [
    { id: "bra-gold", team: "Brazil", label: "Seleção Canary", shortCode: "BRA", primary: "#facc15", secondary: "#eab308", accent: "#15803d", textColor: "#14532d", pattern: "solid" },
  ],
  Spain: [
    { id: "esp-red", team: "Spain", label: "La Roja", shortCode: "ESP", primary: "#dc2626", secondary: "#991b1b", accent: "#facc15", textColor: "#fef08a", pattern: "solid" },
  ],
  Germany: [
    { id: "ger-white", team: "Germany", label: "Die Mannschaft", shortCode: "GER", primary: "#f8fafc", secondary: "#cbd5e1", accent: "#111827", textColor: "#0f172a", pattern: "solid" },
  ],
  Norway: [
    { id: "nor-red", team: "Norway", label: "Norway Home", shortCode: "NOR", primary: "#dc2626", secondary: "#1d4ed8", accent: "#f8fafc", textColor: "#ffffff", pattern: "sash" },
  ],
  "Borussia Dortmund": [
    { id: "bvb-yellow", team: "Borussia Dortmund", label: "BVB Black & Yellow", shortCode: "BVB", primary: "#facc15", secondary: "#0f172a", accent: "#eab308", textColor: "#0f172a", pattern: "stripes" },
  ],
  Egypt: [
    { id: "egy-red", team: "Egypt", label: "Pharaohs Red", shortCode: "EGY", primary: "#b91c1c", secondary: "#111827", accent: "#f8fafc", textColor: "#ffffff", pattern: "solid" },
  ],
  "Bayern Munich": [
    { id: "bay-red", team: "Bayern Munich", label: "FC Bayern Red", shortCode: "BAY", primary: "#dc2626", secondary: "#7f1d1d", accent: "#f8fafc", textColor: "#ffffff", pattern: "gradient" },
  ],
  "AS Monaco": [
    { id: "mon-rw", team: "AS Monaco", label: "Monaco Diagonal", shortCode: "MON", primary: "#dc2626", secondary: "#f8fafc", accent: "#facc15", textColor: "#ffffff", pattern: "split" },
  ],
  "Bengaluru FC": [
    { id: "bfc-blue", team: "Bengaluru FC", label: "Blues Home", shortCode: "BFC", primary: "#1d4ed8", secondary: "#1e3a8a", accent: "#ef4444", textColor: "#ffffff", pattern: "gradient" },
  ],
  "Mohun Bagan SG": [
    { id: "mbg-mg", team: "Mohun Bagan SG", label: "Maroon & Green", shortCode: "MBG", primary: "#7f1d1d", secondary: "#065f46", accent: "#facc15", textColor: "#fef08a", pattern: "stripes" },
  ],
};

function makeFallbackCode(team: string): string {
  const words = team.split(/[^A-Za-z]+/).filter(Boolean);
  if (words.length === 1) return words[0].slice(0, 3).toUpperCase();
  return words.slice(0, 3).map((w) => w[0]).join("").toUpperCase();
}

const FALLBACK_COLORS = [
  ["#0ea5e9", "#0369a1", "#f8fafc"],
  ["#10b981", "#047857", "#fef08a"],
  ["#8b5cf6", "#5b21b6", "#67e8f9"],
  ["#f97316", "#c2410c", "#ffffff"],
  ["#ec4899", "#9d174d", "#fef3c7"],
  ["#ef4444", "#991b1b", "#f8fafc"],
];

export function getJerseysForTeams(teams: string[]): JerseySkin[] {
  const out: JerseySkin[] = [];
  const seen = new Set<string>();
  teams.forEach((team, idx) => {
    const known = KNOWN_JERSEYS[team];
    if (known) {
      for (const j of known) {
        if (!seen.has(j.id)) {
          seen.add(j.id);
          out.push(j);
        }
      }
    } else {
      const id = `custom-${team.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`;
      if (!seen.has(id)) {
        seen.add(id);
        const pal = FALLBACK_COLORS[idx % FALLBACK_COLORS.length];
        out.push({
          id,
          team,
          label: `${team} Kit`,
          shortCode: makeFallbackCode(team),
          primary: pal[0],
          secondary: pal[1],
          accent: pal[2],
          textColor: "#ffffff",
          pattern: "gradient",
        });
      }
    }
  });
  return out.length > 0
    ? out
    : [
        {
          id: "default-kit",
          team: "All-Stars",
          label: "PulsePitch Kit",
          shortCode: "PP",
          primary: "#10b981",
          secondary: "#0f172a",
          accent: "#06b6d4",
          textColor: "#ffffff",
          pattern: "gradient",
        },
      ];
}
