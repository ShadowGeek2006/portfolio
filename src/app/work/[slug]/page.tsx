import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { evaluate } from "@mdx-js/mdx";
import * as runtime from "react/jsx-runtime";
import remarkGfm from "remark-gfm";
import { ArchitectureDiagram } from "@/components/ArchitectureDiagram";
import { CaseStudyMetrics } from "@/components/CaseStudyMetrics";
import { EvidencePanel } from "@/components/EvidencePanel";
import { HandshakeSim } from "@/components/HandshakeSim";
import { OrderFlowDemo } from "@/components/OrderFlowDemo";
import { ScanReplayDemo } from "@/components/ScanReplayDemo";
import { SetuMeshDemo } from "@/components/SetuMeshDemo";
import { StatusBadge } from "@/components/StatusBadge";
import { SITE } from "@/data/site";
import { getLive } from "@/lib/live";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/work";

export function generateStaticParams() {
  return getAllCaseStudies().map((study) => ({ slug: study.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return { title: "Not found" };

  return {
    title: study.title,
    description: study.tagline,
    openGraph: {
      title: `${study.title} — ${SITE.name}`,
      description: study.tagline,
    },
  };
}

function CaseStudyDemo({ slug }: { slug: string }) {
  if (slug === "hyperdrop") return <HandshakeSim />;
  if (slug === "setu") return <SetuMeshDemo />;
  if (slug === "securescan") return <ScanReplayDemo />;
  if (slug === "furniture-web-service") return <OrderFlowDemo />;
  return null;
}

export default async function CaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const all = getAllCaseStudies();
  const currentIdx = all.findIndex((item) => item.slug === slug);
  const study = currentIdx >= 0 ? all[currentIdx] : null;
  if (!study) notFound();

  const live = await getLive(study.links?.live);
  const prev = currentIdx > 0 ? all[currentIdx - 1] : null;
  const next = currentIdx < all.length - 1 ? all[currentIdx + 1] : null;
  const quickMetrics = study.metrics.filter((m) => m.verified).slice(0, 3);

  const { default: MDXContent } = await evaluate(study.content, {
    ...runtime,
    remarkPlugins: [remarkGfm],
  });

  const mdxComponents = {
    ArchitectureDiagram,
    Metrics: () => <CaseStudyMetrics metrics={study.metrics} />,
  };

  const breadcrumbJsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: SITE.url },
      { "@type": "ListItem", position: 2, name: "Selected Work", item: `${SITE.url}/#work` },
      { "@type": "ListItem", position: 3, name: study.title, item: `${SITE.url}/work/${study.slug}` },
    ],
  };

  const projectJsonLd = {
    "@context": "https://schema.org",
    "@type": "SoftwareSourceCode",
    name: study.title,
    description: study.tagline,
    url: `${SITE.url}/work/${study.slug}`,
    codeRepository: study.links?.repo || undefined,
    programmingLanguage: study.stack,
    author: { "@type": "Person", name: SITE.name, url: SITE.url },
  };

  return (
    <article className="mx-auto max-w-[840px] px-5 py-12 sm:px-8 sm:py-16">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbJsonLd).replace(/</g, "\\u003c") }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(projectJsonLd).replace(/</g, "\\u003c") }}
      />
      <Link
        href="/#work"
        className="font-mono-label inline-flex items-center gap-1.5 text-xs text-[var(--muted)] hover:text-[var(--accent)]"
      >
        ← Back to selected work
      </Link>

      <header className="mt-6 border-b border-[var(--border)] pb-8">
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="font-mono-label text-xs text-[var(--accent)]">{study.thread}</span>
          {live ? (
            <span className="pill live">
              <span aria-hidden="true">●</span> responded {live.at} IST
            </span>
          ) : null}
          <StatusBadge status={study.status} />
          <span className="font-mono-label text-xs text-[var(--muted)]">{study.ownership}</span>
        </div>

        <h1 className="font-display mt-4 text-3xl font-semibold tracking-tight text-[var(--text)] sm:text-4xl">
          {study.title}
        </h1>
        <p className="mt-3 text-base leading-relaxed text-[var(--muted)] sm:text-lg">
          {study.tagline}
        </p>

        {/* 30-second summary block */}
        <div className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 sm:p-5">
          <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
            <span className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--accent)]">
              30-second brief
            </span>
            <div className="flex flex-wrap items-center gap-2.5">
              {study.links?.live ? (
                <a
                  href={study.links.live}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-label rounded-full border border-[color-mix(in_srgb,var(--ok)_45%,var(--border))] bg-[var(--bg)] px-3 py-1 text-xs text-[var(--ok)] hover:border-[var(--ok)]"
                >
                  Live site ↗
                </a>
              ) : null}
              {study.links?.repo ? (
                <a
                  href={study.links.repo}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-label rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs text-[var(--text)] hover:border-[var(--accent)]"
                >
                  GitHub repo ↗
                </a>
              ) : null}
              {study.links?.video ? (
                <a
                  href={study.links.video}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono-label rounded-full border border-[var(--border)] bg-[var(--bg)] px-3 py-1 text-xs text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]"
                >
                  60s demo ↗
                </a>
              ) : null}
            </div>
          </div>

          <dl className="mt-4 grid grid-cols-2 gap-4 text-xs sm:grid-cols-3">
            <div>
              <dt className="font-mono-label text-[var(--muted)]">Role</dt>
              <dd className="mt-1 font-medium text-[var(--text)]">{study.role}</dd>
            </div>
            <div>
              <dt className="font-mono-label text-[var(--muted)]">Year</dt>
              <dd className="mt-1 font-medium text-[var(--text)]">{study.year}</dd>
            </div>
            <div className="col-span-2 sm:col-span-1">
              <dt className="font-mono-label text-[var(--muted)]">Verified receipts</dt>
              <dd className="mt-1 font-medium text-[var(--text)]">
                {quickMetrics.length} measured checks below
              </dd>
            </div>
          </dl>

          {quickMetrics.length > 0 ? (
            <div className="mt-4 grid grid-cols-1 gap-2 border-t border-[var(--border)] pt-3 sm:grid-cols-3">
              {quickMetrics.map((m) => (
                <div key={m.label} className="rounded-lg border border-[var(--border)] bg-[var(--bg)] px-3 py-2">
                  <div className="font-mono-label text-[10px] text-[var(--muted)]">{m.label}</div>
                  <div className="mt-0.5 text-xs font-semibold text-[var(--text)]">{m.value}</div>
                </div>
              ))}
            </div>
          ) : null}
        </div>

        <div className="mt-4 flex flex-wrap gap-1.5">
          {study.stack.map((item) => (
            <span key={item} className="pill">
              {item}
            </span>
          ))}
        </div>
      </header>

      {study.slug === "securescan" ? (
        <aside className="mt-6 rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-xs text-[var(--muted)]">
          <span className="font-mono-label mr-2 text-[var(--accent)]">Responsible use:</span>
          SecureScan+ and FinGuard include explicit authorization gates, SSRF IP blocking, and DNS
          pinning. Demos run only against deliberately vulnerable local or owned targets.
        </aside>
      ) : null}

      <nav
        aria-label="Case study sections"
        className="mt-6 flex flex-wrap gap-2 border-b border-[var(--border)] pb-4 font-mono-label text-xs"
      >
        <a href="#demo" className="pill hover:border-[var(--accent)] hover:text-[var(--text)]">
          Interactive demo
        </a>
        <a href="#writeup" className="pill hover:border-[var(--accent)] hover:text-[var(--text)]">
          Architecture &amp; receipts
        </a>
      </nav>

      <div id="demo">
        <CaseStudyDemo slug={study.slug} />
      </div>

      <div id="writeup" className="mdx-prose mt-8">
        <MDXContent components={mdxComponents} />
      </div>

      <EvidencePanel slug={study.slug} />

      {study.screenshots && study.screenshots.length > 0 ? (
        <section className="mt-12 border-t border-[var(--border)] pt-8">
          <h2 className="text-lg font-semibold text-[var(--text)]">Captured UI &amp; artifacts</h2>
          <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
            {study.screenshots.map((shot) => (
              <figure
                key={shot.src}
                className="overflow-hidden rounded-xl border border-[var(--border)] bg-[var(--surface)]"
              >
                <div className="relative aspect-[16/10] w-full bg-[var(--bg)]">
                  <Image
                    src={shot.src}
                    alt={shot.alt}
                    fill
                    sizes="(max-width: 640px) 100vw, 390px"
                    className="object-contain p-2"
                  />
                </div>
                {shot.caption ? (
                  <figcaption className="border-t border-[var(--border)] px-3.5 py-2.5 text-xs text-[var(--muted)]">
                    {shot.caption}
                  </figcaption>
                ) : null}
              </figure>
            ))}
          </div>
        </section>
      ) : null}

      <nav
        aria-label="Case study pagination"
        className="mt-14 grid grid-cols-1 gap-3 border-t border-[var(--border)] pt-8 sm:grid-cols-2"
      >
        {prev ? (
          <Link
            href={`/work/${prev.slug}`}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 transition-colors hover:border-[var(--accent)]"
          >
            <span className="font-mono-label text-[11px] text-[var(--muted)]">← Previous</span>
            <p className="mt-1 text-sm font-medium text-[var(--text)]">{prev.title}</p>
          </Link>
        ) : (
          <div />
        )}
        {next ? (
          <Link
            href={`/work/${next.slug}`}
            className="rounded-xl border border-[var(--border)] bg-[var(--surface)] p-4 text-left transition-colors hover:border-[var(--accent)] sm:text-right"
          >
            <span className="font-mono-label text-[11px] text-[var(--muted)]">Next →</span>
            <p className="mt-1 text-sm font-medium text-[var(--text)]">{next.title}</p>
          </Link>
        ) : null}
      </nav>
    </article>
  );
}
