export interface ProofItem {
  metric: string;
  title: string;
  receipt: string;
  href: string;
}

export const SITE = {
  name: "Ayush Yadav",
  monogram: "AY",
  role: "Full-Stack",
  disciplines: ["Developer", "Systems Engineer", "Security Builder", "Offline-First"],
  achievement: "1st Place · Spirit 3.0 Buildathon",
  achievementDetail: "Winner with SecureScan+ & FinGuard",
  statusText: "Open to internships",
  education: "B.Tech undergrad student",
  subline:
    "Full-Stack Developer & B.Tech undergrad student. 1st Place winner of Spirit 3.0 Buildathon with SecureScan+ & FinGuard.",
  url: process.env.NEXT_PUBLIC_SITE_URL || "https://ayushyadav.dev",
  githubPersonal: "https://github.com/ShadowGeek2006",
  githubPersonalHandle: "ShadowGeek2006",
  githubOrg: "https://github.com/Entropy-Studios01",
  githubOrgHandle: "Entropy-Studios01",
  email: "ayushayadav9621@gmail.com",
  linkedin: "",
  resumeUrl: "",
  whatsappWorkWithMe: "",
} as const;

export const PROOF_STRIP: ProofItem[] = [
  {
    metric: "166.13 MB/s Wi-Fi · 26 tests",
    title: "HyperDrop (Rust P2P)",
    receipt: "256 MiB transfer over Wi-Fi adapter socket; 3.82 GB/s BLAKE3 hashing · receipt →",
    href: "/work/hyperdrop",
  },
  {
    metric: "27 invariants · 1–10 nodes",
    title: "SETU Offline Disaster Mesh",
    receipt: "AdaptiveTtl & PriorityRelayQueue over BLE / Wi-Fi Direct · receipt →",
    href: "/work/setu",
  },
  {
    metric: "1st Place · Spirit 3.0 Buildathon",
    title: "SecureScan+ & FinGuard",
    receipt: "OWASP 2025 pipeline, SSRF DNS pinning, 26 offline tests · receipt →",
    href: "/work/securescan",
  },
];

export interface SkillProof {
  skill: string;
  usedIn: string;
  href: string;
}

export const SKILLS_WITH_PROOF: SkillProof[] = [
  { skill: "Rust · BLAKE3 · X25519 · Tauri", usedIn: "HyperDrop", href: "/work/hyperdrop" },
  { skill: "Python · FastAPI · Security Tooling", usedIn: "SecureScan+ & FinGuard", href: "/work/securescan" },
  { skill: "Next.js · React 19 · TypeScript", usedIn: "HyperDrop & Portfolio", href: "/work/hyperdrop" },
  { skill: "Flutter · BLE · Wi-Fi Direct", usedIn: "SETU", href: "/work/setu" },
  { skill: "Kotlin · Jetpack Compose · Acoustic ToF", usedIn: "NearSense", href: "/#lab" },
  { skill: "Remotion · FFmpeg · OpenCV", usedIn: "AdEngine & LOBBY Clipper", href: "/#lab" },
  { skill: "Gemini SDK · Playwright · SQLite", usedIn: "AI Video Engine & Orchestrator", href: "/#lab" },
  { skill: "Three.js · R3F · GLSL Shaders", usedIn: "This Portfolio", href: "/#resilience" },
];
