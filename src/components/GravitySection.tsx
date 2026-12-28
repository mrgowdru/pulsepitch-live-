"use client";

import { ReactNode, useEffect, useRef } from "react";
import type { PhysicsMode } from "@/types/sports";
import { physicsMultiplier } from "@/lib/physics";
import { subscribeScrollVelocity } from "@/lib/scrollFrameLoop";

interface GravitySectionProps {
  children: ReactNode;
  depth?: number; // 0.3 to 1.6
  className?: string;
  physicsMode: PhysicsMode;
}

/**
 * Hardware-accelerated scroll inertia container:
 * Driven by a single passive scroll listener + Hz-paced RAF loop (60/90/120/144Hz).
 * Uses pure GPU translate3d ONLY (zero layout reflow, zero skew raster thrashing, zero React re-renders).
 */
export function GravitySection({
  children,
  depth = 1,
  className = "",
  physicsMode,
}: GravitySectionProps) {
  const ref = useRef<HTMLDivElement | null>(null);
  const mult = physicsMultiplier(physicsMode);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (mult === 0) {
      el.style.transform = "";
      el.style.willChange = "auto";
      return;
    }

    el.style.willChange = "transform";
    const unsub = subscribeScrollVelocity((vel) => {
      if (vel === 0) {
        el.style.transform = "translate3d(0, 0, 0)";
        return;
      }
      const offsetY = (vel / 190) * depth * mult;
      el.style.transform = `translate3d(0, ${offsetY.toFixed(2)}px, 0)`;
    });

    return () => {
      unsub();
      if (el) {
        el.style.transform = "";
        el.style.willChange = "auto";
      }
    };
  }, [depth, mult]);

  return (
    <div ref={ref} className={`gpu-section ${className}`}>
      {children}
    </div>
  );
}
