/**
 * Copy for the "Fees & session formats" block on service and topic pages.
 *
 * The offerings themselves (names, durations, modes, prices) come from the
 * session types the practitioner manages at /admin/session-types, falling back
 * to `seedSessionTypes` when there's no database. Fees are never written here:
 * a blank price shows `priceOnRequest` instead of a guessed figure.
 */

import { site } from "@/lib/site";
import type { Topic } from "@/lib/content/guides/types";

// The tricity, not the town: "Zirakpur" belongs to the address and to
// /counselling-zirakpur only (see src/lib/content/locations.ts).
const inPerson = site.location ? `in person in ${site.serviceArea}` : "in person";

/**
 * The reusable "Fees & session formats" block (SessionFormats): on /services,
 * each service page, each topic guide, the location pages and the homepage.
 */
export const feesCopy = {
  eyebrow: "Fees & session formats",
  /** Question-shaped, like the guide sections around it. */
  heading: "How long are sessions, and what do they cost?",
  lede: `Sessions are confidential and held online, by phone or ${inPerson}, whichever suits you. If you're unsure where to start, begin with the free intro call.`,
  /** Shown only once opening hours are confirmed in site.ts. */
  hoursLabel: "Opening hours",
  priceOnRequest: "Fee on request",
  /**
   * Said once, above the list, while no session on it has a price yet —
   * instead of "Fee on request" repeated on every row. As soon as any one of
   * them has a price, each row shows its own (and "Fee on request" again for
   * any still blank).
   */
  allOnRequest: "Fees for each session below are on request.",
  durationLabel: "Length",
  formatsLabel: "Formats",
  feeLabel: "Fee",
  /** True of the booking system today: payment is never taken on the site. */
  paymentNote:
    "Nothing is charged online. Booking sends a request for a time, which is then confirmed with you personally — ask about fees at any point before your session.",
  cta: "Book a session",
  introCta: "Book the free intro call",
} as const;

/** Which session types each service page offers, in display order. */
export const sessionTypesForService: Record<string, string[]> = {
  individuals: ["intro-call", "individual-counselling", "career-assessment"],
  "children-teens": ["intro-call", "children-teens", "career-assessment"],
  "couples-families": ["intro-call", "couples-family"],
};

/** The clinical offerings — everything except the reflective session. */
export const clinicalSessionTypes = [
  "intro-call",
  "individual-counselling",
  "children-teens",
  "couples-family",
  "career-assessment",
];

/** The main session for each service, as offered on a topic guide. */
const SESSION_FOR_SERVICE: Record<Topic["relatedServices"][number], string> = {
  individuals: "individual-counselling",
  "children-teens": "children-teens",
  "couples-families": "couples-family",
};

/**
 * Which session types a topic guide offers, in display order: the intro call,
 * then the work itself (an assessment for the career guide, otherwise the
 * sessions of the services the topic belongs to).
 */
export function sessionTypesForTopic(topic: Pick<Topic, "slug" | "relatedServices">): string[] {
  const work =
    topic.slug === "career-assessment"
      ? ["career-assessment"]
      : topic.relatedServices.map((slug) => SESSION_FOR_SERVICE[slug]);
  return ["intro-call", ...new Set(work)];
}
