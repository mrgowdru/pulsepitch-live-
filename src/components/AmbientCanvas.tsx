"use client";

import type { PhysicsMode, Sport } from "@/types/sports";

interface AmbientCanvasProps {
  sport: Sport;
  physicsMode: PhysicsMode;
}

/**
 * Zero-filter GPU-composited ambient backdrop:
 * Uses soft radial-gradient layers instead of expensive 140px CSS blur() filters
 * so Liquid Glass surfaces scroll smoothly at 60Hz / 90Hz / 120Hz / 144Hz.
 */
export function AmbientCanvas({ sport, physicsMode }: AmbientCanvasProps) {
  const animate = physicsMode !== "off";
  return (
    <div
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050914]"
      style={{ contain: "strict", transform: "translateZ(0)" }}
      aria-hidden="true"
    >
      {/* Subtle stadium pitch grid texture */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Soft Radial-Gradient Ambient Orbs (NO heavy CSS blur filter pass!) */}
      <div
        className={`absolute -left-40 -top-40 h-[720px] w-[720px] rounded-full transition-opacity duration-700 ${animate ? "orb-drift-a" : ""}`}
        style={{
          background:
            sport === "cricket"
              ? "radial-gradient(circle, rgba(16,185,129,0.22) 0%, rgba(16,185,129,0.06) 42%, transparent 72%)"
              : "radial-gradient(circle, rgba(14,165,233,0.24) 0%, rgba(14,165,233,0.06) 42%, transparent 72%)",
          willChange: animate ? "transform" : "auto",
        }}
      />
      <div
        className={`absolute -right-40 top-[14%] h-[680px] w-[680px] rounded-full transition-opacity duration-700 ${animate ? "orb-drift-b" : ""}`}
        style={{
          background:
            sport === "cricket"
              ? "radial-gradient(circle, rgba(6,182,212,0.18) 0%, rgba(6,182,212,0.05) 42%, transparent 72%)"
              : "radial-gradient(circle, rgba(99,102,241,0.22) 0%, rgba(99,102,241,0.06) 42%, transparent 72%)",
          willChange: animate ? "transform" : "auto",
        }}
      />
      <div
        className="absolute bottom-[-180px] left-[22%] h-[620px] w-[760px] rounded-full"
        style={{
          background:
            "radial-gradient(ellipse, rgba(139,92,246,0.16) 0%, rgba(139,92,246,0.04) 45%, transparent 72%)",
        }}
      />

      {/* Contrast vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,transparent_0%,rgba(5,9,20,0.42)_65%,rgba(5,9,20,0.88)_100%)]" />
    </div>
  );
}
