"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { Pause, Play, RotateCcw } from "lucide-react";
import type { JerseySkin } from "@/lib/jerseys";
import { cn } from "@/lib/format";

interface PlayerHologram3DProps {
  playerName: string;
  squadNumber?: number;
  sport: "cricket" | "football";
  jersey: JerseySkin;
  availableJerseys: JerseySkin[];
  onSelectJersey: (j: JerseySkin) => void;
}

function buildJerseyTexture(
  jersey: JerseySkin,
  surname: string,
  numberStr: string,
  isBack: boolean
): THREE.CanvasTexture {
  const canvas = document.createElement("canvas");
  canvas.width = 512;
  canvas.height = 512;
  const ctx = canvas.getContext("2d")!;

  // Base jersey pattern
  if (jersey.pattern === "stripes") {
    for (let x = 0; x < 512; x += 64) {
      ctx.fillStyle = (x / 64) % 2 === 0 ? jersey.primary : jersey.secondary;
      ctx.fillRect(x, 0, 64, 512);
    }
  } else if (jersey.pattern === "split") {
    ctx.fillStyle = jersey.primary;
    ctx.fillRect(0, 0, 256, 512);
    ctx.fillStyle = jersey.secondary;
    ctx.fillRect(256, 0, 256, 512);
  } else if (jersey.pattern === "sash") {
    ctx.fillStyle = jersey.primary;
    ctx.fillRect(0, 0, 512, 512);
    ctx.strokeStyle = jersey.secondary;
    ctx.lineWidth = 90;
    ctx.beginPath();
    ctx.moveTo(-40, 480);
    ctx.lineTo(540, 40);
    ctx.stroke();
  } else if (jersey.pattern === "gradient") {
    const grad = ctx.createLinearGradient(0, 0, 0, 512);
    grad.addColorStop(0, jersey.primary);
    grad.addColorStop(1, jersey.secondary);
    ctx.fillStyle = grad;
    ctx.fillRect(0, 0, 512, 512);
  } else {
    ctx.fillStyle = jersey.primary;
    ctx.fillRect(0, 0, 512, 512);
  }

  // Collar & side accent stripes
  ctx.fillStyle = jersey.accent;
  ctx.fillRect(0, 0, 512, 26);
  ctx.fillRect(0, 0, 20, 512);
  ctx.fillRect(492, 0, 20, 512);
  ctx.fillRect(0, 482, 512, 30);

  // Subtle holographic scanlines
  ctx.fillStyle = "rgba(103, 232, 249, 0.08)";
  for (let y = 0; y < 512; y += 8) {
    ctx.fillRect(0, y, 512, 2);
  }

  // Print front emblem OR back name & number
  ctx.textAlign = "center";
  ctx.fillStyle = jersey.textColor;
  if (isBack) {
    ctx.font = "bold 54px sans-serif";
    ctx.fillText(surname.toUpperCase().slice(0, 12), 256, 175);
    ctx.font = "bold 170px monospace";
    ctx.fillText(numberStr, 256, 365);
  } else {
    // Team crest badge
    ctx.fillStyle = jersey.accent;
    ctx.beginPath();
    ctx.arc(340, 145, 36, 0, Math.PI * 2);
    ctx.fill();
    ctx.fillStyle = jersey.primary;
    ctx.font = "bold 20px sans-serif";
    ctx.fillText(jersey.shortCode.slice(0, 3), 340, 152);

    // Bold team wordmark across chest
    ctx.fillStyle = jersey.textColor;
    ctx.font = "bold 76px sans-serif";
    ctx.fillText(jersey.shortCode.slice(0, 4), 256, 290);
    ctx.font = "bold 26px monospace";
    ctx.globalAlpha = 0.85;
    ctx.fillText(`#${numberStr}`, 256, 345);
    ctx.globalAlpha = 1;
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.needsUpdate = true;
  return tex;
}

export function PlayerHologram3D({
  playerName,
  squadNumber = 18,
  sport,
  jersey,
  availableJerseys,
  onSelectJersey,
}: PlayerHologram3DProps) {
  const containerRef = useRef<HTMLDivElement | null>(null);
  const [autoSpin, setAutoSpin] = useState(true);
  const [webglFailed, setWebglFailed] = useState(false);
  const spinRef = useRef(true);
  const rotYRef = useRef(0.28);
  const jerseyMatFrontRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const jerseyMatBackRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const sleeveMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const shortsMatRef = useRef<THREE.MeshStandardMaterial | null>(null);
  const accentRingRef = useRef<THREE.MeshBasicMaterial | null>(null);

  useEffect(() => {
    spinRef.current = autoSpin;
  }, [autoSpin]);

  // Swap jersey textures live whenever jersey skin changes (instant!)
  useEffect(() => {
    const surname = playerName.trim().split(/\s+/).slice(-1)[0] || playerName;
    const numStr = String(squadNumber);
    if (jerseyMatFrontRef.current && jerseyMatBackRef.current) {
      const oldF = jerseyMatFrontRef.current.map;
      const oldB = jerseyMatBackRef.current.map;
      jerseyMatFrontRef.current.map = buildJerseyTexture(jersey, surname, numStr, false);
      jerseyMatFrontRef.current.needsUpdate = true;
      jerseyMatBackRef.current.map = buildJerseyTexture(jersey, surname, numStr, true);
      jerseyMatBackRef.current.needsUpdate = true;
      oldF?.dispose();
      oldB?.dispose();
    }
    if (sleeveMatRef.current) {
      sleeveMatRef.current.color.set(jersey.primary);
      sleeveMatRef.current.emissive.set(jersey.primary);
      sleeveMatRef.current.emissiveIntensity = 0.08;
    }
    if (shortsMatRef.current) {
      shortsMatRef.current.color.set(jersey.pattern === "solid" && jersey.primary === "#f1f5f9" ? "#e2e8f0" : jersey.secondary);
    }
    if (accentRingRef.current) {
      accentRingRef.current.color.set(jersey.accent);
    }
  }, [jersey, playerName, squadNumber]);

  useEffect(() => {
    const container = containerRef.current;
    if (!container) return;

    let renderer: THREE.WebGLRenderer;
    try {
      renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: "low-power" });
    } catch {
      setWebglFailed(true);
      return;
    }

    const width = container.clientWidth || 260;
    const height = container.clientHeight || 390;
    renderer.setSize(width, height);
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
    container.innerHTML = "";
    container.appendChild(renderer.domElement);

    const scene = new THREE.Scene();
    const camera = new THREE.PerspectiveCamera(34, width / height, 0.1, 100);
    camera.position.set(0, 1.55, 5.1);
    camera.lookAt(0, 1.35, 0);

    // Holographic Studio Lighting
    scene.add(new THREE.AmbientLight(0x88ccff, 0.9));
    const key = new THREE.DirectionalLight(0xffffff, 1.5);
    key.position.set(3, 5, 4);
    scene.add(key);
    const rim = new THREE.DirectionalLight(0x22d3ee, 1.6);
    rim.position.set(-3.5, 3.2, -2.5);
    scene.add(rim);
    const under = new THREE.PointLight(0x10b981, 1.8, 8);
    under.position.set(0, 0.2, 1.4);
    scene.add(under);

    const avatarGroup = new THREE.Group();
    scene.add(avatarGroup);

    const holoMat = new THREE.MeshStandardMaterial({
      color: 0xbae6fd,
      emissive: 0x06b6d4,
      emissiveIntensity: 0.35,
      metalness: 0.35,
      roughness: 0.25,
      transparent: true,
      opacity: 0.88,
    });

    const surname = playerName.trim().split(/\s+/).slice(-1)[0] || playerName;
    const numStr = String(squadNumber);

    const frontTex = buildJerseyTexture(jersey, surname, numStr, false);
    const backTex = buildJerseyTexture(jersey, surname, numStr, true);

    const frontMat = new THREE.MeshStandardMaterial({
      map: frontTex,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.16,
      roughness: 0.35,
      metalness: 0.2,
    });
    const backMat = new THREE.MeshStandardMaterial({
      map: backTex,
      emissive: 0x0ea5e9,
      emissiveIntensity: 0.16,
      roughness: 0.35,
      metalness: 0.2,
    });
    const sideMat = new THREE.MeshStandardMaterial({
      color: jersey.primary,
      emissive: jersey.primary,
      emissiveIntensity: 0.08,
      roughness: 0.35,
    });
    jerseyMatFrontRef.current = frontMat;
    jerseyMatBackRef.current = backMat;
    sleeveMatRef.current = sideMat;

    const shortsMat = new THREE.MeshStandardMaterial({
      color: jersey.secondary,
      emissive: 0x0284c7,
      emissiveIntensity: 0.15,
      roughness: 0.4,
    });
    shortsMatRef.current = shortsMat;

    // 1. Torso wearing team jersey (front logo / back name + number)
    const torsoGeo = new THREE.BoxGeometry(0.76, 0.92, 0.42);
    const torso = new THREE.Mesh(torsoGeo, [sideMat, sideMat, sideMat, sideMat, frontMat, backMat]);
    torso.position.set(0, 1.78, 0);
    avatarGroup.add(torso);

    // Subtle glowing wireframe overlay for holographic look
    const wireMat = new THREE.MeshBasicMaterial({ color: 0x67e8f9, wireframe: true, transparent: true, opacity: 0.11 });
    const torsoWire = new THREE.Mesh(new THREE.BoxGeometry(0.79, 0.94, 0.44), wireMat);
    torsoWire.position.copy(torso.position);
    avatarGroup.add(torsoWire);

    // 2. Sculpted Shoulders
    const shoulderGeo = new THREE.SphereGeometry(0.19, 16, 12);
    const shL = new THREE.Mesh(shoulderGeo, sideMat);
    shL.position.set(-0.46, 2.13, 0);
    const shR = new THREE.Mesh(shoulderGeo, sideMat);
    shR.position.set(0.46, 2.13, 0);
    avatarGroup.add(shL, shR);

    // 3. Neck & Head
    const neck = new THREE.Mesh(new THREE.CylinderGeometry(0.11, 0.13, 0.2, 16), holoMat);
    neck.position.set(0, 2.32, 0);
    avatarGroup.add(neck);

    const head = new THREE.Mesh(new THREE.SphereGeometry(0.25, 24, 24), holoMat);
    head.scale.set(0.92, 1.08, 0.96);
    head.position.set(0, 2.61, 0.02);
    avatarGroup.add(head);

    // Sleek athletic cap/hair silhouette
    const hairMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x164e63, emissiveIntensity: 0.4, roughness: 0.5 });
    const hair = new THREE.Mesh(new THREE.SphereGeometry(0.255, 20, 14, 0, Math.PI * 2, 0, Math.PI * 0.52), hairMat);
    hair.position.set(0, 2.65, 0);
    avatarGroup.add(hair);

    // Glowing holographic visor/eye highlight
    const eyes = new THREE.Mesh(
      new THREE.BoxGeometry(0.24, 0.045, 0.06),
      new THREE.MeshBasicMaterial({ color: 0x67e8f9 })
    );
    eyes.position.set(0, 2.62, 0.23);
    avatarGroup.add(eyes);

    // 4. HERO CROSSED-ARMS POSE!
    const armUpperGeo = new THREE.CapsuleGeometry(0.105, 0.42, 8, 12);
    // Left upper arm angled slightly down & forward
    const uArmL = new THREE.Mesh(armUpperGeo, sideMat);
    uArmL.position.set(-0.48, 1.88, 0.09);
    uArmL.rotation.set(-0.42, 0, 0.18);
    // Right upper arm mirrored
    const uArmR = new THREE.Mesh(armUpperGeo, sideMat);
    uArmR.position.set(0.48, 1.88, 0.09);
    uArmR.rotation.set(-0.42, 0, -0.18);
    avatarGroup.add(uArmL, uArmR);

    // Crossed Forearms folded firmly across the chest!
    const forearmGeo = new THREE.CapsuleGeometry(0.095, 0.46, 8, 12);
    const fArmL = new THREE.Mesh(forearmGeo, holoMat);
    fArmL.position.set(-0.08, 1.72, 0.28);
    fArmL.rotation.set(0.08, 0.08, -1.42);
    const fArmR = new THREE.Mesh(forearmGeo, holoMat);
    fArmR.position.set(0.08, 1.81, 0.34);
    fArmR.rotation.set(-0.08, -0.08, 1.44);
    avatarGroup.add(fArmL, fArmR);

    // 5. Shorts / Trousers
    const pelvis = new THREE.Mesh(new THREE.BoxGeometry(0.66, 0.28, 0.36), shortsMat);
    pelvis.position.set(0, 1.24, 0);
    avatarGroup.add(pelvis);

    const legGeo = new THREE.CapsuleGeometry(0.125, 0.68, 8, 12);
    const legL = new THREE.Mesh(legGeo, shortsMat);
    legL.position.set(-0.2, 0.72, 0);
    const legR = new THREE.Mesh(legGeo, shortsMat);
    legR.position.set(0.2, 0.72, 0);
    avatarGroup.add(legL, legR);

    // Athletic boots / spikes
    const bootMat = new THREE.MeshStandardMaterial({ color: 0x0f172a, emissive: 0x10b981, emissiveIntensity: 0.35 });
    const bootL = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.34), bootMat);
    bootL.position.set(-0.2, 0.25, 0.07);
    const bootR = new THREE.Mesh(new THREE.BoxGeometry(0.2, 0.14, 0.34), bootMat);
    bootR.position.set(0.2, 0.25, 0.07);
    avatarGroup.add(bootL, bootR);

    // 6. Glowing Holographic Pedestal + Scan Rings
    const base = new THREE.Mesh(
      new THREE.CylinderGeometry(1.05, 1.2, 0.12, 48),
      new THREE.MeshStandardMaterial({ color: 0x0b1222, emissive: 0x06b6d4, emissiveIntensity: 0.32, transparent: true, opacity: 0.9 })
    );
    base.position.set(0, 0.08, 0);
    scene.add(base);

    const ringMat = new THREE.MeshBasicMaterial({ color: jersey.accent, transparent: true, opacity: 0.85, side: THREE.DoubleSide });
    accentRingRef.current = ringMat;
    const outerRing = new THREE.Mesh(new THREE.RingGeometry(0.95, 1.04, 64), ringMat);
    outerRing.rotation.x = -Math.PI / 2;
    outerRing.position.set(0, 0.15, 0);
    scene.add(outerRing);

    const scanRing = new THREE.Mesh(
      new THREE.TorusGeometry(0.76, 0.014, 8, 64),
      new THREE.MeshBasicMaterial({ color: 0x67e8f9, transparent: true, opacity: 0.72 })
    );
    scanRing.rotation.x = Math.PI / 2;
    scene.add(scanRing);

    // Holographic light particles
    const ptCount = 55;
    const positions = new Float32Array(ptCount * 3);
    for (let i = 0; i < ptCount; i++) {
      const angle = Math.random() * Math.PI * 2;
      const r = 0.65 + Math.random() * 0.65;
      positions[i * 3] = Math.cos(angle) * r;
      positions[i * 3 + 1] = Math.random() * 3.0;
      positions[i * 3 + 2] = Math.sin(angle) * r;
    }
    const ptGeo = new THREE.BufferGeometry();
    ptGeo.setAttribute("position", new THREE.BufferAttribute(positions, 3));
    const particles = new THREE.Points(
      ptGeo,
      new THREE.PointsMaterial({ color: 0x67e8f9, size: 0.04, transparent: true, opacity: 0.75 })
    );
    scene.add(particles);

    // Pointer Drag-to-Rotate 360°
    let dragging = false;
    let lastX = 0;
    const onDown = (e: PointerEvent) => {
      dragging = true;
      lastX = e.clientX;
      container.setPointerCapture?.(e.pointerId);
    };
    const onMove = (e: PointerEvent) => {
      if (!dragging) return;
      rotYRef.current += (e.clientX - lastX) * 0.012;
      lastX = e.clientX;
    };
    const onUp = () => {
      dragging = false;
    };
    container.addEventListener("pointerdown", onDown);
    container.addEventListener("pointermove", onMove);
    container.addEventListener("pointerup", onUp);
    container.addEventListener("pointerleave", onUp);

    // Animation loop
    let raf = 0;
    const clock = new THREE.Clock();
    const animate = () => {
      raf = requestAnimationFrame(animate);
      const t = clock.getElapsedTime();
      if (spinRef.current && !dragging) rotYRef.current += 0.006;
      avatarGroup.rotation.y = rotYRef.current;
      avatarGroup.position.y = Math.sin(t * 2.0) * 0.03;
      scanRing.position.y = 0.25 + ((t * 0.75) % 2.65);
      particles.rotation.y = -t * 0.14;
      renderer.render(scene, camera);
    };
    animate();

    const onResize = () => {
      if (!container) return;
      const w = container.clientWidth || 260;
      const h = container.clientHeight || 390;
      camera.aspect = w / h;
      camera.updateProjectionMatrix();
      renderer.setSize(w, h);
    };
    window.addEventListener("resize", onResize);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", onResize);
      container.removeEventListener("pointerdown", onDown);
      container.removeEventListener("pointermove", onMove);
      container.removeEventListener("pointerup", onUp);
      container.removeEventListener("pointerleave", onUp);
      frontTex.dispose();
      backTex.dispose();
      renderer.dispose();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playerName, squadNumber]);

  return (
    <div className="flex h-full flex-col justify-between gap-3 rounded-3xl border border-cyan-400/30 bg-[radial-gradient(ellipse_at_50%_78%,rgba(6,182,212,0.22),rgba(7,12,24,0.92)_68%)] p-3.5">
      {/* Top Badge */}
      <div className="flex items-center justify-between gap-2">
        <span className="rounded-full border border-cyan-400/40 bg-cyan-500/15 px-2.5 py-0.5 font-mono text-[9px] font-bold uppercase tracking-wider text-cyan-200">
          3D Hologram • {sport}
        </span>
        <div className="flex items-center gap-1">
          <button
            type="button"
            onClick={() => setAutoSpin((s) => !s)}
            aria-label={autoSpin ? "Pause rotation" : "Auto rotate"}
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-300 hover:text-white"
          >
            {autoSpin ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
          </button>
          <button
            type="button"
            onClick={() => {
              rotYRef.current = 0;
            }}
            aria-label="Reset hologram angle"
            className="flex h-7 w-7 items-center justify-center rounded-full border border-white/12 bg-white/5 text-slate-300 hover:text-white"
          >
            <RotateCcw className="h-3 w-3" />
          </button>
        </div>
      </div>

      {/* 3D Canvas Stage */}
      {webglFailed ? (
        <div className="flex min-h-[290px] flex-col items-center justify-center gap-3 rounded-2xl border border-white/10 bg-slate-950/60 p-4 text-center">
          <div
            className="flex h-32 w-24 items-center justify-center rounded-2xl border-2 font-mono text-2xl font-extrabold shadow-lg"
            style={{ background: jersey.primary, borderColor: jersey.accent, color: jersey.textColor }}
          >
            #{squadNumber}
          </div>
          <div className="font-display text-sm font-bold text-white">{jersey.label}</div>
        </div>
      ) : (
        <div
          ref={containerRef}
          className="relative min-h-[300px] flex-1 cursor-grab select-none active:cursor-grabbing sm:min-h-[340px]"
          title="Drag horizontally to spin 360°"
        />
      )}

      {/* Switchable Team Jerseys Picker */}
      <div className="space-y-1.5 border-t border-white/10 pt-2.5">
        <div className="flex items-center justify-between font-mono text-[9px] uppercase tracking-wider text-slate-400">
          <span>Switch Team Jersey</span>
          <span className="text-cyan-300">Drag 360°</span>
        </div>
        <div className="flex flex-wrap gap-1.5">
          {availableJerseys.map((j) => {
            const active = j.id === jersey.id;
            return (
              <button
                key={j.id}
                type="button"
                onClick={() => onSelectJersey(j)}
                className={cn(
                  "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[10px] font-semibold transition",
                  active
                    ? "border-cyan-400/70 bg-cyan-500/20 text-white shadow-[0_0_12px_rgba(6,182,212,0.3)]"
                    : "border-white/10 bg-white/[0.04] text-slate-300 hover:border-white/25 hover:text-white"
                )}
              >
                <span
                  className="h-2.5 w-2.5 rounded-full border border-white/30"
                  style={{ background: `linear-gradient(135deg, ${j.primary}, ${j.accent})` }}
                />
                {j.shortCode} • {j.label.replace(j.shortCode, "").replace("Home", "").trim() || j.team}
              </button>
            );
          })}
        </div>
      </div>
    </div>
  );
}
