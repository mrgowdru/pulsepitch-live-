import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export async function POST(req: NextRequest) {
  let body: { name?: string; sport?: string; teams?: string[]; statsSummary?: string };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const sport = body.sport === "football" ? "football" : "cricket";
  if (!name) return NextResponse.json({ ok: false, error: "Player name required" }, { status: 400 });

  const headerKey = req.headers.get("x-gemini-api-key")?.trim();
  const apiKey = headerKey || process.env.GEMINI_API_KEY?.trim() || process.env.GOOGLE_API_KEY?.trim();

  if (!apiKey) {
    return NextResponse.json({
      ok: true,
      source: "stats-engine",
      insight: `Add GEMINI_API_KEY in Vercel to unlock live Gemini AI monthly scouting reports for ${name}. All official ball-by-ball monthly, 2026, and career stats shown on the right are computed directly from verified Cricsheet records.`,
    });
  }

  const prompt = `Provide a crisp, data-grounded scouting breakdown for ${sport} player "${name}" (Teams/jerseys: ${(body.teams || []).join(", ")}).
Verified stats context:\n${body.statsSummary || "N/A"}

Cover in 4 short bullet points:
- Recent monthly form trend (highlighting December 2026 / latest active month)
- Key scoring/impact strengths (strike rate, singles/doubles rotation vs boundaries, or goals/assists)
- Best tactical role in a Dream XI
- One honest caveat if a stat isn't in the provided context (never invent fake numbers).`;

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 14000);
    const res = await fetch(
      "https://generativelanguage.googleapis.com/v1beta/models/gemini-3.5-flash-lite:generateContent",
      {
        method: "POST",
        headers: { "Content-Type": "application/json", "x-goog-api-key": apiKey },
        body: JSON.stringify({
          contents: [{ role: "user", parts: [{ text: prompt }] }],
          generationConfig: { maxOutputTokens: 450 },
        }),
        signal: controller.signal,
      }
    );
    clearTimeout(timer);
    if (!res.ok) {
      return NextResponse.json({
        ok: true,
        source: "stats-engine",
        insight: `Gemini API returned status ${res.status}. Verified stats on screen remain accurate.`,
      });
    }
    const data = (await res.json()) as {
      candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
    };
    const insight = data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
    return NextResponse.json({ ok: true, source: "gemini-3.5-flash-lite", insight: insight || "No scouting note generated." });
  } catch {
    return NextResponse.json({ ok: true, source: "stats-engine", insight: "Gemini request timed out. Please try again." });
  }
}
