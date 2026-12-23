"use client";

import { useEffect, useState } from "react";

const LOG_LINES = [
  "$ securescan run --target http://127.0.0.1:8080/dvwa-local --profile deep --authorized",
  "[auth] POST /authorize confirmed local loopback lab target (SSRF private-range block active)",
  "[dns-pin] Resolved 127.0.0.1 -> pinned socket, external egress disabled",
  "[headers] Missing Content-Security-Policy, X-Frame-Options, Strict-Transport-Security",
  "[tls] Plaintext HTTP local lab fixture -> flagged transport weakness",
  "[finguard] Checking UPI QR URI parity against payment page merchant ID...",
  "[finguard] PASS: merchant VPA matches signed page metadata (0 tampering findings)",
  "[rules] Mapped 4 findings to OWASP Top 10 (2025) A02 / A05",
  "[report] Wrote normalized SARIF 2.1.0 + HTML + PDF + CSV from shared context (0.42s)",
];

export function ScanReplayDemo() {
  const [step, setStep] = useState(4);
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    if (!playing) return;
    if (step >= LOG_LINES.length) {
      setPlaying(false);
      return;
    }
    const id = window.setTimeout(() => setStep((s) => s + 1), 480);
    return () => window.clearTimeout(id);
  }, [playing, step]);

  const togglePlay = () => {
    if (step >= LOG_LINES.length) setStep(1);
    setPlaying((p) => !p);
  };

  return (
    <section
      aria-labelledby="scan-replay-heading"
      className="my-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3
          id="scan-replay-heading"
          className="text-lg font-semibold tracking-tight text-[var(--text)]"
        >
          Bundled local-target scan replay
        </h3>
        <span className="font-mono-label text-[11px] text-[var(--accent)]">
          Offline sample · Never scans live URLs
        </span>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
        Replays a pre-recorded output sequence against an intentionally vulnerable local lab fixture
        and FinGuard UPI verification check.
      </p>

      <div
        className="mt-4 overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 font-mono-label text-xs leading-6"
        role="region"
        aria-live="polite"
        aria-label="Scanner terminal replay"
      >
        {LOG_LINES.slice(0, step).map((line, i) => (
          <div
            key={line}
            className={
              i === 0
                ? "text-[var(--accent)]"
                : line.includes("PASS") || line.includes("[report]")
                  ? "text-[var(--ok)]"
                  : line.includes("Missing") || line.includes("flagged")
                    ? "text-[var(--text)]"
                    : "text-[var(--muted)]"
            }
          >
            {line}
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center gap-2.5">
        <button
          type="button"
          onClick={togglePlay}
          className="cursor-pointer rounded-full bg-[var(--accent)] px-4 py-1.5 text-xs font-semibold text-black"
        >
          {playing ? "Pause replay" : step >= LOG_LINES.length ? "Replay scan" : "Play replay"}
        </button>
        <button
          type="button"
          onClick={() => {
            setPlaying(false);
            setStep(LOG_LINES.length);
          }}
          className="font-mono-label cursor-pointer rounded-full border border-[var(--border)] bg-[var(--bg)] px-3.5 py-1.5 text-xs text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
        >
          Show full log ({step}/{LOG_LINES.length})
        </button>
      </div>
    </section>
  );
}
