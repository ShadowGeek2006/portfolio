"use client";

import { useCallback, useEffect, useState } from "react";

interface CacheSnapshot {
  swState: string;
  online: boolean;
  cacheName: string | null;
  entries: string[];
}

export function CacheInspector() {
  const [snap, setSnap] = useState<CacheSnapshot>({
    swState: "Checking...",
    online: true,
    cacheName: null,
    entries: [],
  });

  const inspect = useCallback(async () => {
    const online = typeof navigator !== "undefined" ? navigator.onLine : true;
    let swState = "Not supported in this browser";
    let cacheName: string | null = null;
    let entries: string[] = [];

    if ("serviceWorker" in navigator) {
      const reg = await navigator.serviceWorker.getRegistration();
      if (!reg) {
        swState =
          process.env.NODE_ENV === "production"
            ? "Registering..."
            : "Inactive in dev mode (runs in next start / production)";
      } else if (reg.active) {
        swState = `Active (${reg.active.state})`;
      } else if (reg.installing) {
        swState = "Installing...";
      } else {
        swState = "Registered";
      }
    }

    if ("caches" in window) {
      const keys = await caches.keys();
      const target = keys.find((k) => k.startsWith("portfolio-")) ?? keys[0] ?? null;
      if (target) {
        cacheName = target;
        const cache = await caches.open(target);
        const reqs = await cache.keys();
        entries = reqs
          .map((r) => {
            try {
              return new URL(r.url).pathname;
            } catch {
              return r.url;
            }
          })
          .sort();
      }
    }

    setSnap({ swState, online, cacheName, entries });
  }, []);

  useEffect(() => {
    void inspect();
    window.addEventListener("online", inspect);
    window.addEventListener("offline", inspect);
    return () => {
      window.removeEventListener("online", inspect);
      window.removeEventListener("offline", inspect);
    };
  }, [inspect]);

  return (
    <section
      aria-labelledby="cache-inspector-heading"
      className="my-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h2
            id="cache-inspector-heading"
            className="text-lg font-semibold tracking-tight text-[var(--text)]"
          >
            Live browser cache inspector
          </h2>
          <p className="mt-1 text-xs text-[var(--muted)]">
            Reads your browser&apos;s real Service Worker registration and Cache Storage.
          </p>
        </div>
        <button
          type="button"
          onClick={() => void inspect()}
          className="font-mono-label min-h-11 cursor-pointer rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs text-[var(--text)] hover:border-[var(--accent)]"
        >
          Refresh cache state
        </button>
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-3">
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
          <dt className="font-mono-label text-[11px] text-[var(--muted)]">Network</dt>
          <dd className="mt-1 text-sm font-semibold text-[var(--text)]">
            {snap.online ? "Online" : "Offline (running from cache)"}
          </dd>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
          <dt className="font-mono-label text-[11px] text-[var(--muted)]">Service Worker</dt>
          <dd className="mt-1 text-sm font-semibold text-[var(--text)]">{snap.swState}</dd>
        </div>
        <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
          <dt className="font-mono-label text-[11px] text-[var(--muted)]">Cached URLs</dt>
          <dd className="mt-1 text-sm font-semibold text-[var(--ok)]">
            {snap.entries.length} stored{snap.cacheName ? ` (${snap.cacheName})` : ""}
          </dd>
        </div>
      </dl>

      {snap.entries.length > 0 ? (
        <details className="metric mt-4">
          <summary>
            <span className="metric-label">Inspect cached routes &amp; hashed chunks</span>
            <span className="metric-receipt">{snap.entries.length} items ▾</span>
          </summary>
          <p className="max-h-52 overflow-y-auto whitespace-pre-wrap">
            {snap.entries.join("\n")}
          </p>
        </details>
      ) : null}
    </section>
  );
}
