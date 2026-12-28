import { PhysicsMode } from "@/types/sports";

export const BUBBLE_SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 22,
  mass: 0.9,
};

export const BUBBLE_POP_SPRING = {
  type: "spring" as const,
  stiffness: 520,
  damping: 18,
  mass: 0.72,
};

export const GRAVITY_SPRING = {
  stiffness: 160,
  damping: 22,
  mass: 1.05,
};

export function physicsMultiplier(mode: PhysicsMode): number {
  if (mode === "off") return 0;
  if (mode === "subtle") return 0.42;
  return 1;
}
