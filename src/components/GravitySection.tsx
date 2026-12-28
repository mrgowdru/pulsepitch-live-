"use client";

import { ReactNode } from "react";
import { motion, useScroll, useSpring, useTransform, useVelocity } from "framer-motion";
import type { PhysicsMode } from "@/types/sports";
import { GRAVITY_SPRING, physicsMultiplier } from "@/lib/physics";

interface GravitySectionProps {
  children: ReactNode;
  depth?: number; // 0.3 to 1.6
  className?: string;
  physicsMode: PhysicsMode;
}

/**
 * Scroll-driven gravitational physics container:
 * Scroll velocity introduces inertia lag (y), subtle elastic tilt (rotateX),
 * and micro compression (scaleY) that settles back with spring damping.
 */
export function GravitySection({
  children,
  depth = 1,
  className = "",
  physicsMode,
}: GravitySectionProps) {
  const { scrollY } = useScroll();
  const velocity = useVelocity(scrollY);
  const smoothVel = useSpring(velocity, GRAVITY_SPRING);
  const mult = physicsMultiplier(physicsMode);

  const y = useTransform(smoothVel, (v) => {
    if (mult === 0) return 0;
    const clamped = Math.max(-2400, Math.min(2400, v));
    return (clamped / 160) * depth * mult;
  });

  const skewY = useTransform(smoothVel, (v) => {
    if (mult === 0) return 0;
    const clamped = Math.max(-2200, Math.min(2200, v));
    return (clamped / 2200) * 1.15 * depth * mult;
  });

  const scale = useTransform(smoothVel, (v) => {
    if (mult === 0) return 1;
    const abs = Math.min(2400, Math.abs(v));
    return 1 - (abs / 2400) * 0.012 * mult;
  });

  return (
    <motion.div
      style={physicsMode === "off" ? undefined : { y, skewY, scale, willChange: "transform" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
