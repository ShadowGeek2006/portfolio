import type { Metadata } from "next";
import Link from "next/link";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "Now",
  description: `What ${SITE.name} is building and studying right now.`,
};

export default function NowPage() {
  return (
    <div className="mx-auto max-w-[760px] px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/"
        className="font-mono-label inline-flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--accent)]"
      >
        ← Back home
      </Link>

      <header className="mt-6 border-b border-[var(--border)] pb-6">
        <span className="font-mono-label text-xs text-[var(--accent)]">Updated December 2026</span>
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-[var(--text)]">
          Now
        </h1>
        <p className="mt-2 text-sm text-[var(--muted)]">
          Monthly log of what I&apos;m shipping, studying, and preparing for internships.
        </p>
      </header>

      <div className="mt-8 space-y-6">
        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="text-base font-semibold text-[var(--text)]">Academics &amp; internships</h2>
          <p className="mt-2 text-sm leading-relaxed text-[var(--muted)]">
            In my 2nd year (3rd semester) B.Tech at United College of Engineering and Research
            (AKTU). Preparing core data structures, systems fundamentals, and packaging my shipped
            builds into verified case studies for upcoming internship applications.
          </p>
        </section>

        <section className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-5">
          <h2 className="text-base font-semibold text-[var(--text)]">Current engineering focus</h2>
          <ul className="mt-2 list-disc space-y-2 pl-5 text-sm text-[var(--muted)]">
            <li>
              Finalizing this portfolio with real screenshots, measured client metrics for{" "}
              <Link href="/work/furniture-web-service" className="text-[var(--text)] underline">
                Maa Samay Sitla
              </Link>
              , and local target demo captures for{" "}
              <Link href="/work/securescan" className="text-[var(--text)] underline">
                SecureScan+
              </Link>
              .
            </li>
            <li>
              Advancing <strong className="text-[var(--text)]">AdEngine</strong> with the{" "}
              <span className="font-mono-label">{SITE.githubOrgHandle}</span> team.
            </li>
            <li>
              Planning physical multi-device radio latency runs for{" "}
              <Link href="/work/setu" className="text-[var(--text)] underline">
                SETU
              </Link>{" "}
              and{" "}
              <Link href="/work/hyperdrop" className="text-[var(--text)] underline">
                HyperDrop
              </Link>
              .
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
}
