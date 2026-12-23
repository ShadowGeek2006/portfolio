import type { MetadataRoute } from "next";
import { SITE } from "@/data/site";
import { getAllCaseStudies } from "@/lib/work";

export default function sitemap(): MetadataRoute.Sitemap {
  const workEntries = getAllCaseStudies().map((study) => ({
    url: `${SITE.url}/work/${study.slug}`,
    lastModified: new Date(),
  }));

  return [
    { url: SITE.url, lastModified: new Date() },
    { url: `${SITE.url}/failure-room`, lastModified: new Date() },
    { url: `${SITE.url}/now`, lastModified: new Date() },
    { url: `${SITE.url}/writing/offline-portfolio`, lastModified: new Date() },
    ...workEntries,
  ];
}
