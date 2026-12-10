import { LocationPageView } from "@/components/sections/LocationPageView";
import { locationPages, locationPath } from "@/lib/content/locations";
import { pageMetadata } from "@/lib/seo";

const page = locationPages["psychologist-chandigarh-tricity"];

export const metadata = pageMetadata({
  title: page.metaTitle,
  description: page.metaDescription,
  path: locationPath(page.slug),
});

/** Static copy; the fees block reads session types, so it self-heals. */
export const revalidate = 300;

export default function Page() {
  return <LocationPageView page={page} />;
}
