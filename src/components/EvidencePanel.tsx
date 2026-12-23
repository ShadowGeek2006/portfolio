import fs from "node:fs";
import path from "node:path";

interface EvidenceDoc {
  project: string;
  slug: string;
  verification: string;
  environment: Record<string, string>;
  methodology: string[];
  results: { metric: string; value: string }[];
  limitations: string[];
}

export function EvidencePanel({ slug }: { slug: string }) {
  const filePath = path.join(process.cwd(), "public", "evidence", `${slug}.json`);
  if (!fs.existsSync(filePath)) return null;

  const data = JSON.parse(fs.readFileSync(filePath, "utf8")) as EvidenceDoc;

  return (
    <section
      aria-labelledby="evidence-lab-heading"
      className="my-8 rounded-2xl border border-[var(--border)] bg-[var(--surface)] p-5 sm:p-6"
    >
      <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[var(--border)] pb-3">
        <div>
          <span className="font-mono-label text-[11px] uppercase tracking-wider text-[var(--accent)]">
            Engineering Evidence Lab · {data.verification}
          </span>
          <h2
            id="evidence-lab-heading"
            className="mt-1 text-lg font-semibold tracking-tight text-[var(--text)]"
          >
            Reproducibility &amp; test conditions
          </h2>
        </div>

        <a
          href={`/evidence/${slug}.json`}
          download={`${slug}-evidence.json`}
          className="font-mono-label inline-flex min-h-11 items-center gap-1.5 rounded-full border border-[var(--border)] bg-[var(--bg)] px-4 py-2 text-xs text-[var(--text)] hover:border-[var(--accent)] hover:text-[var(--accent)]"
        >
          Download JSON report ↗
        </a>
      </div>

      <dl className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
        {Object.entries(data.environment).map(([k, v]) => (
          <div key={k} className="rounded-xl border border-[var(--border)] bg-[var(--bg)] p-3.5">
            <dt className="font-mono-label text-[11px] uppercase text-[var(--muted)]">
              {k.replace(/_/g, " ")}
            </dt>
            <dd className="mt-1 text-xs leading-relaxed text-[var(--text)]">{v}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-4 grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <h3 className="font-mono-label text-[11px] uppercase text-[var(--muted)]">
            Methodology
          </h3>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--muted)]">
            {data.methodology.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="text-[var(--accent)]">
                  ·
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>

        <div>
          <h3 className="font-mono-label text-[11px] uppercase text-[var(--muted)]">
            Known limitations
          </h3>
          <ul className="mt-2 space-y-1.5 text-xs leading-relaxed text-[var(--muted)]">
            {data.limitations.map((item) => (
              <li key={item} className="flex items-start gap-2">
                <span aria-hidden="true" className="text-[var(--danger)]">
                  !
                </span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
