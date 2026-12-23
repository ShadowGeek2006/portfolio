import { ImageResponse } from "next/og";
import type { CaseStudyMeta } from "./work";

export const OG_SIZE = { width: 1200, height: 630 };
export const OG_ALT = "Ayush Yadav — Software that works without cloud, network, or babysitting.";

const STARS = [
  { x: 140, y: 78, s: 2, o: 0.5 },
  { x: 310, y: 120, s: 2, o: 0.35 },
  { x: 480, y: 65, s: 3, o: 0.55 },
  { x: 640, y: 150, s: 2, o: 0.45 },
  { x: 770, y: 92, s: 2, o: 0.55 },
  { x: 890, y: 175, s: 3, o: 0.65 },
  { x: 1030, y: 84, s: 2, o: 0.55 },
  { x: 1120, y: 195, s: 2, o: 0.5 },
  { x: 960, y: 260, s: 2, o: 0.45 },
  { x: 690, y: 270, s: 2, o: 0.35 },
  { x: 820, y: 310, s: 3, o: 0.6 },
  { x: 520, y: 420, s: 2, o: 0.35 },
];

export function renderSocialImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B0D12",
          color: "#E6E8EE",
          padding: "56px 64px",
          position: "relative",
          overflow: "hidden",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        {STARS.map((star, idx) => (
          <div
            key={idx}
            style={{
              position: "absolute",
              left: star.x,
              top: star.y,
              width: star.s,
              height: star.s,
              borderRadius: "999px",
              backgroundColor: idx % 4 === 0 ? "#F5A524" : "#E6E8EE",
              opacity: star.o,
            }}
          />
        ))}

        <div
          style={{
            position: "absolute",
            right: -190,
            bottom: -440,
            width: 780,
            height: 780,
            borderRadius: "9999px",
            background: "radial-gradient(circle at 30% 25%, #1A1F2B 0%, #0B0D12 68%)",
            border: "2px solid rgba(245, 165, 36, 0.55)",
            boxShadow: "0 0 90px rgba(245, 165, 36, 0.25)",
          }}
        />

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ color: "#F5A524", fontWeight: 700, fontSize: 22 }}>AY</span>
            <span style={{ color: "#E6E8EE", fontWeight: 600, fontSize: 22 }}>Ayush Yadav</span>
          </div>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              border: "1px solid #222733",
              borderRadius: 8,
              padding: "8px 14px",
              fontSize: 15,
              color: "#F5A524",
              backgroundColor: "rgba(18, 21, 28, 0.88)",
            }}
          >
            Rust P2P · Client Store · Security
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 830 }}>
          <div style={{ display: "flex", flexWrap: "wrap", fontSize: 52, fontWeight: 600, lineHeight: 1.15, letterSpacing: "-0.02em" }}>
            <span>Software that&nbsp;</span>
            <span style={{ color: "#F5A524" }}>works</span>
            <span>&nbsp;without cloud,</span>
          </div>
          <div style={{ display: "flex", fontSize: 52, fontWeight: 600, lineHeight: 1.15, letterSpacing: "-0.02em" }}>
            network, or babysitting.
          </div>
          <div style={{ display: "flex", marginTop: 22, fontSize: 22, color: "#8B93A7" }}>
            B.Tech undergrad student — Offline systems, security &amp; full-stack builds.
          </div>
        </div>

        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 20,
            fontSize: 18,
            color: "#8B93A7",
          }}
        >
          <span>github.com/ShadowGeek2006</span>
          <span>·</span>
          <span>ayushayadav9621@gmail.com</span>
          <span>·</span>
          <span style={{ color: "#F5A524" }}>● Open to internships</span>
        </div>
      </div>
    ),
    OG_SIZE
  );
}

export function renderProjectSocialImage(study: CaseStudyMeta) {
  const verifiedMetrics = study.metrics.filter((m) => m.verified).slice(0, 2);

  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#0B0D12",
          color: "#E6E8EE",
          padding: "56px 64px",
          position: "relative",
          fontFamily: "system-ui, -apple-system, sans-serif",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
            <span style={{ color: "#F5A524", fontWeight: 700, fontSize: 20 }}>AY</span>
            <span style={{ color: "#8B93A7", fontSize: 18 }}>/work/{study.slug}</span>
          </div>
          <div
            style={{
              display: "flex",
              border: "1px solid #222733",
              borderRadius: 999,
              padding: "6px 14px",
              fontSize: 15,
              color: "#F5A524",
              backgroundColor: "#12151C",
            }}
          >
            {study.status} · {study.thread}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", maxWidth: 960 }}>
          <div style={{ fontSize: 48, fontWeight: 700, lineHeight: 1.15, letterSpacing: "-0.02em" }}>
            {study.title}
          </div>
          <div style={{ marginTop: 18, fontSize: 22, lineHeight: 1.45, color: "#8B93A7" }}>
            {study.tagline}
          </div>
        </div>

        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
          <div style={{ display: "flex", gap: 16 }}>
            {verifiedMetrics.map((m) => (
              <div
                key={m.label}
                style={{
                  display: "flex",
                  flexDirection: "column",
                  border: "1px solid #222733",
                  borderRadius: 10,
                  backgroundColor: "#12151C",
                  padding: "10px 16px",
                }}
              >
                <span style={{ fontSize: 13, color: "#8B93A7" }}>{m.label}</span>
                <span style={{ fontSize: 18, fontWeight: 600, color: "#3DD68C", marginTop: 4 }}>{m.value}</span>
              </div>
            ))}
          </div>
          <span style={{ fontSize: 18, color: "#8B93A7" }}>{study.ownership}</span>
        </div>
      </div>
    ),
    OG_SIZE
  );
}
