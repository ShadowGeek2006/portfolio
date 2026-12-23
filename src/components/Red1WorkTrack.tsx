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
  image: string;
  badge?: string;
}

const WORK_ITEMS: WorkItem[] = [
  {
    num: "01",
    title: "HyperDrop",
    category: "Zero-Cloud Rust P2P",
    tools: "Rust, Tauri v2, React 19, Kotlin, BLAKE3, X25519, ChaCha20",
    href: "/work/hyperdrop",
    image: "/work/cards/hyperdrop.jpg",
  },
  {
    num: "02",
    title: "SETU Mesh",
    category: "Offline Disaster Relay",
    tools: "Flutter, Kotlin, BLE, Wi-Fi Direct, FastAPI, React",
    href: "/work/setu",
    image: "/work/cards/setu.jpg",
  },
  {
    num: "03",
    title: "SecureScan+ & FinGuard",
    category: "Security · OWASP 2025",
    tools: "Python 3, FastAPI, Nuclei, SSLyze, WhatWeb, ReportLab, SARIF",
    href: "/work/securescan",
    image: "/work/cards/securescan.jpg",
    badge: "★ 1st Place · Spirit 3.0",
  },
  {
    num: "04",
    title: "NearSense",
    category: "Acoustic P2P Ranging",
    tools: "Kotlin, Jetpack Compose, BLE, TW-ToF (82 unit tests)",
    href: "https://github.com/ShadowGeek2006/NearSense",
    external: true,
    image: "/work/cards/nearsense.jpg",
  },
  {
    num: "05",
    title: "AdEngine",
    category: "Media Automation",
    tools: "TypeScript, React, Remotion, FastAPI, FFmpeg",
    href: "https://github.com/ShadowGeek2006/adengine",
    external: true,
    image: "/work/cards/adengine.jpg",
  },
];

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

              <div className="red1-work-media">
                <Image
                  src={item.image}
                  alt={`${item.title} showcase artwork`}
                  fill
                  sizes="(min-width: 768px) 480px, 86vw"
                  className="object-cover"
                />
                {item.badge ? (
                  <span className="font-mono-label absolute bottom-2.5 left-2.5 rounded-full bg-[var(--accent)] px-3 py-1 text-[10px] font-bold text-[#120c18] shadow-lg">
                    {item.badge}
                  </span>
                ) : null}
              </div>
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
