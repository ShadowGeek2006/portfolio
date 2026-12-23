"use client";

import { useEffect, useRef, useState } from "react";
import { AmbientVisual } from "./AmbientVisual";

const MILESTONES = [
  {
    role: "Full-Stack & Systems Builder",
    sub: "B.Tech undergrad student",
    year: "NOW",
    desc: "Building offline-first systems, autonomous developer tooling, and security pipelines while actively open to software engineering and full-stack internships.",
  },
  {
    role: "1st Place · Spirit 3.0 Buildathon",
    sub: "SecureScan+ & FinGuard",
    year: "2026",
    desc: "Won 1st Place with a modular OWASP Top 10 (2025) scanner featuring SSRF DNS pinning, 4 scan tiers, SARIF/PDF/HTML reports, and an isolated UPI QR payee verifier.",
  },
  {
    role: "Core Systems Engineering",
    sub: "Entropy-Studios01 (5-person team)",
    year: "2026",
    desc: "Shipped HyperDrop (Rust P2P transfer hitting 166.13 MB/s Wi-Fi & 3.82 GB/s BLAKE3 hashing) and SETU (offline BLE + Wi-Fi Direct disaster mesh with 27 passing invariants).",
  },
  {
    role: "Automation & AI Tooling",
    sub: "ShadowGeek2006 · Solo & Org",
    year: "2025",
    desc: "Engineered AdEngine (Remotion + FastAPI video platform), LOBBY Clipper, AI Video Engine, Dual-Agent Orchestrator, and NearSense (Kotlin acoustic ToF ranging, 82 unit tests).",
  },
];

export function Red1Timeline() {
  const wrapRef = useRef<HTMLDivElement | null>(null);
  const [progress, setProgress] = useState(0.28);

  useEffect(() => {
    const update = () => {
      const el = wrapRef.current;
      if (!el) return;
      const r = el.getBoundingClientRect();
      const vh = window.innerHeight;
      const p = (vh * 0.62 - r.top) / Math.max(1, r.height);
      setProgress(Math.max(0.08, Math.min(1, p)));
    };
    update();
    window.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      window.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  return (
    <section className="red1-timeline-sec overflow-hidden" aria-label="Career and milestones">
      <AmbientVisual variant="signal-field" />
      <div className="relative z-10 mx-auto max-w-[1220px] text-center">
        <h2 className="red1-sec-heading">
          My journey <span>&amp;</span>
          <br />
          milestones
        </h2>
      </div>

      <div ref={wrapRef} className="red1-timeline">
        <div className="red1-timeline-track" aria-hidden="true">
          <div className="red1-timeline-fill" style={{ height: `${progress * 100}%` }}>
            <span className="red1-timeline-orb" />
          </div>
        </div>

        {MILESTONES.map((m, idx) => (
          <div key={`${m.year}-${idx}`} className="red1-tl-row">
            <div className="red1-tl-left">
              <h3 className="red1-tl-role">{m.role}</h3>
              <p className="red1-tl-sub">{m.sub}</p>
            </div>
            <div className="red1-tl-year">{m.year}</div>
            <p className="red1-tl-desc">{m.desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
