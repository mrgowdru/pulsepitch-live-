import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";
import type { CricsheetIndexItem } from "@/lib/cricsheetParser";

export const dynamic = "force-dynamic";

let cachedIndex: CricsheetIndexItem[] | null = null;
let cachedYears: string[] | null = null;

function loadIndex(): CricsheetIndexItem[] {
  if (cachedIndex) return cachedIndex;
  const p = path.join(process.cwd(), "src", "data", "cricsheetIndex.json");
  if (!fs.existsSync(p)) return [];
  const raw = fs.readFileSync(p, "utf-8");
  cachedIndex = JSON.parse(raw) as CricsheetIndexItem[];
  return cachedIndex;
}

export async function GET(req: NextRequest) {
  const index = loadIndex();
  if (!cachedYears) {
    cachedYears = Array.from(new Set(index.map((x) => x.year))).sort((a, b) => b.localeCompare(a));
  }

  const q = (req.nextUrl.searchParams.get("q") || "").trim().toLowerCase();
  const league = (req.nextUrl.searchParams.get("league") || "ALL").trim().toUpperCase();
  const year = (req.nextUrl.searchParams.get("year") || "ALL").trim();
  const gender = (req.nextUrl.searchParams.get("gender") || "all").trim().toLowerCase();
  const page = Math.max(1, Number.parseInt(req.nextUrl.searchParams.get("page") || "1", 10) || 1);
  const limit = Math.min(60, Math.max(6, Number.parseInt(req.nextUrl.searchParams.get("limit") || "18", 10) || 18));

  const filtered = index.filter((m) => {
    if (gender === "men" || gender === "women") {
      const itemGender =
        m.gender || (m.event.toLowerCase().includes("women") || m.leagueId === "wpl" ? "women" : "men");
      if (itemGender !== gender) return false;
    }
    if (league !== "ALL" && m.leagueShort.toUpperCase() !== league && m.leagueId.toUpperCase() !== league) {
      return false;
    }
    if (year !== "ALL" && m.year !== year) return false;
    if (q) {
      const hay = `${m.teamA} ${m.teamB} ${m.event} ${m.venue} ${m.city} ${m.winner} ${m.date} ${m.leagueShort}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  const total = filtered.length;
  const start = (page - 1) * limit;
  const items = filtered.slice(start, start + limit);

  return NextResponse.json({
    ok: true,
    totalIndexed: index.length,
    totalMatched: total,
    page,
    totalPages: Math.max(1, Math.ceil(total / limit)),
    years: cachedYears.slice(0, 25),
    items,
  });
}
