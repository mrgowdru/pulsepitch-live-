"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Award, X } from "lucide-react";
import type { PlayerProfile } from "@/types/sports";
import { BUBBLE_SPRING } from "@/lib/physics";

interface PlayerModalProps {
  profile: PlayerProfile | null;
  onClose: () => void;
}

export function PlayerModal({ profile, onClose }: PlayerModalProps) {
  return (
    <AnimatePresence>
      {profile && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.9, y: 18, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 12, opacity: 0 }}
            transition={BUBBLE_SPRING}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass w-full max-w-md rounded-3xl p-5"
          >
            <div className="flex items-start justify-between gap-3">
              <div>
                <div className="inline-flex items-center gap-1.5 rounded-full border border-emerald-400/35 bg-emerald-500/15 px-2.5 py-0.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-emerald-300">
                  <Award className="h-3 w-3" /> {profile.team} • {profile.sport}
                </div>
                <h2 className="mt-2 font-display text-xl font-bold text-white">{profile.name}</h2>
                <p className="text-xs text-slate-400">
                  {profile.role}
                  {profile.age ? ` • Age ${profile.age}` : ""}
                  {profile.battingStyle ? ` • ${profile.battingStyle}` : ""}
                  {profile.preferredFoot ? ` • ${profile.preferredFoot} Foot` : ""}
                </p>
              </div>
              <button
                onClick={onClose}
                aria-label="Close player card"
                className="rounded-full border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <p className="mt-3 text-xs leading-relaxed text-slate-300">{profile.bio}</p>

            <div className="mt-4 grid grid-cols-3 gap-2">
              {profile.career.map((c) => (
                <div key={c.label} className="rounded-2xl border border-white/10 bg-slate-950/55 p-2.5 text-center">
                  <div className="font-mono text-sm font-bold text-emerald-300 tabular">{c.value}</div>
                  <div className="text-[10px] text-slate-400">{c.label}</div>
                </div>
              ))}
            </div>

            <div className="mt-4">
              <div className="mb-2 font-mono text-[10px] uppercase tracking-wider text-slate-400">
                Recent Form Index
              </div>
              <div className="grid grid-cols-5 gap-2">
                {profile.recentForm.map((f, i) => (
                  <div key={i} className="flex flex-col items-center gap-1">
                    <div className="flex h-16 w-full items-end overflow-hidden rounded-lg bg-white/[0.06] p-1">
                      <div
                        className="w-full rounded bg-gradient-to-t from-emerald-500 to-cyan-400"
                        style={{ height: `${Math.max(18, Math.min(100, f.score))}%` }}
                      />
                    </div>
                    <span className="font-mono text-[10px] font-semibold text-white">{f.stat}</span>
                    <span className="font-mono text-[9px] text-slate-400">{f.opp}</span>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
