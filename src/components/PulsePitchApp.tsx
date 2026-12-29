"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowDown, Cookie, MessageSquareText, Radio, Zap } from "lucide-react";
import { CRICSHEET_MATCHES } from "@/data/cricsheetMatches";
import cricsheetStats from "@/data/cricsheetStats.json";
import { CURATED_STANDINGS } from "@/data/standings";
import { getPlayerProfile } from "@/data/playerProfiles";
import type { ArchiveViewMode } from "@/lib/seriesGrouper";
import { matchMatchesFavorite, type UserProfile } from "@/lib/geoDefaults";
import {
  getCachedData,
  getCookieConsent,
  loadUserPrefs,
  saveUserPrefs,
  setCachedData,
  setCookieConsent,
  type CookieConsent,
} from "@/lib/consentCache";
import type { AlertSettings, GenderFilter, LeagueStandings, Match, PhysicsMode, PlayerProfile } from "@/types/sports";
import { AmbientCanvas } from "./AmbientCanvas";
import { GravitySection } from "./GravitySection";
import { Header, SportFilter } from "./Header";
import { MatchRibbon } from "./MatchRibbon";
import { HeroScoreboard } from "./HeroScoreboard";
import { CricketScorecard } from "./CricketScorecard";
import { FootballLineups } from "./FootballLineups";
import { AnalyticsPanel } from "./AnalyticsPanel";
import { CommentaryFeed } from "./CommentaryFeed";
import { StandingsPanel } from "./StandingsPanel";
import { AiChatWidget } from "./AiChatWidget";
import { FloatingBubble } from "./FloatingBubble";
import { PlayerModal } from "./PlayerModal";
import { AlertsModal } from "./AlertsModal";
import { ArchiveExplorer } from "./ArchiveExplorer";
import { CookieBanner } from "./CookieBanner";
import { OnboardingModal } from "./OnboardingModal";
import { ProfileSettingsModal, DEFAULT_APPEARANCE, type AppearanceSettings } from "./ProfileSettingsModal";
import { AuthModal, type LocalSessionAccount } from "./AuthModal";
import { MyTeamModal, type SavedCricketPick, type SavedFootballPick } from "./MyTeamModal";
import { PlayerDossierModal, type DossierTarget } from "./PlayerDossierModal";
import { FOOTBALL_STARS } from "@/data/footballPlayers";
import { completePendingAuthFlows, loadCloudUserData, saveCloudUserData, subscribeAuth } from "@/lib/accountSync";
import { setScrollRefreshRate } from "@/lib/scrollFrameLoop";
import type { User } from "firebase/auth";

export function PulsePitchApp() {
  const [matches, setMatches] = useState<Match[]>([...CRICSHEET_MATCHES]);
  const [standings, setStandings] = useState<LeagueStandings[]>(Object.values(CURATED_STANDINGS));
  const [selectedId, setSelectedId] = useState<string>(CRICSHEET_MATCHES[0]?.id ?? "");
  const [matchHistory, setMatchHistory] = useState<string[]>([]);
  const [sportFilter, setSportFilter] = useState<SportFilter>("all");
  const [genderFilter, setGenderFilter] = useState<GenderFilter>("all");
  const [archiveViewMode, setArchiveViewMode] = useState<ArchiveViewMode>("series");
  const [archiveExternalQuery, setArchiveExternalQuery] = useState<string | null>(null);
  const [cookieConsent, setCookieConsentState] = useState<CookieConsent>(null);
  const [cookieBannerOpen, setCookieBannerOpen] = useState(false);
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [onboardingOpen, setOnboardingOpen] = useState(false);
  const [profileOpen, setProfileOpen] = useState(false);
  const [myTeamOpen, setMyTeamOpen] = useState(false);
  const [authOpen, setAuthOpen] = useState(false);
  const [cloudUser, setCloudUser] = useState<User | null>(null);
  const [localAccount, setLocalAccount] = useState<LocalSessionAccount | null>(null);
  const [authReason, setAuthReason] = useState<string | null>(null);
  const [pendingOpenMyTeam, setPendingOpenMyTeam] = useState(false);
  const [myCricketTeam, setMyCricketTeam] = useState<SavedCricketPick[]>([]);
  const [myFootballTeam, setMyFootballTeam] = useState<SavedFootballPick[]>([]);
  const [dossierTarget, setDossierTarget] = useState<DossierTarget | null>(null);
  const [highlightReactions, setHighlightReactions] = useState(false);
  const [appearance, setAppearance] = useState<AppearanceSettings>(DEFAULT_APPEARANCE);
  const [detectedCountry, setDetectedCountry] = useState({
    countryCode: "IN",
    countryName: "India",
    defaultNationalTeam: "India",
    defaultFootballTeam: "India",
    timeZone: "Asia/Kolkata",
  });
  const [liveCricketConfigured, setLiveCricketConfigured] = useState<boolean | null>(null);
  const [leagueFilter, setLeagueFilter] = useState<string>("ALL");
  const [searchQuery, setSearchQuery] = useState<string>("");
  const [favorites, setFavorites] = useState<string[]>(["ind-aus-t20i-2", "mci-ars-epl"]);
  const [timeZone, setTimeZone] = useState<string>("Asia/Kolkata");
  const [physicsMode, setPhysicsMode] = useState<PhysicsMode>("full");
  const [minimized, setMinimized] = useState(false);
  const [aiOpen, setAiOpen] = useState(false);
  const [externalAiPrompt, setExternalAiPrompt] = useState<string | null>(null);
  const [alertsOpen, setAlertsOpen] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const [espnSyncedCount, setEspnSyncedCount] = useState(0);
  const [selectedPlayer, setSelectedPlayer] = useState<PlayerProfile | null>(null);
  const [toast, setToast] = useState<{ title: string; body: string; kind: string } | null>(null);
  const [alerts, setAlerts] = useState<AlertSettings>({
    enabled: true,
    browserPush: false,
    wickets: true,
    milestones: true,
    goals: true,
    redCards: true,
    fullTime: true,
    matchStart: false,
  });

  // Load saved preferences, IP geo default, onboarding profile, cookie consent & register PWA service worker
  useEffect(() => {
    try {
      const fav = window.localStorage.getItem("pulsepitch_favs");
      if (fav) setFavorites(JSON.parse(fav));
      const rawApp = window.localStorage.getItem("pp_appearance");
      if (rawApp) {
        setAppearance({ ...DEFAULT_APPEARANCE, ...(JSON.parse(rawApp) as Partial<AppearanceSettings>) });
      }
      const rawPhys = window.localStorage.getItem("pp_physics");
      if (rawPhys === "full" || rawPhys === "subtle" || rawPhys === "off") setPhysicsMode(rawPhys);
      const rawCT = window.localStorage.getItem("pp_my_cricket_xi");
      if (rawCT) setMyCricketTeam(JSON.parse(rawCT) as SavedCricketPick[]);
      const rawFT = window.localStorage.getItem("pp_my_football_xi");
      if (rawFT) setMyFootballTeam(JSON.parse(rawFT) as SavedFootballPick[]);
      const rawSession = window.localStorage.getItem("pp_local_session");
      if (rawSession) setLocalAccount(JSON.parse(rawSession) as LocalSessionAccount);
    } catch {}

    let hasProfile = false;
    try {
      const rawProfile = window.localStorage.getItem("pp_profile");
      if (rawProfile) {
        const parsed = JSON.parse(rawProfile) as UserProfile;
        if (parsed?.onboarded) {
          hasProfile = true;
          setUserProfile(parsed);
          if (parsed.favSport) setSportFilter(parsed.favSport);
        }
      }
    } catch {}

    const tz = Intl.DateTimeFormat().resolvedOptions().timeZone || "Asia/Kolkata";
    fetch(`/api/geo?tz=${encodeURIComponent(tz)}`)
      .then((r) => r.json())
      .then((geo: { ok?: boolean; countryCode?: string; countryName?: string; defaultNationalTeam?: string; defaultFootballTeam?: string; timeZone?: string }) => {
        if (geo.ok && geo.countryCode && geo.defaultNationalTeam) {
          setDetectedCountry({
            countryCode: geo.countryCode,
            countryName: geo.countryName || geo.countryCode,
            defaultNationalTeam: geo.defaultNationalTeam,
            defaultFootballTeam: geo.defaultFootballTeam || geo.defaultNationalTeam,
            timeZone: geo.timeZone || tz,
          });
          if (!hasProfile && geo.timeZone) {
            setTimeZone(geo.timeZone);
          }
        }
      })
      .catch(() => {})
      .finally(() => {
        if (!hasProfile) setOnboardingOpen(true);
      });

    const consent = getCookieConsent();
    setCookieConsentState(consent);
    if (consent === null && hasProfile) {
      setCookieBannerOpen(true);
    } else if (consent === "accepted") {
      const prefs = loadUserPrefs();
      if (!hasProfile && prefs.sportFilter) setSportFilter(prefs.sportFilter);
      if (prefs.genderFilter) setGenderFilter(prefs.genderFilter);
      if (prefs.archiveViewMode) setArchiveViewMode(prefs.archiveViewMode);
      if (prefs.timeZone) setTimeZone(prefs.timeZone);
      if (prefs.physicsMode) setPhysicsMode(prefs.physicsMode);
    }
    if ("serviceWorker" in navigator) {
      navigator.serviceWorker.register("/sw.js").catch(() => {});
    }
  }, []);

  // Sync appearance settings (Plain / Gaussian Blur / Liquid Glass, Background Opacity, Font Style, Refresh Rate) live on <html>
  useEffect(() => {
    const root = document.documentElement;
    root.setAttribute("data-surface-mode", appearance.surfaceMode);
    root.setAttribute("data-font-style", appearance.fontStyle);
    root.style.setProperty("--glass-opacity", String(appearance.bgOpacity));
    setScrollRefreshRate(appearance.refreshRate || 60);
    try {
      window.localStorage.setItem("pp_appearance", JSON.stringify(appearance));
    } catch {}
  }, [appearance]);

  const handlePhysicsModeChange = useCallback((mode: PhysicsMode) => {
    setPhysicsMode(mode);
    saveUserPrefs({ physicsMode: mode });
    try {
      window.localStorage.setItem("pp_physics", mode);
    } catch {}
  }, []);

  // Wipe ALL AI session requests, reports, and personal API key when exiting/closing the web/app
  useEffect(() => {
    const clearAiSession = () => {
      try {
        window.sessionStorage.removeItem("pp_session_ai_reports");
        window.sessionStorage.removeItem("pp_user_ai_key");
      } catch {}
    };
    window.addEventListener("beforeunload", clearAiSession);
    window.addEventListener("pagehide", clearAiSession);
    return () => {
      window.removeEventListener("beforeunload", clearAiSession);
      window.removeEventListener("pagehide", clearAiSession);
      clearAiSession();
    };
  }, []);

  const isSignedIn = Boolean(cloudUser || localAccount);

  const handleOpenMyTeamGuarded = useCallback(() => {
    if (!isSignedIn) {
      setPendingOpenMyTeam(true);
      setAuthReason("Sign in is required to build & save your Dream XI team.");
      setAuthOpen(true);
      return;
    }
    setMyTeamOpen(true);
  }, [isSignedIn]);

  const handleLocalSignIn = useCallback((acct: LocalSessionAccount) => {
    setLocalAccount(acct);
    try {
      window.localStorage.setItem("pp_local_session", JSON.stringify(acct));
    } catch {}
    setAuthReason(null);
    if (pendingOpenMyTeam) {
      setPendingOpenMyTeam(false);
      setMyTeamOpen(true);
    }
  }, [pendingOpenMyTeam]);

  const handleLocalSignOut = useCallback(() => {
    setLocalAccount(null);
    try {
      window.localStorage.removeItem("pp_local_session");
      window.sessionStorage.removeItem("pp_session_ai_reports");
      window.sessionStorage.removeItem("pp_user_ai_key");
    } catch {}
  }, []);

  // Subscribe to Firebase Auth, complete OAuth redirects / magic links & hydrate cloud data across devices
  useEffect(() => {
    completePendingAuthFlows().catch(() => {});
    const unsub = subscribeAuth(async (u) => {
      setCloudUser(u);
      if (!u) return;
      if (pendingOpenMyTeam) {
        setPendingOpenMyTeam(false);
        setAuthReason(null);
        setMyTeamOpen(true);
      }
      try {
        const cloud = await loadCloudUserData(u.uid);
        if (!cloud) return;
        if (cloud.profile) setUserProfile(cloud.profile as unknown as UserProfile);
        if (cloud.appearance) setAppearance({ ...DEFAULT_APPEARANCE, ...(cloud.appearance as unknown as Partial<AppearanceSettings>) });
        if (Array.isArray(cloud.myCricketTeam)) setMyCricketTeam(cloud.myCricketTeam as SavedCricketPick[]);
        if (Array.isArray(cloud.myFootballTeam)) setMyFootballTeam(cloud.myFootballTeam as SavedFootballPick[]);
        if (Array.isArray(cloud.favorites)) setFavorites(cloud.favorites);
        if (cloud.timeZone) setTimeZone(cloud.timeZone);
        if (cloud.physicsMode === "full" || cloud.physicsMode === "subtle" || cloud.physicsMode === "off") setPhysicsMode(cloud.physicsMode);
      } catch {}
    });
    return unsub;
  }, []);

  const syncCloud = useCallback(
    (patch: Record<string, unknown>) => {
      if (!cloudUser) return;
      saveCloudUserData(cloudUser.uid, { ...patch, updatedAt: new Date().toISOString() }).catch(() => {});
    },
    [cloudUser]
  );

  const handleCricketTeamChange = useCallback(
    (next: SavedCricketPick[]) => {
      setMyCricketTeam(next);
      try {
        window.localStorage.setItem("pp_my_cricket_xi", JSON.stringify(next));
      } catch {}
      syncCloud({ myCricketTeam: next });
    },
    [syncCloud]
  );

  const handleFootballTeamChange = useCallback(
    (next: SavedFootballPick[]) => {
      setMyFootballTeam(next);
      try {
        window.localStorage.setItem("pp_my_football_xi", JSON.stringify(next));
      } catch {}
      syncCloud({ myFootballTeam: next });
    },
    [syncCloud]
  );

  const handleSaveIdentity = useCallback((email: string, nickname: string) => {
    setUserProfile((prev) => {
      const next: UserProfile = {
        onboarded: true,
        countryCode: prev?.countryCode || detectedCountry.countryCode,
        countryName: prev?.countryName || detectedCountry.countryName,
        favSport: prev?.favSport || "all",
        favNationalTeam: prev?.favNationalCricket || prev?.favNationalTeam || detectedCountry.defaultNationalTeam,
        favNationalCricket: prev?.favNationalCricket || prev?.favNationalTeam || detectedCountry.defaultNationalTeam,
        favNationalFootball: prev?.favNationalFootball || detectedCountry.defaultFootballTeam,
        favClubs: prev?.favClubs ?? [],
        email: email || undefined,
        displayName: nickname || (email ? email.split("@")[0] : undefined),
        updatedAt: new Date().toISOString(),
      };
      try {
        window.localStorage.setItem("pp_profile", JSON.stringify(next));
      } catch {}
      syncCloud({ profile: next });
      return next;
    });
  }, [detectedCountry, syncCloud]);

  const handleOpenReactions = useCallback(() => {
    setHighlightReactions(true);
    document.getElementById("reactions")?.scrollIntoView({ behavior: "smooth", block: "center" });
    setTimeout(() => setHighlightReactions(false), 2600);
  }, []);

  const handleSaveProfile = useCallback((profile: UserProfile) => {
    setUserProfile(profile);
    setOnboardingOpen(false);
    setSportFilter(profile.favSport);
    saveUserPrefs({ sportFilter: profile.favSport });
    try {
      window.localStorage.setItem("pp_profile", JSON.stringify(profile));
    } catch {}
    if (cookieConsent === null) {
      setCookieBannerOpen(true);
    }
  }, [cookieConsent]);

  const handleChooseCookies = useCallback((choice: Exclude<CookieConsent, null>) => {
    setCookieConsent(choice);
    setCookieConsentState(choice);
    setCookieBannerOpen(false);
    if (choice === "accepted") {
      saveUserPrefs({
        sportFilter,
        genderFilter,
        archiveViewMode,
        timeZone,
        physicsMode,
      });
    }
  }, [sportFilter, genderFilter, archiveViewMode, timeZone, physicsMode]);

  const handleSportFilter = useCallback((next: SportFilter) => {
    setSportFilter(next);
    saveUserPrefs({ sportFilter: next });
  }, []);

  const handleGenderFilter = useCallback((next: GenderFilter) => {
    setGenderFilter(next);
    saveUserPrefs({ genderFilter: next });
  }, []);

  const handleArchiveViewMode = useCallback((next: ArchiveViewMode) => {
    setArchiveViewMode(next);
    saveUserPrefs({ archiveViewMode: next });
  }, []);

  const handleTimeZone = useCallback((next: string) => {
    setTimeZone(next);
    saveUserPrefs({ timeZone: next });
  }, []);

  // Sync live ESPN Football scoreboards & standings (hydrate immediately from perf cache when accepted)
  const syncLiveEspn = useCallback(async (background = false) => {
    const cachedScores = getCachedData<{ matches?: Match[]; standings?: LeagueStandings[] }>("scores:LIVE");
    if (cachedScores && cachedScores.matches && cachedScores.matches.length > 0 && !background) {
      setEspnSyncedCount(cachedScores.matches.length);
      setMatches((prev) => {
        const kept = prev.filter((m) => m.source !== "espn-live");
        return [...kept, ...cachedScores.matches!];
      });
      if (cachedScores.standings && cachedScores.standings.length > 0) {
        setStandings((prev) => {
          const liveIds = new Set(cachedScores.standings!.map((s) => s.leagueId));
          const kept = prev.filter((s) => !liveIds.has(s.leagueId));
          return [...kept, ...cachedScores.standings!];
        });
      }
    } else {
      setIsRefreshing(true);
    }

    try {
      const [espnRes, cricLiveRes] = await Promise.allSettled([
        fetch("/api/scores"),
        fetch("/api/cricket/live"),
      ]);

      if (espnRes.status === "fulfilled" && espnRes.value.ok) {
        const data = (await espnRes.value.json()) as {
          ok?: boolean;
          matches?: Match[];
          standings?: LeagueStandings[];
        };
        if (data.ok && data.matches && data.matches.length > 0) {
          setEspnSyncedCount(data.matches.length);
          setCachedData("scores:LIVE", { matches: data.matches, standings: data.standings ?? [] }, 3 * 60 * 1000);
          setMatches((prev) => {
            const kept = prev.filter((m) => m.source !== "espn-live");
            return [...kept, ...data.matches!];
          });
        }
        if (data.standings && data.standings.length > 0) {
          setStandings((prev) => {
            const liveIds = new Set(data.standings!.map((s) => s.leagueId));
            const kept = prev.filter((s) => !liveIds.has(s.leagueId));
            return [...kept, ...data.standings!];
          });
        }
      }

      if (cricLiveRes.status === "fulfilled" && cricLiveRes.value.ok) {
        const cricData = (await cricLiveRes.value.json()) as {
          ok?: boolean;
          configured?: boolean;
          matches?: Match[];
        };
        setLiveCricketConfigured(Boolean(cricData.configured));
        if (cricData.ok && cricData.matches && cricData.matches.length > 0) {
          setMatches((prev) => {
            const kept = prev.filter((m) => m.source !== "cricketdata-live");
            return [...cricData.matches!, ...kept];
          });
        }
      }
    } catch {
      // Gracefully continue with real cached / Cricsheet data
    } finally {
      setIsRefreshing(false);
    }
  }, []);

  useEffect(() => {
    syncLiveEspn(false);
    const id = setInterval(() => {
      if (!document.hidden) syncLiveEspn(true);
    }, 90000);
    return () => clearInterval(id);
  }, [syncLiveEspn]);

  const toggleFavorite = (id: string) => {
    setFavorites((prev) => {
      const next = prev.includes(id) ? prev.filter((x) => x !== id) : [...prev, id];
      try {
        window.localStorage.setItem("pulsepitch_favs", JSON.stringify(next));
      } catch {}
      return next;
    });
  };

  const filteredMatches = useMemo(() => {
    const favNatCricket = userProfile?.favNationalCricket || userProfile?.favNationalTeam || detectedCountry.defaultNationalTeam;
    const favNatFootball = userProfile?.favNationalFootball || detectedCountry.defaultFootballTeam;
    const favClubs = userProfile?.favClubs ?? [];
    const list = matches.filter((m) => {
      if (sportFilter === "cricket" && m.sport !== "cricket") return false;
      if (sportFilter === "football" && m.sport !== "football") return false;
      if (sportFilter === "favorites" && !favorites.includes(m.id)) return false;

      if (genderFilter !== "all") {
        const g =
          m.gender ||
          (`${m.leagueName} ${m.title} ${m.teamA.name} ${m.teamB.name}`.toLowerCase().includes("women") || m.leagueId === "wpl"
            ? "women"
            : "men");
        if (g !== genderFilter) return false;
      }

      if (leagueFilter !== "ALL") {
        const chip = leagueFilter.toUpperCase();
        const matchLeague =
          m.leagueId.toUpperCase() === chip ||
          m.leagueShort.toUpperCase() === chip ||
          (chip === "100" && m.leagueId === "hundred") ||
          (chip === "EPL" && m.leagueId === "epl") ||
          (chip === "LALIGA" && m.leagueId === "laliga") ||
          (chip === "SERIE A" && m.leagueId === "seriea") ||
          (chip === "BUNDES" && m.leagueId === "bundesliga") ||
          (chip === "LIGUE 1" && m.leagueId === "ligue1") ||
          (chip === "FA CUP" && m.leagueId === "facup") ||
          (chip === "EREDIV" && m.leagueId === "ned") ||
          (chip === "SAUDI" && m.leagueId === "ksa") ||
          (chip === "BRAZIL" && m.leagueId === "bra");
        if (!matchLeague) return false;
      }

      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const hay = `${m.title} ${m.teamA.name} ${m.teamB.name} ${m.leagueName} ${m.meta.venue} ${m.meta.city}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });

    const rankMatch = (m: Match): number => {
      const isRealLive = m.status === "LIVE" && (m.source === "espn-live" || m.source === "cricketdata-live");
      const sportFavNat = m.sport === "cricket" ? favNatCricket : favNatFootball;
      const isFavTeam =
        matchMatchesFavorite(m, sportFavNat) || favClubs.some((c) => matchMatchesFavorite(m, c));
      if (isRealLive && isFavTeam) return 0;
      if (isRealLive) return 1;
      if (m.source !== "archive-demo" && isFavTeam) return 2;
      if (m.source === "cricketdata-live" || m.source === "espn-live") return 3;
      return 4;
    };

    return list.sort((a, b) => rankMatch(a) - rankMatch(b));
  }, [matches, sportFilter, genderFilter, leagueFilter, searchQuery, favorites, userProfile, detectedCountry.defaultNationalTeam, detectedCountry.defaultFootballTeam]);

  const activeMatch = useMemo(
    () => matches.find((m) => m.id === selectedId) || filteredMatches[0] || matches[0],
    [matches, selectedId, filteredMatches]
  );

  // Sync browser tab title with live active match score
  useEffect(() => {
    if (activeMatch) {
      document.title = `${activeMatch.bubbleTicker} | PulsePitch Live`;
    }
  }, [activeMatch]);

  // Auto-hydrate real ESPN Soccer lineups, 28-metric boxscore stats, attendance, news & minute-by-minute commentary when selecting any ESPN match
  useEffect(() => {
    if (!activeMatch || activeMatch.source !== "espn-live" || !activeMatch.espnLeagueSlug || !activeMatch.espnEventId) return;
    if (activeMatch.football && activeMatch.football.stats.length > 0) return;

    type SummaryPayload = { ok?: boolean; hasData?: boolean; football?: Match["football"]; commentary?: Match["commentary"]; news?: string[]; attendance?: string };
    const cacheKey = `summary:${activeMatch.espnLeagueSlug}:${activeMatch.espnEventId}`;
    const applySummary = (data: SummaryPayload) => {
      if (!data.ok || !data.hasData) return;
      setMatches((prev) =>
        prev.map((m) =>
          m.id === activeMatch.id
            ? {
                ...m,
                football: data.football ?? m.football,
                commentary: data.commentary && data.commentary.length > 0 ? data.commentary : m.commentary,
                news: data.news && data.news.length > 0 ? data.news : m.news,
                meta: { ...m.meta, attendance: data.attendance ?? m.meta.attendance },
                subScoreB: data.football ? `xG* ${data.football.xgA.toFixed(2)} - ${data.football.xgB.toFixed(2)}` : m.subScoreB,
              }
            : m
        )
      );
    };

    const cached = getCachedData<SummaryPayload>(cacheKey);
    if (cached) {
      applySummary(cached);
      return;
    }

    let cancelled = false;
    fetch(`/api/summary?league=${encodeURIComponent(activeMatch.espnLeagueSlug)}&event=${encodeURIComponent(activeMatch.espnEventId)}`)
      .then((r) => r.json())
      .then((data: SummaryPayload) => {
        if (cancelled || !data.ok || !data.hasData) return;
        setCachedData(cacheKey, data, 5 * 60 * 1000);
        applySummary(data);
      })
      .catch(() => {});
    return () => {
      cancelled = true;
    };
  }, [activeMatch?.id, activeMatch?.source]); // eslint-disable-line react-hooks/exhaustive-deps

  const liveCount = useMemo(
    () =>
      matches.filter(
        (m) => m.status === "LIVE" && (m.source === "espn-live" || m.source === "cricketdata-live")
      ).length,
    [matches]
  );

  const handleCyclePhysics = () => {
    setPhysicsMode((p) => {
      const next = p === "full" ? "subtle" : p === "subtle" ? "off" : "full";
      saveUserPrefs({ physicsMode: next });
      return next;
    });
  };

  const handleOpenSeriesInArchive = useCallback((seriesName: string) => {
    setArchiveViewMode("series");
    saveUserPrefs({ archiveViewMode: "series" });
    setArchiveExternalQuery(seriesName.replace(/\b20\d\d\b/g, "").trim());
    document.getElementById("archive")?.scrollIntoView({ behavior: "smooth" });
  }, []);

  const handleAskAi = (prompt: string) => {
    setExternalAiPrompt(prompt);
    setAiOpen(true);
  };

  const selectMatch = useCallback((id: string) => {
    setSelectedId((curr) => {
      if (curr !== id) {
        setMatchHistory((h) => [...h.slice(-14), curr]);
      }
      return id;
    });
  }, []);

  const handleBack = useCallback(() => {
    if (minimized) {
      setMinimized(false);
      return;
    }
    if (aiOpen) {
      setAiOpen(false);
      return;
    }
    if (dossierTarget) {
      setDossierTarget(null);
      return;
    }
    if (myTeamOpen) {
      setMyTeamOpen(false);
      return;
    }
    if (authOpen) {
      setAuthOpen(false);
      return;
    }
    if (profileOpen) {
      setProfileOpen(false);
      return;
    }
    if (selectedPlayer) {
      setSelectedPlayer(null);
      return;
    }
    if (alertsOpen) {
      setAlertsOpen(false);
      return;
    }
    if (matchHistory.length > 0) {
      const prevId = matchHistory[matchHistory.length - 1];
      setMatchHistory((h) => h.slice(0, -1));
      setSelectedId(prevId);
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (window.scrollY > 180) {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return;
    }
    if (window.history.length > 1) {
      window.history.back();
    }
  }, [minimized, aiOpen, selectedPlayer, alertsOpen, matchHistory, dossierTarget, myTeamOpen, authOpen, profileOpen]);

  const handleLoadArchiveMatch = useCallback((match: Match) => {
    setMatches((prev) => {
      const exists = prev.some((m) => m.id === match.id);
      return exists ? prev.map((m) => (m.id === match.id ? match : m)) : [match, ...prev];
    });
    selectMatch(match.id);
  }, [selectMatch]);

  const handleSelectPlayer = (name: string, team: string, role?: string) => {
    const clean = name.replace(/\s*(\(c\)|\(wk\)|\*)/gi, "").trim();
    if (activeMatch.sport === "cricket") {
      setDossierTarget({ sport: "cricket", playerId: clean, playerName: clean, fallbackTeams: [team] });
      return;
    }
    const star = FOOTBALL_STARS.find((f) => f.name.toLowerCase().includes(clean.toLowerCase()) || clean.toLowerCase().includes(f.name.split(" ").slice(-1)[0].toLowerCase()));
    if (star) {
      setDossierTarget({ sport: "football", player: star });
      return;
    }
    setSelectedPlayer(getPlayerProfile(name, team, activeMatch.sport, role));
  };

  return (
    <div className="relative min-h-screen overflow-x-clip">
      <AmbientCanvas sport={activeMatch.sport} physicsMode={physicsMode} />

      <Header
        sportFilter={sportFilter}
        onSportFilter={handleSportFilter}
        genderFilter={genderFilter}
        onGenderFilter={handleGenderFilter}
        leagueFilter={leagueFilter}
        onLeagueFilter={setLeagueFilter}
        searchQuery={searchQuery}
        onSearchQuery={setSearchQuery}
        liveCount={liveCount}
        timeZone={timeZone}
        onTimeZone={handleTimeZone}
        physicsMode={physicsMode}
        onCyclePhysics={handleCyclePhysics}
        onOpenAlerts={() => setAlertsOpen(true)}
        alertsEnabled={alerts.enabled}
        onMinimizeToBubble={() => setMinimized(true)}
        onRefreshLive={() => syncLiveEspn(true)}
        isRefreshing={isRefreshing}
        favoritesCount={favorites.length}
        espnSyncedCount={espnSyncedCount}
        onBack={handleBack}
        canGoBack={matchHistory.length > 0 || aiOpen || minimized || Boolean(selectedPlayer) || alertsOpen || profileOpen || myTeamOpen || authOpen || Boolean(dossierTarget)}
        onOpenProfile={() => setProfileOpen(true)}
        onOpenMyTeam={handleOpenMyTeamGuarded}
        profileLabel={userProfile?.displayName || cloudUser?.displayName || localAccount?.displayName || (userProfile?.favNationalCricket || detectedCountry.defaultNationalTeam)}
      />

      {/* Live Toast Alert */}
      <AnimatePresence>
        {toast && (
          <motion.div
            initial={{ opacity: 0, y: -24, scale: 0.92 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -16, scale: 0.92 }}
            className="liquid-glass fixed left-1/2 top-32 z-[75] -translate-x-1/2 rounded-full border border-emerald-400/50 px-4 py-2 text-xs shadow-2xl"
          >
            <span className="font-mono font-bold text-emerald-300">{toast.title}:</span>{" "}
            <span className="text-white">{toast.body}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Main Content Flow */}
      <main className="mx-auto max-w-[1440px] space-y-5 px-4 pb-32 pt-4 sm:px-6">
        {/* Honest Live vs Archive Mode Banner (Issue #1 & #3: unambiguous separation) */}
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-2xl border border-white/10 bg-slate-950/55 px-3.5 py-2 text-xs text-slate-300">
          <div className="flex flex-wrap items-center gap-2">
            <Radio className={liveCount > 0 ? "h-3.5 w-3.5 animate-pulse text-red-400" : "h-3.5 w-3.5 text-slate-500"} />
            {liveCount > 0 ? (
              <span>
                <strong className="text-red-300">{liveCount} live {liveCount === 1 ? "match" : "matches"}</strong> in progress
              </span>
            ) : (
              <span>
                <strong className="text-white">No live matches right now</strong>
              </span>
            )}
            <span className="text-slate-600">•</span>
            <span
              className={`rounded-full border px-2 py-0.5 font-mono text-[10px] font-bold uppercase ${
                activeMatch.status === "LIVE"
                  ? "border-red-400/40 bg-red-500/15 text-red-200"
                  : activeMatch.status === "UPCOMING"
                    ? "border-cyan-400/40 bg-cyan-500/15 text-cyan-200"
                    : "border-white/15 bg-white/[0.06] text-slate-200"
              }`}
            >
              Viewing: {activeMatch.status === "LIVE" ? "Live Match" : activeMatch.status === "UPCOMING" ? "Upcoming Fixture" : "Completed Archive"}
            </span>
          </div>
          <div className="flex flex-wrap items-center gap-2 font-mono text-[10px]">
            <button
              onClick={() => setOnboardingOpen(true)}
              className="rounded-full border border-emerald-400/30 bg-emerald-500/10 px-2.5 py-0.5 text-emerald-200 transition hover:bg-emerald-500/20"
            >
              ★ {userProfile?.favNationalTeam || detectedCountry.defaultNationalTeam}
              {userProfile?.email ? ` • ${userProfile.email}` : ""}
            </button>
            {liveCricketConfigured === false && (
              <span className="rounded-full border border-amber-400/30 bg-amber-500/10 px-2.5 py-0.5 text-amber-200">
                Cricket live API: add CRICKET_API_KEY
              </span>
            )}
          </div>
        </div>

        {/* Horizontal Multi-Match Quick Switcher Ribbon */}
        <GravitySection depth={0.45} physicsMode={physicsMode}>
          <MatchRibbon
            matches={filteredMatches}
            selectedId={activeMatch.id}
            onSelect={selectMatch}
            favorites={favorites}
            timeZone={timeZone}
            viewMode={archiveViewMode}
            onViewModeChange={handleArchiveViewMode}
          />
        </GravitySection>

        {/* 1) TOP HERO SCOREBOARD (Both Teams + Google Sports-style Metadata) */}
        <GravitySection depth={0.65} physicsMode={physicsMode}>
          <HeroScoreboard
            match={activeMatch}
            isFavorite={favorites.includes(activeMatch.id)}
            onToggleFavorite={toggleFavorite}
            timeZone={timeZone}
            onAskAi={handleAskAi}
            onOpenSeries={handleOpenSeriesInArchive}
            onOpenReactions={handleOpenReactions}
          />

          {/* Directly Underneath Scoreboard: Quick Live Commentary Jump Strip */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-2.5">
            <a
              href="#commentary"
              className="liquid-glass-subtle flex min-w-0 flex-1 items-center gap-2.5 rounded-2xl px-3.5 py-2 text-xs text-slate-200 transition hover:border-emerald-400/40"
            >
              <MessageSquareText className="h-4 w-4 shrink-0 text-emerald-400" />
              <span className="shrink-0 font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                Commentary • {activeMatch.commentary[0]?.stamp ?? "LIVE"}
              </span>
              <span className="truncate text-slate-300">
                {activeMatch.commentary[0]?.text ?? "Live ball-by-ball / minute-by-minute updates ready."}
              </span>
              <ArrowDown className="ml-auto h-3.5 w-3.5 shrink-0 text-slate-400" />
            </a>
          </div>
        </GravitySection>

        {/* 2) UNDER SCOREBOARD: Full-Width Scorecard / Tactical Lineups */}
        <GravitySection depth={0.9} physicsMode={physicsMode}>
          {activeMatch.sport === "cricket" ? (
            <CricketScorecard match={activeMatch} onSelectPlayer={handleSelectPlayer} />
          ) : (
            <FootballLineups match={activeMatch} onSelectPlayer={handleSelectPlayer} />
          )}
        </GravitySection>

        {/* 3) COMMENTARY (3/4 Left) + LIVE REACTIONS WITH FLYING EMOJIS (1/4 Right) */}
        <GravitySection depth={1.15} physicsMode={physicsMode}>
          <CommentaryFeed
            match={activeMatch}
            nickname={userProfile?.displayName || (userProfile?.email ? userProfile.email.split("@")[0] : undefined)}
            highlightReactions={highlightReactions}
          />
        </GravitySection>

        {/* 3) SCROLL DOWN: Interactive Analytics Graphs */}
        <GravitySection depth={1.1} physicsMode={physicsMode}>
          <AnalyticsPanel match={activeMatch} />
        </GravitySection>

        {/* 4) Commercial Extras: Standings (NRR/GD), Fixtures, Match Info, Broadcast & News */}
        <GravitySection depth={0.85} physicsMode={physicsMode}>
          <StandingsPanel
            match={activeMatch}
            allStandings={standings}
            allMatches={matches}
            onSelectMatch={(id) => {
              selectMatch(id);
              window.scrollTo({ top: 0, behavior: "smooth" });
            }}
            timeZone={timeZone}
          />
        </GravitySection>

        {/* 5) Historical Match Archive Explorer (All Cricsheet History + ESPN Past Football Dates) */}
        <GravitySection depth={0.75} physicsMode={physicsMode}>
          <ArchiveExplorer
            onLoadMatch={handleLoadArchiveMatch}
            viewMode={archiveViewMode}
            onViewModeChange={handleArchiveViewMode}
            externalQuery={archiveExternalQuery}
            onClearExternalQuery={() => setArchiveExternalQuery(null)}
            perfCacheEnabled={cookieConsent === "accepted"}
          />
        </GravitySection>

        {/* Footer */}
        <footer className="flex flex-col items-center justify-between gap-2 border-t border-white/10 pt-5 text-xs text-slate-500 sm:flex-row">
          <div className="flex items-center gap-2">
            <Zap className="h-3.5 w-3.5 text-emerald-400" />
            <span>
              <strong className="text-slate-300">PulsePitch Live</strong> • V1.0.02 • Cricket & Football Global Hub
            </span>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3 text-[11px]">
            <span>Football: 16-League Live ESPN API</span>
            <span>•</span>
            <span>Cricket Archive: {cricsheetStats.totalIndexedFiles.toLocaleString()} Cricsheet indexed</span>
            <span>•</span>
            <button
              onClick={() => setCookieBannerOpen(true)}
              className="inline-flex items-center gap-1 rounded-full border border-white/12 bg-white/[0.04] px-2.5 py-0.5 text-[11px] text-slate-300 transition hover:border-emerald-400/40 hover:text-emerald-200"
            >
              <Cookie className="h-3 w-3 text-emerald-400" />
              Cookie Preferences{cookieConsent === "accepted" ? " (Fast Cache)" : ""}
            </button>
          </div>
        </footer>
      </main>

      {/* Draggable Glowing Floating Capsule Bubble + Background Mode + Real PiP Popout */}
      <FloatingBubble
        match={activeMatch}
        allMatches={matches}
        minimized={minimized}
        onRestore={() => setMinimized(false)}
        onSelectMatch={selectMatch}
        onOpenAi={() => setAiOpen(true)}
        recentFlash={toast?.title ?? null}
      />

      {/* Bottom-Right Glowing Gemini AI Chat Widget */}
      <AiChatWidget
        match={activeMatch}
        open={aiOpen}
        onToggleOpen={setAiOpen}
        externalPrompt={externalAiPrompt}
        onClearExternalPrompt={() => setExternalAiPrompt(null)}
        hidden={minimized}
      />

      {/* Player Career Modal */}
      <PlayerModal profile={selectedPlayer} onClose={() => setSelectedPlayer(null)} />

      {/* Live Alerts Settings Modal */}
      <AlertsModal open={alertsOpen} settings={alerts} onChange={setAlerts} onClose={() => setAlertsOpen(false)} />

      {/* Performance Cookie Consent Banner */}
      <CookieBanner
        open={cookieBannerOpen && !onboardingOpen}
        currentConsent={cookieConsent}
        onChoose={handleChooseCookies}
        onClose={() => setCookieBannerOpen(false)}
      />

      {/* First-Visit Onboarding: IP Default Team, Favorite Sport/Clubs & Optional Gmail */}
      <OnboardingModal
        open={onboardingOpen}
        detectedCountry={detectedCountry}
        initialProfile={userProfile}
        onSave={handleSaveProfile}
        onClose={() => setOnboardingOpen(false)}
      />

      {/* Profile & Appearance Settings: Gmail, Nickname, Glass Mode, Opacity, Font, Gravity, Language, Timezone */}
      <ProfileSettingsModal
        open={profileOpen}
        onClose={() => setProfileOpen(false)}
        email={cloudUser?.email || localAccount?.email || userProfile?.email || ""}
        nickname={userProfile?.displayName ?? localAccount?.displayName ?? ""}
        onSaveIdentity={handleSaveIdentity}
        timeZone={timeZone}
        detectedTimeZone={detectedCountry.timeZone}
        onTimeZoneChange={handleTimeZone}
        physicsMode={physicsMode}
        onPhysicsModeChange={handlePhysicsModeChange}
        appearance={appearance}
        onAppearanceChange={setAppearance}
        onOpenTeamsModal={() => setOnboardingOpen(true)}
        onOpenMyTeam={handleOpenMyTeamGuarded}
        onOpenAuth={() => {
          setAuthReason(null);
          setAuthOpen(true);
        }}
        myTeamCount={`Cricket ${myCricketTeam.length}/11 • Football ${myFootballTeam.length}/11`}
        cloudUserEmail={cloudUser?.email || localAccount?.email}
      />

      {/* Account Login (Google / Apple / Microsoft / Email+Password + mandatory gate for My Team) */}
      <AuthModal
        open={authOpen}
        onClose={() => {
          setAuthOpen(false);
          setPendingOpenMyTeam(false);
          setAuthReason(null);
        }}
        user={cloudUser}
        localAccount={localAccount}
        reason={authReason}
        onAuthChange={setCloudUser}
        onLocalSignIn={handleLocalSignIn}
        onLocalSignOut={handleLocalSignOut}
      />

      {/* My Team Dream XI Builder (Separate Cricket XI & Football XI) */}
      <MyTeamModal
        open={myTeamOpen}
        onClose={() => setMyTeamOpen(false)}
        cricketTeam={myCricketTeam}
        footballTeam={myFootballTeam}
        onCricketTeamChange={handleCricketTeamChange}
        onFootballTeamChange={handleFootballTeamChange}
        onOpenDossier={(t) => setDossierTarget(t)}
      />

      {/* Whole-Page Player Deep-Dive: 1/4 3D Crossed-Arms Hologram + Jersey Switcher | 3/4 Monthly/Yearly/Career Stats */}
      <PlayerDossierModal target={dossierTarget} onClose={() => setDossierTarget(null)} />
    </div>
  );
}
