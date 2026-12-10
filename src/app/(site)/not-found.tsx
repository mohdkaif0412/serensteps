import type { Metadata } from "next";
import { NotFound } from "@/components/sections/NotFound";
import { notFoundPage } from "@/lib/content/not-found";

export const metadata: Metadata = {
  title: notFoundPage.metaTitle,
  description: notFoundPage.metaDescription,
  // No `robots` here: Next already adds <meta name="robots" content="noindex">
  // to every 404 response, and a second, different robots tag beside it was
  // redundant.
};

/** Any unknown URL, or a `notFound()` thrown by a public page (a missing blog
 *  post, an expired booking token) lands here — inside the site layout. */
export default function SiteNotFound() {
  return <NotFound />;
}
