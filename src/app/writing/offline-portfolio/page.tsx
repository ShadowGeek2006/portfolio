import type { Metadata } from "next";
import Link from "next/link";
import { CacheInspector } from "@/components/CacheInspector";
import { SITE } from "@/data/site";

export const metadata: Metadata = {
  title: "My portfolio works offline: a 60-line service worker",
  description:
    "How this Next.js portfolio demonstrates its offline-first thesis using a minimal service worker without stranding visitors on stale HTML.",
};

export default function OfflinePortfolioArticle() {
  return (
    <article className="mx-auto max-w-[780px] px-5 py-12 sm:px-8 sm:py-16">
      <Link
        href="/"
        className="font-mono-label inline-flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--accent)]"
      >
        ← Back home
      </Link>

      <header className="mt-6 border-b border-[var(--border)] pb-6">
        <span className="font-mono-label text-xs text-[var(--accent)]">
          Engineering note · Offline-first
        </span>
        <h1 className="font-display mt-3 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
          My portfolio works offline: a 60-line service worker
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--muted)]">
          Anyone can write &ldquo;offline-first&rdquo; in a hero headline. Making the portfolio
          itself survive airplane mode on a reload proves it in two seconds.
        </p>
      </header>

      <CacheInspector />

      <div className="mdx-prose mt-8">
        <h2>The constraint: never strand returning visitors</h2>
        <p>
          The usual reason developers hate service workers is cache-first HTML: you deploy a fix,
          and returning visitors stay stuck on yesterday&apos;s page until they hard-refresh. To
          avoid that, <code className="text-xs">public/sw.js</code> splits requests into three
          separate rules instead of one blanket cache.
        </p>

        <h2>Three caching rules</h2>
        <ul>
          <li>
            <strong>HTML navigation (network-first):</strong> when you are online, every page load
            fetches fresh HTML from the origin and updates the cache. Only if the network fails
            does it fall back to the cached page (or <code>/</code>).
          </li>
          <li>
            <strong>Hashed Next.js chunks (cache-first):</strong> files under{" "}
            <code>/_next/static/</code> are content-hashed and immutable, so serving them from
            cache is both safe and instant.
          </li>
          <li>
            <strong>Images &amp; fonts (stale-while-revalidate):</strong> cached assets render
            immediately while a background fetch refreshes them when online.
          </li>
        </ul>

        <h2>Pre-seeding hashed chunks on install</h2>
        <p>
          Caching only the HTML routes on install isn&apos;t enough—if a visitor turns on airplane
          mode immediately after the first page load, Next.js still needs its hashed CSS and JS
          chunks for the other case-study pages. During the <code>install</code> event, the worker
          parses <code>/_next/static/</code> URLs out of each pre-fetched HTML document and caches
          them upfront.
        </p>

        <h2>What happens if something breaks</h2>
        <p>
          Range requests (like video scrubbing) and <code>/api/</code> routes are bypassed
          completely. If a future deploy ever needs to reset clients, replacing{" "}
          <code>public/sw.js</code> with an unregistering worker cleanly tears down the cache on
          next navigation.
        </p>

        <h2>Try it yourself</h2>
        <p>
          Load this page once, switch your browser DevTools Network tab to <strong>Offline</strong>{" "}
          (or toggle airplane mode on your phone), and hit reload. The{" "}
          <code>OfflineAware</code> status pill will appear at the bottom while all routes remain
          navigable.
        </p>
      </div>

      <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[var(--border)] pt-6 text-xs text-[var(--muted)]">
        <span>Written by {SITE.name}</span>
        <Link href="/#work" className="font-mono-label text-[var(--accent)] hover:underline">
          Explore case studies →
        </Link>
      </div>
    </article>
  );
}
