"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Compass, Globe, Mail, Sparkles, UserRound, X } from "lucide-react";
import {
  CLUB_LEAGUE_OPTIONS,
  NATIONAL_TEAM_OPTIONS,
  type UserProfile,
} from "@/lib/geoDefaults";
import { cn } from "@/lib/format";

interface OnboardingModalProps {
  open: boolean;
  detectedCountry: {
    countryCode: string;
    countryName: string;
    defaultNationalTeam: string;
    defaultFootballTeam: string;
    timeZone: string;
  };
  initialProfile: UserProfile | null;
  onSave: (profile: UserProfile) => void;
  onClose?: () => void;
}

export function OnboardingModal({
  open,
  detectedCountry,
  initialProfile,
  onSave,
  onClose,
}: OnboardingModalProps) {
  const [favSport, setFavSport] = useState<"all" | "cricket" | "football">(initialProfile?.favSport ?? "all");
  const [favNationalCricket, setFavNationalCricket] = useState(
    initialProfile?.favNationalCricket || initialProfile?.favNationalTeam || detectedCountry.defaultNationalTeam || "India"
  );
  const [favNationalFootball, setFavNationalFootball] = useState(
    initialProfile?.favNationalFootball || detectedCountry.defaultFootballTeam || "India"
  );
  const [favClubs, setFavClubs] = useState<string[]>(initialProfile?.favClubs ?? []);
  const [email, setEmail] = useState(initialProfile?.email ?? "");
  const [emailError, setEmailError] = useState<string | null>(null);

  useEffect(() => {
    if (!initialProfile?.favNationalCricket && detectedCountry.defaultNationalTeam) {
      setFavNationalCricket(detectedCountry.defaultNationalTeam);
    }
    if (!initialProfile?.favNationalFootball && detectedCountry.defaultFootballTeam) {
      setFavNationalFootball(detectedCountry.defaultFootballTeam);
    }
  }, [detectedCountry.defaultNationalTeam, detectedCountry.defaultFootballTeam, initialProfile?.favNationalCricket, initialProfile?.favNationalFootball]);

  const toggleClub = (club: string) => {
    setFavClubs((prev) => (prev.includes(club) ? prev.filter((c) => c !== club) : [...prev, club]));
  };

  const handleSubmit = (skipEmail = false) => {
    const trimmed = email.trim();
    if (!skipEmail && trimmed && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setEmailError("Please enter a valid Gmail or email address, or leave it blank.");
      return;
    }
    setEmailError(null);
    const savedEmail = skipEmail ? undefined : trimmed || undefined;
    onSave({
      onboarded: true,
      email: savedEmail,
      displayName: savedEmail ? savedEmail.split("@")[0] : undefined,
      countryCode: detectedCountry.countryCode,
      countryName: detectedCountry.countryName,
      favSport,
      favNationalTeam: favNationalCricket,
      favNationalCricket,
      favNationalFootball,
      favClubs,
      updatedAt: new Date().toISOString(),
    });
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[85] flex items-center justify-center bg-[#030610]/78 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-label="Personalize your PulsePitch Live feed"
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 16 }}
            transition={{ type: "spring", stiffness: 320, damping: 28 }}
            className="liquid-glass-modal max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-3xl border border-emerald-400/35 p-5 sm:p-6"
          >
            {/* Header */}
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/40 bg-emerald-500/15 text-emerald-300 shadow-[0_0_24px_rgba(16,185,129,0.22)]">
                  <Sparkles className="h-5 w-5" />
                </div>
                <div>
                  <h2 className="font-display text-lg font-bold text-white">Personalize Your Live Feed</h2>
                  <p className="text-xs text-slate-300">
                    Real live matches & your favorite teams prioritized first. No fake live games.
                  </p>
                </div>
              </div>
              {initialProfile?.onboarded && onClose && (
                <button
                  onClick={onClose}
                  aria-label="Close personalization"
                  className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-300 hover:text-white"
                >
                  <X className="h-4 w-4" />
                </button>
              )}
            </div>

            {/* IP Auto-Detected Region */}
            <div className="mt-4 flex items-center gap-2 rounded-2xl border border-cyan-400/30 bg-cyan-500/10 px-3.5 py-2 text-xs text-cyan-100">
              <Globe className="h-4 w-4 shrink-0 text-cyan-300" />
              <span>
                Detected region: <strong>{detectedCountry.countryName} ({detectedCountry.countryCode})</strong> — default national team set to{" "}
                <strong className="text-emerald-300">{detectedCountry.defaultNationalTeam}</strong>.
              </span>
            </div>

            {/* Favorite Sport */}
            <div className="mt-4">
              <label className="mb-2 block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                1. Which sport do you want pushed first?
              </label>
              <div className="grid grid-cols-3 gap-2">
                {([
                  { id: "cricket", label: "Cricket", emoji: "🏏" },
                  { id: "football", label: "Football", emoji: "⚽" },
                  { id: "all", label: "Both Sports", emoji: "🌐" },
                ] as const).map((s) => (
                  <button
                    key={s.id}
                    type="button"
                    onClick={() => setFavSport(s.id)}
                    className={cn(
                      "flex items-center justify-center gap-1.5 rounded-2xl border px-3 py-2.5 text-xs font-bold transition",
                      favSport === s.id
                        ? "border-emerald-400/60 bg-emerald-500/20 text-emerald-100 shadow-[0_0_16px_rgba(16,185,129,0.2)]"
                        : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white"
                    )}
                  >
                    <span>{s.emoji}</span>
                    {s.label}
                  </button>
                ))}
              </div>
            </div>

            {/* Separate Favorite National Teams for Cricket & Football */}
            <div className="mt-4 grid gap-3 sm:grid-cols-2">
              <div>
                <label className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                  2a. Cricket National Team
                </label>
                <select
                  value={favNationalCricket}
                  onChange={(e) => setFavNationalCricket(e.target.value)}
                  aria-label="Favorite cricket national team"
                  className="w-full rounded-2xl border border-emerald-400/25 bg-slate-950/75 px-3 py-2 text-xs font-semibold text-white outline-none focus:border-emerald-400/60"
                >
                  {NATIONAL_TEAM_OPTIONS.map((t) => (
                    <option key={t} value={t} className="bg-[#0b1222]">
                      {t}
                    </option>
                  ))}
                </select>
              </div>
              <div>
                <label className="mb-1.5 block font-mono text-[10px] font-bold uppercase tracking-wider text-sky-300">
                  2b. Football National Team
                </label>
                <select
                  value={favNationalFootball}
                  onChange={(e) => setFavNationalFootball(e.target.value)}
                  aria-label="Favorite football national team"
                  className="w-full rounded-2xl border border-sky-400/25 bg-slate-950/75 px-3 py-2 text-xs font-semibold text-white outline-none focus:border-sky-400/60"
                >
                  {NATIONAL_TEAM_OPTIONS.map((t) => (
                    <option key={t} value={t} className="bg-[#0b1222]">
                      {t}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Favorite League / Club Teams */}
            <div className="mt-4 space-y-2.5">
              <label className="block font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                3. Favorite League & Club Teams (optional)
              </label>
              {(favSport === "all" || favSport === "cricket") && (
                <div>
                  <div className="mb-1.5 text-[11px] font-semibold text-amber-300">Cricket Leagues</div>
                  <div className="flex flex-wrap gap-1.5">
                    {CLUB_LEAGUE_OPTIONS.cricket.map((club) => {
                      const active = favClubs.includes(club);
                      return (
                        <button
                          key={club}
                          type="button"
                          onClick={() => toggleClub(club)}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition",
                            active
                              ? "border-amber-400/60 bg-amber-500/20 text-amber-100"
                              : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                          )}
                        >
                          {active && <Check className="h-3 w-3" />}
                          {club.replace("Royal Challengers Bengaluru", "RCB").replace("Chennai Super Kings", "CSK").replace("Mumbai Indians", "MI").replace("Kolkata Knight Riders", "KKR").replace("Sunrisers Hyderabad", "SRH").replace("Rajasthan Royals", "RR").replace("Lucknow Super Giants", "LSG")}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}

              {(favSport === "all" || favSport === "football") && (
                <div>
                  <div className="mb-1.5 text-[11px] font-semibold text-sky-300">Football Clubs</div>
                  <div className="flex flex-wrap gap-1.5">
                    {CLUB_LEAGUE_OPTIONS.football.map((club) => {
                      const active = favClubs.includes(club);
                      return (
                        <button
                          key={club}
                          type="button"
                          onClick={() => toggleClub(club)}
                          className={cn(
                            "inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-[11px] font-medium transition",
                            active
                              ? "border-sky-400/60 bg-sky-500/20 text-sky-100"
                              : "border-white/10 bg-white/[0.03] text-slate-300 hover:border-white/25 hover:text-white"
                          )}
                        >
                          {active && <Check className="h-3 w-3" />}
                          {club}
                        </button>
                      );
                    })}
                  </div>
                </div>
              )}
            </div>

            {/* Optional Gmail Sign-In */}
            <div className="mt-4 rounded-2xl border border-white/12 bg-slate-950/55 p-3.5">
              <label className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-300">
                <Mail className="h-3.5 w-3.5 text-emerald-400" />
                Optional: Gmail to Save Your Profile
              </label>
              <input
                type="email"
                value={email}
                onChange={(e) => {
                  setEmail(e.target.value);
                  setEmailError(null);
                }}
                placeholder="you@gmail.com (optional — saved locally in your browser)"
                className="w-full rounded-xl border border-white/12 bg-slate-900/80 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-emerald-400/60"
              />
              {emailError && <p className="mt-1 text-[11px] text-red-300">{emailError}</p>}
              <p className="mt-1.5 text-[10px] text-slate-500">
                Stored locally on this device so your teams load automatically next visit (no password needed).
              </p>
            </div>

            {/* Actions */}
            <div className="mt-5 flex flex-wrap items-center gap-2.5">
              <button
                type="button"
                onClick={() => handleSubmit(false)}
                className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-2.5 text-xs font-bold text-[#050914] shadow-[0_0_24px_rgba(16,185,129,0.3)] transition hover:brightness-110 active:scale-[0.98]"
              >
                <Compass className="h-4 w-4" />
                Save & Launch My Feed
              </button>
              <button
                type="button"
                onClick={() => handleSubmit(true)}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-4 py-2.5 text-xs font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/[0.12]"
              >
                <UserRound className="h-3.5 w-3.5" />
                Continue as Guest
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
