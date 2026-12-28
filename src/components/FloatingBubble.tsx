"use client";

import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useAnimationControls } from "framer-motion";
import {
  ChevronDown,
  ExternalLink,
  Maximize2,
  MessageSquare,
  Music,
  Newspaper,
  Radio,
  X,
} from "lucide-react";
import type { Match } from "@/types/sports";
import { BUBBLE_POP_SPRING, BUBBLE_SPRING } from "@/lib/physics";
import { cn } from "@/lib/format";

interface FloatingBubbleProps {
  match: Match;
  allMatches: Match[];
  minimized: boolean;
  onRestore: () => void;
  onSelectMatch: (id: string) => void;
  onOpenAi: () => void;
  recentFlash?: string | null;
}

declare global {
  interface Window {
    documentPictureInPicture?: {
      requestWindow: (opts?: { width?: number; height?: number }) => Promise<Window>;
    };
  }
}

export function FloatingBubble({
  match,
  allMatches,
  minimized,
  onRestore,
  onSelectMatch,
  onOpenAi,
  recentFlash,
}: FloatingBubbleProps) {
  const [expanded, setExpanded] = useState(false);
  const [pos, setPos] = useState<{ x: number; y: number }>({ x: 0, y: 0 });
  const [pipNote, setPipNote] = useState<string | null>(null);
  const [pipActive, setPipActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const pipWindowRef = useRef<Window | null>(null);
  const bubbleControls = useAnimationControls();
  const dragMovedRef = useRef(false);

  // Trigger playful elastic squish bounce on bubble
  const triggerBounce = (intensity: "open" | "close" | "flash") => {
    if (intensity === "open") {
      bubbleControls.start({
        scale: [1, 1.16, 0.92, 1.05, 1],
        transition: { duration: 0.48, times: [0, 0.25, 0.55, 0.8, 1], ease: "easeOut" },
      });
    } else if (intensity === "close") {
      bubbleControls.start({
        scale: [1, 0.84, 1.12, 0.96, 1],
        transition: { duration: 0.45, times: [0, 0.22, 0.52, 0.78, 1], ease: "easeOut" },
      });
    } else {
      bubbleControls.start({
        scale: [1, 1.14, 0.95, 1.04, 1],
        transition: { duration: 0.55 },
      });
    }
  };

  // Bounce bubble on major match events (wicket / goal)
  useEffect(() => {
    if (recentFlash) triggerBounce("flash");
  }, [recentFlash]);

  // Collapse expanded card when touching/clicking ANY other area of the screen
  useEffect(() => {
    if (!expanded) return;
    const handleOutside = (e: PointerEvent) => {
      if (containerRef.current && !containerRef.current.contains(e.target as Node)) {
        setExpanded(false);
        triggerBounce("close");
      }
    };
    window.addEventListener("pointerdown", handleOutside);
    return () => window.removeEventListener("pointerdown", handleOutside);
  }, [expanded]);

  // Keep real Document Picture-in-Picture window synced if open
  useEffect(() => {
    const win = pipWindowRef.current;
    if (!win || win.closed) return;
    const scoreEl = win.document.getElementById("pip-score");
    const subEl = win.document.getElementById("pip-sub");
    const badgeEl = win.document.getElementById("pip-status");
    if (scoreEl) scoreEl.textContent = match.bubbleTicker;
    if (subEl) subEl.textContent = match.bubbleDetail;
    if (badgeEl) badgeEl.textContent = match.status;
  }, [match]);

  const handleToggleExpand = () => {
    if (dragMovedRef.current) {
      dragMovedRef.current = false;
      return;
    }
    setExpanded((prev) => {
      const next = !prev;
      triggerBounce(next ? "open" : "close");
      return next;
    });
  };

  const launchRealPip = async () => {
    setPipNote(null);
    if (!window.documentPictureInPicture) {
      setPipNote("Your browser doesn't support always-on-top Document PiP. Try Chrome/Edge desktop, or use the minimized floating capsule mode right here!");
      return;
    }
    try {
      const pipWin = await window.documentPictureInPicture.requestWindow({ width: 310, height: 112 });
      pipWindowRef.current = pipWin;
      setPipActive(true);
      pipWin.document.head.innerHTML = `
        <title>PulsePitch Live Bubble</title>
        <style>
          * { box-sizing: border-box; margin: 0; padding: 0; font-family: system-ui, -apple-system, sans-serif; }
          body {
            background: #050914;
            color: #f8fafc;
            display: flex;
            align-items: center;
            justify-content: center;
            height: 100vh;
            padding: 10px;
            overflow: hidden;
          }
          .capsule {
            width: 100%;
            padding: 12px 16px;
            border-radius: 22px;
            background: linear-gradient(145deg, rgba(16,185,129,0.18), rgba(11,17,32,0.95));
            border: 1.5px solid #10b981;
            box-shadow: 0 0 24px rgba(16,185,129,0.45);
          }
          .row { display: flex; justify-content: space-between; align-items: center; gap: 8px; }
          #pip-status {
            font-size: 10px; font-weight: 700; color: #fca5a5;
            background: rgba(239,68,68,0.2); border: 1px solid rgba(239,68,68,0.4);
            padding: 2px 7px; border-radius: 999px; letter-spacing: 0.08em;
          }
          #pip-score { font-size: 15px; font-weight: 800; margin-top: 6px; font-variant-numeric: tabular-nums; }
          #pip-sub { font-size: 11px; color: #94a3b8; margin-top: 3px; white-space: nowrap; overflow: hidden; text-overflow: ellipsis; }
        </style>
      `;
      pipWin.document.body.innerHTML = `
        <div class="capsule">
          <div class="row">
            <strong style="font-size:11px;color:#6ee7b7;letter-spacing:0.06em;">PULSEPITCH LIVE</strong>
            <span id="pip-status">${match.status}</span>
          </div>
          <div id="pip-score">${match.bubbleTicker}</div>
          <div id="pip-sub">${match.bubbleDetail}</div>
        </div>
      `;
      pipWin.addEventListener("pagehide", () => {
        pipWindowRef.current = null;
        setPipActive(false);
      });
    } catch {
      setPipNote("Popup window blocked by browser permissions. Allow PiP or keep using the floating capsule.");
    }
  };

  const liveOthers = allMatches.filter((m) => m.id !== match.id && m.status === "LIVE").slice(0, 3);

  return (
    <>
      {/* Simulated "App Closed / Background Multi-Tasking" Backdrop when minimized */}
      <AnimatePresence>
        {minimized && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.28 }}
            className="fixed inset-0 z-50 flex flex-col items-center justify-between bg-[radial-gradient(circle_at_25%_20%,rgba(16,185,129,0.14),transparent_40%),radial-gradient(circle_at_80%_75%,rgba(139,92,246,0.16),transparent_45%),linear-gradient(180deg,#081020_0%,#03060f_100%)] p-6 backdrop-blur-xl"
          >
            <div className="w-full max-w-4xl pt-2 text-center">
              <div className="inline-flex items-center gap-2 rounded-full border border-emerald-400/35 bg-emerald-500/12 px-3.5 py-1 font-mono text-[11px] font-semibold text-emerald-200">
                <Radio className="h-3 w-3 animate-pulse text-red-400" />
                Background Bubble Mode Active — Simulated Other Apps Screen
              </div>
              <p className="mt-2 text-xs text-slate-400">
                Tap the glowing capsule below to bounce-expand live score info • Tap any empty space to collapse it • Drag it anywhere!
              </p>
            </div>

            {/* Simulated phone/desktop workspace icons */}
            <div className="grid w-full max-w-lg grid-cols-3 gap-4 opacity-55">
              {[
                { name: "Messages", icon: MessageSquare, color: "from-emerald-500/40 to-teal-500/30" },
                { name: "Music", icon: Music, color: "from-rose-500/40 to-purple-500/30" },
                { name: "Headlines", icon: Newspaper, color: "from-sky-500/40 to-indigo-500/30" },
              ].map((app) => {
                const Icon = app.icon;
                return (
                  <div
                    key={app.name}
                    className="flex flex-col items-center gap-2 rounded-3xl border border-white/10 bg-white/[0.04] p-5"
                  >
                    <div className={cn("flex h-12 w-12 items-center justify-center rounded-2xl bg-gradient-to-br", app.color)}>
                      <Icon className="h-6 w-6 text-white" />
                    </div>
                    <span className="text-xs font-medium text-slate-300">{app.name}</span>
                  </div>
                );
              })}
            </div>

            <div className="flex flex-wrap items-center justify-center gap-3 pb-4">
              <button
                onClick={launchRealPip}
                className="inline-flex items-center gap-2 rounded-full border border-cyan-400/45 bg-cyan-500/15 px-4 py-2 text-xs font-semibold text-cyan-200 transition hover:bg-cyan-500/25"
              >
                <ExternalLink className="h-3.5 w-3.5" />
                {pipActive ? "PiP Active Over OS Apps" : "Pop Out Over Real Apps (PiP)"}
              </button>
              <button
                onClick={onRestore}
                className="inline-flex items-center gap-2 rounded-full bg-gradient-to-r from-emerald-400 to-cyan-400 px-5 py-2 text-xs font-bold text-[#050914] shadow-lg transition hover:brightness-110"
              >
                <Maximize2 className="h-3.5 w-3.5" />
                Return to PulsePitch Live
              </button>
            </div>
            {pipNote && (
              <p className="max-w-lg pb-2 text-center text-[11px] text-amber-300">{pipNote}</p>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {/* Draggable Floating Glowing Capsule Bubble + Bouncy Underneath Expand Card */}
      <div
        ref={containerRef}
        className={cn(
          "fixed z-[60] flex flex-col items-center",
          minimized
            ? "left-1/2 top-24 -translate-x-1/2"
            : "bottom-5 left-1/2 -translate-x-1/2 md:bottom-6"
        )}
      >
        <motion.div
          drag
          dragElastic={0.18}
          dragMomentum={false}
          onDragStart={() => {
            dragMovedRef.current = true;
          }}
          onDragEnd={(_, info) => {
            setPos((prev) => ({ x: prev.x + info.offset.x, y: prev.y + info.offset.y }));
          }}
          style={{ x: pos.x, y: pos.y }}
          className="relative flex flex-col items-center"
        >
          {/* Capsule Pill Button with Glowing Animated Edge */}
          <motion.button
            animate={bubbleControls}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.92 }}
            onClick={handleToggleExpand}
            aria-expanded={expanded}
            aria-label="Toggle live scoreboard capsule"
            className={cn(
              "prismatic-ring bubble-glow flex cursor-grab items-center gap-2.5 rounded-full bg-[#091122]/92 px-4 py-2 text-white backdrop-blur-xl active:cursor-grabbing",
              match.status === "LIVE" && "prismatic-ring-live"
            )}
          >
            <span
              className={cn(
                "h-2 w-2 rounded-full",
                match.status === "LIVE"
                  ? "bg-red-400 shadow-[0_0_10px_#ef4444] animate-pulse"
                  : "bg-emerald-400 shadow-[0_0_10px_#10b981]"
              )}
            />
            <span className="font-mono text-xs font-bold tracking-tight tabular text-white">
              {match.bubbleTicker}
            </span>
            <ChevronDown
              className={cn(
                "h-3.5 w-3.5 text-cyan-300 transition-transform duration-300",
                expanded && "rotate-180"
              )}
            />
          </motion.button>

          {/* Expanded Mini-Scoreboard Underneath (drops below in minimized mode, or smartly positioned when docked at bottom) */}
          <AnimatePresence>
            {expanded && (
              <motion.div
                initial={{ opacity: 0, y: minimized ? -12 : 12, scale: 0.86 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: minimized ? -10 : 10, scale: 0.82 }}
                transition={BUBBLE_POP_SPRING}
                className={cn(
                  "liquid-glass-modal absolute w-[296px] rounded-2xl p-3.5 ring-1 ring-emerald-400/35 sm:w-[320px]",
                  minimized ? "top-[calc(100%+12px)] origin-top" : "bottom-[calc(100%+12px)] origin-bottom"
                )}
              >
                <div className="flex items-start justify-between gap-2">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="font-mono text-[10px] font-bold uppercase tracking-wider text-emerald-300">
                        {match.leagueShort}
                      </span>
                      <span className="rounded-full bg-red-500/20 px-1.5 py-0.5 font-mono text-[9px] font-bold text-red-300">
                        {match.status}
                      </span>
                    </div>
                    <div className="mt-1 font-mono text-sm font-bold text-white tabular">
                      {match.sport === "cricket"
                        ? `${match.teamA.code} ${match.shortScoreA} ${match.subScoreA} vs ${match.teamB.code} ${match.shortScoreB}`
                        : `${match.teamA.code} ${match.shortScoreA} – ${match.shortScoreB} ${match.teamB.code}`}
                    </div>
                    <div className="mt-0.5 text-[11px] text-slate-300">{match.bubbleDetail}</div>
                  </div>
                  <button
                    onClick={() => {
                      setExpanded(false);
                      triggerBounce("close");
                    }}
                    aria-label="Collapse bubble scoreboard"
                    className="rounded-full p-1 text-slate-400 hover:bg-white/10 hover:text-white"
                  >
                    <X className="h-3.5 w-3.5" />
                  </button>
                </div>

                {/* Mini Win Probability Bar */}
                <div className="mt-2.5">
                  <div className="flex justify-between font-mono text-[10px] text-slate-400 tabular">
                    <span className="text-emerald-300">{match.teamA.code} {match.winProbA}%</span>
                    <span className="text-cyan-300">{match.teamB.code} {match.winProbB}%</span>
                  </div>
                  <div className="mt-1 flex h-1.5 overflow-hidden rounded-full bg-white/10">
                    <div className="bg-emerald-400" style={{ width: `${match.winProbA}%` }} />
                    <div className="ml-auto bg-cyan-400" style={{ width: `${match.winProbB}%` }} />
                  </div>
                </div>

                {/* Quick Live Switcher inside Bubble */}
                {liveOthers.length > 0 && (
                  <div className="mt-3 flex gap-1.5 overflow-x-auto no-scrollbar border-t border-white/10 pt-2.5">
                    {liveOthers.map((o) => (
                      <button
                        key={o.id}
                        onClick={() => onSelectMatch(o.id)}
                        className="shrink-0 rounded-full border border-white/10 bg-white/[0.05] px-2.5 py-1 font-mono text-[10px] text-slate-200 hover:border-cyan-400/40"
                      >
                        {o.teamA.code} {o.sport === "cricket" ? o.shortScoreA : `${o.shortScoreA}-${o.shortScoreB}`} {o.sport === "football" ? o.teamB.code : ""}
                      </button>
                    ))}
                  </div>
                )}

                {/* Quick Actions */}
                <div className="mt-3 flex items-center gap-2">
                  <button
                    onClick={() => {
                      setExpanded(false);
                      onRestore();
                    }}
                    className="flex-1 rounded-xl bg-gradient-to-r from-emerald-400 to-cyan-400 py-1.5 text-[11px] font-bold text-[#050914] transition hover:brightness-110"
                  >
                    Open Full Match
                  </button>
                  <button
                    onClick={() => {
                      setExpanded(false);
                      onOpenAi();
                    }}
                    className="rounded-xl border border-violet-400/40 bg-violet-500/18 px-3 py-1.5 text-[11px] font-semibold text-violet-200 hover:bg-violet-500/28"
                  >
                    Ask AI
                  </button>
                  <button
                    onClick={launchRealPip}
                    title="Float over real OS apps (Chrome/Edge PiP)"
                    className="rounded-xl border border-white/15 bg-white/5 p-1.5 text-cyan-300 hover:bg-white/10"
                  >
                    <ExternalLink className="h-3.5 w-3.5" />
                  </button>
                </div>
                {pipNote && !minimized && (
                  <p className="mt-2 text-[10px] leading-tight text-amber-300">{pipNote}</p>
                )}
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </>
  );
}
