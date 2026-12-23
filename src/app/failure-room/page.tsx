import type { Metadata } from "next";
import Link from "next/link";
import { FailureRoomClient } from "@/components/FailureRoomClient";

export const metadata: Metadata = {
  title: "Failure Room — Systems Under Pressure",
  description:
    "Interactive state-machine walkthrough of how HyperDrop, SecureScan+, and SETU handle chunk tampering, SSRF probes, and relay node drops.",
};

export default function FailureRoomPage() {
  return (
    <div className="mx-auto max-w-[900px] px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/"
        className="font-mono-label inline-flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--accent)]"
      >
        ← Back home
      </Link>

      <header className="mt-6 border-b border-[var(--border)] pb-6">
        <span className="font-mono-label text-xs text-[var(--accent)]">
          Failure Room · Systems under pressure
        </span>
        <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
          How these systems behave when things break
        </h1>
        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
          Most portfolios only show the happy path. Inject a fault below to step through the real
          recovery and containment paths designed into HyperDrop, SecureScan+, and SETU.
        </p>
      </header>

      <div className="mt-8">
        <FailureRoomClient />
      </div>
    </div>
  );
}
