import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-image";
import { getTopic, topicSlugs } from "@/lib/content/topics";

export const alt = "A Serene Steps counselling guide";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-static";

export function generateStaticParams() {
  return topicSlugs.map((slug) => ({ slug }));
}

export default async function Image({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const topic = getTopic(slug);
  return renderOgImage({
    eyebrow: topic?.eyebrow ?? "Counselling guide",
    headline: topic?.h1 ?? "Counselling guides, in plain language",
  });
}
