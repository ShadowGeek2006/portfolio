"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "./useReducedMotion";

// FNV-1a: a stand-in for the real key derivation. This is a teaching sim, not crypto.
const fnv = (s: string) => {
  let h = 0x811c9dc5;
  for (const c of s) {
    h ^= c.charCodeAt(0);
    h = Math.imul(h, 0x01000193);
  }
  return h >>> 0;
};
const rand = () => Math.random().toString(36).slice(2, 10);
const sas = (s: string) => String(fnv(s) % 1_000_000).padStart(6, "0");

const CHUNKS = 64;
type Phase = "idle" | "sas" | "cancelled" | "transfer" | "done";
type Chunk = "pending" | "ok" | "bad";
const fresh = (): Chunk[] => Array(CHUNKS).fill("pending");

function DeviceCard({ name, code }: { name: string; code: string }) {
  return (
    <div className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-4 text-center">
      <div className="font-mono-label text-xs text-[var(--muted)]">{name}</div>
      <div
        className="font-mono-label mt-2 text-3xl tracking-[0.25em] tabular-nums text-[var(--text)]"
        aria-label={`${name} SAS code ${code}`}
      >
        {code}
      </div>
    </div>
  );
}

export function HandshakeSim() {
  const reduced = useReducedMotion();
  const [mitm, setMitm] = useState(false);
  const [phase, setPhase] = useState<Phase>("idle");
  const [codes, setCodes] = useState<[string, string]>(["······", "······"]);
  const [chunks, setChunks] = useState<Chunk[]>(fresh);
  const timer = useRef<ReturnType<typeof setInterval> | undefined>(undefined);
  const idx = useRef(0);
  const corruptAt = useRef(-1);

  useEffect(() => () => clearInterval(timer.current), []);

  const start = () => {
    clearInterval(timer.current);
    const a = rand();
    const b = rand();
    if (mitm) {
      setCodes([sas(a + rand()), sas(rand() + b)]);
    } else {
      const c = sas(a + b);
      setCodes([c, c]);
    }
    setChunks(fresh());
    idx.current = 0;
    corruptAt.current = -1;
    setPhase("sas");
  };

  const send = () => {
    clearInterval(timer.current);
    setPhase("transfer");
    if (reduced) {
      setChunks(Array(CHUNKS).fill("ok"));
      setPhase("done");
      return;
    }
    timer.current = setInterval(() => {
      const i = idx.current++;
      if (i >= CHUNKS) {
        clearInterval(timer.current);
        setPhase("done");
        return;
      }
      setChunks((c) => {
        const next = [...c];
        next[i] = i === corruptAt.current ? "bad" : "ok";
        return next;
      });
      if (idx.current >= CHUNKS) {
        clearInterval(timer.current);
        setPhase("done");
      }
    }, 55);
  };

  const flipBit = () => {
    const room = CHUNKS - idx.current - 4;
    if (room > 0) {
      corruptAt.current = idx.current + 3 + Math.floor(Math.random() * room);
    }
  };

  const match = codes[0] === codes[1];
  const ok = chunks.filter((c) => c === "ok").length;
  const bad = chunks.filter((c) => c === "bad").length;

  const message: Record<Phase, string> = {
    idle: "Two devices, no internet. Start a handshake.",
    sas: match
      ? "Both screens show the same six digits. Nobody sits between them."
      : "The screens disagree. Someone is relaying the keys.",
    cancelled: "Cancelled before a single byte moved.",
    transfer: "Each 4 MiB chunk is hashed and checked against the Merkle tree as it arrives.",
    done: bad
      ? `${ok} chunks verified. ${bad} rejected, the rest unaffected.`
      : `All ${CHUNKS} chunks verified.`,
  };

  return (
    <section aria-labelledby="handshake-sim-heading" className="border-t border-[var(--border)]">
      <div className="mx-auto max-w-[1100px] px-5 py-16 sm:px-8 sm:py-20">
        <div className="rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-6 sm:p-8">
          <div className="flex flex-col gap-2 sm:flex-row sm:items-baseline sm:justify-between">
            <h2
              id="handshake-sim-heading"
              className="font-display text-2xl font-semibold tracking-tight text-[var(--text)] sm:text-3xl"
            >
              Try the HyperDrop handshake
            </h2>
            <span className="font-mono-label text-xs text-[var(--accent)]">
              Interactive protocol sim
            </span>
          </div>

          <p className="mt-3 max-w-2xl text-sm leading-relaxed text-[var(--muted)] sm:text-base">
            A simulation of the protocol&apos;s shape: ephemeral key exchange, a 6-digit SAS code
            compared by eye, then Merkle-verified chunks. Measured repo benchmarks (
            <span className="tabular-nums text-[var(--text)]">3.82 GB/s</span> BLAKE3 hashing,{" "}
            <span className="tabular-nums text-[var(--text)]">166.13 MB/s</span> over Wi-Fi) come
            from the Rust hardware tests, not this widget.
          </p>

          <div className="mt-7 grid gap-4 sm:grid-cols-2">
            <DeviceCard name="Phone" code={codes[0]} />
            <DeviceCard name="Laptop" code={codes[1]} />
          </div>

          <div className="mt-6 flex flex-wrap items-center gap-3">
            <button
              type="button"
              onClick={start}
              className="cursor-pointer touch-manipulation rounded-full bg-[var(--accent)] px-5 py-2.5 text-sm font-semibold text-black transition-transform active:scale-95"
            >
              {phase === "idle" ? "Start handshake" : "Restart"}
            </button>

            <label className="inline-flex cursor-pointer items-center gap-2 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-sm text-[var(--text)]">
              <input
                type="checkbox"
                checked={mitm}
                onChange={(e) => setMitm(e.target.checked)}
                className="accent-[var(--accent)]"
              />
              Attacker on the network
            </label>

            {phase === "sas" ? (
              <>
                <button
                  type="button"
                  onClick={send}
                  className="cursor-pointer touch-manipulation rounded-full border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-sm text-[var(--text)] hover:border-[var(--accent)]"
                >
                  Codes match, send
                </button>
                <button
                  type="button"
                  onClick={() => setPhase("cancelled")}
                  className="cursor-pointer touch-manipulation rounded-full border border-[var(--border)] bg-[var(--bg)] px-5 py-2.5 text-sm text-[var(--text)] hover:border-[var(--danger)]"
                >
                  Codes differ, cancel
                </button>
              </>
            ) : null}

            {phase === "transfer" ? (
              <button
                type="button"
                onClick={flipBit}
                className="cursor-pointer touch-manipulation rounded-full border border-[var(--danger)] bg-[var(--bg)] px-5 py-2.5 text-sm text-[var(--danger)]"
              >
                Flip a bit in a later chunk
              </button>
            ) : null}
          </div>

          <p role="status" aria-live="polite" className="font-mono-label mt-5 min-h-6 text-xs text-[var(--text)]">
            {message[phase]}
            {phase === "transfer" && !match
              ? " You approved mismatched codes—that is the one mistake the eye check cannot save you from."
              : ""}
          </p>

          <div
            className="mt-4 grid grid-cols-8 gap-1.5 sm:grid-cols-16"
            aria-hidden="true"
          >
            {chunks.map((c, i) => (
              <div
                key={i}
                className="aspect-square rounded-[3px] transition-colors duration-200"
                style={{
                  backgroundColor:
                    c === "ok"
                      ? "var(--accent)"
                      : c === "bad"
                        ? "var(--danger)"
                        : "var(--border)",
                }}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
