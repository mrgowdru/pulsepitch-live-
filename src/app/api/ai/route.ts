import { NextRequest, NextResponse } from "next/server";

export const dynamic = "force-dynamic";

const ALLOWED_MODELS = new Set([
  "gemini-3.5-flash-lite",
  "gemini-3.8-flash",
  "gemini-helium",
]);

interface RequestPayload {
  message?: string;
  matchContext?: string;
  model?: string;
  history?: Array<{ role: "user" | "assistant"; text: string }>;
}

export async function POST(req: NextRequest) {
  let body: RequestPayload;
  try {
    body = (await req.json()) as RequestPayload;
  } catch {
    return NextResponse.json({ ok: false, error: "Invalid JSON body" }, { status: 400 });
  }

  const message = (body.message || "").trim();
  if (!message) {
    return NextResponse.json({ ok: false, error: "Message is required" }, { status: 400 });
  }

  const model = body.model && ALLOWED_MODELS.has(body.model) ? body.model : "gemini-3.5-flash-lite";
  const headerKey = req.headers.get("x-gemini-api-key")?.trim();
  const apiKey = headerKey || process.env.GEMINI_API_KEY?.trim() || process.env.GOOGLE_API_KEY?.trim();

  if (!apiKey) {
    return NextResponse.json({
      ok: false,
      fallback: true,
      reason: "no_api_key",
      modelUsed: "local-match-analyst",
    });
  }

  const contents = [
    ...(body.history ?? []).slice(-6).map((h) => ({
      role: h.role === "assistant" ? "model" : "user",
      parts: [{ text: h.text }],
    })),
    {
      role: "user",
      parts: [
        {
          text: `Live Match Context:\n${body.matchContext || "Cricket & Football global match hub."}\n\nUser Question: ${message}`,
        },
      ],
    },
  ];

  // Ensure last turn is always user (required by Gemini 3.x API)
  const payload = {
    systemInstruction: {
      parts: [
        {
          text: "You are PulsePitch AI, an elite live Cricket and Football analyst embedded inside PulsePitch Live. Give crisp, exciting, statistically accurate answers grounded in the supplied match context. Use short bullet points and bold key numbers. Never fabricate unavailable stats; say if data is simulated or missing.",
        },
      ],
    },
    contents,
    generationConfig: {
      maxOutputTokens: 700,
    },
  };

  try {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 15000);
    const res = await fetch(
      `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(model)}:generateContent`,
      {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "x-goog-api-key": apiKey,
        },
        body: JSON.stringify(payload),
        signal: controller.signal,
      }
    );
    clearTimeout(timer);

    if (!res.ok) {
      const errText = await res.text().catch(() => "");
      return NextResponse.json({
        ok: false,
        fallback: true,
        reason: `gemini_http_${res.status}`,
        detail: errText.slice(0, 220),
        modelUsed: model,
      });
    }

    const data = (await res.json()) as {
      candidates?: Array<{
        content?: { parts?: Array<{ text?: string }> };
      }>;
    };
    const reply = data.candidates?.[0]?.content?.parts?.map((p) => p.text || "").join("").trim();
    if (!reply) {
      return NextResponse.json({
        ok: false,
        fallback: true,
        reason: "empty_response",
        modelUsed: model,
      });
    }

    return NextResponse.json({
      ok: true,
      reply,
      modelUsed: model,
      source: headerKey ? "user-key" : "server-env",
    });
  } catch (err) {
    return NextResponse.json({
      ok: false,
      fallback: true,
      reason: "network_error",
      detail: err instanceof Error ? err.message : "Request failed",
      modelUsed: model,
    });
  }
}
