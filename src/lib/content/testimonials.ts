export type Testimonial = {
  name: string;
  role: string;
  quote: string;
};

/**
 * Testimonials seeded into a fresh database. Deliberately empty.
 *
 * This list used to hold four invented "sample" quotes, which the seed
 * published and the homepage and service pages displayed as if they were from
 * real clients. On a mental-health site that misleads the very people the
 * practice is trying to earn the trust of, so it must only ever contain real
 * words from real clients, published with their written consent — and they are
 * better entered through /admin/testimonials than hardcoded here.
 *
 * Every testimonial section renders nothing when the list is empty, and there
 * is intentionally no Review/AggregateRating markup for them either.
 */
export const testimonials: Testimonial[] = [];

/**
 * The opening words of the four invented "sample" quotes the old seed
 * published. They may still be rows in a database seeded before the fix, so
 * the public queries drop any testimonial that starts with one of these, and
 * `npm run testimonials:purge` deletes them for good. Matching on the opening
 * words survives small edits made in the admin.
 */
export const RETIRED_SAMPLE_QUOTES = [
  "I arrived feeling completely stuck",
  "We'd stopped really hearing each other",
  "My daughter finally had somewhere that felt like hers",
  "Warm, patient, and never rushed",
] as const;

/** True for one of the invented sample quotes, however it's punctuated. */
export function isRetiredSampleQuote(quote: string) {
  const normalise = (text: string) =>
    text.toLowerCase().replace(/[’']/g, "'").replace(/\s+/g, " ").trim();
  const q = normalise(quote);
  return RETIRED_SAMPLE_QUOTES.some((opening) => q.startsWith(normalise(opening)));
}
