"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Clock,
  Cloud,
  Gauge,
  Globe,
  Layers,
  Mail,
  Orbit,
  Palette,
  SlidersHorizontal,
  Trophy,
  Type,
  UserRound,
  X,
} from "lucide-react";
import { TIMEZONES, cn } from "@/lib/format";
import type { RefreshRateHz } from "@/lib/scrollFrameLoop";
import type { PhysicsMode } from "@/types/sports";

export type SurfaceMode = "plain" | "blur" | "liquid";
export type FontStyleMode = "modern" | "clean" | "mono" | "serif";

export interface AppearanceSettings {
  surfaceMode: SurfaceMode;
  bgOpacity: number; // 0.25 to 1.0
  fontStyle: FontStyleMode;
  language: string;
  refreshRate: RefreshRateHz;
}

export const DEFAULT_APPEARANCE: AppearanceSettings = {
  surfaceMode: "liquid",
  bgOpacity: 0.62,
  fontStyle: "clean",
  language: "en",
  refreshRate: 60,
};

const LANGUAGES = [
  { code: "en", label: "English" },
  { code: "hi", label: "हिन्दी (Hindi)" },
  { code: "kn", label: "ಕನ್ನಡ (Kannada)" },
  { code: "ta", label: "தமிழ் (Tamil)" },
  { code: "te", label: "తెలుగు (Telugu)" },
  { code: "es", label: "Español" },
  { code: "fr", label: "Français" },
];

interface ProfileSettingsModalProps {
  open: boolean;
  onClose: () => void;
  email: string;
  nickname: string;
  onSaveIdentity: (email: string, nickname: string) => void;
  timeZone: string;
  detectedTimeZone: string;
  onTimeZoneChange: (tz: string) => void;
  physicsMode: PhysicsMode;
  onPhysicsModeChange: (mode: PhysicsMode) => void;
  appearance: AppearanceSettings;
  onAppearanceChange: (next: AppearanceSettings) => void;
  onOpenTeamsModal: () => void;
  onOpenMyTeam: () => void;
  onOpenAuth: () => void;
  myTeamCount: string;
  cloudUserEmail?: string | null;
}

export function ProfileSettingsModal({
  open,
  onClose,
  email,
  nickname,
  onSaveIdentity,
  timeZone,
  detectedTimeZone,
  onTimeZoneChange,
  physicsMode,
  onPhysicsModeChange,
  appearance,
  onAppearanceChange,
  onOpenTeamsModal,
  onOpenMyTeam,
  onOpenAuth,
  myTeamCount,
  cloudUserEmail,
}: ProfileSettingsModalProps) {
  const [draftEmail, setDraftEmail] = useState(email);
  const [draftNick, setDraftNick] = useState(nickname);

  useEffect(() => {
    setDraftEmail(email);
    setDraftNick(nickname);
  }, [email, nickname, open]);

  const handleSave = () => {
    onSaveIdentity(draftEmail.trim(), draftNick.trim());
    onClose();
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[88] flex items-center justify-center bg-[#030610]/78 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-label="Profile and appearance settings"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="liquid-glass-modal max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-emerald-400/35 p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300">
                  <UserRound className="h-4.5 w-4.5" />
                </div>
                <div>
                  <h2 className="font-display text-base font-bold text-white sm:text-lg">
                    Profile &amp; Appearance
                  </h2>
                  <p className="font-mono text-[10px] text-slate-400">
                    Customize identity, glass mode, opacity, font &amp; timezone
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close profile settings"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-4 space-y-4">
              {/* Quick Actions: My Team (Dream XI) + Cross-Device Sign-In */}
              <div className="grid gap-2 sm:grid-cols-2">
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenMyTeam();
                  }}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-amber-400/40 bg-amber-500/12 px-3.5 py-2.5 text-left transition hover:bg-amber-500/20"
                >
                  <div className="flex items-center gap-2">
                    <Trophy className="h-4 w-4 text-amber-300" />
                    <div>
                      <div className="text-xs font-bold text-white">My Team (XI)</div>
                      <div className="font-mono text-[9px] text-amber-200">{myTeamCount}</div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-amber-300">Open →</span>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenAuth();
                  }}
                  className="flex items-center justify-between gap-2 rounded-2xl border border-cyan-400/40 bg-cyan-500/12 px-3.5 py-2.5 text-left transition hover:bg-cyan-500/20"
                >
                  <div className="flex items-center gap-2 min-w-0">
                    <Cloud className="h-4 w-4 shrink-0 text-cyan-300" />
                    <div className="min-w-0">
                      <div className="truncate text-xs font-bold text-white">
                        {cloudUserEmail ? "SSO Cloud Sync On" : "SSO / Social Login"}
                      </div>
                      <div className="truncate font-mono text-[9px] text-cyan-200">
                        {cloudUserEmail || "Google • Apple • MS • GitHub • SAML"}
                      </div>
                    </div>
                  </div>
                  <span className="font-mono text-[10px] text-cyan-300">→</span>
                </button>
              </div>

              {/* 1. Gmail Detail */}
              <div>
                <label className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <Mail className="h-3.5 w-3.5 text-emerald-400" />
                  1. Gmail Details (optional)
                </label>
                <input
                  type="email"
                  value={draftEmail}
                  onChange={(e) => setDraftEmail(e.target.value)}
                  placeholder="you@gmail.com"
                  className="w-full rounded-xl border border-white/14 bg-slate-950/75 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-emerald-400/60"
                />
              </div>

              {/* 2. Nickname (directly under Gmail detail) */}
              <div>
                <label className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <UserRound className="h-3.5 w-3.5 text-cyan-400" />
                  2. Nickname (shown in Live Reactions)
                </label>
                <input
                  type="text"
                  value={draftNick}
                  onChange={(e) => setDraftNick(e.target.value)}
                  placeholder="e.g. Yash_18"
                  maxLength={24}
                  className="w-full rounded-xl border border-white/14 bg-slate-950/75 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-400/60"
                />
              </div>

              {/* 3. Web Page Appearance — 3 Modes: Plain / Gaussian Blur / Liquid Glass */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <Layers className="h-3.5 w-3.5 text-violet-400" />
                  Appearance Mode
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { id: "plain", label: "Plain" },
                    { id: "blur", label: "Gaussian Blur" },
                    { id: "liquid", label: "Liquid Glass" },
                  ] as const).map((m) => (
                    <button
                      key={m.id}
                      type="button"
                      onClick={() => onAppearanceChange({ ...appearance, surfaceMode: m.id })}
                      className={cn(
                        "rounded-xl border px-2.5 py-2 text-xs font-semibold transition",
                        appearance.surfaceMode === m.id
                          ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-100"
                          : "border-white/10 bg-white/[0.04] text-slate-300 hover:text-white"
                      )}
                    >
                      {m.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 4. Manual Background Opacity Slider */}
              <div>
                <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
                  <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-400">
                    <SlidersHorizontal className="h-3.5 w-3.5 text-cyan-400" />
                    Background Opacity
                  </span>
                  <span className="font-bold text-cyan-300 tabular">
                    {Math.round(appearance.bgOpacity * 100)}%
                  </span>
                </div>
                <input
                  type="range"
                  min={25}
                  max={100}
                  step={1}
                  value={Math.round(appearance.bgOpacity * 100)}
                  onChange={(e) =>
                    onAppearanceChange({
                      ...appearance,
                      bgOpacity: Number(e.target.value) / 100,
                    })
                  }
                  aria-label="Adjust background opacity"
                  className="h-2 w-full cursor-pointer appearance-none rounded-full bg-white/15 accent-emerald-400"
                />
              </div>

              {/* 5. Font Style */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <Type className="h-3.5 w-3.5 text-amber-300" />
                  Font Style
                </label>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-4">
                  {([
                    { id: "clean", label: "Clean" },
                    { id: "modern", label: "Modern" },
                    { id: "mono", label: "Mono" },
                    { id: "serif", label: "Classic" },
                  ] as const).map((f) => (
                    <button
                      key={f.id}
                      type="button"
                      onClick={() => onAppearanceChange({ ...appearance, fontStyle: f.id })}
                      className={cn(
                        "rounded-xl border px-2 py-1.5 text-xs font-semibold transition",
                        appearance.fontStyle === f.id
                          ? "border-amber-400/60 bg-amber-500/20 text-amber-100"
                          : "border-white/10 bg-white/[0.04] text-slate-300 hover:text-white"
                      )}
                    >
                      {f.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 6. Scroll Gravity Toggle */}
              <div>
                <label className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                  <Orbit className="h-3.5 w-3.5 text-violet-300" />
                  Scroll Gravity Physics
                </label>
                <div className="grid grid-cols-3 gap-2">
                  {([
                    { id: "full", label: "Full" },
                    { id: "subtle", label: "Subtle" },
                    { id: "off", label: "Off" },
                  ] as const).map((p) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => onPhysicsModeChange(p.id)}
                      className={cn(
                        "rounded-xl border px-2.5 py-1.5 text-xs font-semibold transition",
                        physicsMode === p.id
                          ? "border-violet-400/60 bg-violet-500/20 text-violet-100"
                          : "border-white/10 bg-white/[0.04] text-slate-300 hover:text-white"
                      )}
                    >
                      {p.label}
                    </button>
                  ))}
                </div>
              </div>

              {/* 6b. Refresh Rate Selector (60Hz / 90Hz / 120Hz / 144Hz) */}
              <div>
                <div className="mb-1.5 flex items-center justify-between font-mono text-[10px]">
                  <span className="flex items-center gap-1.5 font-bold uppercase tracking-wider text-slate-400">
                    <Gauge className="h-3.5 w-3.5 text-emerald-400" />
                    Refresh Rate (Scroll &amp; Motion)
                  </span>
                  <span className="font-bold text-emerald-300 tabular">
                    {appearance.refreshRate}Hz
                  </span>
                </div>
                <div className="grid grid-cols-4 gap-2">
                  {([60, 90, 120, 144] as const).map((hz) => (
                    <button
                      key={hz}
                      type="button"
                      onClick={() => onAppearanceChange({ ...appearance, refreshRate: hz })}
                      className={cn(
                        "rounded-xl border px-2 py-1.5 font-mono text-xs font-bold transition",
                        appearance.refreshRate === hz
                          ? "border-emerald-400/65 bg-emerald-500/22 text-emerald-100 shadow-[0_0_12px_rgba(16,185,129,0.2)]"
                          : "border-white/10 bg-white/[0.04] text-slate-300 hover:text-white"
                      )}
                    >
                      {hz}Hz
                    </button>
                  ))}
                </div>
                <p className="mt-1 text-[9px] text-slate-500">
                  Default 60Hz. Actual frame rate caps automatically at your device&apos;s display Hz.
                </p>
              </div>

              {/* 7. Language & Time Zone (VPN override supported!) */}
              <div className="grid gap-3 sm:grid-cols-2">
                <div>
                  <label className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <Globe className="h-3.5 w-3.5 text-sky-400" />
                    Language
                  </label>
                  <select
                    value={appearance.language}
                    onChange={(e) => onAppearanceChange({ ...appearance, language: e.target.value })}
                    aria-label="Choose display language"
                    className="w-full rounded-xl border border-white/14 bg-slate-950/75 px-3 py-2 text-xs text-white outline-none focus:border-sky-400/60"
                  >
                    {LANGUAGES.map((l) => (
                      <option key={l.code} value={l.code} className="bg-[#0b1222]">
                        {l.label}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    <Clock className="h-3.5 w-3.5 text-emerald-400" />
                    Time Zone (VPN override)
                  </label>
                  <select
                    value={timeZone}
                    onChange={(e) => onTimeZoneChange(e.target.value)}
                    aria-label="Override timezone manually"
                    className="w-full rounded-xl border border-white/14 bg-slate-950/75 px-3 py-2 text-xs text-white outline-none focus:border-emerald-400/60"
                  >
                    {TIMEZONES.map((tz) => (
                      <option key={tz.id} value={tz.id} className="bg-[#0b1222]">
                        {tz.label} ({tz.offset})
                      </option>
                    ))}
                  </select>
                  <p className="mt-1 text-[9px] text-slate-500">
                    IP default: {detectedTimeZone}
                  </p>
                </div>
              </div>
            </div>

            <div className="mt-5 flex flex-wrap items-center justify-between gap-2 border-t border-white/10 pt-4">
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onOpenTeamsModal();
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-2 text-xs font-semibold text-slate-200 hover:bg-white/[0.12]"
              >
                <Palette className="h-3.5 w-3.5 text-emerald-400" />
                Edit Favorite Teams
              </button>
              <button
                type="button"
                onClick={handleSave}
                className="rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-2 text-xs font-bold text-[#050914] shadow-[0_0_20px_rgba(16,185,129,0.3)] hover:brightness-110 active:scale-95"
              >
                Save Profile
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
