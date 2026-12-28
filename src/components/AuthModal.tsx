"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, CheckCircle2, Cloud, Loader2, LogOut, Mail, ShieldCheck, X } from "lucide-react";
import type { User } from "firebase/auth";
import { isFirebaseConfigured, signInEmail, signInWithProvider, signOutAccount } from "@/lib/accountSync";

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  onAuthChange?: (user: User | null) => void;
  onSaveLocalEmail?: (email: string) => void;
}

export function AuthModal({ open, onClose, user, onAuthChange, onSaveLocalEmail }: AuthModalProps) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const configured = isFirebaseConfigured();

  const handleProvider = async (kind: "google" | "apple" | "microsoft") => {
    setError(null);
    setSuccess(null);
    setBusy(kind);
    try {
      const signedUser = await signInWithProvider(kind);
      onAuthChange?.(signedUser);
      setSuccess(`Signed in as ${signedUser.email || signedUser.displayName}! Cloud sync active.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : `Could not complete ${kind} sign-in.`);
    } finally {
      setBusy(null);
    }
  };

  const handleEmailSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    const trimmed = email.trim();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }

    if (!configured) {
      // Honest local profile save when Firebase isn't wired yet
      onSaveLocalEmail?.(trimmed);
      setSuccess(`Saved ${trimmed} locally on this device. Add Firebase keys in Vercel for cross-device cloud sync.`);
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }
    setBusy("email");
    try {
      const signedUser = await signInEmail(trimmed, password, mode === "signup");
      onAuthChange?.(signedUser);
      setSuccess(`Signed in as ${signedUser.email}! Your data now syncs across all devices.`);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setBusy(null);
    }
  };

  const handleSignOut = async () => {
    setBusy("signout");
    await signOutAccount();
    onAuthChange?.(null);
    setBusy(null);
    setSuccess("Signed out.");
  };

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[92] flex items-center justify-center bg-[#030610]/80 p-4 backdrop-blur-md"
        >
          <motion.div
            role="dialog"
            aria-label="Account sign-in and cross-device sync"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            className="liquid-glass-modal w-full max-w-md rounded-3xl border border-emerald-400/35 p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <Cloud className="h-5 w-5 text-emerald-400" />
                <div>
                  <h2 className="font-display text-base font-bold text-white">Cross-Device Account</h2>
                  <p className="font-mono text-[10px] text-slate-400">
                    Sync My Team, favorites, appearance &amp; settings everywhere
                  </p>
                </div>
              </div>
              <button
                onClick={onClose}
                aria-label="Close sign in"
                className="flex h-8 w-8 items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-300 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>
            </div>

            {user ? (
              <div className="mt-4 space-y-4">
                <div className="flex items-center gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-500/12 p-3.5">
                  <CheckCircle2 className="h-5 w-5 text-emerald-300" />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-white">{user.displayName || user.email}</div>
                    <div className="truncate font-mono text-[11px] text-emerald-200">{user.email} • Cloud Sync Active</div>
                  </div>
                </div>
                <button
                  onClick={handleSignOut}
                  disabled={busy !== null}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-red-400/35 bg-red-500/12 px-4 py-2 text-xs font-bold text-red-200 hover:bg-red-500/20"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out
                </button>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {!configured && (
                  <div className="flex items-start gap-2 rounded-2xl border border-amber-400/35 bg-amber-500/10 p-3 text-[11px] text-amber-100">
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-amber-300" />
                    <div>
                      <strong>Cloud OAuth setup needed:</strong> Add your free Firebase project keys (<code className="text-[10px]">NEXT_PUBLIC_FIREBASE_API_KEY</code>, <code className="text-[10px]">AUTH_DOMAIN</code>, <code className="text-[10px]">PROJECT_ID</code>, <code className="text-[10px]">APP_ID</code>) in Vercel to turn on live Google / Apple / Microsoft / Email cloud sync across all devices.
                    </div>
                  </div>
                )}

                {/* Federated OAuth Providers: Google, Apple ID, Microsoft */}
                <div className="grid gap-2">
                  <button
                    type="button"
                    disabled={!configured || busy !== null}
                    onClick={() => handleProvider("google")}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] py-2.5 text-xs font-bold text-white transition hover:bg-white/[0.12] disabled:opacity-45"
                  >
                    {busy === "google" ? <Loader2 className="h-4 w-4 animate-spin" /> : <span className="text-sm">G</span>}
                    Continue with Google (Gmail)
                  </button>
                  <button
                    type="button"
                    disabled={!configured || busy !== null}
                    onClick={() => handleProvider("apple")}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] py-2.5 text-xs font-bold text-white transition hover:bg-white/[0.12] disabled:opacity-45"
                  >
                    {busy === "apple" ? (
                      <Loader2 className="h-4 w-4 animate-spin" />
                    ) : (
                      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 16 16" aria-hidden="true">
                        <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516.024.034 1.52.087 2.475-1.258.955-1.345.762-2.391.728-2.43Zm3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422.212-2.189 1.675-2.789 1.698-2.854.023-.065-.597-.79-1.254-1.157a3.692 3.692 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56.244.729.625 1.924 1.273 2.796.576.984 1.34 1.667 1.659 1.899.319.232 1.219.386 1.843.067.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758.347-.79.505-1.217.473-1.282Z" />
                      </svg>
                    )}
                    Continue with Apple ID
                  </button>
                  <button
                    type="button"
                    disabled={!configured || busy !== null}
                    onClick={() => handleProvider("microsoft")}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] py-2.5 text-xs font-bold text-white transition hover:bg-white/[0.12] disabled:opacity-45"
                  >
                    {busy === "microsoft" ? <Loader2 className="h-4 w-4 animate-spin" /> : <span className="text-sm">⊞</span>}
                    Continue with Microsoft
                  </button>
                </div>

                <div className="flex items-center gap-2 py-1">
                  <span className="h-px flex-1 bg-white/10" />
                  <span className="font-mono text-[9px] uppercase text-slate-500">or email + password</span>
                  <span className="h-px flex-1 bg-white/10" />
                </div>

                {/* Email + Password Form */}
                <form onSubmit={handleEmailSubmit} className="space-y-2.5">
                  <div className="flex gap-1.5 rounded-full border border-white/10 bg-slate-950/60 p-0.5 text-[11px]">
                    <button
                      type="button"
                      onClick={() => setMode("signin")}
                      className={`flex-1 rounded-full py-1 font-semibold transition ${mode === "signin" ? "bg-emerald-500/25 text-emerald-100" : "text-slate-400"}`}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => setMode("signup")}
                      className={`flex-1 rounded-full py-1 font-semibold transition ${mode === "signup" ? "bg-cyan-500/25 text-cyan-100" : "text-slate-400"}`}
                    >
                      Create Account
                    </button>
                  </div>

                  <div className="relative">
                    <Mail className="pointer-events-none absolute left-3 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-slate-400" />
                    <input
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@gmail.com"
                      className="w-full rounded-xl border border-white/12 bg-slate-950/75 py-2 pl-9 pr-3 text-xs text-white placeholder-slate-500 outline-none focus:border-emerald-400/60"
                    />
                  </div>
                  <input
                    type="password"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password (min 6 chars)"
                    className="w-full rounded-xl border border-white/12 bg-slate-950/75 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-emerald-400/60"
                  />

                  {error && <p className="text-[11px] text-red-300">{error}</p>}
                  {success && <p className="text-[11px] text-emerald-300">{success}</p>}

                  <button
                    type="submit"
                    disabled={busy !== null}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 py-2.5 text-xs font-bold text-[#050914] transition hover:brightness-110 disabled:opacity-50"
                  >
                    {busy === "email" && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {configured ? (mode === "signin" ? "Sign In & Sync" : "Create Account & Sync") : "Save Email Locally"}
                  </button>
                </form>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
