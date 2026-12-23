import type { CaseStudyMetric } from "@/lib/work";

export function CaseStudyMetrics({ metrics }: { metrics: CaseStudyMetric[] }) {
  if (!metrics || metrics.length === 0) return null;

  return (
    <div className="my-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
      {metrics.map((metric) => {
        const receipt = metric.how || metric.provenance;
        return (
          <details key={metric.label} className="metric" open={Boolean(receipt && metric.verified)}>
            <summary>
              <div>
                <div className="metric-value">{metric.value}</div>
                <div className="metric-label mt-0.5">{metric.label}</div>
              </div>
              <span
                aria-hidden="true"
                className="metric-receipt"
                style={{ color: metric.verified ? "var(--ok)" : "var(--accent)" }}
              >
                {metric.verified ? "receipt ▾" : "pending ▾"}
              </span>
            </summary>
            <p>
              {receipt ||
                (metric.verified
                  ? "Verified against repository source and test suite."
                  : "Awaiting confirmed measurement from owner or field run.")}
              {metric.source ? (
                <>
                  {" · "}
                  <a href={metric.source} target="_blank" rel="noopener noreferrer">
                    source ↗
                  </a>
                </>
              ) : null}
            </p>
          </details>
        );
      })}
    </div>
  );
}
