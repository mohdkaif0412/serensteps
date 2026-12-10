import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-image";
import { topicsHub } from "@/lib/content/topics";

export const alt = "Serene Steps counselling guides";
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-static";

export default function Image() {
  return renderOgImage({ eyebrow: topicsHub.eyebrow, headline: topicsHub.title });
}
