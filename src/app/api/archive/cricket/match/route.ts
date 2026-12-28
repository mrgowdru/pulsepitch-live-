import { NextRequest, NextResponse } from "next/server";
import fs from "fs";
import os from "os";
import path from "path";
import AdmZip from "adm-zip";
import { parseCricsheetMatch, type CricsheetIndexItem } from "@/lib/cricsheetParser";

export const dynamic = "force-dynamic";

const DEFAULT_CRICSHEET_DIR =
  "C:\\Users\\Yashwanth\\.gemini\\antigravity\\brain\\1b99375c-bdd8-4e67-b17e-bdf6b3533704\\scratch\\cricsheet";

const REMOTE_URLS: Record<string, string> = {
  "ipl.zip": "https://cricsheet.org/downloads/ipl_json.zip",
  "bbl.zip": "https://cricsheet.org/downloads/bbl_json.zip",
  "psl.zip": "https://cricsheet.org/downloads/psl_json.zip",
  "wpl.zip": "https://cricsheet.org/downloads/wpl_json.zip",
  "cpl.zip": "https://cricsheet.org/downloads/cpl_json.zip",
  "sat.zip": "https://cricsheet.org/downloads/sat_json.zip",
  "hnd.zip": "https://cricsheet.org/downloads/hnd_json.zip",
  "t20s.zip": "https://cricsheet.org/downloads/t20s_json.zip",
  "odis.zip": "https://cricsheet.org/downloads/odis_json.zip",
  "tests.zip": "https://cricsheet.org/downloads/tests_json.zip",
  "recent30.zip": "https://cricsheet.org/downloads/recently_played_30_json.zip",
};

let indexMap: Map<string, CricsheetIndexItem> | null = null;
const zipCache = new Map<string, AdmZip>();
const zipInFlight = new Map<string, Promise<AdmZip | null>>();
const matchCache = new Map<string, string>();
const MAX_MATCH_CACHE = 60;

function getIndexMap(): Map<string, CricsheetIndexItem> {
  if (indexMap) return indexMap;
  const p = path.join(process.cwd(), "src", "data", "cricsheetIndex.json");
  const list = fs.existsSync(p) ? (JSON.parse(fs.readFileSync(p, "utf-8")) as CricsheetIndexItem[]) : [];
  indexMap = new Map(list.map((item) => [item.id, item]));
  return indexMap;
}

async function loadZipUncached(safeName: string): Promise<AdmZip | null> {
  // 1. Check configured or local dev directory
  const localDir = process.env.CRICSHEET_DIR || DEFAULT_CRICSHEET_DIR;
  const localPath = path.join(/*turbopackIgnore: true*/ localDir, safeName);
  if (fs.existsSync(/*turbopackIgnore: true*/ localPath)) {
    const z = new AdmZip(localPath);
    zipCache.set(safeName, z);
    return z;
  }

  // 2. Check /tmp cache on serverless/Vercel
  const tmpDir = path.join(os.tmpdir(), "cricsheet");
  const tmpPath = path.join(tmpDir, safeName);
  if (fs.existsSync(tmpPath)) {
    const z = new AdmZip(tmpPath);
    zipCache.set(safeName, z);
    return z;
  }

  // 3. Fetch on-demand from Cricsheet official downloads and cache in /tmp
  const remoteUrl = REMOTE_URLS[safeName];
  if (!remoteUrl) return null;
  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 25000);
    const res = await fetch(remoteUrl, { signal: controller.signal });
    clearTimeout(timer);
    if (!res.ok) return null;
    const buf = Buffer.from(await res.arrayBuffer());
    fs.mkdirSync(tmpDir, { recursive: true });
    fs.writeFileSync(tmpPath, buf);
    const z = new AdmZip(buf);
    zipCache.set(safeName, z);
    return z;
  } catch {
    return null;
  }
}

async function getZip(zipName: string): Promise<AdmZip | null> {
  const safeName = path.basename(zipName);
  if (zipCache.has(safeName)) return zipCache.get(safeName)!;
  const existing = zipInFlight.get(safeName);
  if (existing) return existing;
  const promise = loadZipUncached(safeName).finally(() => {
    zipInFlight.delete(safeName);
  });
  zipInFlight.set(safeName, promise);
  return promise;
}

export async function GET(req: NextRequest) {
  const id = (req.nextUrl.searchParams.get("id") || "").replace(/^cricsheet-/, "").trim();
  if (!id || !/^[A-Za-z0-9_-]+$/.test(id)) {
    return NextResponse.json({ ok: false, error: "Invalid match id" }, { status: 400 });
  }

  const cached = matchCache.get(id);
  if (cached) {
    return new NextResponse(cached, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
        "X-PulsePitch-Cache": "HIT",
      },
    });
  }

  const item = getIndexMap().get(id);
  if (!item) {
    return NextResponse.json({ ok: false, error: "Match not found in archive index" }, { status: 404 });
  }

  const zip = await getZip(item.zip);
  if (!zip) {
    return NextResponse.json(
      { ok: false, error: `Archive file ${item.zip} could not be loaded.` },
      { status: 404 }
    );
  }

  const entry = zip.getEntry(item.entry);
  if (!entry) {
    return NextResponse.json({ ok: false, error: "Match entry missing inside archive" }, { status: 404 });
  }

  try {
    const raw = JSON.parse(entry.getData().toString("utf-8"));
    const match = parseCricsheetMatch(raw, item);
    const body = JSON.stringify({ ok: true, match });
    if (matchCache.size >= MAX_MATCH_CACHE) {
      const oldest = matchCache.keys().next().value;
      if (oldest) matchCache.delete(oldest);
    }
    matchCache.set(id, body);
    return new NextResponse(body, {
      status: 200,
      headers: {
        "Content-Type": "application/json",
        "Cache-Control": "public, max-age=86400, s-maxage=86400, stale-while-revalidate=604800",
        "X-PulsePitch-Cache": "MISS",
      },
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err instanceof Error ? err.message : "Failed to parse match JSON" },
      { status: 500 }
    );
  }
}
