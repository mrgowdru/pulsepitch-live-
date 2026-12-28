import { Match } from "@/types/sports";

export const TIMEZONES = [
  { id: "Asia/Kolkata", label: "IST", offset: "UTC+5:30" },
  { id: "UTC", label: "UTC", offset: "UTC+0" },
  { id: "Europe/London", label: "GMT", offset: "UTC+0" },
  { id: "America/New_York", label: "EST", offset: "UTC-5" },
  { id: "Australia/Sydney", label: "AEDT", offset: "UTC+11" },
];

export function formatMatchTime(iso: string, timeZone: string): string {
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return "TBD";
    return new Intl.DateTimeFormat("en-US", {
      timeZone,
      hour: "2-digit",
      minute: "2-digit",
      hour12: true,
    }).format(dt);
  } catch {
    return "TBD";
  }
}

export function formatMatchDate(iso: string, timeZone: string): string {
  try {
    const dt = new Date(iso);
    if (Number.isNaN(dt.getTime())) return "";
    return new Intl.DateTimeFormat("en-US", {
      timeZone,
      weekday: "short",
      month: "short",
      day: "numeric",
    }).format(dt);
  } catch {
    return "";
  }
}

export function buildShareSummary(match: Match): string {
  const header = `${match.leagueShort} • ${match.status}`;
  const scoreLine =
    match.sport === "cricket"
      ? `${match.teamA.code} ${match.shortScoreA} ${match.subScoreA} vs ${match.teamB.code} ${match.shortScoreB} ${match.subScoreB}`
      : `${match.teamA.code} ${match.shortScoreA} - ${match.shortScoreB} ${match.teamB.code} (${match.subScoreA})`;
  return `${header}\n${match.title}\n${scoreLine}\n${match.statusLine}\nTracked on PulsePitch Live ⚡`;
}

export function ballsToOvers(balls: number): string {
  const full = Math.floor(balls / 6);
  const rem = balls % 6;
  return `${full}.${rem}`;
}

export function cn(...classes: (string | false | null | undefined)[]): string {
  return classes.filter(Boolean).join(" ");
}
