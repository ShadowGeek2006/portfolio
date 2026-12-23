"use client";

import Image from "next/image";
import Link from "next/link";
import { useRef } from "react";
import { AmbientVisual } from "./AmbientVisual";
import { SITE } from "@/data/site";

interface WorkItem {
  num: string;
  title: string;
  category: string;
  tools: string;
  href: string;
  external?: boolean;
  type: "image" | "setu" | "securescan" | "nearsense" | "adengine";
  image?: string;
  badge?: string;
}

const WORK_ITEMS: WorkItem[] = [
  {
    num: "01",
    title: "HyperDrop",
    category: "Zero-Cloud Rust P2P",
    tools: "Rust, Tauri v2, React 19, Kotlin, BLAKE3, X25519, ChaCha20",
    href: "/work/hyperdrop",
    type: "image",
    image: "/work/hyperdrop/sending.png",
  },
  {
    num: "02",
    title: "SETU Mesh",
    category: "Offline Disaster Relay",
    tools: "Flutter, Kotlin, BLE, Wi-Fi Direct, FastAPI, React",
    href: "/work/setu",
    type: "setu",
  },
  {
    num: "03",
    title: "SecureScan+ & FinGuard",
    category: "Security · OWASP 2025",
    tools: "Python 3, FastAPI, Nuclei, SSLyze, WhatWeb, ReportLab, SARIF",
    href: "/work/securescan",
    type: "securescan",
    badge: "★ 1st Place · Spirit 3.0",
  },
  {
    num: "04",
    title: "NearSense",
    category: "Acoustic P2P Ranging",
    tools: "Kotlin, Jetpack Compose, BLE, TW-ToF (82 unit tests)",
    href: "/#contact",
    type: "nearsense",
  },
  {
    num: "05",
    title: "AdEngine",
    category: "Media Automation",
    tools: "TypeScript, React, Remotion, FastAPI, FFmpeg",
    href: "https://github.com/Entropy-Studios01/adengine",
    external: true,
    type: "adengine",
  },
];

function WorkVisual({ item }: { item: WorkItem }) {
  if (item.type === "image" && item.image) {
    return (
      <div className="red1-work-media">
        <Image src={item.image} alt={`${item.title} preview`} fill sizes="460px" className="object-cover" />
      </div>
    );
  }
  if (item.type === "setu") {
    return (
      <div className="red1-work-media flex flex-col justify-between bg-[linear-gradient(135deg,#181124_0%,#0c0910_100%)] p-5">
        <div className="flex items-center justify-between font-mono-label text-[10px] text-[var(--accent)]">
          <span>BLE + WI-FI DIRECT</span>
          <span className="text-[var(--ok)]">27 INVARIANTS PASS</span>
        </div>
        <div className="flex items-center justify-center gap-4">
          <div className="w-24 rounded-xl border border-[var(--border-strong)] bg-[#0f0b14] p-3 text-center">
            <div className="mx-auto mb-1.5 grid h-10 w-10 place-items-center rounded-full bg-[var(--accent)] text-xs font-bold text-[#120c18]">SOS</div>
            <p className="font-mono-label text-[9px] text-[var(--muted)]">HOP 1 · BLE</p>
          </div>
          <span className="font-mono-label text-xs text-[var(--accent)]">→→</span>
          <div className="w-32 space-y-1.5 rounded-xl border border-[var(--border)] bg-[#0f0b14] p-2.5">
            <div className="rounded bg-[#f26d6d]/20 px-2 py-1 font-mono-label text-[9px] text-[#f26d6d]">CRITICAL · SOS</div>
            <div className="rounded bg-[var(--accent)]/20 px-2 py-1 font-mono-label text-[9px] text-[var(--accent)]">HIGH · SHELTER</div>
            <div className="rounded bg-[var(--ok)]/20 px-2 py-1 font-mono-label text-[9px] text-[var(--ok)]">EDGE UPLINK</div>
          </div>
        </div>
        <div className="font-mono-label text-[10px] text-[var(--muted)]">1 / 2 / 3 / 5 / 10-device harness</div>
      </div>
    );
  }
  if (item.type === "securescan") {
    return (
      <div className="red1-work-media grid grid-cols-2 gap-2 bg-[#110d17] p-2.5">
        <div className="relative overflow-hidden rounded border border-[var(--border)] bg-white">
          <Image src="/work/securescan/finguard-index.png" alt="FinGuard QR Check" fill sizes="220px" className="object-cover object-top" />
        </div>
        <div className="relative overflow-hidden rounded border border-[var(--border)] bg-white">
          <Image src="/work/securescan/finguard-diff.png" alt="FinGuard Payee Mismatch Diff" fill sizes="220px" className="object-cover object-top" />
        </div>
        {item.badge ? (
          <span className="font-mono-label absolute bottom-2 left-2 rounded-full bg-[var(--accent)] px-2.5 py-1 text-[10px] font-bold text-[#120c18]">
            {item.badge}
          </span>
        ) : null}
      </div>
    );
  }
  if (item.type === "nearsense") {
    return (
      <div className="red1-work-media flex flex-col justify-between bg-[linear-gradient(135deg,#191229_0%,#0c0910_100%)] p-5">
        <div className="font-mono-label flex justify-between text-[10px] text-[var(--accent)]">
          <span>ACOUSTIC TW-ToF</span>
          <span>82 TESTS</span>
        </div>
        <div className="flex items-center justify-center gap-3">
          {[48, 72, 96].map((sz, i) => (
            <span
              key={sz}
              className="rounded-full border border-[var(--accent)]/50"
              style={{ width: sz, height: sz, opacity: 0.3 + i * 0.25, position: i === 2 ? "relative" : "absolute" }}
            />
          ))}
          <span className="relative font-mono-label text-xs font-bold text-[var(--text)]">CHIRP</span>
        </div>
        <div className="font-mono-label text-[10px] text-[var(--muted)]">Zero-budget Android P2P ranging</div>
      </div>
    );
  }
  return (
    <div className="red1-work-media flex flex-col justify-between bg-[linear-gradient(135deg,#1d142c_0%,#0c0910_100%)] p-5">
      <div className="font-mono-label flex justify-between text-[10px] text-[var(--accent)]">
        <span>REMOTION + FFMPEG</span>
        <span>ENTROPY ORG</span>
      </div>
      <div className="space-y-2">
        <div className="h-3 w-4/5 rounded bg-[var(--accent)]/60" />
        <div className="h-3 w-3/5 rounded bg-white/20" />
        <div className="h-3 w-11/12 rounded bg-[var(--accent-deep)]/55" />
      </div>
      <div className="font-mono-label text-[10px] text-[var(--muted)]">Multi-track timelines · LUT grading · Batch render</div>
    </div>
  );
}

export function Red1WorkTrack() {
  const trackRef = useRef<HTMLDivElement | null>(null);

  const nudge = (dir: -1 | 1) => {
    trackRef.current?.scrollBy({ left: dir * 480, behavior: "smooth" });
  };

  return (
    <section id="work" className="red1-work-sec overflow-hidden" aria-label="My Work">
      <AmbientVisual variant="star-drift" />
      <div className="red1-work-head relative z-10">
        <div>
          <h2 className="red1-sec-heading">
            My <span>Work</span>
          </h2>
        </div>
        <div className="red1-track-controls">
          <span className="font-mono-label mr-2 hidden text-[11px] text-[var(--muted)] sm:inline">
            Scroll horizontally →
          </span>
          <button type="button" onClick={() => nudge(-1)} className="red1-circle-btn" aria-label="Previous project">
            ←
          </button>
          <button type="button" onClick={() => nudge(1)} className="red1-circle-btn" aria-label="Next project">
            →
          </button>
        </div>
      </div>

      <div ref={trackRef} className="red1-work-track relative z-10">
        {WORK_ITEMS.map((item) => {
          const inner = (
            <>
              <div>
                <div className="red1-work-top">
                  <span className="red1-work-num">{item.num}</span>
                  <div className="red1-work-meta">
                    <h3 className="red1-work-name">{item.title}</h3>
                    <p className="red1-work-cat">{item.category}</p>
                  </div>
                </div>
                <div className="red1-work-tools">
                  <strong>Tools &amp; features</strong>
                  <span>{item.tools}</span>
                </div>
              </div>
              <WorkVisual item={item} />
            </>
          );

          return item.external ? (
            <a
              key={item.num}
              href={item.href}
              target="_blank"
              rel="noopener noreferrer"
              className="red1-work-card"
            >
              {inner}
            </a>
          ) : (
            <Link key={item.num} href={item.href} className="red1-work-card">
              {inner}
            </Link>
          );
        })}

        <div className="red1-work-more">
          <h3 className="text-3xl font-semibold text-[var(--text)]">Want to see more?</h3>
          <p className="mt-3 max-w-[26ch] text-sm text-[var(--muted)]">
            Inspect failure post-mortems, prototypes, and all open-source repositories.
          </p>
          <div className="mt-6 flex flex-col gap-3">
            <Link href="/failure-room" className="red1-pill-btn">
              Failure Room →
            </Link>
            <a
              href={SITE.githubPersonal}
              target="_blank"
              rel="noopener noreferrer"
              className="red1-pill-ghost"
            >
              All GitHub Repos ↗
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}
