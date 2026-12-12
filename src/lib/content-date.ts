/**
 * When content last changed.
 *
 * ## Per-page dates (the sitemap, "Last updated" lines, dateModified)
 *
 * Every public page's content module carries its own date, written by hand:
 * `updated` on plain pages (home, about, contact…) and `reviewed` on the
 * guides, service pages, location pages and journal entries. **Bump it, as
 * `YYYY-MM-DD`, whenever you change that page's copy.** The sitemap's
 * `lastmod`, the visible "Last updated" line and the schema `dateModified` all
 * read the same value, so they can't disagree.
 *
 * Why not git or file mtimes: Vercel builds from a shallow clone and the
 * Docker image has no `.git`, so both would report the deploy, not the edit —
 * and a sitemap whose dates move on every deploy teaches search engines to
 * ignore it.
 *
 * Where a page also shows database content, its date is the later of the
 * code date and the newest relevant `updatedAt` (see `latestDate`), e.g.
 * /blog and the home page follow their newest post.
 *
 * ## The site-wide date
 *
 * llms.txt and llms-full.txt print the newest of all the per-page dates above
 * (see `contentUpdated` in src/lib/llms.ts), not a deploy date.
 *
 * `contentLastModified()` is the build's date instead: `SITE_LAST_MODIFIED`,
 * fixed by next.config.ts at build time (an explicit env value, else the
 * commit date, else the build time). Nothing public reads it today. The
 * `new Date()` below is only a last resort for code run outside `next`.
 */
export function contentLastModified(): Date {
  const fromEnv = process.env.SITE_LAST_MODIFIED?.trim();
  if (fromEnv) {
    const parsed = new Date(fromEnv);
    if (!Number.isNaN(parsed.getTime())) return parsed;
  }
  return new Date();
}

/** The same date as `YYYY-MM-DD`, for the plain-text documents. */
export function contentLastModifiedDate(): string {
  return contentLastModified().toISOString().slice(0, 10);
}

type DateLike = string | Date | null | undefined;

function toTime(value: DateLike): number {
  if (!value) return Number.NaN;
  return (value instanceof Date ? value : new Date(value)).getTime();
}

/**
 * The latest of several dates — a page's hand-kept `updated`/`reviewed` and
 * any database `updatedAt`s it shows. Blank or invalid values are ignored.
 * Compares instants, not strings, so `"2026-12-11"` and an ISO timestamp from
 * the database order correctly.
 */
export function latestDate(...values: DateLike[]): Date {
  const times = values.map(toTime).filter((time) => !Number.isNaN(time));
  if (times.length === 0) throw new Error("latestDate: no valid date given");
  return new Date(Math.max(...times));
}

/**
 * A journal post's "last modified": the later of the database edit time (the
 * body, edited in /admin) and the journal file's `reviewed` date (the short
 * answer, FAQs and sources, which render from code). The single definition
 * behind the sitemap's `lastmod`, the BlogPosting `dateModified` and the
 * visible "Last updated" line, so all three always agree. ISO string.
 */
export function postLastModified(updatedAt: DateLike, reviewed?: string): string {
  return latestDate(updatedAt, reviewed).toISOString();
}
