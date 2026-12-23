"use client";

import { useState } from "react";

export function CopyEmailButton({ email }: { email: string }) {
  const [copied, setCopied] = useState(false);

  const onCopy = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // Fallback: focus/select isn't needed since mailto link sits beside it.
    }
  };

  return (
    <button
      type="button"
      onClick={onCopy}
      className="font-mono-label inline-flex min-h-11 cursor-pointer items-center gap-1.5 rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3.5 py-2 text-xs text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--text)]"
    >
      {copied ? (
        <span className="text-[var(--ok)]">Copied ✓</span>
      ) : (
        <span>Copy email</span>
      )}
    </button>
  );
}
