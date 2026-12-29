"use client";

import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import {
  Building2,
  CheckCircle2,
  Cloud,
  KeyRound,
  Link2,
  Loader2,
  Lock,
  LogOut,
  Mail,
  ShieldCheck,
  Sparkles,
  X,
} from "lucide-react";
import type { User } from "firebase/auth";
import {
  formatAuthError,
  isFirebaseConfigured,
  linkSocialProvider,
  sendMagicLink,
  signInEmail,
  signInWithEnterpriseSSO,
  signInWithSocial,
  signOutAccount,
  type SocialProviderKind,
} from "@/lib/accountSync";
import { cn } from "@/lib/format";

export interface LocalSessionAccount {
  email: string;
  displayName: string;
  provider: "email" | "google" | "apple" | "microsoft" | "github" | "twitter" | "facebook" | "yahoo" | "sso";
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

const SOCIAL_PROVIDERS: Array<{ id: SocialProviderKind; label: string; providerId: string; icon: React.ReactNode }> = [
  {
    id: "google",
    label: "Google (Gmail)",
    providerId: "google.com",
    icon: <span className="font-display text-sm font-extrabold text-emerald-300">G</span>,
  },
  {
    id: "apple",
    label: "Apple ID",
    providerId: "apple.com",
    icon: (
      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M11.182.008C11.148-.03 9.923.023 8.857 1.18c-1.066 1.156-.902 2.482-.878 2.516.024.034 1.52.087 2.475-1.258.955-1.345.762-2.391.728-2.43Zm3.314 11.733c-.048-.096-2.325-1.234-2.113-3.422.212-2.189 1.675-2.789 1.698-2.854.023-.065-.597-.79-1.254-1.157a3.692 3.692 0 0 0-1.563-.434c-.108-.003-.483-.095-1.254.116-.508.139-1.653.589-1.968.607-.316.018-1.256-.522-2.267-.665-.647-.125-1.333.131-1.824.328-.49.196-1.422.754-2.074 2.237-.652 1.482-.311 3.83-.067 4.56.244.729.625 1.924 1.273 2.796.576.984 1.34 1.667 1.659 1.899.319.232 1.219.386 1.843.067.502-.308 1.408-.485 1.766-.472.357.013 1.061.154 1.782.539.571.197 1.111.115 1.652-.105.541-.221 1.324-1.059 2.238-2.758.347-.79.505-1.217.473-1.282Z" />
      </svg>
    ),
  },
  {
    id: "microsoft",
    label: "Microsoft",
    providerId: "microsoft.com",
    icon: <span className="text-sky-300">⊞</span>,
  },
  {
    id: "github",
    label: "GitHub",
    providerId: "github.com",
    icon: (
      <svg className="h-3.5 w-3.5 fill-current" viewBox="0 0 16 16" aria-hidden="true">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27s1.36.09 2 .27c1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.01 8.01 0 0 0 16 8c0-4.42-3.58-8-8-8" />
      </svg>
    ),
  },
  {
    id: "twitter",
    label: "X (Twitter)",
    providerId: "twitter.com",
    icon: <span className="font-mono text-xs font-bold text-white">𝕏</span>,
  },
  {
    id: "facebook",
    label: "Facebook",
    providerId: "facebook.com",
    icon: <span className="font-display text-sm font-bold text-blue-400">f</span>,
  },
  {
    id: "yahoo",
    label: "Yahoo",
    providerId: "yahoo.com",
    icon: <span className="font-display text-sm font-bold text-violet-300">Y!</span>,
  },
];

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
  const [tab, setTab] = useState<"social" | "email" | "sso">("social");
  const [mode, setMode] = useState<"signin" | "signup">("signin");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [magicEmail, setMagicEmail] = useState("");
  const [ssoProviderId, setSsoProviderId] = useState("");
  const [apiKeyDraft, setApiKeyDraft] = useState("");
  const [busy, setBusy] = useState<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);

  const configured = isFirebaseConfigured();
  const activeEmail = user?.email || localAccount?.email || null;
  const activeName = user?.displayName || localAccount?.displayName || activeEmail?.split("@")[0] || null;
  const linkedProviderIds = new Set((user?.providerData ?? []).map((p) => p.providerId));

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

  const handleSocial = async (kind: SocialProviderKind) => {
    setError(null);
    setSuccess(null);
    if (!configured) {
      setError("Connect your Firebase project keys on Vercel to activate live federated OAuth popups. Email + Password sign-in works right now under the Email tab.");
      return;
    }
    setBusy(kind);
    try {
      const res = await signInWithSocial(kind);
      if (res === "redirect") {
        setSuccess("Redirecting to identity provider...");
        return;
      }
      onAuthChange?.(res);
      setSuccess(`Signed in as ${res.email || res.displayName}. Cloud sync active.`);
      setTimeout(onClose, 350);
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(null);
    }
  };

  const handleLink = async (kind: SocialProviderKind) => {
    setError(null);
    setSuccess(null);
    setBusy(`link-${kind}`);
    try {
      const updated = await linkSocialProvider(kind);
      onAuthChange?.(updated);
      setSuccess(`Linked ${kind} to your account!`);
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(null);
    }
  };

  const handleEnterpriseSSO = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (!configured) {
      setError("Enterprise SAML / OIDC SSO requires Firebase project keys configured on Vercel.");
      return;
    }
    setBusy("sso");
    try {
      const res = await signInWithEnterpriseSSO(ssoProviderId);
      if (res === "redirect") {
        setSuccess("Redirecting to your organization SSO portal...");
        return;
      }
      onAuthChange?.(res);
      setSuccess(`SSO signed in as ${res.email || res.displayName}.`);
      setTimeout(onClose, 350);
    } catch (err) {
      setError(formatAuthError(err));
    } finally {
      setBusy(null);
    }
  };

  const handleMagicLink = async () => {
    setError(null);
    setSuccess(null);
    const trimmed = magicEmail.trim().toLowerCase();
    if (!trimmed || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmed)) {
      setError("Enter a valid email address for the Magic Link.");
      return;
    }
    if (!configured) {
      setError("Passwordless Magic Link requires Firebase Auth configuration.");
      return;
    }
    setBusy("magic");
    try {
      await sendMagicLink(trimmed);
      setSuccess(`Magic sign-in link sent to ${trimmed}. Check your inbox!`);
    } catch (err) {
      setError(formatAuthError(err));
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
      setError(formatAuthError(err));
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
            aria-label="Single Sign-On and Social Login"
            initial={{ opacity: 0, scale: 0.94, y: 18 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 12 }}
            className="liquid-glass-modal max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-3xl border border-emerald-400/35 p-5 sm:p-6"
          >
            {/* Header */}
            <div className="flex items-center justify-between gap-2 border-b border-white/10 pb-3">
              <div className="flex items-center gap-2.5">
                <Cloud className="h-5 w-5 text-emerald-400" />
                <div>
                  <h2 className="font-display text-base font-bold text-white">Single Sign-On (SSO) &amp; Accounts</h2>
                  <p className="font-mono text-[10px] text-slate-400">
                    {configured
                      ? "Federated Identity active • Cross-device sync enabled"
                      : "Social Login, Enterprise SSO (SAML/OIDC) & Email"}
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
                      {activeEmail} • {user ? "Federated Cloud Sync On" : "Signed In"}
                    </div>
                  </div>
                </div>

                {/* Multi-provider federated account linking (when Firebase user is active) */}
                {user && (
                  <div className="rounded-2xl border border-white/12 bg-slate-950/60 p-3.5">
                    <div className="mb-2 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-300">
                      <Link2 className="h-3.5 w-3.5 text-emerald-400" />
                      Linked Identities (Same Account)
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {SOCIAL_PROVIDERS.map((sp) => {
                        const isLinked = linkedProviderIds.has(sp.providerId);
                        return (
                          <button
                            key={sp.id}
                            type="button"
                            disabled={isLinked || busy !== null}
                            onClick={() => handleLink(sp.id)}
                            className={cn(
                              "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold transition",
                              isLinked
                                ? "border-emerald-400/45 bg-emerald-500/15 text-emerald-200"
                                : "border-white/12 bg-white/[0.04] text-slate-300 hover:border-cyan-400/45 hover:text-white"
                            )}
                          >
                            {sp.icon}
                            <span>{sp.label}</span>
                            {isLinked && <span>✓</span>}
                          </button>
                        );
                      })}
                    </div>
                  </div>
                )}

                {/* Session-Only Personal API Key */}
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
                    Stored in <strong>session memory only</strong> and automatically deleted the moment you close/exit the app.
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
              <div className="mt-4 space-y-3.5">
                {/* 3-Tab SSO Switcher */}
                <div className="grid grid-cols-3 gap-1 rounded-full border border-white/12 bg-slate-950/65 p-0.5 text-[11px]">
                  {([
                    { id: "social", label: "Social SSO" },
                    { id: "sso", label: "Work / SAML" },
                    { id: "email", label: "Email / Link" },
                  ] as const).map((t) => (
                    <button
                      key={t.id}
                      type="button"
                      onClick={() => {
                        setTab(t.id);
                        setError(null);
                        setSuccess(null);
                      }}
                      className={cn(
                        "rounded-full py-1.5 font-semibold transition",
                        tab === t.id
                          ? "bg-emerald-500/25 text-emerald-100 shadow-sm"
                          : "text-slate-400 hover:text-white"
                      )}
                    >
                      {t.label}
                    </button>
                  ))}
                </div>

                {/* TAB 1: Federated Social Identity Providers */}
                {tab === "social" && (
                  <div className="space-y-2.5">
                    <div className="grid grid-cols-1 gap-2 sm:grid-cols-2">
                      {SOCIAL_PROVIDERS.map((sp) => (
                        <button
                          key={sp.id}
                          type="button"
                          disabled={busy !== null}
                          onClick={() => handleSocial(sp.id)}
                          className={cn(
                            "flex items-center justify-center gap-2 rounded-xl border border-white/15 bg-white/[0.06] px-3 py-2.5 text-xs font-bold text-white transition hover:border-emerald-400/45 hover:bg-white/[0.12] disabled:opacity-50",
                            sp.id === "google" && "sm:col-span-2 border-emerald-400/35 bg-emerald-500/10"
                          )}
                        >
                          {busy === sp.id ? <Loader2 className="h-4 w-4 animate-spin" /> : sp.icon}
                          <span>Continue with {sp.label}</span>
                        </button>
                      ))}
                    </div>
                    <p className="text-center text-[10px] text-slate-500">
                      Automatic redirect fallback on mobile browsers if popups are blocked.
                    </p>
                  </div>
                )}

                {/* TAB 2: Enterprise Federated SSO (SAML 2.0 / OpenID Connect) */}
                {tab === "sso" && (
                  <form onSubmit={handleEnterpriseSSO} className="space-y-3">
                    <div className="flex items-start gap-2 rounded-2xl border border-white/10 bg-slate-950/60 p-3 text-[11px] text-slate-300">
                      <Building2 className="mt-0.5 h-4 w-4 shrink-0 text-cyan-300" />
                      <span>
                        Sign in via your organization&apos;s <strong>SAML 2.0</strong> or <strong>OpenID Connect (OIDC)</strong> identity provider (Okta, Microsoft Entra ID, Google Workspace, Auth0).
                      </span>
                    </div>
                    <input
                      type="text"
                      value={ssoProviderId}
                      onChange={(e) => setSsoProviderId(e.target.value)}
                      placeholder="Provider ID (e.g. saml.company-okta or oidc.entra)"
                      className="w-full rounded-xl border border-white/12 bg-slate-950/75 px-3 py-2.5 font-mono text-xs text-white placeholder-slate-500 outline-none focus:border-cyan-400/60"
                    />
                    <button
                      type="submit"
                      disabled={busy !== null}
                      className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gradient-to-r from-cyan-400 to-emerald-400 py-2.5 text-xs font-bold text-[#050914] transition hover:brightness-110 disabled:opacity-50"
                    >
                      {busy === "sso" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : <ShieldCheck className="h-3.5 w-3.5" />}
                      Continue with Enterprise SSO
                    </button>
                  </form>
                )}

                {/* TAB 3: Email + Password OR Passwordless Magic Link */}
                {tab === "email" && (
                  <div className="space-y-3">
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

                    {/* Passwordless Email Magic Link */}
                    <div className="border-t border-white/10 pt-3">
                      <div className="mb-1.5 flex items-center gap-1.5 font-mono text-[10px] font-bold uppercase tracking-wider text-slate-400">
                        <Sparkles className="h-3 w-3 text-violet-300" />
                        Passwordless Magic Link
                      </div>
                      <div className="flex gap-2">
                        <input
                          type="email"
                          value={magicEmail}
                          onChange={(e) => setMagicEmail(e.target.value)}
                          placeholder="Email me a one-time link"
                          className="min-w-0 flex-1 rounded-xl border border-white/12 bg-slate-950/75 px-3 py-1.5 text-xs text-white placeholder-slate-500 outline-none focus:border-violet-400/60"
                        />
                        <button
                          type="button"
                          disabled={busy !== null}
                          onClick={handleMagicLink}
                          className="shrink-0 rounded-xl border border-violet-400/40 bg-violet-500/18 px-3 py-1.5 text-xs font-bold text-violet-100 hover:bg-violet-500/28 disabled:opacity-50"
                        >
                          {busy === "magic" ? <Loader2 className="h-3.5 w-3.5 animate-spin" /> : "Send"}
                        </button>
                      </div>
                    </div>
                  </div>
                )}

                {error && (
                  <p className="rounded-xl border border-amber-400/30 bg-amber-500/10 px-3 py-2 text-[11px] leading-snug text-amber-200">
                    {error}
                  </p>
                )}
                {success && (
                  <p className="rounded-xl border border-emerald-400/30 bg-emerald-500/10 px-3 py-2 text-[11px] text-emerald-200">
                    {success}
                  </p>
                )}

                {!configured && (
                  <p className="text-center text-[10px] text-slate-500">
                    To activate live Google/Apple/Microsoft/GitHub/X/SAML popups across devices, add your Firebase project env keys in Vercel.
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
