"use client";

import { useEffect, useRef } from "react";

type NodePoint = { x: number; y: number; vx: number; vy: number; dead?: boolean };
type Pulse = { a: number; b: number; prev: number; t: number; hops: number };

export function MeshField({
  linkDist = 140,
  interactive = false,
  onStats,
}: {
  linkDist?: number;
  interactive?: boolean;
  onStats?: (stats: { alive: number; dead: number; reroutes: number }) => void;
}) {
  const ref = useRef<HTMLCanvasElement>(null);
  const statsRef = useRef(onStats);
  statsRef.current = onStats;

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;

    const still =
      !interactive &&
      (window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
        (navigator.hardwareConcurrency ?? 8) <= 4);

    const nodes: NodePoint[] = [];
    const pulses: Pulse[] = [];
    const ptr = { x: -9999, y: -9999 };
    let w = 0;
    let h = 0;
    let raf = 0;
    let last = 0;
    let spawnAt = 0;
    let onScreen = true;
    let reroutes = 0;
    let accent = "#F5A524";
    let muted = "#8B93A7";
    let danger = "#F26D6D";

    const readColors = () => {
      const cs = getComputedStyle(document.documentElement);
      accent = cs.getPropertyValue("--accent").trim() || accent;
      muted = cs.getPropertyValue("--muted").trim() || muted;
      danger = cs.getPropertyValue("--danger").trim() || danger;
    };

    const report = () => {
      if (!statsRef.current) return;
      const dead = nodes.filter((n) => n.dead).length;
      statsRef.current({ alive: nodes.length - dead, dead, reroutes });
    };

    const seed = () => {
      const r = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 1.5);
      w = r.width;
      h = r.height;
      if (!w || !h) return;

      canvas.width = Math.round(w * dpr);
      canvas.height = Math.round(h * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

      const maxCount = interactive ? 26 : 56;
      const density = interactive ? 12000 : 17000;
      const n = Math.max(interactive ? 14 : 12, Math.min(maxCount, Math.round((w * h) / density)));
      nodes.length = 0;
      pulses.length = 0;
      reroutes = 0;
      for (let i = 0; i < n; i++) {
        nodes.push({
          x: 24 + Math.random() * Math.max(40, w - 48),
          y: 24 + Math.random() * Math.max(40, h - 48),
          vx: (Math.random() - 0.5) * 0.02,
          vy: (Math.random() - 0.5) * 0.02,
          dead: false,
        });
      }
      report();
    };

    const near = (i: number, skip: number) => {
      const out: number[] = [];
      for (let j = 0; j < nodes.length; j++) {
        if (j === i || j === skip || nodes[j].dead) continue;
        if (Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y) < linkDist) {
          out.push(j);
        }
      }
      return out;
    };

    const frame = (now: number) => {
      raf = 0;
      if (!onScreen || document.hidden || !w) return;
      const dt = Math.min(now - last || 16, 50);
      last = now;
      ctx.clearRect(0, 0, w, h);

      if (!still) {
        for (const n of nodes) {
          if (n.dead) continue;
          n.x += n.vx * dt;
          n.y += n.vy * dt;
          if (n.x < 12 || n.x > w - 12) n.vx *= -1;
          if (n.y < 12 || n.y > h - 12) n.vy *= -1;
        }
      }

      ctx.lineWidth = 1;
      ctx.strokeStyle = muted;
      for (let i = 0; i < nodes.length; i++) {
        if (nodes[i].dead) continue;
        for (let j = i + 1; j < nodes.length; j++) {
          if (nodes[j].dead) continue;
          const d = Math.hypot(nodes[i].x - nodes[j].x, nodes[i].y - nodes[j].y);
          if (d < linkDist) {
            ctx.globalAlpha = (1 - d / linkDist) * (interactive ? 0.34 : 0.22);
            ctx.beginPath();
            ctx.moveTo(nodes[i].x, nodes[i].y);
            ctx.lineTo(nodes[j].x, nodes[j].y);
            ctx.stroke();
          }
        }
      }

      ctx.strokeStyle = accent;
      for (const n of nodes) {
        if (n.dead) continue;
        const d = Math.hypot(n.x - ptr.x, n.y - ptr.y);
        if (d < linkDist) {
          ctx.globalAlpha = (1 - d / linkDist) * 0.5;
          ctx.beginPath();
          ctx.moveTo(n.x, n.y);
          ctx.lineTo(ptr.x, ptr.y);
          ctx.stroke();
        }
      }

      for (const n of nodes) {
        if (n.dead) {
          ctx.globalAlpha = 0.85;
          ctx.strokeStyle = danger;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(n.x - 4, n.y - 4);
          ctx.lineTo(n.x + 4, n.y + 4);
          ctx.moveTo(n.x + 4, n.y - 4);
          ctx.lineTo(n.x - 4, n.y + 4);
          ctx.stroke();
          ctx.lineWidth = 1;
        } else {
          ctx.globalAlpha = interactive ? 0.85 : 0.65;
          ctx.fillStyle = muted;
          ctx.beginPath();
          ctx.arc(n.x, n.y, interactive ? 3.2 : 1.5, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      if (!still) {
        const aliveIndices = nodes
          .map((n, idx) => (n.dead ? -1 : idx))
          .filter((idx) => idx >= 0);

        if (now > spawnAt && aliveIndices.length > 1) {
          const startNode = aliveIndices[Math.floor(Math.random() * aliveIndices.length)];
          pulses.push({ a: startNode, b: -1, prev: -1, t: 1, hops: 6 });
          spawnAt = now + (interactive ? 900 : 1500);
        }

        for (let k = pulses.length - 1; k >= 0; k--) {
          const p = pulses[k];
          if (nodes[p.a]?.dead || (p.b >= 0 && nodes[p.b]?.dead)) {
            const opts = nodes[p.a]?.dead ? [] : near(p.a, p.prev);
            if (!opts.length) {
              pulses.splice(k, 1);
              continue;
            }
            p.b = opts[Math.floor(Math.random() * opts.length)];
            p.t = 0;
            reroutes += 1;
            report();
          }

          p.t += dt / 380;
          if (p.t >= 1) {
            if (p.b >= 0) {
              p.prev = p.a;
              p.a = p.b;
            }
            const opts = near(p.a, p.prev);
            if (!opts.length || p.hops-- <= 0) {
              pulses.splice(k, 1);
              continue;
            }
            p.b = opts[Math.floor(Math.random() * opts.length)];
            p.t = 0;
          }

          const A = nodes[p.a];
          const B = nodes[p.b];
          if (!A || !B) {
            pulses.splice(k, 1);
            continue;
          }
          const x = A.x + (B.x - A.x) * p.t;
          const y = A.y + (B.y - A.y) * p.t;
          ctx.fillStyle = accent;
          ctx.globalAlpha = 0.25;
          ctx.beginPath();
          ctx.arc(x, y, 6.5, 0, Math.PI * 2);
          ctx.fill();
          ctx.globalAlpha = 1;
          ctx.beginPath();
          ctx.arc(x, y, 2.3, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      ctx.globalAlpha = 1;
      if (!still) raf = requestAnimationFrame(frame);
    };

    const start = () => {
      if (!raf) raf = requestAnimationFrame(frame);
    };

    const ro = new ResizeObserver(() => {
      seed();
      readColors();
      start();
    });
    const io = new IntersectionObserver(([e]) => {
      onScreen = e.isIntersecting;
      if (onScreen) {
        last = 0;
        start();
      }
    });
    const mo = new MutationObserver(() => {
      readColors();
      if (still) start();
    });
    const onVis = () => {
      if (!document.hidden) {
        last = 0;
        start();
      }
    };
    const onMove = (e: PointerEvent) => {
      const r = canvas.getBoundingClientRect();
      ptr.x = e.clientX - r.left;
      ptr.y = e.clientY - r.top;
    };
    const onClick = (e: MouseEvent) => {
      if (!interactive) return;
      const r = canvas.getBoundingClientRect();
      const cx = e.clientX - r.left;
      const cy = e.clientY - r.top;
      let bestIdx = -1;
      let bestDist = 26;
      for (let i = 0; i < nodes.length; i++) {
        const d = Math.hypot(nodes[i].x - cx, nodes[i].y - cy);
        if (d < bestDist) {
          bestDist = d;
          bestIdx = i;
        }
      }
      if (bestIdx >= 0) {
        nodes[bestIdx].dead = !nodes[bestIdx].dead;
        reroutes += 1;
        report();
        if (still) start();
      }
    };

    ro.observe(canvas);
    io.observe(canvas);
    mo.observe(document.documentElement, { attributes: true, attributeFilter: ["data-theme"] });
    document.addEventListener("visibilitychange", onVis);
    if (!still) window.addEventListener("pointermove", onMove, { passive: true });
    if (interactive) canvas.addEventListener("click", onClick);

    return () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      mo.disconnect();
      document.removeEventListener("visibilitychange", onVis);
      window.removeEventListener("pointermove", onMove);
      if (interactive) canvas.removeEventListener("click", onClick);
    };
  }, [linkDist, interactive]);

  return (
    <canvas
      ref={ref}
      aria-hidden={!interactive}
      style={{
        position: "absolute",
        inset: 0,
        width: "100%",
        height: "100%",
        pointerEvents: interactive ? "auto" : "none",
        cursor: interactive ? "crosshair" : "default",
      }}
    />
  );
}
