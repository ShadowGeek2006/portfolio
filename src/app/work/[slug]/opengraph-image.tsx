import { OG_SIZE, renderProjectSocialImage, renderSocialImage } from "@/lib/og";
import { getAllCaseStudies, getCaseStudyBySlug } from "@/lib/work";

export const size = OG_SIZE;
export const contentType = "image/png";

export function generateStaticParams() {
  return getAllCaseStudies().map((study) => ({ slug: study.slug }));
}

export default async function ProjectOpenGraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const study = getCaseStudyBySlug(slug);
  if (!study) return renderSocialImage();
  return renderProjectSocialImage(study);
}
