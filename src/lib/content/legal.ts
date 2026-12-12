/**
 * Dates for the legal pages, whose text lives in their page modules
 * (src/app/(site)/privacy and /terms).
 *
 * `updated` is the "Last updated" date printed on the page and the sitemap's
 * `lastmod`, `YYYY-MM-DD`. It is a statement about the notice itself, so bump
 * it only when the notice's wording changes, and in the same edit.
 */
export const legalPages = {
  privacy: { updated: "2026-07-18" },
  terms: { updated: "2026-07-18" },
} as const;
