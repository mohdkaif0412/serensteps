import { llmsIndex } from "@/lib/llms";
import { getPublishedPosts, getSessionTypesOrSeed } from "@/lib/queries";

// Lists the published posts, so it refreshes on the same 10-minute cadence as
// llms-full.txt, the sitemap and the feed.
export const revalidate = 600;

/**
 * /llms.txt — the curated index for answer engines and AI crawlers.
 *
 * Generated rather than kept as a static file in `public/`, so it carries a real
 * "last updated" date and can never drift from the pages it summarises.
 */
export async function GET() {
  // Published posts only (drafts never appear), and the live session lengths.
  const [{ posts }, sessionTypes] = await Promise.all([
    getPublishedPosts({ page: 1, pageSize: 100 }),
    getSessionTypesOrSeed(),
  ]);
  return new Response(llmsIndex({ posts, sessionTypes }), {
    headers: {
      "content-type": "text/plain; charset=utf-8",
      "cache-control": "public, max-age=0, s-maxage=3600, stale-while-revalidate=86400",
    },
  });
}
