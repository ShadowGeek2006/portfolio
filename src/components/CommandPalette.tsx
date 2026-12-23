"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { useRouter } from "next/navigation";
import { SITE } from "@/data/site";

export interface PaletteCommand {
  id: string;
  label: string;
  group: string;
  hint?: string;
  href?: string;
  external?: boolean;
  action?: "toggle-theme";
}

const DEFAULT_COMMANDS: PaletteCommand[] = [
  { id: "home", label: "Home", group: "Navigate", hint: "/", href: "/" },
  { id: "work", label: "Selected Work", group: "Navigate", hint: "#work", href: "/#work" },
  { id: "lab", label: "Lab & Experiments", group: "Navigate", hint: "#lab", href: "/#lab" },
  { id: "about", label: "About & Skills", group: "Navigate", hint: "#about", href: "/#about" },
  { id: "contact", label: "Contact", group: "Navigate", hint: "#contact", href: "/#contact" },
  {
    id: "resilience",
    label: "Resilience Engine (Cut the cloud)",
    group: "Navigate",
    hint: "#resilience",
    href: "/#resilience",
  },
  {
    id: "failure-room",
    label: "Failure Room (Systems Under Pressure)",
    group: "Navigate",
    hint: "/failure-room",
    href: "/failure-room",
  },
  { id: "now", label: "Now / Build Log", group: "Navigate", hint: "/now", href: "/now" },
  {
    id: "writing-offline",
    label: "How this portfolio works offline (60-line SW)",
    group: "Writing",
    hint: "Cache Inspector",
    href: "/writing/offline-portfolio",
  },
  {
    id: "lab-nearsense",
    label: "NearSense (BLE + Acoustic TW-ToF)",
    group: "Lab",
    hint: "82 unit tests",
    href: "/#lab",
  },
  {
    id: "lab-adengine",
    label: "AdEngine (Programmatic Video Ads)",
    group: "Lab",
    hint: "Remotion + FastAPI",
    href: "https://github.com/Entropy-Studios01/adengine",
    external: true,
  },
  {
    id: "lab-lobby",
    label: "LOBBY Clipper (Local Shorts Pipeline)",
    group: "Lab",
    hint: "Python + FFmpeg",
    href: "https://github.com/Entropy-Studios01/lobby-clipper",
    external: true,
  },
  {
    id: "lab-agy-remote",
    label: "AGY Remote (Session & Transcript Bridge)",
    group: "Lab",
    hint: "Python + xterm.js",
    href: "https://github.com/ShadowGeek2006/Agy-Android-Bridge",
    external: true,
  },
  {
    id: "case-hyperdrop",
    label: "HyperDrop (Rust P2P)",
    group: "Case Studies",
    hint: "01 · Prototype",
    href: "/work/hyperdrop",
  },
  {
    id: "case-setu",
    label: "SETU Offline Disaster Mesh",
    group: "Case Studies",
    hint: "02 · Prototype",
    href: "/work/setu",
  },
  {
    id: "case-securescan",
    label: "SecureScan+ & FinGuard (Spirit 3.0 1st Place)",
    group: "Case Studies",
    hint: "03 · Winner",
    href: "/work/securescan",
  },
  { id: "theme", label: "Toggle light / dark theme", group: "Actions", hint: "Theme", action: "toggle-theme" },
  {
    id: "email",
    label: `Email (${SITE.email})`,
    group: "Contact",
    hint: "mailto",
    href: `mailto:${SITE.email}`,
    external: true,
  },
  {
    id: "gh-personal",
    label: `GitHub (${SITE.githubPersonalHandle})`,
    group: "External",
    hint: "Personal",
    href: SITE.githubPersonal,
    external: true,
  },
  {
    id: "gh-org",
    label: `GitHub (${SITE.githubOrgHandle})`,
    group: "External",
    hint: "Team org",
    href: SITE.githubOrg,
    external: true,
  },
];

export function CommandPaletteModal({
  open,
  onClose,
}: {
  open: boolean;
  onClose: () => void;
}) {
  const router = useRouter();
  const dialogRef = useRef<HTMLDialogElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const previousFocusRef = useRef<HTMLElement | null>(null);
  const [query, setQuery] = useState("");
  const [activeIndex, setActiveIndex] = useState(0);

  const filtered = useMemo(() => {
    const q = query.trim().toLowerCase();
    if (!q) return DEFAULT_COMMANDS;
    return DEFAULT_COMMANDS.filter(
      (cmd) =>
        cmd.label.toLowerCase().includes(q) ||
        cmd.group.toLowerCase().includes(q) ||
        (cmd.hint && cmd.hint.toLowerCase().includes(q))
    );
  }, [query]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (open) {
      previousFocusRef.current = document.activeElement as HTMLElement | null;
      if (!dialog.open) dialog.showModal();
      setQuery("");
      setActiveIndex(0);
      requestAnimationFrame(() => inputRef.current?.focus());
    } else if (dialog.open) {
      dialog.close();
      previousFocusRef.current?.focus?.();
    }
  }, [open]);

  useEffect(() => {
    if (activeIndex >= filtered.length) {
      setActiveIndex(0);
    }
  }, [filtered.length, activeIndex]);

  function runCommand(cmd: PaletteCommand) {
    onClose();
    if (cmd.action === "toggle-theme") {
      const current = document.documentElement.dataset.theme === "light" ? "light" : "dark";
      const target = current === "light" ? "dark" : "light";
      document.documentElement.dataset.theme = target;
      try {
        localStorage.setItem("theme", target);
      } catch {
        // Ignore storage restrictions.
      }
      return;
    }
    if (cmd.href) {
      if (cmd.external) {
        window.open(cmd.href, "_blank", "noopener,noreferrer");
      } else {
        router.push(cmd.href);
      }
    }
  }

  return (
    <dialog
      ref={dialogRef}
      role="dialog"
      aria-modal="true"
      onClose={() => {
        onClose();
        previousFocusRef.current?.focus?.();
      }}
      onClick={(e) => {
        if (e.target === dialogRef.current) onClose();
      }}
      aria-label="Command palette"
      className="mx-auto mt-20 w-[min(92vw,560px)] rounded-xl border border-[var(--border)] bg-[var(--surface)] p-0 text-[var(--text)] shadow-2xl"
    >
      <div className="border-b border-[var(--border)] px-4 py-3">
        <label htmlFor="command-palette-search" className="sr-only">
          Search commands
        </label>
        <input
          id="command-palette-search"
          name="command-palette-search"
          ref={inputRef}
          type="text"
          value={query}
          onChange={(e) => {
            setQuery(e.target.value);
            setActiveIndex(0);
          }}
          onKeyDown={(e) => {
            if (e.key === "ArrowDown") {
              e.preventDefault();
              setActiveIndex((i) => (filtered.length ? (i + 1) % filtered.length : 0));
            } else if (e.key === "ArrowUp") {
              e.preventDefault();
              setActiveIndex((i) => (filtered.length ? (i - 1 + filtered.length) % filtered.length : 0));
            } else if (e.key === "Enter" && filtered[activeIndex]) {
              e.preventDefault();
              runCommand(filtered[activeIndex]);
            } else if (e.key === "Escape") {
              e.preventDefault();
              onClose();
            }
          }}
          placeholder="Jump to project, section, /now, or action..."
          aria-label="Search commands"
          className="w-full bg-transparent text-sm text-[var(--text)] placeholder:text-[var(--muted)] focus:outline-none"
        />
      </div>

      <div className="max-h-80 overflow-y-auto p-2" role="listbox" aria-label="Commands">
        {filtered.length === 0 ? (
          <p className="px-3 py-6 text-center text-sm text-[var(--muted)]">
            No matching route or action. Try &ldquo;hyperdrop&rdquo;, &ldquo;now&rdquo;, or &ldquo;theme&rdquo;.
          </p>
        ) : (
          filtered.map((cmd, idx) => {
            const active = idx === activeIndex;
            return (
              <button
                key={cmd.id}
                type="button"
                role="option"
                aria-selected={active}
                onMouseEnter={() => setActiveIndex(idx)}
                onClick={() => runCommand(cmd)}
                className="flex w-full items-center justify-between rounded-lg px-3 py-2 text-left text-sm transition-colors"
                style={{
                  backgroundColor: active ? "var(--surface-elevated)" : "transparent",
                  color: active ? "var(--text)" : "var(--muted)",
                }}
              >
                <span className="flex items-center gap-2.5">
                  <span className="font-mono-label text-[11px] text-[var(--accent)]">{cmd.group}</span>
                  <span className="text-[var(--text)]">{cmd.label}</span>
                </span>
                {cmd.hint ? (
                  <span className="font-mono-label text-[11px] text-[var(--muted)]">{cmd.hint}</span>
                ) : null}
              </button>
            );
          })
        )}
      </div>

      <div className="font-mono-label flex items-center justify-between border-t border-[var(--border)] px-4 py-2 text-[11px] text-[var(--muted)]">
        <span>↑↓ navigate · ↵ open</span>
        <span>esc close</span>
      </div>
    </dialog>
  );
}
