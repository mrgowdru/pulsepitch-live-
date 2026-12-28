import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const MODEL_CHAIN = ["gemini-3.5-flash-lite", "gemini-helium"];

export async function POST(req: NextRequest) {
  let body: { name?: string; sport?: string; teams?: string[]; statsSummary?: string; monthLabel?: string };
  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON" }, { status: 400 });
  }

  const name = (body.name || "").trim();
  const sport = body.sport === "football" ? "football" : "cricket";
  if (!name) return NextResponse.json({ ok: false, error: "Player name required" }, { status: 400 });

  const headerKey =
    req.headers.get("x-user-ai-key")?.trim() ||
    req.headers.get("x-gemini-api-key")?.trim();
  const apiKey = headerKey || process.env.GEMINI_API_KEY?.trim() || process.env.GOOGLE_API_KEY?.trim();

  if (!apiKey) {
    return NextResponse.json(
      {
        ok: true,
        source: "stats-engine",
        insight: `• Live performance summary ready for ${name} using verified match records.\n• ${body.statsSummary || "Select any month above to inspect exact scoring breakdown."}\n• Connect your optional personal API key inside Account Settings to unlock deeper automated monthly scouting notes (session-only; cleared automatically on exit).`,
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  }

  const prompt = `Write a crisp, data-grounded scouting breakdown for ${sport} player "${name}" (Teams/jerseys: ${(body.teams || []).join(", ")}).
Verified stats context:\n${body.statsSummary || "N/A"}

Cover in 4 short bullet points (never mention AI model names):
- Monthly form trend (${body.monthLabel || "December 2026"} & latest active months)
- Key scoring/impact strengths (strike rate, singles/doubles rotation vs boundaries, or goals/assists)
- Best tactical role in a Dream XI
- One honest caveat if a stat isn't in the provided context (never invent fake numbers).`;

  for (const model of MODEL_CHAIN) {
    try {
      const controller = new AbortController();
      const timer = setTimeout(() => controller.abort(), 14000);
      const res = await fetch(
        `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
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
      if (!res.ok) continue;

      const data = (await res.json()) as {
        candidates?: Array<{ content?: { parts?: Array<{ text?: string }> } }>;
      };
      const insight = data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
      if (insight) {
        return NextResponse.json(
          { ok: true, source: "performance-analyst", insight },
          { headers: { "Cache-Control": "no-store" } }
        );
      }
    } catch {
      continue;
    }
  }

  return NextResponse.json(
    {
      ok: true,
      source: "stats-engine",
      insight: `• Automated scouting request could not reach the upstream service right now.\n• All verified monthly, 2026, and career stats shown on this page remain accurate.`,
    },
    { headers: { "Cache-Control": "no-store" } }
  );
}
