import { NextRequest, NextResponse } from "next/server";
import { COUNTRY_DEFAULTS, inferCountryFromTimezone } from "@/lib/geoDefaults";

export const dynamic = "force-dynamic";

export async function GET(req: NextRequest) {
  const headerCountry = (
    req.headers.get("x-vercel-ip-country") ||
    req.headers.get("cf-ipcountry") ||
    req.headers.get("x-country-code") ||
    ""
  )
    .trim()
    .toUpperCase();

  const headerCity = req.headers.get("x-vercel-ip-city")
    ? decodeURIComponent(req.headers.get("x-vercel-ip-city")!)
    : "";

  const tzHint = req.nextUrl.searchParams.get("tz") || "";
  const resolved =
    headerCountry && COUNTRY_DEFAULTS[headerCountry]
      ? COUNTRY_DEFAULTS[headerCountry]
      : inferCountryFromTimezone(tzHint);

  return NextResponse.json(
    {
      ok: true,
      source: headerCountry ? "ip-header" : "timezone-fallback",
      countryCode: headerCountry || resolved.code,
      countryName: resolved.name,
      city: headerCity || undefined,
      defaultNationalTeam: resolved.nationalTeam,
      defaultFootballTeam: resolved.footballNationalTeam,
      timeZone: resolved.timeZone,
    },
    {
      status: 200,
      headers: {
        "Cache-Control": "private, max-age=3600",
      },
    }
  );
}
