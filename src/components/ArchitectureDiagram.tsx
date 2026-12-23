"use client";

import { useState } from "react";

interface DiagramNode {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
  w: number;
  h: number;
  accent?: boolean;
  detail: string;
}

interface DiagramEdge {
  from: string;
  to: string;
  dashed?: boolean;
}

interface DiagramSpec {
  caption: string;
  nodes: DiagramNode[];
  edges: DiagramEdge[];
}

const DIAGRAMS: Record<string, DiagramSpec> = {
  "furniture-web-service": {
    caption: "Click any node to inspect how customer inquiries, rate limiting, WhatsApp dispatch, and GST invoicing connect.",
    nodes: [
      { id: "customer", label: "Guest Browser", sub: "No login wall", x: 20, y: 85, w: 145, h: 58, detail: "Guests browse room/timber catalogs, dimension blueprints, and submit inquiries without accounts." },
      { id: "nextjs", label: "Next.js 14 App", sub: "Vercel + API routes", x: 225, y: 85, w: 155, h: 58, accent: true, detail: "Handles catalog rendering, inquiry dispatch, and protected /admin order & invoice routes." },
      { id: "redis", label: "Upstash Redis", sub: "Rate limit + fallback", x: 225, y: 12, w: 155, h: 50, detail: "Sliding-window API rate limiting via @upstash/ratelimit with an automatic local in-memory bucket fallback." },
      { id: "neon", label: "Neon Postgres", sub: "Orders & INV records", x: 440, y: 20, w: 155, h: 56, detail: "Stores catalog items, custom carpentry adjustments, and immutable INV-YYYY-XXXX GST invoices." },
      { id: "wa", label: "WhatsApp Cloud", sub: "Dual dispatch", x: 440, y: 100, w: 155, h: 56, detail: "Meta WhatsApp Cloud API alerts the workshop owner and acknowledges the buyer automatically." },
      { id: "admin", label: "Admin / Invoice", sub: "1-click CGST/IGST", x: 440, y: 178, w: 155, h: 54, detail: "Generates print-ready A4 GST tax invoices with intra-state CGST+SGST or inter-state IGST math." },
    ],
    edges: [
      { from: "customer", to: "nextjs" },
      { from: "nextjs", to: "redis", dashed: true },
      { from: "nextjs", to: "neon" },
      { from: "nextjs", to: "wa" },
      { from: "admin", to: "neon" },
      { from: "nextjs", to: "admin", dashed: true },
    ],
  },
  securescan: {
    caption: "Stateless linear scanner pipeline with SSRF-hardened fetching, deterministic rule mapping, and FinGuard isolation.",
    nodes: [
      { id: "auth", label: "URL + Auth Gate", sub: "SSRF + DNS pin", x: 20, y: 85, w: 145, h: 58, accent: true, detail: "Validates target URL, blocks private/metadata IPv4/IPv6 ranges, and pins DNS before connecting." },
      { id: "recon", label: "Headers & Tech", sub: "TLS + Fingerprint", x: 215, y: 30, w: 155, h: 56, detail: "Inspects 6 security headers, TLS metadata, and server/framework signatures." },
      { id: "tools", label: "Tool Runners", sub: "Nuclei / WhatWeb / SSLyze", x: 215, y: 138, w: 155, h: 56, detail: "Tiered profiles (Quick → Brahmastra) orchestrate external scanners plus isolated FinGuard QR/UPI checks." },
      { id: "rules", label: "Rule Engine", sub: "OWASP 2025 + Score", x: 420, y: 85, w: 155, h: 58, detail: "Normalizes findings, maps to OWASP Top 10 (2025), and applies capped category risk weights." },
      { id: "reports", label: "Shared Reports", sub: "SARIF / HTML / PDF", x: 615, y: 85, w: 145, h: 58, detail: "One normalized report context feeds TXT, Jinja2 HTML, ReportLab PDF, Matplotlib charts, CSV, and SARIF." },
    ],
    edges: [
      { from: "auth", to: "recon" },
      { from: "auth", to: "tools" },
      { from: "recon", to: "rules" },
      { from: "tools", to: "rules" },
      { from: "rules", to: "reports" },
    ],
  },
  hyperdrop: {
    caption: "Zero-cloud local P2P pipeline: UDP discovery → X25519 + SAS verification → streaming 4 MiB BLAKE3/AEAD transfer.",
    nodes: [
      { id: "discover", label: "UDP Discovery", sub: "Port 48190 LAN", x: 20, y: 85, w: 140, h: 58, detail: "Finds peers on the local subnet with zero internet or rendezvous server." },
      { id: "handshake", label: "X25519 + SAS", sub: "6-digit MITM check", x: 200, y: 85, w: 148, h: 58, accent: true, detail: "Ephemeral Diffie-Hellman key exchange + HKDF-SHA256 6-digit SAS verification across both screens." },
      { id: "stream", label: "BLAKE3 + mmap", sub: "4 MiB chunks <=28MB", x: 388, y: 85, w: 156, h: 58, detail: "SIMD BLAKE3 Merkle chunking (3.82 GB/s) and ChaCha20-Poly1305 AEAD frames with bounded 4 MiB RAM windows." },
      { id: "guard", label: "RAII File Guard", sub: "15ms abort cleanup", x: 584, y: 85, w: 156, h: 58, detail: "Atomic destination creation and Drop-based cleanup unlink partial staging files immediately on cancel/drop." },
    ],
    edges: [
      { from: "discover", to: "handshake" },
      { from: "handshake", to: "stream" },
      { from: "stream", to: "guard" },
    ],
  },
  setu: {
    caption: "Offline phone-to-phone SOS relay across BLE/Wi-Fi Direct into edge upload and responder triage.",
    nodes: [
      { id: "citizen", label: "Citizen Device", sub: "Flutter + Kotlin", x: 20, y: 85, w: 145, h: 58, detail: "Creates signed SOS packets offline when cellular networks and internet backhaul are down." },
      { id: "mesh", label: "Priority Mesh", sub: "AdaptiveTtl + BLE", x: 210, y: 85, w: 155, h: 58, accent: true, detail: "Relays packets over BLE & Wi-Fi Direct; CRITICAL packets bypass routine queue traffic with bounded TTL." },
      { id: "edge", label: "Edge Gateway", sub: "Any online peer", x: 410, y: 85, w: 145, h: 58, detail: "First device reaching cellular/Wi-Fi connectivity uploads deduplicated packets to FastAPI." },
      { id: "dash", label: "Triage & Ops", sub: "FastAPI + React", x: 600, y: 85, w: 145, h: 58, detail: "Runs AI triage on incoming incident payloads and updates the React responder control-room dashboard." },
    ],
    edges: [
      { from: "citizen", to: "mesh" },
      { from: "mesh", to: "edge" },
      { from: "edge", to: "dash" },
    ],
  },
};

export function ArchitectureDiagram({ id }: { id: string }) {
  const spec = DIAGRAMS[id];
  const [selectedId, setSelectedId] = useState<string>(spec?.nodes[1]?.id ?? spec?.nodes[0]?.id ?? "");

  if (!spec) return null;

  const nodeMap = new Map(spec.nodes.map((n) => [n.id, n]));
  const selectedNode = nodeMap.get(selectedId) ?? spec.nodes[0];

  return (
    <figure className="my-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4">
      <div className="overflow-x-auto">
        <svg
          viewBox="0 0 770 245"
          className="h-auto w-full min-w-[580px]"
          role="img"
          aria-label={`Interactive system architecture diagram for ${id}`}
        >
          <defs>
            <marker
              id={`arrow-${id}`}
              viewBox="0 0 10 10"
              refX="8"
              refY="5"
              markerWidth="6"
              markerHeight="6"
              orient="auto-start-reverse"
            >
              <path d="M 0 1 L 10 5 L 0 9 z" fill="var(--muted)" />
            </marker>
          </defs>

          {spec.edges.map((edge, idx) => {
            const from = nodeMap.get(edge.from);
            const to = nodeMap.get(edge.to);
            if (!from || !to) return null;
            const highlighted = selectedId === from.id || selectedId === to.id;
            const x1 = from.x + from.w;
            const y1 = from.y + from.h / 2;
            const x2 = to.x;
            const y2 = to.y + to.h / 2;
            const startX = from.x === to.x ? from.x + from.w / 2 : x1;
            const startY = from.x === to.x ? (from.y < to.y ? from.y + from.h : from.y) : y1;
            const endX = from.x === to.x ? to.x + to.w / 2 : x2;
            const endY = from.x === to.x ? (from.y < to.y ? to.y : to.y + to.h) : y2;

            return (
              <line
                key={`${edge.from}-${edge.to}-${idx}`}
                x1={startX}
                y1={startY}
                x2={endX}
                y2={endY}
                stroke={highlighted ? "var(--accent)" : "var(--border)"}
                strokeWidth={highlighted ? 2 : 1.5}
                strokeDasharray={edge.dashed ? "5 4" : undefined}
                className={highlighted ? "diagram-flow" : undefined}
                markerEnd={`url(#arrow-${id})`}
              />
            );
          })}

          {spec.nodes.map((node) => {
            const isSelected = node.id === selectedId;
            return (
              <g
                key={node.id}
                onClick={() => setSelectedId(node.id)}
                className="cursor-pointer"
                role="button"
                tabIndex={0}
                aria-label={`${node.label}: ${node.detail}`}
                onKeyDown={(e) => {
                  if (e.key === "Enter" || e.key === " ") {
                    e.preventDefault();
                    setSelectedId(node.id);
                  }
                }}
              >
                <rect
                  x={node.x}
                  y={node.y}
                  width={node.w}
                  height={node.h}
                  rx="10"
                  fill="var(--bg)"
                  stroke={isSelected ? "var(--accent)" : node.accent ? "color-mix(in srgb, var(--accent) 45%, var(--border))" : "var(--border)"}
                  strokeWidth={isSelected ? 1.8 : 1.2}
                />
                <text
                  x={node.x + 12}
                  y={node.y + 24}
                  fill="var(--text)"
                  fontSize="13"
                  fontWeight="600"
                  fontFamily="var(--font-geist-sans), system-ui, sans-serif"
                >
                  {node.label}
                </text>
                <text
                  x={node.x + 12}
                  y={node.y + 42}
                  fill="var(--muted)"
                  fontSize="10.5"
                  fontFamily="var(--font-geist-mono), monospace"
                >
                  {node.sub}
                </text>
              </g>
            );
          })}
        </svg>
      </div>

      <figcaption className="mt-3 flex flex-col gap-1 border-t border-[var(--border)] pt-3 text-xs sm:flex-row sm:items-baseline sm:justify-between">
        <span className="text-[var(--text)]">
          <span className="font-mono-label mr-2 text-[var(--accent)]">{selectedNode.label}:</span>
          {selectedNode.detail}
        </span>
        <span className="font-mono-label shrink-0 text-[11px] text-[var(--muted)]">
          Click nodes to inspect
        </span>
      </figcaption>
    </figure>
  );
}
