import Link from "next/link";
import { AmbientVisual } from "@/components/AmbientVisual";
import { CopyEmailButton } from "@/components/CopyEmailButton";
import { Red1Hero } from "@/components/Red1Hero";
import { Red1TechCloud } from "@/components/Red1TechCloud";
import { Red1Timeline } from "@/components/Red1Timeline";
import { Red1WhatIDo } from "@/components/Red1WhatIDo";
import { Red1WorkTrack } from "@/components/Red1WorkTrack";
import { SITE } from "@/data/site";

export default function HomePage() {
  return (
    <div>
      {/* 1. 3-Column Obsidian/Lavender Hero */}
      <Red1Hero />

      {/* 2. About Me Editorial Statement */}
      <section id="about" className="red1-about overflow-hidden" aria-label="About me">
        <AmbientVisual variant="pulse-rings" />
        <div className="red1-about-inner relative z-10">
          <p className="red1-eyebrow">About Me</p>
          <p className="red1-about-text">
            I&apos;m <em>{SITE.name}</em>, a Full-Stack Developer and B.Tech undergrad student. I build{" "}
            <em>offline-first systems</em>, encrypted P2P engines in Rust, and
            autonomous security tooling — winner of{" "}
            <em>1st Place at Spirit 3.0 Buildathon</em> with SecureScan+ &amp; FinGuard.
          </p>
        </div>
      </section>

      {/* 3. WHAT I DO + Dashed Corner-Bracket Cards + Lavender 3D Resilience Engine */}
      <Red1WhatIDo />

      {/* 4. Glowing Vertical Milestones Timeline */}
      <Red1Timeline />

      {/* 5. Horizontal Vertical-Divider "My Work" Track */}
      <Red1WorkTrack />

      {/* 6. Interactive Floating Tech Stack Cloud */}
      <Red1TechCloud />

      {/* 7. Monumental Editorial Contact & Footer */}
      <footer id="contact" className="red1-footer overflow-hidden">
        <AmbientVisual variant="horizon-mesh" />
        <div className="red1-footer-inner relative z-10">
          <div className="flex flex-wrap items-center justify-center gap-3">
            <Link href="/failure-room" className="red1-pill-ghost">
              Failure Room →
            </Link>
            <a href={`mailto:${SITE.email}`} className="red1-pill-btn">
              Hire Me →
            </a>
            <CopyEmailButton email={SITE.email} />
          </div>

          <h2 className="red1-footer-name">
            AYUSH YADAV
          </h2>

          <div className="red1-footer-grid">
            <div>
              <p className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--muted)]">
                Email
              </p>
              <a
                href={`mailto:${SITE.email}`}
                className="mt-1 block text-base text-[var(--text)] hover:text-[var(--accent)]"
              >
                {SITE.email}
              </a>

              <p className="font-mono-label mt-6 text-[11px] uppercase tracking-wider text-[var(--muted)]">
                Location
              </p>
              <p className="mt-1 text-base text-[var(--text)]">Prayagraj, India · B.Tech undergrad student</p>
            </div>

            <div>
              <p className="font-mono-label mb-2 text-[11px] uppercase tracking-wider text-[var(--muted)]">
                Social &amp; Links
              </p>
              <a
                href={SITE.githubPersonal}
                target="_blank"
                rel="noopener noreferrer"
                className="red1-footer-social-link"
              >
                <span>GitHub</span>
                <span aria-hidden="true">↗</span>
              </a>
              <a
                href={SITE.githubOrg}
                target="_blank"
                rel="noopener noreferrer"
                className="red1-footer-social-link"
              >
                <span>Entropy-Studios01</span>
                <span aria-hidden="true">↗</span>
              </a>
              <Link href="/now" className="red1-footer-social-link">
                <span>/now</span>
                <span aria-hidden="true">↗</span>
              </Link>
              <Link href="/writing/offline-portfolio" className="red1-footer-social-link">
                <span>Offline SW</span>
                <span aria-hidden="true">↗</span>
              </Link>
            </div>

            <div className="flex flex-col justify-between">
              <div>
                <p className="text-lg leading-snug text-[var(--text)]">
                  Designed and Built by{" "}
                  <span style={{ color: "var(--accent)" }}>{SITE.name}</span>
                </p>
                <p className="mt-2 font-mono-label text-xs text-[var(--muted)]">
                  © 2026 · Works offline · Press Ctrl+K to jump
                </p>
              </div>
              <p className="mt-6 font-mono-label text-xs text-[var(--muted)]">
                1st Place Winner · Spirit 3.0 Buildathon
              </p>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
}
