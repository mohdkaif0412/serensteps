/**
 * Copy for the "Fees & session formats" block on service and topic pages.
 *
 * The offerings themselves (names, durations, modes, prices) come from the
 * session types the practitioner manages at /admin/session-types, falling back
 * to `seedSessionTypes` when there's no database. Fees are never written here:
 * a blank price shows `priceOnRequest` instead of a guessed figure.
 */

import { site } from "@/lib/site";

const inPerson = site.location ? `in person in ${site.location.locality}` : "in person";

export const feesCopy = {
  eyebrow: "Fees & session formats",
  heading: "How sessions work",
  lede: `Sessions are confidential and held online, by phone or ${inPerson} — whichever suits you. If you're unsure where to start, begin with the free intro call.`,
  priceOnRequest: "Fee on request",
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
