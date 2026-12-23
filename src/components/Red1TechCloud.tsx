"use client";

import { useEffect, useRef } from "react";
import { AmbientVisual } from "./AmbientVisual";
import { useReducedMotion } from "./useReducedMotion";

interface TechItem {
  name: string;
  icon: string;
  glow: string;
  invert?: boolean;
  size?: "sm" | "md" | "lg";
}

const STACK: TechItem[] = [
  { name: "Rust", icon: "/icons/tech/rust.svg", glow: "#f97316", invert: true, size: "lg" },
  { name: "Python", icon: "/icons/tech/python.svg", glow: "#3b82f6", size: "lg" },
  { name: "TypeScript", icon: "/icons/tech/typescript.svg", glow: "#3178c6", size: "lg" },
  { name: "Next.js", icon: "/icons/tech/nextjs.svg", glow: "#e2e8f0", size: "lg" },
  { name: "React 19", icon: "/icons/tech/react.svg", glow: "#38bdf8", size: "lg" },
  { name: "FastAPI", icon: "/icons/tech/fastapi.svg", glow: "#10b981", size: "md" },
  { name: "Flutter", icon: "/icons/tech/flutter.svg", glow: "#38bdf8", size: "md" },
  { name: "Kotlin", icon: "/icons/tech/kotlin.svg", glow: "#a855f7", size: "md" },
  { name: "Tailwind", icon: "/icons/tech/tailwind.svg", glow: "#06b6d4", size: "md" },
  { name: "PostgreSQL", icon: "/icons/tech/postgresql.svg", glow: "#60a5fa", size: "md" },
  { name: "Redis", icon: "/icons/tech/redis.svg", glow: "#ef4444", size: "sm" },
  { name: "SQLite", icon: "/icons/tech/sqlite.svg", glow: "#38bdf8", size: "sm" },
  { name: "Three.js", icon: "/icons/tech/threejs.svg", glow: "#c2a4ff", invert: true, size: "md" },
  { name: "Docker", icon: "/icons/tech/docker.svg", glow: "#2496ed", size: "sm" },
  { name: "Playwright", icon: "/icons/tech/playwright.svg", glow: "#45ba4b", size: "sm" },
  { name: "FFmpeg", icon: "/icons/tech/ffmpeg.svg", glow: "#5cb85c", size: "sm" },
  { name: "Remotion", icon: "/icons/tech/remotion.svg", glow: "#0b84f3", size: "sm" },
  { name: "BLE", icon: "/icons/tech/bluetooth.svg", glow: "#0082fc", size: "sm" },
  { name: "BLAKE3", icon: "/icons/tech/blake3.svg", glow: "#f5a524", size: "sm" },
  { name: "Nuclei", icon: "/icons/tech/nuclei.svg", glow: "#c2a4ff", size: "sm" },
];

interface Orb {
  x: number;
  y: number;
  vx: number;
  vy: number;
  r: number;
}

const SIZE_PX = { sm: 82, md: 94, lg: 108 };

/**
 * Interactive 3D-lit glass orb tech cloud using local Devicon/SimpleIcons SVGs
 * in /public/icons/tech/ (100% offline-safe, zero CDN dependency).
 */
export function Red1TechCloud() {
  const stageRef = useRef<HTMLDivElement | null>(null);
  const itemsRef = useRef<(HTMLDivElement | null)[]>([]);
  const reduced = useReducedMotion();

  useEffect(() => {
    const stage = stageRef.current;
    if (!stage) return;

    const w = stage.clientWidth || 1080;
    const h = stage.clientHeight || 500;
    const cols = w < 640 ? 4 : 5;
    const rows = Math.ceil(STACK.length / cols);

    const orbs: Orb[] = STACK.map((item, i) => {
      const col = i % cols;
      const row = Math.floor(i / cols);
      const cellW = w / cols;
      const cellH = h / rows;
      return {
        x: cellW * col + cellW / 2 + ((i % 2 === 0 ? -1 : 1) * 10),
        y: cellH * row + cellH / 2 + ((i % 3 - 1) * 8),
        vx: (i % 2 === 0 ? 1 : -1) * (0.22 + (i % 5) * 0.06),
        vy: (i % 3 === 0 ? 1 : -1) * (0.18 + (i % 4) * 0.05),
        r: SIZE_PX[item.size || "md"] / 2 + 8,
      };
    });

    const place = () => {
      orbs.forEach((b, i) => {
        const el = itemsRef.current[i];
        if (!el) return;
        el.style.transform = `translate3d(${b.x - el.offsetWidth / 2}px, ${b.y - el.offsetHeight / 2}px, 0)`;
      });
    };

    place();
    if (reduced) return;

    let mouse = { x: -999, y: -999 };
    const onMove = (e: MouseEvent) => {
      const rect = stage.getBoundingClientRect();
      mouse = { x: e.clientX - rect.left, y: e.clientY - rect.top };
    };
    const onLeave = () => {
      mouse = { x: -999, y: -999 };
    };
    stage.addEventListener("mousemove", onMove, { passive: true });
    stage.addEventListener("mouseleave", onLeave);

    let raf = 0;
    let visible = true;
    const tick = () => {
      if (!visible) return;
      const cw = stage.clientWidth || w;
      const ch = stage.clientHeight || h;

      for (let i = 0; i < orbs.length; i++) {
        const b = orbs[i];
        const dx = b.x - mouse.x;
        const dy = b.y - mouse.y;
        const dist = Math.hypot(dx, dy);
        if (dist < 145 && dist > 1) {
          const push = (145 - dist) * 0.016;
          b.vx += (dx / dist) * push;
          b.vy += (dy / dist) * push;
        }
        for (let j = i + 1; j < orbs.length; j++) {
          const o = orbs[j];
          const sx = b.x - o.x;
          const sy = b.y - o.y;
          const sd = Math.hypot(sx, sy);
          const min = b.r + o.r + 6;
          if (sd < min && sd > 0.5) {
            const f = (min - sd) * 0.012;
            const nx = sx / sd;
            const ny = sy / sd;
            b.vx += nx * f;
            b.vy += ny * f;
            o.vx -= nx * f;
            o.vy -= ny * f;
          }
        }
        // Soft centering pull so orbs stay clustered beautifully
        b.vx += (cw / 2 - b.x) * 0.000018;
        b.vy += (ch / 2 - b.y) * 0.000018;

        b.vx *= 0.985;
        b.vy *= 0.985;
        b.x += b.vx;
        b.y += b.vy;

        const padX = b.r + 6;
        const padY = b.r + 10;
        if (b.x < padX) { b.x = padX; b.vx = Math.abs(b.vx) * 0.85; }
        if (b.x > cw - padX) { b.x = cw - padX; b.vx = -Math.abs(b.vx) * 0.85; }
        if (b.y < padY) { b.y = padY; b.vy = Math.abs(b.vy) * 0.85; }
        if (b.y > ch - padY) { b.y = ch - padY; b.vy = -Math.abs(b.vy) * 0.85; }
      }

      place();
      raf = window.requestAnimationFrame(tick);
    };

    const obs = new IntersectionObserver(
      ([entry]) => {
        visible = entry.isIntersecting;
        if (visible) raf = window.requestAnimationFrame(tick);
        else window.cancelAnimationFrame(raf);
      },
      { threshold: 0.05 }
    );
    obs.observe(stage);

    return () => {
      window.cancelAnimationFrame(raf);
      obs.disconnect();
      stage.removeEventListener("mousemove", onMove);
      stage.removeEventListener("mouseleave", onLeave);
    };
  }, [reduced]);

  return (
    <section className="red1-tech-sec overflow-hidden" aria-label="Tech stack">
      <AmbientVisual variant="cyber-globe" />
      <div className="relative z-10">
        <h2 className="red1-sec-heading">
          Tech <span>Stack</span>
        </h2>
        <p className="mt-3 text-sm text-[var(--muted)]">
          Hover &amp; brush through the stack powering my shipped systems and prototypes.
        </p>

        <div ref={stageRef} className="red1-tech-stage">
          {STACK.map((item, i) => {
            const px = SIZE_PX[item.size || "md"];
            const imgPx = Math.round(px * 0.44);
            return (
              <div
                key={item.name}
                ref={(el) => { itemsRef.current[i] = el; }}
                className="red1-tech-orb-wrap"
                style={{ ["--orb-glow" as string]: item.glow }}
              >
                <div
                  className="red1-tech-orb"
                  style={{ width: px, height: px }}
                  title={item.name}
                >
                  <img
                    src={item.icon}
                    alt={item.name}
                    width={imgPx}
                    height={imgPx}
                    draggable={false}
                    className={item.invert ? "red1-orb-img is-invert" : "red1-orb-img"}
                  />
                </div>
                <span className="red1-tech-label">{item.name}</span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
