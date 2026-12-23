"use client";

import dynamic from "next/dynamic";
import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

const ResilienceScene = dynamic(
  () => import("./ResilienceScene").then((mod) => mod.ResilienceScene),
  { ssr: false }
);

function FallbackSvg({ online }: { online: boolean }) {
  const nodes = [
    [102, 292], [164, 166], [320, 104], [466, 184],
    [500, 362], [340, 492], [148, 424], [300, 300],
  ];
  return (
    <svg className={`core-fallback ${online ? "is-online" : "is-offline"}`} viewBox="0 0 600 600" aria-hidden="true">
      <g fill="none" stroke="var(--border)">
        <circle cx="300" cy="300" r="202" />
      </g>
      <g className="fallback-cloud-links" stroke="var(--accent)" strokeWidth="1">
        {nodes.map(([x, y], i) => <line key={i} x1={x} y1={y} x2="300" y2="72" opacity="0.25" />)}
      </g>
      <g className="fallback-mesh-links" stroke="var(--accent)" strokeWidth="1.4">
        {nodes.map(([x, y], i) => {
          const [nx, ny] = nodes[(i + 1) % nodes.length];
          return <line key={i} x1={x} y1={y} x2={nx} y2={ny} />;
        })}
      </g>
      <g fill="var(--accent)">
        {nodes.map(([x, y], i) => <circle key={i} cx={x} cy={y} r="6" />)}
      </g>
    </svg>
  );
}

export function Red1WhatIDo() {
  const secRef = useRef<HTMLElement | null>(null);
  const reduced = useReducedMotion();
  const [online, setOnline] = useState(true);
  const [mounted, setMounted] = useState(false);
  const [active, setActive] = useState(false);
  const [theme, setTheme] = useState<"dark" | "light">("dark");

  useEffect(() => {
    const root = document.documentElement;
    const sync = () => setTheme(root.dataset.theme === "light" ? "light" : "dark");
    sync();
    const obs = new MutationObserver(sync);
    obs.observe(root, { attributes: true, attributeFilter: ["data-theme"] });
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    const el = secRef.current;
    if (!el || reduced || !window.WebGLRenderingContext) return;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setMounted(true);
          setActive(!document.hidden);
        } else {
          setActive(false);
        }
      },
      { rootMargin: "150px 0px", threshold: 0.05 }
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, [reduced]);

  return (
    <section id="resilience" ref={secRef} className="red1-whatido" aria-label="What I do">
      <div className="red1-whatido-inner">
        {/* Left: Giant WHAT I DO + Interactive Lavender 3D Resilience Engine */}
        <div className="red1-whatido-left">
          <h2 className="red1-whatido-bgtitle">
            WHAT I <span>DO</span>
          </h2>
          <div className="red1-resilience-stage">
            {mounted && !reduced ? (
              <ResilienceScene
                online={online}
                theme={theme}
                active={active}
                accentHex={theme === "light" ? "#6d28d9" : "#c2a4ff"}
              />
            ) : (
              <FallbackSvg online={online} />
            )}
          </div>
          <div className="mt-2 flex flex-col items-center gap-2 text-center">
            <button
              type="button"
              aria-pressed={!online}
              onClick={() => setOnline((v) => !v)}
              className={online ? "red1-pill-btn" : "red1-pill-ghost"}
            >
              {online ? "Cut the cloud" : "Reconnect cloud"}
            </button>
            <p role="status" aria-live="polite" className="font-mono-label text-[11px] text-[var(--muted)]">
              {online
                ? "08 nodes / cloud-relayed · drag to inspect"
                : "Cloud severed — routing peer-to-peer (illustrative sim)"}
            </p>
          </div>
        </div>

        {/* Right: Iconic Dashed Corner-Bracket Wireframe Cards */}
        <div className="red1-bracket-stack">
          <article className="red1-bracket-card">
            <span className="red1-corner tl" aria-hidden="true" />
            <span className="red1-corner tr" aria-hidden="true" />
            <span className="red1-corner bl" aria-hidden="true" />
            <span className="red1-corner br" aria-hidden="true" />
            <h3 className="red1-bracket-title">FULL-STACK</h3>
            <p className="red1-bracket-sub">Modern web apps, APIs &amp; real-time tooling</p>
            <p className="red1-bracket-desc">
              Building responsive, production-grade frontends and resilient backends with Next.js,
              React 19, TypeScript, FastAPI, PostgreSQL, and Redis — optimized for low bandwidth and
              offline reliability.
            </p>
            <div className="red1-chip-row">
              {["Next.js", "React 19", "TypeScript", "FastAPI", "PostgreSQL", "Tailwind", "Three.js"].map((t) => (
                <span key={t} className="red1-chip">{t}</span>
              ))}
            </div>
          </article>

          <article className="red1-bracket-card">
            <span className="red1-corner tl" aria-hidden="true" />
            <span className="red1-corner tr" aria-hidden="true" />
            <span className="red1-corner bl" aria-hidden="true" />
            <span className="red1-corner br" aria-hidden="true" />
            <h3 className="red1-bracket-title">SYSTEMS &amp; SECURITY</h3>
            <p className="red1-bracket-sub">Offline-first protocols &amp; OWASP 2025 automation</p>
            <p className="red1-bracket-desc">
              Engineering zero-cloud P2P file transfer in Rust (166 MB/s Wi-Fi), BLE disaster-response
              meshes, and deterministic security scanners — winner of{" "}
              <strong style={{ color: "var(--accent)" }}>1st Place at Spirit 3.0 Buildathon</strong>.
            </p>
            <div className="red1-chip-row">
              {["Rust", "BLAKE3", "X25519", "Flutter", "BLE / Wi-Fi Direct", "Nuclei", "SSRF Pinning"].map((t) => (
                <span key={t} className="red1-chip">{t}</span>
              ))}
            </div>
          </article>
        </div>
      </div>
    </section>
  );
}
