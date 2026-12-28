"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { CheckCircle2, Cloud, KeyRound, Loader2, Lock, LogOut, Mail, ShieldCheck, X } from "lucide-react";
import type { User } from "firebase/auth";
import { isFirebaseConfigured, signInEmail, signInWithProvider, signOutAccount } from "@/lib/accountSync";

export interface LocalSessionAccount {
  email: string;
  displayName: string;
  provider: "email" | "google" | "apple" | "microsoft";
}

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  user: User | null;
  localAccount: LocalSessionAccount | null;
  reason?: string | null;
  onAuthChange?: (user: User | null) => void;
  onLocalSignIn?: (acct: LocalSessionAccount) => void;
  onLocalSignOut?: () => void;
}

const ACCOUNTS_KEY = "pp_local_accounts_v1";
const SESSION_AI_KEY = "pp_user_ai_key";

async function hashPassword(password: string, salt: string): Promise<string> {
  const buf = new TextEncoder().encode(`${salt}:${password}`);
  const digest = await crypto.subtle.digest("SHA-256", buf);
  return Array.from(new Uint8Array(digest))
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

export function AuthModal({
  open,
  onClose,
  user,
  localAccount,
  reason,
  onAuthChange,
  onLocalSignIn,
  onLocalSignOut,
}: AuthModalProps) {
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [apiKeyDraft, setApiKeyDraft] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const configured = isFirebaseConfigured();
  const activeEmail = user?.email || localAccount?.email || null;
  const activeName = user?.displayName || localAccount?.displayName || activeEmail?.split("@")[0] || null;

  useEffect(() => {
    if (!open) return;
    setError(null);
    setSuccess(null);
    try {
      setApiKeyDraft(window.sessionStorage.getItem(SESSION_AI_KEY) || "");
    } catch {}
  }, [open]);

  const saveSessionKey = (raw: string) => {
    setApiKeyDraft(raw);
    try {
      if (raw.trim()) window.sessionStorage.setItem(SESSION_AI_KEY, raw.trim());
      else window.sessionStorage.removeItem(SESSION_AI_KEY);
    } catch {}
  };

  const handleProvider = async (kind: "google" | "apple" | "microsoft") => {
    setError(null);
    setSuccess(null);
    if (!configured) {
      setError(`Sign in with Email + Password below for now (cloud ${kind === "google" ? "Google" : kind === "apple" ? "Apple ID" : "Microsoft"} OAuth activates once Firebase project keys are added).`);
      return;
    }
    setBusy(kind);
    try {
      const signedUser = await signInWithProvider(kind);
      onAuthChange?.(signedUser);
      setSuccess(`Signed in as ${signedUser.email || signedUser.displayName}.`);
      setTimeout(onClose, 350);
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
    const trimmed = email.trim().toLowerCase();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Enter a valid email address.");
      return;
    }
    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    setBusy("email");
    try {
      if (configured) {
        const signedUser = await signInEmail(trimmed, password, mode === "signup");
        onAuthChange?.(signedUser);
        setSuccess(`Signed in as ${signedUser.email}. Cloud sync active.`);
        setTimeout(onClose, 350);
        return;
      }

      // Real salted SHA-256 local account fallback so login & mandatory My Team gating work immediately
      const rawMap = window.localStorage.getItem(ACCOUNTS_KEY);
      const map: Record<string, { salt: string; hash: string; displayName: string }> = rawMap ? JSON.parse(rawMap) : {};

      if (mode === "signup") {
        const salt = `${Date.now()}-${Math.random().toString(36).slice(2)}`;
        const hash = await hashPassword(password, salt);
        map[trimmed] = { salt, hash, displayName: trimmed.split("@")[0] };
        window.localStorage.setItem(ACCOUNTS_KEY, JSON.stringify(map));
        onLocalSignIn?.({ email: trimmed, displayName: trimmed.split("@")[0], provider: "email" });
        setSuccess("Account created & signed in!");
        setTimeout(onClose, 300);
      } else {
        const entry = map[trimmed];
        if (!entry) {
          // Seamless first-time login creates account only if user switches to Create Account
          setError("No account found for this email yet. Switch to Create Account to register.");
          return;
        }
        const check = await hashPassword(password, entry.salt);
        if (check !== entry.hash) {
          setError("Incorrect password for this account.");
          return;
        }
        onLocalSignIn?.({ email: trimmed, displayName: entry.displayName, provider: "email" });
        setSuccess("Signed in!");
        setTimeout(onClose, 300);
      }
    } catch (err) {
      setError(err instanceof Error ? err.message : "Authentication failed.");
    } finally {
      setBusy(null);
    }
  };

  const handleSignOut = async () => {
    setBusy("signout");
    if (user) await signOutAccount();
    try {
      window.sessionStorage.removeItem(SESSION_AI_KEY);
      window.sessionStorage.removeItem("pp_session_ai_reports");
    } catch {}
    setApiKeyDraft("");
    onAuthChange?.(null);
    onLocalSignOut?.();
    setBusy(null);
    setSuccess("Signed out and session cache cleared.");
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
            aria-label="Account sign-in"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            className="liquid-glass-modal max-h-[92vh] w-full max-w-md overflow-y-auto rounded-3xl border border-emerald-400/35 p-5 sm:p-6"
          >
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <Cloud className="h-5 w-5 text-emerald-400" />
                <div>
                  <h2 className="font-display text-base font-bold text-white">Account Sign-In</h2>
                  <p className="font-mono text-[10px] text-slate-400">
                    {configured ? "Cloud sync across all your devices" : "Sign in to unlock My Team & saved data"}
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

            {reason && !activeEmail && (
              <div className="mt-3 flex items-center gap-2 rounded-2xl border border-cyan-400/35 bg-cyan-500/12 px-3 py-2 text-xs text-cyan-100">
                <Lock className="h-3.5 w-3.5 shrink-0 text-cyan-300" />
                <span>{reason}</span>
              </div>
            )}

            {activeEmail ? (
              <div className="mt-4 space-y-4">
                <div className="flex items-center gap-3 rounded-2xl border border-emerald-400/35 bg-emerald-500/12 p-3.5">
                  <CheckCircle2 className="h-5 w-5 shrink-0 text-emerald-300" />
                  <div className="min-w-0">
                    <div className="truncate text-sm font-bold text-white">{activeName}</div>
                    <div className="truncate font-mono text-[11px] text-emerald-200">
                      {activeEmail} • {user ? "Cloud Sync Active" : "Signed In"}
                    </div>
                  </div>
                </div>

                {/* Session-Only Personal API Key (Auto-cleared on app exit!) */}
                <div className="rounded-2xl border border-white/12 bg-slate-950/60 p-3.5">
                  <label className="mb-1 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-300">
                    <KeyRound className="h-3.5 w-3.5 text-cyan-400" />
                    Optional: Personal API Key (Session Only)
                  </label>
                  <input
                    type="password"
                    value={apiKeyDraft}
                    onChange={(e) => saveSessionKey(e.target.value)}
                    placeholder="Paste personal API key for live scouting notes"
                    className="w-full rounded-xl border border-white/12 bg-slate-900/90 px-3 py-2 text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-400/60"
                  />
                  <p className="mt-1.5 text-[10px] leading-relaxed text-slate-400">
                    Browsers block websites from reading your personal web login cookies directly. Any key entered here stays in <strong>session memory only</strong> and is automatically deleted the moment you close/exit the app.
                  </p>
                </div>

                <button
                  onClick={handleSignOut}
                  disabled={busy !== null}
                  className="inline-flex w-full items-center justify-center gap-2 rounded-full border border-red-400/35 bg-red-500/12 px-4 py-2 text-xs font-bold text-red-200 hover:bg-red-500/20"
                >
                  <LogOut className="h-3.5 w-3.5" />
                  Sign Out &amp; Clear Session
                </button>
              </div>
            ) : (
              <div className="mt-4 space-y-3">
                {/* Federated OAuth Providers: Google, Apple ID, Microsoft */}
                <div className="grid gap-2">
                  <button
                    type="button"
                    disabled={busy !== null}
                    onClick={() => handleProvider("google")}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] py-2.5 text-xs font-bold text-white transition hover:bg-white/[0.12] disabled:opacity-50"
                  >
                    {busy === "google" ? <Loader2 className="h-4 w-4 animate-spin" /> : <span className="font-bold text-emerald-300">G</span>}
                    Continue with Google (Gmail)
                  </button>
                  <button
                    type="button"
                    disabled={busy !== null}
                    onClick={() => handleProvider("apple")}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] py-2.5 text-xs font-bold text-white transition hover:bg-white/[0.12] disabled:opacity-50"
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
                    disabled={busy !== null}
                    onClick={() => handleProvider("microsoft")}
                    className="flex w-full items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] py-2.5 text-xs font-bold text-white transition hover:bg-white/[0.12] disabled:opacity-50"
                  >
                    {busy === "microsoft" ? <Loader2 className="h-4 w-4 animate-spin" /> : <span className="text-sky-300">⊞</span>}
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
                      onClick={() => {
                        setMode("signin");
                        setError(null);
                      }}
                      className={`flex-1 rounded-full py-1 font-semibold transition ${mode === "signin" ? "bg-emerald-500/25 text-emerald-100" : "text-slate-400"}`}
                    >
                      Sign In
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        setMode("signup");
                        setError(null);
                      }}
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

                  {error && <p className="text-[11px] leading-snug text-amber-300">{error}</p>}
                  {success && <p className="text-[11px] text-emerald-300">{success}</p>}

                  <button
                    type="submit"
                    disabled={busy !== null}
                    className="inline-flex w-full items-center justify-center gap-1.5 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 py-2.5 text-xs font-bold text-[#050914] transition hover:brightness-110 disabled:opacity-50"
                  >
                    {busy === "email" && <Loader2 className="h-3.5 w-3.5 animate-spin" />}
                    <ShieldCheck className="h-3.5 w-3.5" />
                    {mode === "signin" ? "Sign In" : "Create Account"}
                  </button>
                </form>

                {!configured && (
                  <p className="text-center text-[10px] text-slate-500">
                    Email + Password works instantly. OAuth popups enable when your Firebase project is linked.
                  </p>
                )}
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
