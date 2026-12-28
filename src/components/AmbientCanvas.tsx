"use client";

import { motion, useScroll, useSpring, useTransform } from "framer-motion";
import type { PhysicsMode, Sport } from "@/types/sports";
import { physicsMultiplier } from "@/lib/physics";

interface AmbientCanvasProps {
  sport: Sport;
  physicsMode: PhysicsMode;
}

export function AmbientCanvas({ sport, physicsMode }: AmbientCanvasProps) {
  const { scrollY } = useScroll();
  const smoothY = useSpring(scrollY, { stiffness: 70, damping: 24, mass: 1.2 });
  const mult = physicsMultiplier(physicsMode);

  const orb1Y = useTransform(smoothY, (v) => -v * 0.14 * mult);
  const orb2Y = useTransform(smoothY, (v) => v * 0.09 * mult);
  const orb3Y = useTransform(smoothY, (v) => -v * 0.06 * mult);

  return (
    <div className="pointer-events-none fixed inset-0 -z-10 overflow-hidden bg-[#050914]" aria-hidden="true">
      {/* Subtle stadium pitch grid texture */}
      <div
        className="absolute inset-0 opacity-[0.045]"
        style={{
          backgroundImage:
            "linear-gradient(to right, rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "64px 64px",
        }}
      />

      {/* Refractive Liquid Glass Orbs */}
      <motion.div
        style={{ y: orb1Y }}
        className={`orb-drift-a absolute -left-32 -top-32 h-[540px] w-[540px] rounded-full blur-[125px] transition-colors duration-1000 ${
          sport === "cricket" ? "bg-emerald-500/22" : "bg-sky-500/24"
        }`}
      />
      <motion.div
        style={{ y: orb2Y }}
        className={`orb-drift-b absolute -right-36 top-[18%] h-[500px] w-[500px] rounded-full blur-[130px] transition-colors duration-1000 ${
          sport === "cricket" ? "bg-cyan-500/20" : "bg-indigo-500/24"
        }`}
      />
      <motion.div
        style={{ y: orb3Y }}
        className="absolute bottom-[-120px] left-[28%] h-[460px] w-[620px] rounded-full bg-violet-600/16 blur-[140px]"
      />
      <motion.div
        style={{ y: orb1Y }}
        className="absolute right-[15%] bottom-[12%] h-[320px] w-[320px] rounded-full bg-emerald-400/10 blur-[110px]"
      />

      {/* Subtle vignette for contrast */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_50%_0%,transparent_0%,rgba(5,9,20,0.45)_65%,rgba(5,9,20,0.88)_100%)]" />
    </div>
  );
}
