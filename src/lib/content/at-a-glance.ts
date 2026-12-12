/**
 * "At a glance": the practical facts about a page's offering, as a short
 * definition list — who it's for, where, the format, how long a session is,
 * the fee, how to book, and who you'll see. It's the passage people (and
 * answer engines) quote when they want the facts without the prose.
 *
 * Nothing here is typed per page. Each line is assembled from the content
 * modules (`forWhom` on each service, topic and location page), the session
 * types the practitioner manages at /admin/session-types (lengths, formats,
 * fees) and `site` (address, practitioner, registration). The page box
 * (`AtAGlance`) and llms-full.txt both read `glanceFacts`, so they can't
 * disagree. A blank fee reads "Fee on request" until a real one is set.
 */

import { MODE_LABELS, SESSION_MODES, type SessionMode } from "@/lib/booking/constants";
import type { PublicSessionType } from "@/lib/queries";
import { practitionerName, site } from "@/lib/site";
import {
  clinicalSessionTypes,
  feesCopy,
  sessionTypesForService,
  sessionTypesForTopic,
} from "@/lib/content/fees";
import { services, servicePath, type Service } from "@/lib/content/services";
import { topics, topicPath, type Topic } from "@/lib/content/topics";
import { locationPages, type LocationSlug } from "@/lib/content/locations";
import { clusterOf, clusterPillars, getJournalEntry } from "@/lib/content/journal";

export const glanceCopy = {
  heading: "At a glance",
  /** "Who it's for" where a page covers the whole practice (About, general posts). */
  practiceForWhom: "Children, teens, adults, couples and families",
  terms: {
    forWhom: "Who it's for",
    where: "Where",
    format: "Format",
    length: "Session length",
    fees: "Fees",
    book: "How to book",
    practitioner: "Practitioner",
  },
  bookLink: "Book a time",
} as const;

/** What the box is about. */
export type GlanceSubject =
  | { kind: "service"; service: Service }
  | { kind: "topic"; topic: Topic }
  | { kind: "location"; slug: LocationSlug }
  /** The practice as a whole: /about, and posts with no clinical pillar. */
  | { kind: "practice" }
  /** A journal post: described by the pillar page it belongs to. */
  | { kind: "post"; slug: string; category?: string | null };

export type GlanceFact = {
  term: string;
  detail: string;
  /** A link set after the detail, e.g. to /book. */
  link?: { href: string; label: string };
};

const INTRO_SLUG = "intro-call";

type Resolved = { forWhom: string; sessionSlugs: string[]; atAddress: boolean };

function resolve(subject: GlanceSubject): Resolved {
  switch (subject.kind) {
    case "service":
      return {
        forWhom: subject.service.forWhom,
        sessionSlugs: sessionTypesForService[subject.service.slug] ?? clinicalSessionTypes,
        atAddress: false,
      };
    case "topic":
      return {
        forWhom: subject.topic.forWhom,
        sessionSlugs: sessionTypesForTopic(subject.topic),
        atAddress: false,
      };
    case "location":
      return {
        forWhom: locationPages[subject.slug].forWhom,
        sessionSlugs: clinicalSessionTypes,
        // The visit page names the room's address; the area page, the tricity.
        atAddress: locationPages[subject.slug].kind === "visit",
      };
    case "practice":
      return { forWhom: glanceCopy.practiceForWhom, sessionSlugs: clinicalSessionTypes, atAddress: false };
    case "post": {
      // A post inherits the facts of its cluster's pillar page.
      const cluster = getJournalEntry(subject.slug)?.cluster ?? clusterOf(subject.slug, subject.category);
      const pillar = cluster ? clusterPillars[cluster] : undefined;
      const service = services.find((s) => servicePath(s.slug) === pillar);
      if (service) return resolve({ kind: "service", service });
      const topic = topics.find((t) => topicPath(t.slug) === pillar);
      if (topic) return resolve({ kind: "topic", topic });
      return resolve({ kind: "practice" });
    }
  }
}

/** "a, b and c". */
const listJoin = (items: string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/**
 * The facts for one subject, from the live session types (see
 * `getSessionTypesOrSeed`). Lines whose facts are missing are left out.
 */
export function glanceFacts(subject: GlanceSubject, sessionTypes: PublicSessionType[]): GlanceFact[] {
  const { forWhom, sessionSlugs, atAddress } = resolve(subject);
  const offered = sessionSlugs
    .map((slug) => sessionTypes.find((type) => type.slug === slug))
    .filter((type): type is PublicSessionType => Boolean(type));
  const intro = offered.find((type) => type.slug === INTRO_SLUG);
  const work = offered.filter((type) => type.slug !== INTRO_SLUG);

  const modes = new Set<SessionMode>(work.flatMap((type) => type.modes));
  const ordered = SESSION_MODES.filter((mode) => modes.has(mode));

  // Where: the room (or the tricity) for in person; India for the rest.
  const remote = listJoin(
    [modes.has("ONLINE") && "online", modes.has("PHONE") && "by phone"].filter(
      (part): part is string => Boolean(part),
    ),
  );
  const inPerson =
    modes.has("IN_PERSON") && site.location
      ? atAddress && site.addressLine
        ? `In person at ${site.addressLine}`
        : `In person in ${site.serviceArea}`
      : "";
  const where = [inPerson, remote && `${inPerson ? remote : remote.charAt(0).toUpperCase() + remote.slice(1)} across India`]
    .filter(Boolean)
    .join(", or ");

  // Session length: one figure when they agree, otherwise one per session.
  const lengths = new Set(work.map((type) => type.durationMin));
  const length =
    lengths.size === 1
      ? `${work[0].durationMin} minutes`
      : work.map((type) => `${type.durationMin} minutes (${type.name})`).join("; ");

  // Fees: never guessed. One "Fee on request" while none is set.
  const fees = work.some((type) => type.price)
    ? work.map((type) => `${type.name}: ${type.price || feesCopy.priceOnRequest}`).join("; ")
    : feesCopy.priceOnRequest;

  const book = intro
    ? `Start with the free ${intro.durationMin}-minute intro call, then request a time; every booking is confirmed with you personally.`
    : "Request a time on the booking page; every booking is confirmed with you personally.";

  const person = site.practitioner;
  const practitioner = person
    ? [
        `${practitionerName()}, ${person.jobTitle}`,
        person.registration &&
          `registered with the ${site.registrationBody.name} (CRR No. ${person.registration})`,
      ]
        .filter(Boolean)
        .join(", ")
    : "";

  const { terms } = glanceCopy;
  const facts: (GlanceFact | false)[] = [
    { term: terms.forWhom, detail: forWhom },
    Boolean(where) && { term: terms.where, detail: where },
    ordered.length > 0 && {
      term: terms.format,
      detail: ordered.map((mode) => MODE_LABELS[mode]).join(" · "),
    },
    work.length > 0 && { term: terms.length, detail: length },
    work.length > 0 && { term: terms.fees, detail: fees },
    {
      term: terms.book,
      detail: book,
      link: { href: site.booking.path, label: glanceCopy.bookLink },
    },
    Boolean(practitioner) && { term: terms.practitioner, detail: practitioner },
  ];
  return facts.filter((fact): fact is GlanceFact => Boolean(fact));
}

/** The same facts as plain text, for llms-full.txt. */
export function glanceText(subject: GlanceSubject, sessionTypes: PublicSessionType[]): string {
  return glanceFacts(subject, sessionTypes)
    .map(
      (fact) =>
        `- ${fact.term}: ${fact.detail}${fact.link ? ` (${site.url}${fact.link.href})` : ""}`,
    )
    .join("\n");
}
