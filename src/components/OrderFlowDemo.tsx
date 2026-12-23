"use client";

import { useState } from "react";

const STEPS = [
  {
    id: "order",
    tab: "01 · Storefront",
    heading: "Guest inquiry submitted (no login wall)",
    previewTitle: "Custom Sheesham Dining Set · 72×36 in",
    lines: [
      "Timber: Solid Sheesham · Matte Walnut finish",
      "Buyer mode: Guest phone inquiry (zero account friction)",
      "Rate-limit guard: Upstash Redis sliding window (fallback ready)",
    ],
    badge: "Saved to Neon Postgres",
  },
  {
    id: "whatsapp",
    tab: "02 · WhatsApp",
    heading: "Dual dispatch via Meta WhatsApp Cloud API",
    previewTitle: "Workshop Alert + Buyer Confirmation",
    lines: [
      "Owner alert: New inquiry with dimensions & timber spec",
      "Customer ping: Order reference acknowledged on WhatsApp",
      "Fallback: Direct WhatsApp thread link when API token absent",
    ],
    badge: "Delivered to shop phone",
  },
  {
    id: "invoice",
    tab: "03 · GST Desk",
    heading: "One-click immutable GST tax invoice",
    previewTitle: "Invoice INV-2026-0042 · A4 Print Ready",
    lines: [
      "Line items: Custom carpentry + delivery + discount",
      "Tax split: Intra-state CGST + SGST or inter-state IGST",
      "Auditability: Number locked on issue in /admin/invoices",
    ],
    badge: "Immutable INV record",
  },
];

export function OrderFlowDemo() {
  const [idx, setIdx] = useState(0);
  const current = STEPS[idx];

  return (
    <section
      aria-labelledby="order-flow-heading"
      className="my-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3
          id="order-flow-heading"
          className="text-lg font-semibold tracking-tight text-[var(--text)]"
        >
          Order-to-invoice phone workflow
        </h3>
        <span className="font-mono-label text-[11px] text-[var(--accent)]">
          Schematic flow · Sample non-customer data
        </span>
      </div>

      <div className="mt-4 flex flex-wrap gap-2" role="tablist" aria-label="Workshop workflow stages">
        {STEPS.map((s, i) => (
          <button
            key={s.id}
            type="button"
            role="tab"
            aria-selected={i === idx}
            onClick={() => setIdx(i)}
            className={`font-mono-label cursor-pointer rounded-full border px-3.5 py-1.5 text-xs transition-colors ${
              i === idx
                ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-black"
                : "border-[var(--border)] bg-[var(--bg)] text-[var(--muted)] hover:text-[var(--text)]"
            }`}
          >
            {s.tab}
          </button>
        ))}
      </div>

      <div className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 sm:p-5">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <p className="font-mono-label text-xs text-[var(--accent)]">{current.heading}</p>
          <span className="pill live">{current.badge}</span>
        </div>
        <h4 className="mt-2 text-base font-semibold text-[var(--text)]">{current.previewTitle}</h4>
        <ul className="mt-3 space-y-1.5 text-xs text-[var(--muted)]">
          {current.lines.map((line) => (
            <li key={line} className="flex items-start gap-2">
              <span aria-hidden="true" className="text-[var(--accent)]">
                →
              </span>
              <span>{line}</span>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
