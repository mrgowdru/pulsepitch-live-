"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Bell, X } from "lucide-react";
import type { AlertSettings } from "@/types/sports";
import { BUBBLE_SPRING } from "@/lib/physics";
import { cn } from "@/lib/format";

interface AlertsModalProps {
  open: boolean;
  settings: AlertSettings;
  onChange: (next: AlertSettings) => void;
  onClose: () => void;
}

export function AlertsModal({ open, settings, onChange, onClose }: AlertsModalProps) {
  const toggleBrowserPush = async () => {
    if (!settings.browserPush && typeof window !== "undefined" && "Notification" in window) {
      const perm = await Notification.requestPermission().catch(() => "denied");
      onChange({ ...settings, browserPush: perm === "granted" });
    } else {
      onChange({ ...settings, browserPush: !settings.browserPush });
    }
  };

  const rows: Array<{ key: keyof AlertSettings; label: string; desc: string }> = [
    { key: "enabled", label: "Live In-App Toast Alerts", desc: "Real-time floating notifications on key moments" },
    { key: "wickets", label: "Cricket Wickets", desc: "Instant ping whenever a batter departs" },
    { key: "milestones", label: "50 / 100 Milestones", desc: "Celebrate half-centuries & centuries" },
    { key: "goals", label: "Football Goals", desc: "Goal horn toast with scorer & minute" },
    { key: "redCards", label: "Red Cards & VAR", desc: "Critical match-changing disciplinary events" },
    { key: "fullTime", label: "Full-Time Results", desc: "Final scoreboard summary notification" },
  ];

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[80] flex items-center justify-center bg-black/70 p-4 backdrop-blur-md"
        >
          <motion.div
            initial={{ scale: 0.92, y: 16, opacity: 0 }}
            animate={{ scale: 1, y: 0, opacity: 1 }}
            exit={{ scale: 0.92, y: 12, opacity: 0 }}
            transition={BUBBLE_SPRING}
            onClick={(e) => e.stopPropagation()}
            className="liquid-glass w-full max-w-md rounded-3xl p-5"
          >
            <div className="mb-4 flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Bell className="h-5 w-5 text-emerald-400" />
                <h2 className="font-display text-lg font-bold text-white">Live Match Alerts</h2>
              </div>
              <button
                onClick={onClose}
                aria-label="Close alerts dialog"
                className="rounded-full border border-white/10 bg-white/5 p-1.5 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            <div className="space-y-2">
              {rows.map((r) => (
                <button
                  key={r.key}
                  onClick={() => onChange({ ...settings, [r.key]: !settings[r.key] })}
                  className="flex w-full items-center justify-between rounded-2xl border border-white/10 bg-slate-950/45 px-3.5 py-2.5 text-left transition hover:bg-white/[0.05]"
                >
                  <div>
                    <div className="text-sm font-semibold text-white">{r.label}</div>
                    <div className="text-[11px] text-slate-400">{r.desc}</div>
                  </div>
                  <div
                    className={cn(
                      "flex h-6 w-10 items-center rounded-full p-0.5 transition",
                      settings[r.key] ? "bg-emerald-500 justify-end" : "bg-white/15 justify-start"
                    )}
                  >
                    <span className="h-5 w-5 rounded-full bg-white shadow" />
                  </div>
                </button>
              ))}

              <button
                onClick={toggleBrowserPush}
                className="flex w-full items-center justify-between rounded-2xl border border-cyan-400/25 bg-cyan-500/10 px-3.5 py-2.5 text-left"
              >
                <div>
                  <div className="text-sm font-semibold text-cyan-200">Browser OS Notifications</div>
                  <div className="text-[11px] text-slate-300">Receive score alerts even in another tab</div>
                </div>
                <div
                  className={cn(
                    "flex h-6 w-10 items-center rounded-full p-0.5 transition",
                    settings.browserPush ? "bg-cyan-400 justify-end" : "bg-white/15 justify-start"
                  )}
                >
                  <span className="h-5 w-5 rounded-full bg-white shadow" />
                </div>
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
