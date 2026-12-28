"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Cookie, ShieldCheck, X, Zap } from "lucide-react";
import type { CookieConsent } from "@/lib/consentCache";

interface CookieBannerProps {
  open: boolean;
  currentConsent: CookieConsent;
  onChoose: (choice: Exclude<CookieConsent, null>) => void;
  onClose?: () => void;
}

export function CookieBanner({ open, currentConsent, onChoose, onClose }: CookieBannerProps) {
  return (
    <AnimatePresence>
      {open && (
        <motion.div
          role="dialog"
          aria-label="Cookie preferences for faster loading"
          initial={{ opacity: 0, y: 28, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: 20, scale: 0.96 }}
          transition={{ type: "spring", stiffness: 320, damping: 28 }}
          className="liquid-glass-modal fixed bottom-24 left-1/2 z-[70] w-[calc(100%-1.5rem)] max-w-xl -translate-x-1/2 rounded-3xl border border-emerald-400/35 p-4 sm:bottom-20 sm:p-5"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-2xl border border-emerald-400/35 bg-emerald-500/15 text-emerald-300 shadow-[0_0_20px_rgba(16,185,129,0.2)]">
              <Cookie className="h-5 w-5" />
            </div>

            <div className="min-w-0 flex-1">
              <div className="flex items-center justify-between gap-2">
                <h3 className="font-display text-sm font-bold text-white sm:text-base">
                  Enable Performance Cookies?
                </h3>
                {currentConsent !== null && onClose && (
                  <button
                    onClick={onClose}
                    aria-label="Close cookie preferences"
                    className="flex h-7 w-7 items-center justify-center rounded-full border border-white/10 bg-white/5 text-slate-300 transition hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                )}
              </div>

              <p className="mt-1 text-xs leading-relaxed text-slate-300">
                Allow cookies to cache live scores, series results, and your filter choices (Men&apos;s/Women&apos;s, Per Series/Per Match) locally for <strong className="text-emerald-300">faster loading</strong> and instant repeat views.
              </p>

              <div className="mt-3 flex flex-wrap items-center gap-2">
                <button
                  onClick={() => onChoose("accepted")}
                  className="inline-flex items-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-4 py-1.5 text-xs font-bold text-[#050914] shadow-[0_0_20px_rgba(16,185,129,0.3)] transition hover:brightness-110 active:scale-95"
                >
                  <Zap className="h-3.5 w-3.5" />
                  Accept for Faster Loading
                </button>
                <button
                  onClick={() => onChoose("essential")}
                  className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-semibold text-slate-200 transition hover:border-white/30 hover:bg-white/[0.12] hover:text-white"
                >
                  <ShieldCheck className="h-3.5 w-3.5 text-slate-300" />
                  Essential Only
                </button>
                {currentConsent && (
                  <span className="ml-auto font-mono text-[10px] uppercase tracking-wider text-slate-400">
                    Current: {currentConsent === "accepted" ? "Fast Cache On" : "Essential"}
                  </span>
                )}
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
