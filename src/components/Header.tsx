"use client";

import { ArrowLeft, Bell, Clock, Compass, Heart, Orbit, PictureInPicture2, RefreshCw, Search, Trophy, UserRound, Zap } from "lucide-react";
import { FEATURED_LEAGUE_CHIPS } from "@/data/leagues";
import { TIMEZONES, cn } from "@/lib/format";
import type { GenderFilter, PhysicsMode } from "@/types/sports";

export type SportFilter = "all" | "cricket" | "football" | "favorites";

interface HeaderProps {
  sportFilter: SportFilter;
  onSportFilter: (f: SportFilter) => void;
  genderFilter: GenderFilter;
  onGenderFilter: (g: GenderFilter) => void;
  leagueFilter: string;
  onLeagueFilter: (chip: string) => void;
  searchQuery: string;
  onSearchQuery: (q: string) => void;
  liveCount: number;
  timeZone: string;
  onTimeZone: (tz: string) => void;
  physicsMode: PhysicsMode;
  onCyclePhysics: () => void;
  onOpenAlerts: () => void;
  alertsEnabled: boolean;
  onMinimizeToBubble: () => void;
  onRefreshLive: () => void;
  isRefreshing: boolean;
  favoritesCount: number;
  espnSyncedCount: number;
  onBack: () => void;
  canGoBack: boolean;
  onOpenProfile: () => void;
  onOpenMyTeam: () => void;
  profileLabel?: string;
}

export function Header({
  sportFilter,
  onSportFilter,
  genderFilter,
  onGenderFilter,
  leagueFilter,
  onLeagueFilter,
  searchQuery,
  onSearchQuery,
  liveCount,
  timeZone,
  onTimeZone,
  physicsMode,
  onCyclePhysics,
  onOpenAlerts,
  alertsEnabled,
  onMinimizeToBubble,
  onRefreshLive,
  isRefreshing,
  favoritesCount,
  espnSyncedCount,
  onBack,
  canGoBack,
  onOpenProfile,
  onOpenMyTeam,
  profileLabel,
}: HeaderProps) {
  const activeTz = TIMEZONES.find((t) => t.id === timeZone) || TIMEZONES[0];

  return (
    <header className="sticky top-0 z-40 liquid-glass-nav">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6">
        {/* Top Row */}
        <div className="flex h-16 items-center justify-between gap-3">
          {/* Brand + Top-Left Back Island Capsule */}
          <div className="flex shrink-0 items-center gap-2.5">
            <button
              onClick={onBack}
              title={canGoBack ? "Go back to previous view/match" : "Back / Scroll to top"}
              aria-label="Go back"
              className={cn(
                "flex h-8 shrink-0 items-center gap-1 rounded-full border px-2.5 text-xs font-semibold backdrop-blur-xl transition active:scale-95",
                canGoBack
                  ? "border-emerald-400/40 bg-emerald-500/12 text-emerald-100 shadow-[0_0_16px_rgba(16,185,129,0.2)] hover:border-emerald-400/70 hover:bg-emerald-500/20"
                  : "border-white/15 bg-white/[0.06] text-slate-200 hover:border-white/30 hover:bg-white/[0.12] hover:text-white"
              )}
            >
              <ArrowLeft className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Back</span>
            </button>
            <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-emerald-400 via-cyan-400 to-violet-500 p-[1px] shadow-[0_0_20px_rgba(16,185,129,0.35)]">
              <div className="flex h-full w-full items-center justify-center rounded-[11px] bg-[#07101f]">
                <Zap className="h-4.5 w-4.5 text-emerald-400" fill="currentColor" />
              </div>
            </div>
            <div className="leading-tight">
              <div className="font-display text-base font-bold tracking-tight text-white sm:text-lg">
                PulsePitch <span className="bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">Live</span>
              </div>
              <div className="hidden items-center gap-1.5 text-[10px] font-mono uppercase tracking-wider text-slate-400 sm:flex">
                <span className={cn("inline-block h-1.5 w-1.5 rounded-full", liveCount > 0 ? "bg-red-500 animate-pulse" : "bg-slate-500")} />
                {liveCount > 0 ? `${liveCount} Live Now` : "No Live Games"} • {espnSyncedCount > 0 ? `${espnSyncedCount} ESPN` : "Live Hub"}
              </div>
            </div>
          </div>

          {/* Search */}
          <div className="relative hidden max-w-md flex-1 md:block">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchQuery(e.target.value)}
              placeholder="Search teams, leagues, players, venues..."
              aria-label="Search matches, teams, leagues, or players"
              className="w-full rounded-full border border-white/12 bg-slate-950/60 py-2 pl-9 pr-4 text-sm text-white placeholder-slate-400 outline-none transition focus:border-cyan-400/70 focus:ring-2 focus:ring-cyan-400/20"
            />
          </div>

          {/* Right Controls */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-2">
            {/* Refresh Live */}
            <button
              onClick={onRefreshLive}
              title="Refresh live ESPN feeds"
              aria-label="Refresh live scores"
              className="flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-300 transition hover:border-cyan-400/40 hover:bg-white/10 hover:text-white"
            >
              <RefreshCw className={cn("h-4 w-4", isRefreshing && "animate-spin text-cyan-400")} />
            </button>

            {/* Physics Toggle */}
            <button
              onClick={onCyclePhysics}
              title={`Scroll Gravity Physics: ${physicsMode.toUpperCase()} (click to cycle)`}
              aria-label="Toggle gravitational scroll physics"
              className={cn(
                "hidden items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-mono uppercase tracking-wider transition sm:flex",
                physicsMode === "full"
                  ? "border-violet-400/45 bg-violet-500/15 text-violet-200"
                  : physicsMode === "subtle"
                    ? "border-cyan-400/40 bg-cyan-500/10 text-cyan-200"
                    : "border-white/12 bg-white/5 text-slate-400"
              )}
            >
              <Orbit className="h-3.5 w-3.5" />
              <span>{physicsMode}</span>
            </button>

            {/* Timezone Selector */}
            <div className="relative hidden items-center rounded-full border border-white/12 bg-white/5 px-2.5 py-1.5 text-xs font-mono text-slate-200 lg:flex">
              <Clock className="mr-1.5 h-3.5 w-3.5 text-cyan-400" />
              <select
                value={timeZone}
                onChange={(e) => onTimeZone(e.target.value)}
                aria-label="Select display timezone"
                className="cursor-pointer bg-transparent text-xs font-mono text-slate-200 outline-none"
              >
                {TIMEZONES.map((tz) => (
                  <option key={tz.id} value={tz.id} className="bg-[#0b1222] text-white">
                    {tz.label} • {tz.offset}
                  </option>
                ))}
              </select>
              <span className="sr-only">{activeTz.label}</span>
            </div>

            {/* Alerts Bell */}
            <a
              href="#archive"
              className="hidden h-9 items-center gap-1 rounded-full border border-amber-400/35 bg-amber-500/12 px-3 text-[11px] font-semibold text-amber-200 transition hover:bg-amber-500/20 xl:inline-flex"
            >
              Archive
            </a>
            <button
              onClick={onOpenMyTeam}
              title="Build My Cricket XI & My Football XI with 3D player stats"
              aria-label="Open My Team builder"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-amber-400/40 bg-amber-500/14 px-2.5 text-[11px] font-bold text-amber-100 transition hover:bg-amber-500/24"
            >
              <Trophy className="h-3.5 w-3.5 text-amber-300" />
              <span className="hidden lg:inline">My Team</span>
            </button>
            <button
              onClick={onOpenProfile}
              title="Favorite teams, IP region & optional Gmail profile"
              aria-label="Open personalization and favorite teams"
              className="inline-flex h-9 items-center gap-1.5 rounded-full border border-white/12 bg-white/5 px-2.5 text-[11px] font-semibold text-slate-200 transition hover:border-emerald-400/40 hover:bg-white/10"
            >
              <UserRound className="h-3.5 w-3.5 text-emerald-400" />
              <span className="hidden lg:inline">{profileLabel || "Teams"}</span>
            </button>
            <button
              onClick={onOpenAlerts}
              title="Match Alerts & Notifications"
              aria-label="Open match alerts settings"
              className="relative flex h-9 w-9 items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-200 transition hover:border-emerald-400/40 hover:bg-white/10"
            >
              <Bell className="h-4 w-4" />
              {alertsEnabled && (
                <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#10b981]" />
              )}
            </button>

            {/* Float Bubble Button */}
            <button
              onClick={onMinimizeToBubble}
              className="flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-3 py-1.5 text-xs font-semibold text-[#050914] shadow-[0_0_20px_rgba(16,185,129,0.35)] transition hover:brightness-110 active:scale-95 sm:px-3.5 sm:py-2"
            >
              <PictureInPicture2 className="h-3.5 w-3.5" />
              <span className="hidden sm:inline">Float Bubble</span>
              <span className="sm:hidden">Float</span>
            </button>
          </div>
        </div>

        {/* Second Row: Sport Tabs & League Filter Chips */}
        <div className="flex flex-col gap-2 border-t border-white/8 py-2.5 lg:flex-row lg:items-center lg:justify-between">
          {/* Sport Switcher + Men's / Women's Toggle */}
          <div className="flex shrink-0 items-center gap-1.5 overflow-x-auto no-scrollbar">
            {([
              { id: "all", label: "All Sports", icon: Compass },
              { id: "cricket", label: "Cricket" },
              { id: "football", label: "Football" },
              { id: "favorites", label: `Favorites${favoritesCount ? ` (${favoritesCount})` : ""}`, icon: Heart },
            ] as const).map((tab) => {
              const Icon = "icon" in tab ? tab.icon : undefined;
              const active = sportFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => onSportFilter(tab.id)}
                  className={cn(
                    "flex shrink-0 items-center gap-1.5 rounded-full border px-3.5 py-1 text-xs font-semibold transition",
                    active
                      ? "border-emerald-400/60 bg-emerald-500/18 text-emerald-200 shadow-[0_0_16px_rgba(16,185,129,0.22)]"
                      : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white"
                  )}
                >
                  {Icon && <Icon className={cn("h-3.5 w-3.5", active && tab.id === "favorites" && "fill-current")} />}
                  {tab.label}
                </button>
              );
            })}

            <span className="mx-1 h-4 w-px shrink-0 bg-white/15" aria-hidden="true" />

            <div className="flex shrink-0 items-center rounded-full border border-white/12 bg-slate-950/60 p-0.5" role="group" aria-label="Filter by Men's or Women's">
              {([
                { id: "all", label: "All" },
                { id: "men", label: "Men's" },
                { id: "women", label: "Women's" },
              ] as const).map((g) => (
                <button
                  key={g.id}
                  onClick={() => onGenderFilter(g.id)}
                  className={cn(
                    "rounded-full px-2.5 py-0.5 text-[11px] font-semibold transition",
                    genderFilter === g.id
                      ? g.id === "women"
                        ? "bg-pink-500/30 text-pink-100 shadow-[0_0_10px_rgba(236,72,153,0.28)]"
                        : "bg-cyan-500/28 text-cyan-100 shadow-[0_0_10px_rgba(6,182,212,0.24)]"
                      : "text-slate-400 hover:text-white"
                  )}
                >
                  {g.label}
                </button>
              ))}
            </div>
          </div>

          {/* Mobile Search */}
          <div className="relative md:hidden">
            <Search className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
            <input
              type="search"
              value={searchQuery}
              onChange={(e) => onSearchQuery(e.target.value)}
              placeholder="Search teams, leagues, players..."
              className="w-full rounded-full border border-white/12 bg-slate-950/60 py-1.5 pl-8 pr-3 text-xs text-white placeholder-slate-400 outline-none focus:border-cyan-400/60"
            />
          </div>

          {/* Global League Filter Chips */}
          <div className="flex min-w-0 items-center gap-1.5 overflow-x-auto no-scrollbar">
            {FEATURED_LEAGUE_CHIPS.map((chip) => {
              const active = leagueFilter === chip;
              return (
                <button
                  key={chip}
                  onClick={() => onLeagueFilter(chip)}
                  className={cn(
                    "shrink-0 rounded-full border px-2.5 py-1 font-mono text-[10px] font-medium tracking-wider transition",
                    active
                      ? "border-cyan-400/60 bg-cyan-500/20 text-cyan-200 shadow-[0_0_12px_rgba(6,182,212,0.25)]"
                      : "border-white/10 bg-white/[0.03] text-slate-400 hover:border-white/25 hover:text-slate-100"
                  )}
                >
                  {chip}
                </button>
              );
            })}
          </div>
        </div>
      </div>
    </header>
  );
}
