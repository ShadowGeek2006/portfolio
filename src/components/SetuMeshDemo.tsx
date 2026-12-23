"use client";

import { useState } from "react";
import { MeshField } from "./MeshField";

export function SetuMeshDemo() {
  const [stats, setStats] = useState({ alive: 0, dead: 0, reroutes: 0 });
  const [resetKey, setResetKey] = useState(0);

  return (
    <section
      aria-labelledby="setu-mesh-demo-heading"
      className="my-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-baseline justify-between gap-2">
        <h3
          id="setu-mesh-demo-heading"
          className="text-lg font-semibold tracking-tight text-[var(--text)]"
        >
          Interactive SOS relay mesh
        </h3>
        <span className="font-mono-label text-[11px] text-[var(--accent)]">
          Simulation · Click any node to drop/restore it
        </span>
      </div>

      <p className="mt-2 text-xs leading-relaxed text-[var(--muted)]">
        Click nodes inside the canvas to simulate dead relays during an outage. Active amber SOS
        packets reroute through surviving neighbors. Illustrative simulation of{" "}
        <code>AdaptiveTtl</code> topology behavior, not measured BLE radio latency.
      </p>

      <div className="relative mt-4 h-64 w-full overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--bg)] sm:h-72">
        <MeshField key={resetKey} linkDist={155} interactive onStats={setStats} />
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
        <div className="flex flex-wrap gap-2 font-mono-label text-xs">
          <span className="pill live">Alive: {stats.alive}</span>
          <span className="pill">Dropped: {stats.dead}</span>
          <span className="pill client">Reroutes: {stats.reroutes}</span>
        </div>
        <button
          type="button"
          onClick={() => setResetKey((k) => k + 1)}
          className="font-mono-label cursor-pointer rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-1.5 text-xs text-[var(--text)] hover:border-[var(--accent)]"
        >
          Reset topology
        </button>
      </div>
    </section>
  );
}
