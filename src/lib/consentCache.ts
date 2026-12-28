"use client";

export type CookieConsent = "accepted" | "essential" | null;

const CONSENT_COOKIE = "pp_consent";
const PREFS_COOKIE = "pp_prefs";
const CACHE_PREFIX = "pp_cache_v1:";
const COOKIE_MAX_AGE = 60 * 60 * 24 * 180; // 180 days

function readCookie(name: string): string | null {
  if (typeof document === "undefined") return null;
  const parts = document.cookie ? document.cookie.split(";") : [];
  for (const raw of parts) {
    const [k, ...rest] = raw.trim().split("=");
    if (k === name) return decodeURIComponent(rest.join("="));
  }
  return null;
}

function writeCookie(name: string, value: string, maxAge = COOKIE_MAX_AGE): void {
  if (typeof document === "undefined") return;
  document.cookie = `${name}=${encodeURIComponent(value)}; path=/; max-age=${maxAge}; SameSite=Lax`;
}

export function getCookieConsent(): CookieConsent {
  const val = readCookie(CONSENT_COOKIE);
  if (val === "accepted" || val === "essential") return val;
  try {
    const ls = window.localStorage.getItem(CONSENT_COOKIE);
    if (ls === "accepted" || ls === "essential") return ls;
  } catch {}
  return null;
}

export function setCookieConsent(value: Exclude<CookieConsent, null>): void {
  writeCookie(CONSENT_COOKIE, value);
  try {
    window.localStorage.setItem(CONSENT_COOKIE, value);
    if (value === "essential") {
      clearPerfCache();
    }
  } catch {}
}

export function isPerfCacheEnabled(): boolean {
  return getCookieConsent() === "accepted";
}

interface CacheEntry<T> {
  ts: number;
  ttlMs: number;
  data: T;
}

export function getCachedData<T>(key: string): T | null {
  if (typeof window === "undefined" || !isPerfCacheEnabled()) return null;
  try {
    const raw = window.localStorage.getItem(CACHE_PREFIX + key);
    if (!raw) return null;
    const entry = JSON.parse(raw) as CacheEntry<T>;
    if (!entry || typeof entry.ts !== "number" || Date.now() - entry.ts > entry.ttlMs) {
      window.localStorage.removeItem(CACHE_PREFIX + key);
      return null;
    }
    return entry.data;
  } catch {
    return null;
  }
}

export function setCachedData<T>(key: string, data: T, ttlMs: number): void {
  if (typeof window === "undefined" || !isPerfCacheEnabled()) return;
  try {
    const entry: CacheEntry<T> = { ts: Date.now(), ttlMs, data };
    window.localStorage.setItem(CACHE_PREFIX + key, JSON.stringify(entry));
  } catch {
    // Quota exceeded — trim oldest cache entries once
    try {
      const keys: string[] = [];
      for (let i = 0; i < window.localStorage.length; i++) {
        const k = window.localStorage.key(i);
        if (k && k.startsWith(CACHE_PREFIX)) keys.push(k);
      }
      keys.slice(0, Math.ceil(keys.length / 2)).forEach((k) => window.localStorage.removeItem(k));
    } catch {}
  }
}

export function clearPerfCache(): void {
  if (typeof window === "undefined") return;
  try {
    const toRemove: string[] = [];
    for (let i = 0; i < window.localStorage.length; i++) {
      const k = window.localStorage.key(i);
      if (k && k.startsWith(CACHE_PREFIX)) toRemove.push(k);
    }
    toRemove.forEach((k) => window.localStorage.removeItem(k));
  } catch {}
}

export interface UserPrefs {
  sportFilter?: "all" | "cricket" | "football" | "favorites";
  genderFilter?: "all" | "men" | "women";
  archiveViewMode?: "series" | "match";
  timeZone?: string;
  physicsMode?: "full" | "subtle" | "off";
}

export function loadUserPrefs(): UserPrefs {
  if (!isPerfCacheEnabled()) return {};
  try {
    const raw = readCookie(PREFS_COOKIE);
    if (!raw) return {};
    return JSON.parse(raw) as UserPrefs;
  } catch {
    return {};
  }
}

export function saveUserPrefs(partial: UserPrefs): void {
  if (!isPerfCacheEnabled()) return;
  try {
    const next = { ...loadUserPrefs(), ...partial };
    writeCookie(PREFS_COOKIE, JSON.stringify(next));
  } catch {}
}
