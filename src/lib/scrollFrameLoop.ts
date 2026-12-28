export type RefreshRateHz = 60 | 90 | 120 | 144;

type Subscriber = (velocityY: number) => void;

const subscribers = new Set<Subscriber>();
let rafId: number | null = null;
let targetHz: RefreshRateHz = 60;
let lastFrameTime = 0;
let lastScrollY = 0;
let lastScrollTime = 0;
let smoothedVelocity = 0;
let rawVelocity = 0;
let listening = false;
let idleFrames = 0;

function onScroll() {
  const now = performance.now();
  const y = window.scrollY;
  const dt = Math.max(4, now - lastScrollTime);
  const inst = ((y - lastScrollY) / dt) * 1000; // px/sec
  rawVelocity = Math.max(-2200, Math.min(2200, inst));
  lastScrollY = y;
  lastScrollTime = now;
  idleFrames = 0;
  startLoop();
}

function tick(now: number) {
  const minInterval = 1000 / targetHz;
  if (now - lastFrameTime >= minInterval - 1.2) {
    lastFrameTime = now;
    // Smooth exponential damping toward raw velocity, then decay to 0 when stopped
    smoothedVelocity += (rawVelocity - smoothedVelocity) * 0.24;
    rawVelocity *= 0.72;
    if (Math.abs(smoothedVelocity) < 0.8 && Math.abs(rawVelocity) < 0.8) {
      smoothedVelocity = 0;
      rawVelocity = 0;
      idleFrames += 1;
    } else {
      idleFrames = 0;
    }
    subscribers.forEach((cb) => cb(smoothedVelocity));
  }

  // Auto-sleep RAF loop once scrolling settles (0% idle CPU/GPU!)
  if (idleFrames > 6) {
    rafId = null;
    return;
  }
  rafId = requestAnimationFrame(tick);
}

function startLoop() {
  if (rafId !== null || typeof window === "undefined") return;
  lastFrameTime = performance.now();
  rafId = requestAnimationFrame(tick);
}

export function setScrollRefreshRate(hz: RefreshRateHz) {
  targetHz = hz;
  if (typeof document !== "undefined") {
    document.documentElement.setAttribute("data-refresh-rate", String(hz));
    document.documentElement.style.setProperty("--target-hz", `${hz}`);
    document.documentElement.style.setProperty("--frame-ms", `${(1000 / hz).toFixed(2)}ms`);
  }
}

export function subscribeScrollVelocity(cb: Subscriber): () => void {
  subscribers.add(cb);
  if (typeof window !== "undefined" && !listening) {
    listening = true;
    lastScrollY = window.scrollY;
    lastScrollTime = performance.now();
    window.addEventListener("scroll", onScroll, { passive: true });
  }
  return () => {
    subscribers.delete(cb);
    if (subscribers.size === 0 && typeof window !== "undefined" && listening) {
      listening = false;
      window.removeEventListener("scroll", onScroll);
      if (rafId !== null) {
        cancelAnimationFrame(rafId);
        rafId = null;
      }
    }
  };
}
