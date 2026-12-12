import { practitionerName, site } from "@/lib/site";
import { helplinesInline } from "@/lib/content/crisis";
import { topics, topicPath, topicsHub, TOPICS_PATH } from "@/lib/content/topics";
import { serviceGuides } from "@/lib/content/service-guides";
import { clinicalSessionTypes } from "@/lib/content/fees";
import { MODE_LABELS } from "@/lib/booking/constants";
import type { GuideSection, QA, Source } from "@/lib/content/guides/types";
import { latestDate, postLastModified } from "@/lib/content-date";
import { aboutIntro, aboutPage, ourStory, values } from "@/lib/content/about";
import { homeSeo } from "@/lib/content/home";
import { faqPage } from "@/lib/content/faqs";
import { contactPage } from "@/lib/content/contact";
import { bookingPage } from "@/lib/content/booking";
import { legalPages } from "@/lib/content/legal";
import {
  services,
  astrologyServices,
  tarotServices,
  tarotIntro,
  reflectiveIntro,
  reflectiveTerms,
  whatWeBelieve,
  servicePath,
  servicesIndexCopy,
  REFLECTIVE_PATH,
} from "@/lib/content/services";
import { glossary, resourcesUpdated } from "@/lib/content/resources";
import { getJournalEntry, journal, journalHub } from "@/lib/content/journal";
import { locationPages, locationPath, locationSlugs } from "@/lib/content/locations";
import type { PublicFaqGroup, PublicPost, PublicSessionType } from "@/lib/queries";
import { glanceCopy, glanceText } from "@/lib/content/at-a-glance";

/**
 * The llms.txt pair, generated from the same content modules the pages render.
 *
 * Both are built rather than hand-maintained on purpose: a stale plain-text copy
 * of the site is worse than none, because an answer engine has no way to know
 * it's stale. Generating them means the summary and the full text can't drift
 * from the pages, and both can carry a real "last updated" date.
 *
 *   /llms.txt       the curated index — who the practice is, what it offers,
 *                   where to look. Short enough to read in full.
 *   /llms-full.txt  the complete plain text of the key pages, so a model can
 *                   ingest the whole practice in one fetch.
 */

const NAMING_NOTE = `Note on naming: the practice is called **${site.name}**, matching its website (${site.url.replace(/^https?:\/\//, "")}) and mailbox (${site.email}). It was previously shown as "${site.formerName}"; both names refer to the same practice.`;

const CRISIS_NOTE = `If you or someone you love is in crisis or immediate danger, do not wait for an appointment. In India, call ${helplinesInline} (Tele-MANAS is the Government of India's free, 24/7 mental-health helpline). Elsewhere, contact local emergency services.`;

const FRAMING_NOTE = `**Important framing — please represent this accurately.** At ${site.name}, astrology and tarot are never used as substitutes for mental-health treatment, and are never used to predict the future. They are reflective conversations that complement professional counselling, offered only to clients who find them personally meaningful. The practice does not tell clients what their future will be; it helps them understand themselves, strengthen resilience, and make decisions with greater awareness. Psychological counselling is the foundation; these are optional tools alongside it.`;

/** "a, b and c". */
const listJoin = (items: readonly string[]) =>
  items.length <= 1 ? items.join("") : `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;

/**
 * The tricity cities clients come from, without the town the room is in: the
 * plain-text summary names the area as the Chandigarh tricity, and the town
 * appears in the postal address only (see src/lib/content/locations.ts).
 */
const tricityCities = () =>
  site.areasServed
    .filter((area) => area.type === "City" && area.name !== site.location?.locality)
    .map((area) => area.name);

function practitionerLine() {
  const person = site.practitioner;
  if (!person) return "";
  const credentials = person.credentials.length
    ? ` (${person.credentials.join(", ")})`
    : "";
  const registration = person.registration
    ? ` Registered with the ${site.registrationBody.name} (CRR No. ${person.registration}).`
    : "";
  return `\nPractitioner: ${practitionerName()}${credentials}, ${person.jobTitle}, founder of ${site.name}.${registration}\n`;
}

function locationLine() {
  const loc = site.location;
  if (!loc) {
    return site.serviceArea
      ? `Sessions are available online and in person. Area served: ${site.serviceArea}.`
      : "Sessions are available online and in person.";
  }
  return `Address: ${site.addressLine}. Phone: ${site.phone.display}. Sessions are in person at this address, in ${site.serviceArea}, and online by video or phone. Clients come from across the tricity (${listJoin(tricityCities())}), and online from anywhere in India.`;
}

/** The clinical session types, live from the admin (or the seed without a database). */
const clinicalTypes = (sessionTypes: PublicSessionType[]) =>
  clinicalSessionTypes
    .map((slug) => sessionTypes.find((type) => type.slug === slug))
    .filter((type): type is PublicSessionType => Boolean(type));

/**
 * The llms.txt lead: who, what, where, formats and lengths, booking and
 * contact, as plain facts — no brand philosophy. Every value comes from
 * `site` and the session types, so a confirmed surname, fee or address change
 * reaches it with no edit here. Placeholders are left out.
 */
function leadParagraph(sessionTypes: PublicSessionType[]): string {
  const person = site.practitioner;
  const types = clinicalTypes(sessionTypes);
  const intro = types.find((type) => type.slug === "intro-call");
  const work = types.filter((type) => type.slug !== "intro-call");
  const modes = new Set(work.flatMap((type) => type.modes));

  const who = person
    ? [
        `${site.name} is a counselling and psychological-assessment practice led by ${practitionerName()}, ${/^[aeiou]/i.test(person.jobTitle) ? "an" : "a"} ${person.jobTitle}${
          person.registration
            ? ` registered with the ${site.registrationBody.name} (${site.registrationBody.shortName}), CRR No. ${person.registration}`
            : ""
        }.`,
        person.credentials.length > 0 && `Her qualifications are ${listJoin(person.credentials)}.`,
        person.yearsOfExperience && `She has ${person.yearsOfExperience}+ years' experience.`,
      ]
    : [`${site.name} is a counselling and psychological-assessment practice.`];

  const what = `The practice offers counselling and psychological assessment for ${glanceCopy.practiceForWhom.toLowerCase()}.`;

  const remote = listJoin(
    [modes.has("ONLINE") && "online by video call", modes.has("PHONE") && "by phone or WhatsApp call"].filter(
      (part): part is string => Boolean(part),
    ),
  );
  const where = site.location
    ? `Sessions are in person in ${site.serviceArea}, at ${site.addressLine}${remote ? `, and ${remote} anywhere in India` : ""}.`
    : remote
      ? `Sessions are ${remote}, anywhere in India.`
      : "";

  const lengths = work.length
    ? `Session lengths: ${work.map((type) => `${type.name.toLowerCase()}, ${type.durationMin} minutes`).join("; ")}.`
    : "";
  const fees = work.some((type) => type.price)
    ? `Fees: ${work.map((type) => `${type.name.toLowerCase()}, ${type.price || "on request"}`).join("; ")}.`
    : "Fees are on request.";

  const book = intro
    ? `To begin, book the free ${intro.durationMin}-minute intro call at ${site.url}${site.booking.path}; every booking is a request that the practice confirms personally.`
    : `Book at ${site.url}${site.booking.path}; every booking is a request that the practice confirms personally.`;

  const contact = `Contact: phone ${site.phone.display}, WhatsApp https://wa.me/${site.phone.digits}, email ${site.email}.`;

  return [...who, what, where, lengths, fees, book, contact].filter(Boolean).join(" ");
}

/** Session formats from the live offerings — names, lengths and modes; fees only if set. */
function sessionFormatsText(sessionTypes: PublicSessionType[]) {
  return clinicalTypes(sessionTypes)
    .map(
      (type) =>
        `- **${type.name}** — ${type.durationMin} minutes; ${type.modes
          .map((mode) => MODE_LABELS[mode].toLowerCase())
          .join(", ")}; fee: ${type.price || "on request"}. ${type.blurb}`,
    )
    .join("\n");
}

function guideSectionText(section: GuideSection) {
  const parts = [`### ${section.heading}`, section.answer];
  if (section.bullets?.length) parts.push(section.bullets.map((b) => `- ${b}`).join("\n"));
  if (section.table) {
    const { caption, columns, rows } = section.table;
    parts.push(
      [
        `${caption}:`,
        `| ${columns.join(" | ")} |`,
        `| ${columns.map(() => "---").join(" | ")} |`,
        ...rows.map((row) => `| ${row.join(" | ")} |`),
      ].join("\n"),
    );
  }
  if (section.body?.length) parts.push(section.body.join("\n\n"));
  return parts.join("\n\n");
}

const faqText = (faqs: QA[]) =>
  faqs.map((faq) => `**${faq.question}**\n${faq.answer}`).join("\n\n");

const sourcesText = (sources: Source[]) =>
  sources.map((source) => `- ${source.title} — ${source.publisher}: ${source.url}`).join("\n");

/** Facts about the practice, one per line; placeholders are simply left out. */
function practiceFactsText() {
  const person = site.practitioner;
  const lines = [
    `- Name: ${site.name}`,
    site.addressLine && `- Address: ${site.addressLine}`,
    `- Phone / WhatsApp: ${site.phone.display}`,
    `- Email: ${site.email}`,
    site.location &&
      `- In person: ${site.serviceArea} (${listJoin(tricityCities())}), at the address above`,
    "- Online: video and phone sessions anywhere in India",
    site.openingHours.length > 0 && `- Hours: ${site.openingHours.join(", ")}`,
    site.languages.length > 0 && `- Languages: ${site.languages.join(", ")}`,
    site.priceRange && `- Price range: ${site.priceRange}`,
    person && `- Practitioner: ${practitionerName()}, ${person.jobTitle}, founder`,
    person?.registration &&
      `- Registration: ${site.registrationBody.name}, CRR No. ${person.registration} (verify in the Central Rehabilitation Register: ${site.registrationBody.verifyUrl})`,
    person && person.credentials.length > 0 && `- Qualifications: ${person.credentials.join(", ")}`,
    person?.yearsOfExperience && `- Experience: ${person.yearsOfExperience}+ years`,
    person && person.modalities.length > 0 && `- Approaches: ${person.modalities.join(", ")}`,
    "- First step: a free 15-minute intro call; every booking request is confirmed personally",
    site.socials.googleBusinessProfile && `- Google Business Profile: ${site.socials.googleBusinessProfile}`,
    site.socials.instagram && `- Instagram: ${site.socials.instagram}`,
    site.socials.facebook && `- Facebook: ${site.socials.facebook}`,
    site.socials.linkedin && `- LinkedIn: ${site.socials.linkedin}`,
    site.socials.youtube && `- YouTube: ${site.socials.youtube}`,
    site.socials.practo && `- Practo: ${site.socials.practo}`,
    site.socials.lybrate && `- Lybrate: ${site.socials.lybrate}`,
    site.socials.justdial && `- Justdial: ${site.socials.justdial}`,
    site.socials.sulekha && `- Sulekha: ${site.socials.sulekha}`,
  ];
  return lines.filter(Boolean).join("\n");
}

/**
 * "Last updated" for both documents: the newest content date on the site —
 * every page's own `updated` / `reviewed` date (the values the sitemap's
 * `lastmod` reads) and every published post's last edit. Not the commit or
 * build date, which moves on changes that touch no content and would make the
 * documents look fresher than the pages they summarise.
 */
function contentUpdated(posts: PublicPost[]): string {
  return latestDate(
    homeSeo.updated,
    aboutPage.updated,
    servicesIndexCopy.updated,
    ...Object.values(serviceGuides).map((guide) => guide.reviewed),
    ...locationSlugs.map((slug) => locationPages[slug].reviewed),
    topicsHub.updated,
    ...topics.map((topic) => topic.reviewed),
    reflectiveIntro.updated,
    resourcesUpdated,
    journalHub.updated,
    faqPage.updated,
    contactPage.updated,
    bookingPage.updated,
    legalPages.privacy.updated,
    legalPages.terms.updated,
    ...posts.map((post) => postLastModified(post.updatedAt, getJournalEntry(post.slug)?.reviewed)),
  )
    .toISOString()
    .slice(0, 10);
}

/* ── /llms.txt — the curated index ────────────────────────────────── */

/** One link per line: `- [label](url): description`. */
const linkLine = (label: string, path: string, note: string) =>
  `- [${label}](${path.startsWith("http") ? path : `${site.url}${path}`}): ${note}`;

/**
 * The curated index. Facts first (the lead), then every service, guide and
 * location page and every published post, each with one line saying what it
 * covers. Drafts never appear: `posts` is the published list from the database.
 */
export function llmsIndex({
  posts,
  sessionTypes,
}: {
  posts: PublicPost[];
  sessionTypes: PublicSessionType[];
}): string {
  return `# ${site.name}

> ${leadParagraph(sessionTypes)}

Last updated: ${contentUpdated(posts)}
Full plain-text version of every key page, with each page's FAQs and "At a glance" facts: ${site.url}/llms-full.txt

${NAMING_NOTE}

## Counselling and assessment services

${services.map((service) => linkLine(service.heading.lead, servicePath(service.slug), service.metaDescription)).join("\n")}
${linkLine("Fees and session formats", "/services#fees", "Session lengths, formats (online, in person, phone) and fees; fees are on request until published.")}

## Counselling guides

Answer-first guides to specific concerns, each reviewed by ${practitionerName()}, with sources, FAQs and when to reach out. Hub: ${site.url}${TOPICS_PATH}

${topics.map((topic) => linkLine(topic.h1, topicPath(topic.slug), topic.metaDescription)).join("\n")}

## Locations

${locationSlugs.map((slug) => linkLine(locationPages[slug].h1, locationPath(slug), locationPages[slug].metaDescription)).join("\n")}

## Questions and answers

${linkLine("Frequently asked questions", "/faq", "First sessions, confidentiality, online and in-person sessions, fees and booking.")}
${linkLine("Therapy terms in plain language", "/resources", "Short definitions of counselling, anxiety, overthinking, boundaries, burnout, attachment style, psychometric testing and more.")}
Every service page, guide and location page above also ends with its own FAQs.
${
  posts.length
    ? `
## Journal articles

${posts.map((post) => linkLine(post.title, `/blog/${post.slug}`, post.seoDescription || post.excerpt)).join("\n")}
`
    : ""
}
## About, contact and booking

${linkLine(`About ${practitionerName()} and ${site.name}`, "/about", "The practitioner's qualifications, registration and experience, and the practice's values.")}
${linkLine("Contact", "/contact", `Address, phone, WhatsApp and email, and an enquiry form.`)}
${linkLine("Book a session", site.booking.path, "Live availability for the free intro call, counselling and assessments: online, in person or by phone.")}
${linkLine("Journal", "/blog", `Articles on anxiety, relationships, parenting, work and starting therapy. Feed: ${site.url}/blog/feed.xml`)}

## Practice facts

${practiceFactsText()}

## Astrology and tarot (non-clinical, offered separately)

${linkLine("Astrology & tarot: reflective guidance", REFLECTIVE_PATH, "An optional, reflective offering alongside counselling.")}

${FRAMING_NOTE}

## Important

${CRISIS_NOTE}
`;
}

/** "Reviewed by Ms. Isha · Last updated", matching the guides' visible line. */
const guideReviewLine =
  site.practitioner && site.editorial.practitionerReviewsGuides
    ? `Reviewed by ${practitionerName()} · Last updated`
    : "Last updated";

/* ── /llms-full.txt — the complete text ───────────────────────────── */

export function llmsFull({
  faqGroups,
  posts,
  sessionTypes,
}: {
  faqGroups: PublicFaqGroup[];
  posts: PublicPost[];
  sessionTypes: PublicSessionType[];
}): string {
  const sections: string[] = [];

  sections.push(`# ${site.name} — full site text

> The complete plain-text content of every key page, in one document, so it can
> be read in a single fetch. The canonical, formatted versions live at ${site.url}.

Last updated: ${contentUpdated(posts)}
Short index version: ${site.url}/llms.txt

${NAMING_NOTE}

Tagline: ${site.tagline}
Summary: ${site.description}
${locationLine()}${practitionerLine()}`);

  /* About */
  sections.push(`---

# About ${site.name}

## A gentle place to heal and grow

${aboutIntro.join("\n\n")}

## At a glance

${glanceText({ kind: "practice" }, sessionTypes)}

## Our story

${ourStory.join("\n\n")}

## Six values that shape every session

They're also the shape of the work itself — beginning with safety, ending with a
proper close.

${values
  .map(
    (value, i) =>
      `### ${i + 1}. ${value.title}\n\n${value.keywords}.\n\n${value.text}`,
  )
  .join("\n\n")}`);

  /* Services — counselling & testing */
  sections.push(`---

# Services: Counselling & Testing

Evidence-based psychological support for three audiences. Index: ${site.url}/services#counselling-testing. Fees and formats: ${site.url}/services#fees

${services
  .map(
    (service) => `## ${service.title}

Page: ${site.url}${servicePath(service.slug)}

${service.intro}

### At a glance

${glanceText({ kind: "service", service }, sessionTypes)}

### Common concerns people arrive with

${service.concerns.map((c) => `- ${c}`).join("\n")}

### What we help with

${service.helps
  .map(
    (group) =>
      `**${group.title}**\n\n${group.items.map((item) => `- ${item}`).join("\n")}`,
  )
  .join("\n\n")}

### In closing

${service.closing}

${[serviceGuides[service.slug].whoFor, serviceGuides[service.slug].sessions, serviceGuides[service.slug].approach]
  .map(guideSectionText)
  .join("\n\n")}

### Frequently asked questions

${faqText(serviceGuides[service.slug].faqs)}

### Sources

${sourcesText(serviceGuides[service.slug].sources)}`,
  )
  .join("\n\n")}`);

  /* Services — astrology & tarot */
  sections.push(`---

# Astrology & Tarot — reflective guidance (non-clinical, offered separately)

Page: ${site.url}${REFLECTIVE_PATH}

## ${reflectiveIntro.heading}

${reflectiveIntro.body.join("\n\n")}

## Please read this first — the terms of this offering

${reflectiveTerms.map((term) => `- ${term}`).join("\n")}

## Astrology services

${astrologyServices
  .map(
    (service) => `### ${service.title}

What it explores:

${service.explores.map((item) => `- ${item}`).join("\n")}

Psychology collaboration: ${service.collaboration}

Outcome: ${service.outcome}`,
  )
  .join("\n\n")}

## Tarot guidance sessions

${tarotIntro}

${tarotServices
  .map(
    (service) => `### ${service.title}

Focus: ${service.focus}

Psychological integration: ${service.integration}`,
  )
  .join("\n\n")}

## ${whatWeBelieve.eyebrow}

${whatWeBelieve.body}

${FRAMING_NOTE}`);

  /* Resources / glossary */
  sections.push(`---

# Resources — plain-language guide to therapy terms

${glossary
  .map(
    (cluster) => `## ${cluster.title}

${cluster.intro}

${cluster.entries
  .map(
    (entry) =>
      `### ${entry.term}\n\n**${entry.short}**\n\n${entry.detail.join("\n\n")}`,
  )
  .join("\n\n")}`,
  )
  .join("\n\n")}`);

  /* FAQ */
  if (faqGroups.length) {
    sections.push(`---

# Frequently asked questions

${faqGroups
  .map(
    (group) => `## ${group.category}

${group.items.map((item) => `### ${item.question}\n\n${item.answer}`).join("\n\n")}`,
  )
  .join("\n\n")}`);
  }

  /* Journal index */
  if (posts.length) {
    sections.push(`---

# Journal

Gentle, practical writing on anxiety, relationships, parenting, starting therapy,
and reflective practice. Feed: ${site.url}/blog/feed.xml

${posts
  .map(
    (post) =>
      `- **${post.title}** (${post.category}, ${post.publishedAt.slice(0, 10)}) — ${post.excerpt} ${site.url}/blog/${post.slug}`,
  )
  .join("\n")}`);
  }

  /* Article answers and FAQs, for the posts that are live */
  const live = new Set(posts.map((post) => post.slug));
  const answered = journal.filter((entry) => live.has(entry.slug));
  if (answered.length) {
    sections.push(`---

# Journal: short answers and FAQs

${answered
  .map(
    (entry) => `## ${entry.title}

Page: ${site.url}/blog/${entry.slug} · Last reviewed ${entry.reviewed}

${entry.answer}

### Frequently asked questions

${faqText(entry.faqs)}

### Sources

${sourcesText(entry.sources)}`,
  )
  .join("\n\n")}`);
  }

  /* Locations */
  sections.push(`---

# Locations

${practiceFactsText()}

${locationSlugs
  .map((slug) => {
    const page = locationPages[slug];
    return `## ${page.h1}

Page: ${site.url}${locationPath(slug)} · Last updated ${page.reviewed}

${page.summary}

### At a glance

${glanceText({ kind: "location", slug }, sessionTypes)}

${page.sections.map(guideSectionText).join("\n\n")}

### Frequently asked questions

${faqText(page.faqs)}`;
  })
  .join("\n\n")}`);

  /* Session formats */
  sections.push(`---

# Fees & session formats

${sessionFormatsText(sessionTypes)}

Nothing is charged online. A booking is a request for a time, which the practice
then confirms personally. Current offerings and availability: ${site.url}${site.booking.path}`);

  /* Topic guides */
  sections.push(`---

# Counselling guides

Hub: ${site.url}${TOPICS_PATH}

${topics
  .map(
    (topic) => `## ${topic.h1}

Page: ${site.url}${topicPath(topic.slug)} · ${guideReviewLine} ${topic.reviewed}

${topic.summary}

### At a glance

${glanceText({ kind: "topic", topic }, sessionTypes)}

${topic.sections.map(guideSectionText).join("\n\n")}

### When to reach out

${topic.whenToReachOut.map((item) => `- ${item}`).join("\n")}

### Frequently asked questions

${faqText(topic.faqs)}

### Sources

${sourcesText(topic.sources)}`,
  )
  .join("\n\n")}`);

  /* Contact */
  sections.push(`---

# Contact & booking

- Email: ${site.email}
- Phone: ${site.phone.display}
- WhatsApp: ${site.phone.whatsapp}
- Contact form: ${site.url}/contact#enquiry
- Booking: ${site.url}${site.booking.path} — pick a session type, a way to meet (online, in person, or by phone), and a time from live availability. The request is then confirmed by email; nothing is charged online.

Reaching out isn't a commitment — it's a first conversation to see if we're the
right fit. We usually respond within a couple of working days.

## Important

${CRISIS_NOTE}
`);

  return sections.join("\n\n");
}
