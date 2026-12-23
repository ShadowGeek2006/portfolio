"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "./useReducedMotion";

export type VisualVariant =
  | "cyber-globe"
  | "aurora-grid"
  | "pulse-rings"
  | "signal-field"
  | "star-drift"
  | "horizon-mesh";

/**
 * Pure Canvas2D animated atmospheric visuals inspired by red1-for-hek.vercel.app's
 * glowing wireframe globe, radiating grids, and floating luminous orbs.
 * Zero extra WebGL contexts; pauses off-screen via IntersectionObserver; respects reduced motion.
 */
export function AmbientVisual({
  variant,
  className = "",
}: {
  variant: VisualVariant;
  className?: string;
}) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const reduced = useReducedMotion();

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let visible = true;
    let raf = 0;
    let w = 0;
    let h = 0;
    let dpr = 1;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      w = Math.max(1, Math.floor(rect.width));
      h = Math.max(1, Math.floor(rect.height));
      dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      canvas.width = Math.floor(w * dpr);
      canvas.height = Math.floor(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    // Deterministic pseudo-random stars/sparks
    const seed = Array.from({ length: 46 }, (_, i) => ({
      x: ((i * 73.13 + 17) % 100) / 100,
      y: ((i * 41.71 + 9) % 100) / 100,
      r: 0.9 + (i % 4) * 0.55,
      sp: 0.12 + (i % 5) * 0.05,
      ph: i * 1.17,
    }));

    const accentRgb = () => {
      const light = document.documentElement.dataset.theme === "light";
      return light ? "109, 40, 217" : "194, 164, 255";
    };
    const deepRgb = () => {
      const light = document.documentElement.dataset.theme === "light";
      return light ? "124, 58, 237" : "126, 70, 245";
    };

    const drawCyberGlobe = (t: number, rgb: string, deep: string) => {
      const cx = w * 0.5;
      const cy = h * 0.52;
      const R = Math.min(w, h) * 0.34;

      // Wide ambient radial plasma bloom
      const bgGlow = ctx.createRadialGradient(cx, cy, R * 0.1, cx, cy, Math.max(w, h) * 0.58);
      bgGlow.addColorStop(0, `rgba(${deep}, 0.42)`);
      bgGlow.addColorStop(0.35, `rgba(${rgb}, 0.18)`);
      bgGlow.addColorStop(0.7, `rgba(${deep}, 0.06)`);
      bgGlow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = bgGlow;
      ctx.fillRect(0, 0, w, h);

      // Perspective radiating ground/polar rings
      ctx.save();
      for (let i = 1; i <= 4; i++) {
        const rr = R * (1.15 + i * 0.38);
        const pulse = 1 + Math.sin(t * 0.9 - i * 0.6) * 0.03;
        ctx.beginPath();
        ctx.ellipse(cx, cy + R * 0.12, rr * pulse, rr * 0.36 * pulse, 0, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rgb}, ${0.22 - i * 0.04})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
      ctx.restore();

      // Radiating spokes from center behind globe
      ctx.save();
      ctx.strokeStyle = `rgba(${rgb}, 0.08)`;
      ctx.lineWidth = 1;
      for (let a = 0; a < 16; a++) {
        const ang = (a / 16) * Math.PI * 2 + t * 0.06;
        ctx.beginPath();
        ctx.moveTo(cx + Math.cos(ang) * R * 0.4, cy + Math.sin(ang) * R * 0.15);
        ctx.lineTo(cx + Math.cos(ang) * R * 2.4, cy + Math.sin(ang) * R * 0.92);
        ctx.stroke();
      }
      ctx.restore();

      // Inner glowing energy core sphere
      const core = ctx.createRadialGradient(
        cx - R * 0.22,
        cy - R * 0.24,
        R * 0.08,
        cx,
        cy,
        R
      );
      core.addColorStop(0, `rgba(255, 240, 255, 0.45)`);
      core.addColorStop(0.28, `rgba(${rgb}, 0.32)`);
      core.addColorStop(0.7, `rgba(${deep}, 0.18)`);
      core.addColorStop(1, `rgba(11, 8, 12, 0.05)`);
      ctx.beginPath();
      ctx.arc(cx, cy, R, 0, Math.PI * 2);
      ctx.fillStyle = core;
      ctx.fill();

      // Rotating 3D wireframe latitude/longitude lines
      const yaw = t * 0.28;
      const tilt = 0.26;
      const proj = (lat: number, lon: number) => {
        const x = Math.cos(lat) * Math.sin(lon + yaw);
        const y0 = Math.sin(lat);
        const z0 = Math.cos(lat) * Math.cos(lon + yaw);
        const y = y0 * Math.cos(tilt) - z0 * Math.sin(tilt);
        const z = y0 * Math.sin(tilt) + z0 * Math.cos(tilt);
        return { sx: cx + x * R, sy: cy + y * R, z };
      };

      ctx.lineWidth = 1;
      // Latitudes
      for (let i = -3; i <= 3; i++) {
        const lat = (i / 4) * (Math.PI / 2);
        ctx.beginPath();
        for (let s = 0; s <= 48; s++) {
          const lon = (s / 48) * Math.PI * 2;
          const p = proj(lat, lon);
          if (s === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = `rgba(${rgb}, 0.2)`;
        ctx.stroke();
      }
      // Longitudes
      for (let i = 0; i < 12; i++) {
        const lon = (i / 12) * Math.PI * 2;
        ctx.beginPath();
        for (let s = 0; s <= 40; s++) {
          const lat = -Math.PI / 2 + (s / 40) * Math.PI;
          const p = proj(lat, lon);
          if (s === 0) ctx.moveTo(p.sx, p.sy);
          else ctx.lineTo(p.sx, p.sy);
        }
        ctx.strokeStyle = `rgba(${rgb}, 0.16)`;
        ctx.stroke();
      }

      // Drifting soft luminous orb (homage to red1 screenshot's glowing lower-right orb!)
      const ox = w * 0.78 + Math.sin(t * 0.55) * 42;
      const oy = h * 0.72 + Math.cos(t * 0.42) * 28;
      const orbR = 26;
      const orbGlow = ctx.createRadialGradient(ox, oy, 4, ox, oy, orbR * 3.1);
      orbGlow.addColorStop(0, "rgba(255, 224, 255, 0.92)");
      orbGlow.addColorStop(0.28, `rgba(${rgb}, 0.58)`);
      orbGlow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = orbGlow;
      ctx.beginPath();
      ctx.arc(ox, oy, orbR * 3.1, 0, Math.PI * 2);
      ctx.fill();
      ctx.beginPath();
      ctx.arc(ox, oy, orbR, 0, Math.PI * 2);
      ctx.fillStyle = `rgba(246, 226, 255, 0.88)`;
      ctx.fill();

      // Twinkling dust particles
      seed.forEach((p, idx) => {
        if (idx > 28) return;
        const px = ((p.x + t * 0.008 * p.sp) % 1) * w;
        const py = p.y * h + Math.sin(t * 1.1 + p.ph) * 8;
        const alpha = 0.25 + 0.35 * Math.sin(t * 1.8 + p.ph);
        ctx.fillStyle = `rgba(${rgb}, ${alpha})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const drawAuroraGrid = (t: number, rgb: string, deep: string) => {
      // Soft diagonal plasma glow
      const gx = w * (0.5 + Math.sin(t * 0.25) * 0.08);
      const gy = h * 0.48;
      const glow = ctx.createRadialGradient(gx, gy, 20, gx, gy, Math.max(w, h) * 0.52);
      glow.addColorStop(0, `rgba(${deep}, 0.22)`);
      glow.addColorStop(0.5, `rgba(${rgb}, 0.08)`);
      glow.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = glow;
      ctx.fillRect(0, 0, w, h);

      // Perspective floor grid at bottom
      const horizon = h * 0.62;
      ctx.strokeStyle = `rgba(${rgb}, 0.11)`;
      ctx.lineWidth = 1;
      for (let i = -8; i <= 8; i++) {
        ctx.beginPath();
        ctx.moveTo(w * 0.5 + i * 32, horizon);
        ctx.lineTo(w * 0.5 + i * 190, h);
        ctx.stroke();
      }
      const scroll = (t * 0.22) % 1;
      for (let i = 0; i < 8; i++) {
        const k = (i + scroll) / 8;
        const y = horizon + Math.pow(k, 1.8) * (h - horizon);
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.strokeStyle = `rgba(${rgb}, ${k * 0.16})`;
        ctx.stroke();
      }

      // Drifting constellation nodes
      const pts = seed.slice(0, 22).map((p) => ({
        x: ((p.x + Math.sin(t * 0.15 + p.ph) * 0.03 + 1) % 1) * w,
        y: ((p.y + Math.cos(t * 0.13 + p.ph) * 0.03 + 1) % 1) * h * 0.85,
        r: p.r,
      }));
      for (let i = 0; i < pts.length; i++) {
        for (let j = i + 1; j < pts.length; j++) {
          const d = Math.hypot(pts[i].x - pts[j].x, pts[i].y - pts[j].y);
          if (d < 160) {
            ctx.strokeStyle = `rgba(${rgb}, ${(1 - d / 160) * 0.14})`;
            ctx.beginPath();
            ctx.moveTo(pts[i].x, pts[i].y);
            ctx.lineTo(pts[j].x, pts[j].y);
            ctx.stroke();
          }
        }
        ctx.fillStyle = `rgba(${rgb}, 0.55)`;
        ctx.beginPath();
        ctx.arc(pts[i].x, pts[i].y, pts[i].r, 0, Math.PI * 2);
        ctx.fill();
      }
    };

    const drawPulseRings = (t: number, rgb: string) => {
      const cx = w * 0.24;
      const cy = h * 0.52;
      const maxR = Math.min(w, h) * 0.9;

      for (let i = 0; i < 4; i++) {
        const p = (t * 0.16 + i * 0.25) % 1;
        const r = 40 + p * maxR;
        ctx.beginPath();
        ctx.arc(cx, cy, r, 0, Math.PI * 2);
        ctx.strokeStyle = `rgba(${rgb}, ${(1 - p) * 0.22})`;
        ctx.lineWidth = 1.2;
        ctx.stroke();
      }

      // Rotating dashed meridian arc
      ctx.save();
      ctx.translate(cx, cy);
      ctx.rotate(t * 0.14);
      ctx.setLineDash([8, 12]);
      ctx.beginPath();
      ctx.arc(0, 0, Math.min(w, h) * 0.42, 0, Math.PI * 2);
      ctx.strokeStyle = `rgba(${rgb}, 0.16)`;
      ctx.stroke();
      ctx.restore();
    };

    const drawSignalField = (t: number, rgb: string, deep: string) => {
      // Soft center vertical ambient halo
      const g = ctx.createRadialGradient(w * 0.5, h * 0.5, 40, w * 0.5, h * 0.5, Math.max(w, h) * 0.52);
      g.addColorStop(0, `rgba(${deep}, 0.18)`);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Subtle ascending signal sparks & filaments
      for (let i = 0; i < 20; i++) {
        const p = seed[i];
        const x = p.x * w;
        const y = ((1 - ((p.y + t * 0.045 * p.sp) % 1)) + 1) % 1 * h;
        const grad = ctx.createLinearGradient(x, y, x, y + 58);
        grad.addColorStop(0, `rgba(${rgb}, 0.45)`);
        grad.addColorStop(1, "rgba(0,0,0,0)");
        ctx.strokeStyle = grad;
        ctx.lineWidth = 1.2;
        ctx.beginPath();
        ctx.moveTo(x, y);
        ctx.lineTo(x, y + 58);
        ctx.stroke();
      }
    };

    const drawStarDrift = (t: number, rgb: string, deep: string) => {
      const g = ctx.createRadialGradient(w * 0.85, h * 0.28, 30, w * 0.85, h * 0.28, w * 0.45);
      g.addColorStop(0, `rgba(${deep}, 0.22)`);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      seed.forEach((p, idx) => {
        if (idx > 32) return;
        const px = ((p.x + t * 0.012 * p.sp) % 1) * w;
        const py = p.y * h + Math.sin(t + p.ph) * 6;
        ctx.fillStyle = `rgba(${rgb}, ${0.15 + 0.28 * Math.sin(t * 1.4 + p.ph)})`;
        ctx.beginPath();
        ctx.arc(px, py, p.r, 0, Math.PI * 2);
        ctx.fill();
      });
    };

    const drawHorizonMesh = (t: number, rgb: string, deep: string) => {
      // Glowing bottom horizon arch
      const g = ctx.createRadialGradient(w * 0.5, h * 1.05, 40, w * 0.5, h * 1.05, w * 0.65);
      g.addColorStop(0, `rgba(${rgb}, 0.28)`);
      g.addColorStop(0.45, `rgba(${deep}, 0.14)`);
      g.addColorStop(1, "rgba(0,0,0,0)");
      ctx.fillStyle = g;
      ctx.fillRect(0, 0, w, h);

      // Animated curved wave ribbons
      for (let r = 0; r < 6; r++) {
        ctx.beginPath();
        for (let x = 0; x <= w; x += 24) {
          const y =
            h * 0.66 +
            r * 22 +
            Math.sin(x * 0.0045 + t * 0.6 + r * 0.55) * 18 +
            Math.cos(x * 0.002 - t * 0.35) * 10;
          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }
        ctx.strokeStyle = `rgba(${rgb}, ${0.06 + r * 0.025})`;
        ctx.lineWidth = 1;
        ctx.stroke();
      }
    };

    const draw = (now: number) => {
      const t = reduced ? 1.2 : now * 0.001;
      const rgb = accentRgb();
      const deep = deepRgb();
      ctx.clearRect(0, 0, w, h);
      switch (variant) {
        case "cyber-globe":
          drawCyberGlobe(t, rgb, deep);
          break;
        case "aurora-grid":
          drawAuroraGrid(t, rgb, deep);
          break;
        case "pulse-rings":
          drawPulseRings(t, rgb);
          break;
        case "signal-field":
          drawSignalField(t, rgb, deep);
          break;
        case "star-drift":
          drawStarDrift(t, rgb, deep);
          break;
        case "horizon-mesh":
          drawHorizonMesh(t, rgb, deep);
          break;
      }
    };

    resize();
    draw(performance.now());

    const tick = (now: number) => {
      if (!visible) return;
      draw(now);
      raf = window.requestAnimationFrame(tick);
    };

    if (!reduced) raf = window.requestAnimationFrame(tick);

    const obs = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting && !document.hidden;
        if (visible && !reduced) {
          window.cancelAnimationFrame(raf);
          raf = window.requestAnimationFrame(tick);
        } else {
          window.cancelAnimationFrame(raf);
        }
      },
      { threshold: 0.02 }
    );
    obs.observe(canvas);

    window.addEventListener("resize", resize);
    return () => {
      window.cancelAnimationFrame(raf);
      obs.disconnect();
      window.removeEventListener("resize", resize);
    };
  }, [variant, reduced]);

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className={`ambient-visual ${className}`}
    />
  );
}
