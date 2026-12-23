import fs from "node:fs";
import path from "node:path";
import matter from "gray-matter";

export type ProjectStatus = "Live" | "Client-used" | "Prototype" | "Research";

export interface CaseStudyMetric {
  label: string;
  value: string;
  verified: boolean;
  provenance?: string;
  how?: string;
  source?: string;
}

export interface CaseStudyMeta {
  title: string;
  slug: string;
  tagline: string;
  status: ProjectStatus;
  ownership: string;
  thread: string;
  role: string;
  year: string;
  stack: string[];
  links: {
    repo?: string;
    live?: string;
    video?: string;
  };
  metrics: CaseStudyMetric[];
  cover?: string;
  screenshots?: { src: string; alt: string; caption?: string }[];
  order: number;
}

export interface CaseStudy extends CaseStudyMeta {
  content: string;
}

export interface LabItem {
  name: string;
  status: ProjectStatus;
  ownership: string;
  stack: string[];
  summary: string;
  repo: string | null;
}

export interface LabCluster {
  id: string;
  label: string;
  description: string;
  items: LabItem[];
}

const WORK_DIR = path.join(process.cwd(), "content", "work");
const LAB_PATH = path.join(process.cwd(), "content", "projects.json");

export function getAllCaseStudies(): CaseStudy[] {
  if (!fs.existsSync(WORK_DIR)) return [];
  const files = fs.readdirSync(WORK_DIR).filter((f) => f.endsWith(".mdx"));
  const list = files.map((file) => {
    const raw = fs.readFileSync(path.join(WORK_DIR, file), "utf8");
    const { data, content } = matter(raw);
    return {
      ...(data as CaseStudyMeta),
      slug: (data.slug as string) || file.replace(/\.mdx$/, ""),
      content,
    };
  });
  return list.sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
}

export function getCaseStudyBySlug(slug: string): CaseStudy | null {
  const all = getAllCaseStudies();
  return all.find((item) => item.slug === slug) ?? null;
}

export function getLabClusters(): LabCluster[] {
  if (!fs.existsSync(LAB_PATH)) return [];
  const raw = fs.readFileSync(LAB_PATH, "utf8");
  const parsed = JSON.parse(raw) as { clusters: LabCluster[] };
  return parsed.clusters;
}
