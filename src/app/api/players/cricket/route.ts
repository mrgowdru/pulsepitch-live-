import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import path from "path";

export const dynamic = "force-dynamic";

export interface CricketStatBucket {
  m: number;
  inn: number;
  no: number;
  r: number;
  b: number;
  hs: number;
  hsNo: boolean;
  f4: number;
  f6: number;
  s1: number;
  s2: number;
  s3: number;
  dots: number;
  f50: number;
  f100: number;
  w: number;
  bb: number;
  rc: number;
  md: number;
  avg: number;
  sr: number;
  econ: number;
}

export interface AggregatedCricketPlayer {
  id: string;
  name: string;
  rawName: string;
  gender: "men" | "women";
  role: "BAT" | "AR" | "BOWL";
  teams: string[];
  lastDate: string;
  career: CricketStatBucket;
  year2026: CricketStatBucket;
  months: Record<string, CricketStatBucket>;
  formats: Record<string, CricketStatBucket>;
}

let cachedPlayers: AggregatedCricketPlayer[] | null = null;

function loadPlayers(): AggregatedCricketPlayer[] {
  if (cachedPlayers) return cachedPlayers;
  const p = path.join(process.cwd(), "src", "data", "cricsheetPlayers.json");
  if (!fs.existsSync(p)) return [];
  cachedPlayers = JSON.parse(fs.readFileSync(p, "utf-8")) as AggregatedCricketPlayer[];
  return cachedPlayers;
}

export async function GET(req: NextRequest) {
  const players = loadPlayers();
  const id = (req.nextUrl.searchParams.get("id") || "").trim().toLowerCase();
  const q = (req.nextUrl.searchParams.get("q") || "").trim().toLowerCase();
  const role = (req.nextUrl.searchParams.get("role") || "ALL").trim().toUpperCase();
  const gender = (req.nextUrl.searchParams.get("gender") || "all").trim().toLowerCase();
  const limit = Math.min(80, Math.max(8, Number.parseInt(req.nextUrl.searchParams.get("limit") || "30", 10) || 30));

  if (id) {
    const match =
      players.find((p) => p.id.toLowerCase() === id || p.rawName.toLowerCase() === id || p.name.toLowerCase() === id) ||
      players.find((p) => p.name.toLowerCase().includes(id) || p.rawName.toLowerCase().includes(id));
    if (!match) {
      return NextResponse.json({ ok: false, error: "Player not found in precomputed index" }, { status: 404 });
    }
    return NextResponse.json(
      { ok: true, player: match },
      { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } }
    );
  }

  const filtered = players.filter((p) => {
    if (gender === "men" || gender === "women") {
      if (p.gender !== gender) return false;
    }
    if (role !== "ALL" && p.role !== role) return false;
    if (q) {
      const hay = `${p.name} ${p.rawName} ${p.teams.join(" ")} ${p.role}`.toLowerCase();
      if (!hay.includes(q)) return false;
    }
    return true;
  });

  // Compact list for My Team picker (full stats fetched on player click)
  const list = filtered.slice(0, limit).map((p) => ({
    id: p.id,
    name: p.name,
    rawName: p.rawName,
    gender: p.gender,
    role: p.role,
    teams: p.teams,
    careerRuns: p.career.r,
    careerWickets: p.career.w,
    careerAvg: p.career.avg,
    careerSR: p.career.sr,
    year2026Runs: p.year2026.r,
    year2026Wickets: p.year2026.w,
  }));

  return NextResponse.json(
    { ok: true, total: filtered.length, players: list },
    { headers: { "Cache-Control": "public, s-maxage=3600, stale-while-revalidate=86400" } }
  );
}
