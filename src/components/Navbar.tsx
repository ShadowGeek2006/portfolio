"use client";

import dynamic from "next/dynamic";
import Link from "next/link";
import { useEffect, useState } from "react";
import { SITE } from "@/data/site";

const CommandPaletteModal = dynamic(
  () => import("./CommandPalette").then((mod) => mod.CommandPaletteModal),
  { ssr: false }
);

const NAV_LINKS = [
  { label: "About", href: "/#about" },
  { label: "Work", href: "/#work" },
  { label: "Contact", href: "/#contact" },
];

export function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteMounted, setPaletteMounted] = useState(false);
  const [copied, setCopied] = useState(false);

  // Global Ctrl+K / Cmd+K palette shortcut
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteMounted(true);
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  function copyEmail() {
    navigator.clipboard?.writeText(SITE.email).catch(() => {});
    setCopied(true);
    window.setTimeout(() => setCopied(false), 1600);
  }

  return (
    <>
      {/* Exact red1-for-hek Top Minimal Header: AY · email · ABOUT WORK CONTACT */}
      <header className="red1-header">
        <Link href="/#intro" className="red1-brand" aria-label={SITE.name}>
          AY<span>.</span>
        </Link>

        <button
          type="button"
          onClick={copyEmail}
          className="red1-email-center"
          title="Click to copy email"
        >
          {copied ? "Copied email ✓" : SITE.email}
        </button>

        <nav className="red1-nav-links" aria-label="Primary">
          {NAV_LINKS.map((item) => (
            <Link key={item.href} href={item.href} className="red1-nav-link">
              {item.label}
            </Link>
          ))}
        </nav>

        <button
          type="button"
          onClick={() => setMenuOpen((o) => !o)}
          aria-expanded={menuOpen}
          aria-label="Toggle menu"
          className="red1-mob-btn justify-self-end"
        >
          <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            {menuOpen ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 8h16M4 16h16" />}
          </svg>
        </button>
      </header>

      {/* Fixed Bottom-Left Social Icons */}
      <div className="red1-socials" aria-label="Social links">
        <a
          href={SITE.githubPersonal}
          target="_blank"
          rel="noopener noreferrer"
          className="red1-social-icon"
          aria-label="GitHub Personal"
          title={SITE.githubPersonalHandle}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
            <path d="M12 2a10 10 0 0 0-3.16 19.49c.5.09.68-.22.68-.48v-1.7c-2.78.6-3.37-1.34-3.37-1.34-.45-1.16-1.11-1.47-1.11-1.47-.91-.62.07-.61.07-.61 1 .07 1.53 1.03 1.53 1.03.89 1.52 2.34 1.08 2.91.83.09-.65.35-1.08.63-1.33-2.22-.25-4.56-1.11-4.56-4.95 0-1.09.39-1.99 1.03-2.69-.1-.25-.45-1.27.1-2.65 0 0 .84-.27 2.75 1.02A9.56 9.56 0 0 1 12 6.8c.85 0 1.71.11 2.51.33 1.91-1.29 2.75-1.02 2.75-1.02.55 1.38.2 2.4.1 2.65.64.7 1.03 1.6 1.03 2.69 0 3.85-2.34 4.7-4.57 4.94.36.31.68.92.68 1.85v2.75c0 .27.18.58.69.48A10 10 0 0 0 12 2Z" />
          </svg>
        </a>
        <a
          href={SITE.githubOrg}
          target="_blank"
          rel="noopener noreferrer"
          className="red1-social-icon"
          aria-label="Entropy-Studios01 Org"
          title={SITE.githubOrgHandle}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <circle cx="12" cy="12" r="3" />
            <circle cx="5" cy="6" r="2" />
            <circle cx="19" cy="6" r="2" />
            <circle cx="12" cy="20" r="2" />
            <path d="m7 7.5 3.2 2.8M17 7.5l-3.2 2.8M12 15v3" />
          </svg>
        </a>
        <a
          href={`mailto:${SITE.email}`}
          className="red1-social-icon"
          aria-label="Email"
          title={SITE.email}
        >
          <svg width="19" height="19" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <rect x="3" y="5" width="18" height="14" rx="2" />
            <path d="m3 7 9 6 9-6" />
          </svg>
        </a>
      </div>

      {/* Fixed Bottom-Right Cue matching red1-for-hek's RESUME link */}
      <div className="red1-corner-cue">
        <Link href="/now" className="red1-resume-link">
          <span>/NOW</span>
          <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
            <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
            <path d="M14 2v6h6M8 13h8M8 17h6" />
          </svg>
        </Link>
      </div>

      {/* Mobile Fullscreen Menu */}
      {menuOpen ? (
        <div
          className="fixed inset-0 z-40 flex flex-col justify-center bg-[var(--bg)]/95 px-8 backdrop-blur-xl md:hidden"
          role="dialog"
          aria-modal="true"
        >
          <nav className="flex flex-col gap-6">
            {NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={() => setMenuOpen(false)}
                className="text-4xl font-semibold tracking-tight text-[var(--text)] hover:text-[var(--accent)]"
              >
                {item.label}
              </Link>
            ))}
            <Link
              href="/failure-room"
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-medium text-[var(--muted)] hover:text-[var(--accent)]"
            >
              Failure Room
            </Link>
            <Link
              href="/now"
              onClick={() => setMenuOpen(false)}
              className="text-2xl font-medium text-[var(--muted)] hover:text-[var(--accent)]"
            >
              /now
            </Link>
          </nav>
          <p className="mt-10 font-mono-label text-xs text-[var(--accent)]">{SITE.email}</p>
        </div>
      ) : null}

      {paletteMounted ? (
        <CommandPaletteModal open={paletteOpen} onClose={() => setPaletteOpen(false)} />
      ) : null}
    </>
  );
}
