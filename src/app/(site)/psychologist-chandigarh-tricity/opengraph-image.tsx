import { renderOgImage, OG_SIZE, OG_CONTENT_TYPE } from "@/lib/og-image";
import { locationPages } from "@/lib/content/locations";

const page = locationPages["psychologist-chandigarh-tricity"];

export const alt = page.og.alt;
export const size = OG_SIZE;
export const contentType = OG_CONTENT_TYPE;
export const dynamic = "force-static";

export default function Image() {
  return renderOgImage({ eyebrow: page.og.eyebrow, headline: page.og.headline });
}
