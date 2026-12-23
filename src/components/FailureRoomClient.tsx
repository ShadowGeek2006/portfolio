"use client";

import { useState } from "react";

type ScenarioId = "hyperdrop" | "securescan" | "setu";
type NodeState = "ok" | "active" | "failed" | "blocked";

interface SimNode {
  id: string;
  label: string;
  sub: string;
  x: number;
  y: number;
}

interface SimEdge {
  from: string;
  to: string;
}

interface ScenarioConfig {
  id: ScenarioId;
  tab: string;
  title: string;
  summary: string;
  caseStudyHref: string;
  nodes: SimNode[];
  edges: SimEdge[];
}

const SCENARIOS: Record<ScenarioId, ScenarioConfig> = {
  hyperdrop: {
    id: "hyperdrop",
    tab: "A · HyperDrop",
    title: "Interrupted transfer & Merkle chunk tampering",
    summary:
      "Trigger a mid-stream connection drop or bit-flip on chunk #3. BLAKE3 Merkle verification rejects bad chunks, and RAII StagingFileGuard unlinks partial files.",
    caseStudyHref: "/work/hyperdrop",
    nodes: [
      { id: "n1", label: "Sender mmap", sub: "4 MiB window", x: 30, y: 78 },
      { id: "n2", label: "BLAKE3 Merkle", sub: "Chunk hash", x: 205, y: 78 },
      { id: "n3", label: "Wi-Fi Socket", sub: "AEAD frames", x: 380, y: 78 },
      { id: "n4", label: "RAII File Guard", sub: "Atomic / unlink", x: 555, y: 78 },
    ],
    edges: [
      { from: "n1", to: "n2" },
      { from: "n2", to: "n3" },
      { from: "n3", to: "n4" },
    ],
  },
  securescan: {
    id: "securescan",
    tab: "B · SecureScan+",
    title: "SSRF metadata & DNS-rebinding defense",
    summary:
      "Probe http://169.254.169.254/latest/meta-data. SafeFetcher validates IPv4/IPv6 ranges and pins DNS before socket connect.",
    caseStudyHref: "/work/securescan",
    nodes: [
      { id: "n1", label: "Scan Request", sub: "POST /authorize", x: 30, y: 78 },
      { id: "n2", label: "URL Validator", sub: "Scheme + host", x: 205, y: 78 },
      { id: "n3", label: "SafeFetcher", sub: "DNS pin + CIDR", x: 380, y: 78 },
      { id: "n4", label: "Metadata IP", sub: "169.254.169.254", x: 555, y: 78 },
    ],
    edges: [
      { from: "n1", to: "n2" },
      { from: "n2", to: "n3" },
      { from: "n3", to: "n4" },
    ],
  },
  setu: {
    id: "setu",
    tab: "C · SETU",
    title: "Relay node failure & AdaptiveTtl reroute",
    summary:
      "Disable primary relay N2 during an outage. PriorityRelayQueue holds CRITICAL SOS priority and routes around N2 via backup relay N3.",
    caseStudyHref: "/work/setu",
    nodes: [
      { id: "n1", label: "Citizen App", sub: "CRITICAL SOS", x: 30, y: 78 },
      { id: "n2", label: "Relay N1", sub: "BLE neighbor", x: 205, y: 78 },
      { id: "n3", label: "Relay N2", sub: "Primary hop", x: 380, y: 26 },
      { id: "n4", label: "Relay N3", sub: "Backup hop", x: 380, y: 132 },
      { id: "n5", label: "Edge Gateway", sub: "FastAPI upload", x: 555, y: 78 },
    ],
    edges: [
      { from: "n1", to: "n2" },
      { from: "n2", to: "n3" },
      { from: "n3", to: "n5" },
      { from: "n2", to: "n4" },
      { from: "n4", to: "n5" },
    ],
  },
};

export function FailureRoomClient() {
  const [scenarioId, setScenarioId] = useState<ScenarioId>("hyperdrop");
  const [mode, setMode] = useState<"nominal" | "fault" | "recovered">("nominal");
  const [events, setEvents] = useState<string[]>([
    "[ready] Select a failure injection button below to watch the state machine respond.",
  ]);

  const scenario = SCENARIOS[scenarioId];

  const switchScenario = (next: ScenarioId) => {
    setScenarioId(next);
    setMode("nominal");
    setEvents([`[ready] Loaded ${SCENARIOS[next].tab} nominal topology.`]);
  };

  const triggerFault = () => {
    setMode("fault");
    if (scenarioId === "hyperdrop") {
      setEvents([
        "[stream] Chunk #1 verified (BLAKE3 match)",
        "[stream] Chunk #2 verified (BLAKE3 match)",
        "[FAULT] Chunk #3 AEAD tag / Merkle root mismatch -> frame rejected",
        "[cleanup] StagingFileGuard::drop() unlinked partial staging file in 15 ms (0 orphan bytes)",
      ]);
    } else if (scenarioId === "securescan") {
      setEvents([
        "[input] Target: http://169.254.169.254/latest/meta-data",
        "[validator] HTTP scheme valid; resolving host...",
        "[BLOCKED] SafeFetcher matched link-local CIDR 169.254.0.0/16",
        "[result] Socket connect aborted (403 SSRF_BLOCKED) — metadata endpoint unreachable",
      ]);
    } else {
      setEvents([
        "[sos] Citizen signed CRITICAL SOS packet (TTL=4)",
        "[FAULT] Primary relay N2 dropped (battery / out-of-range)",
        "[queue] PriorityRelayQueue keeps CRITICAL ahead of routine telemetry",
        "[reroute] AdaptiveTtl forwarded packet via Relay N1 -> Relay N3 -> Edge Gateway",
      ]);
    }
  };

  const resetNominal = () => {
    setMode("nominal");
    setEvents([`[reset] ${scenario.tab} restored to nominal state.`]);
  };

  const getNodeState = (nodeId: string): NodeState => {
    if (mode === "nominal") return "ok";
    if (scenarioId === "hyperdrop") {
      if (nodeId === "n3") return "failed";
      if (nodeId === "n4") return "active";
      return "ok";
    }
    if (scenarioId === "securescan") {
      if (nodeId === "n3") return "active";
      if (nodeId === "n4") return "blocked";
      return "ok";
    }
    if (nodeId === "n3") return "failed";
    if (nodeId === "n4" || nodeId === "n5") return "active";
    return "ok";
  };

  const strokeFor = (st: NodeState) =>
    st === "failed" || st === "blocked"
      ? "var(--danger)"
      : st === "active"
        ? "var(--accent)"
        : "var(--ok)";

  const nodeMap = new Map(scenario.nodes.map((n) => [n.id, n]));

  return (
    <div className="space-y-6">
      {/* Scenario switcher */}
      <div className="flex flex-wrap gap-2" role="tablist" aria-label="Failure scenarios">
        {(Object.keys(SCENARIOS) as ScenarioId[]).map((key) => {
          const s = SCENARIOS[key];
          const active = key === scenarioId;
          return (
            <button
              key={key}
              type="button"
              role="tab"
              aria-selected={active}
              onClick={() => switchScenario(key)}
              className={`font-mono-label min-h-11 cursor-pointer rounded-full border px-4 py-2 text-xs transition-colors ${
                active
                  ? "border-[var(--accent)] bg-[var(--accent)] font-semibold text-black"
                  : "border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:text-[var(--text)]"
              }`}
            >
              {s.tab}
            </button>
          );
        })}
      </div>

      {/* Main simulator panel */}
      <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6">
        <div className="flex flex-wrap items-baseline justify-between gap-3">
          <div>
            <h2 className="font-display text-xl font-semibold text-[var(--text)]">
              {scenario.title}
            </h2>
            <p className="mt-1 max-w-2xl text-xs leading-relaxed text-[var(--muted)]">
              {scenario.summary}
            </p>
          </div>
          <a
            href={scenario.caseStudyHref}
            className="font-mono-label text-xs text-[var(--accent)] hover:underline"
          >
            Read case study →
          </a>
        </div>

        {/* Shared SVG state-machine renderer */}
        <div className="mt-5 overflow-x-auto rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4">
          <svg
            viewBox="0 0 725 205"
            className="h-auto w-full min-w-[560px]"
            role="img"
            aria-label={`Failure simulation graph for ${scenario.title}`}
          >
            {scenario.edges.map((edge, idx) => {
              const from = nodeMap.get(edge.from);
              const to = nodeMap.get(edge.to);
              if (!from || !to) return null;
              const toState = getNodeState(to.id);
              const fromState = getNodeState(from.id);
              const deadEdge = toState === "failed" || toState === "blocked" || fromState === "failed";
              const activeEdge =
                mode === "fault" &&
                !deadEdge &&
                (toState === "active" || fromState === "active" || scenarioId === "setu");

              return (
                <line
                  key={`${edge.from}-${edge.to}-${idx}`}
                  x1={from.x + 136}
                  y1={from.y + 26}
                  x2={to.x}
                  y2={to.y + 26}
                  stroke={
                    deadEdge
                      ? "var(--danger)"
                      : activeEdge
                        ? "var(--accent)"
                        : "var(--border)"
                  }
                  strokeWidth={activeEdge ? 2.2 : 1.5}
                  strokeDasharray={deadEdge ? "4 4" : undefined}
                  className={activeEdge ? "diagram-flow" : undefined}
                />
              );
            })}

            {scenario.nodes.map((node) => {
              const st = getNodeState(node.id);
              return (
                <g key={node.id}>
                  <rect
                    x={node.x}
                    y={node.y}
                    width={136}
                    height={52}
                    rx={10}
                    fill="var(--surface)"
                    stroke={strokeFor(st)}
                    strokeWidth={st === "ok" ? 1.2 : 2}
                  />
                  <text
                    x={node.x + 12}
                    y={node.y + 22}
                    fill="var(--text)"
                    fontSize={12}
                    fontWeight={600}
                  >
                    {node.label}
                  </text>
                  <text
                    x={node.x + 12}
                    y={node.y + 39}
                    fill="var(--muted)"
                    fontSize={10.5}
                    fontFamily="ui-monospace, monospace"
                  >
                    {st === "failed"
                      ? "DROPPED"
                      : st === "blocked"
                        ? "BLOCKED"
                        : node.sub}
                  </text>
                </g>
              );
            })}
          </svg>
        </div>

        {/* Controls */}
        <div className="mt-4 flex flex-wrap items-center gap-3">
          <button
            type="button"
            onClick={triggerFault}
            className="min-h-11 cursor-pointer rounded-full bg-[var(--accent)] px-5 py-2 text-xs font-semibold text-black transition-transform active:scale-95"
          >
            {scenarioId === "hyperdrop"
              ? "Inject chunk #3 tamper"
              : scenarioId === "securescan"
                ? "Send SSRF metadata probe"
                : "Kill relay node N2"}
          </button>
          <button
            type="button"
            onClick={resetNominal}
            className="font-mono-label min-h-11 cursor-pointer rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
          >
            Reset nominal
          </button>
          <span className="font-mono-label text-[11px] text-[var(--muted)]">
            Status:{" "}
            <strong className={mode === "fault" ? "text-[var(--accent)]" : "text-[var(--ok)]"}>
              {mode === "fault" ? "FAULT CONTAINED" : "NOMINAL"}
            </strong>
          </span>
        </div>

        {/* Event timeline */}
        <div
          role="status"
          aria-live="polite"
          className="mt-4 rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 font-mono-label text-xs leading-6"
        >
          {events.map((ev) => (
            <div
              key={ev}
              className={
                ev.includes("[FAULT]") || ev.includes("[BLOCKED]")
                  ? "text-[var(--danger)]"
                  : ev.includes("[cleanup]") || ev.includes("[reroute]") || ev.includes("[result]")
                    ? "text-[var(--ok)]"
                    : "text-[var(--muted)]"
              }
            >
              {ev}
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
