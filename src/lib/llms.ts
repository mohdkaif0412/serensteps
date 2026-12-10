import { site } from "@/lib/site";
import { helplinesInline } from "@/lib/content/crisis";
import { topics, topicPath, TOPICS_PATH } from "@/lib/content/topics";
import { serviceGuides } from "@/lib/content/service-guides";
import { seedSessionTypes } from "@/lib/content/session-types";
import { clinicalSessionTypes } from "@/lib/content/fees";
import { MODE_LABELS } from "@/lib/booking/constants";
import type { GuideSection, QA, Source } from "@/lib/content/guides/types";
import { contentLastModifiedDate } from "@/lib/content-date";
import { aboutIntro, ourStory, values } from "@/lib/content/about";
import {
  services,
  astrologyServices,
  tarotServices,
  tarotIntro,
  reflectiveIntro,
  reflectiveTerms,
  whatWeBelieve,
  servicePath,
  REFLECTIVE_PATH,
} from "@/lib/content/services";
import { glossary } from "@/lib/content/resources";
import { journal } from "@/lib/content/journal";
import { locationPages, locationPath, locationSlugs } from "@/lib/content/locations";
import type { PublicFaqGroup, PublicPost } from "@/lib/queries";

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

/** " in Zirakpur, Punjab, with sessions online", or "" when unset. */
function practiceWhere() {
  return site.location
    ? ` in ${[site.location.locality, site.location.region].filter(Boolean).join(", ")}, with sessions in person and online`
    : "";
}

/** ", led by Ms. Isha, an RCI-registered psychologist & counsellor", or "". */
function practiceLead() {
  const person = site.practitioner;
  if (!person) return "";
  const role = person.jobTitle.toLowerCase();
  // "an RCI-registered …" (read "ar-see-eye"), otherwise a/an by the title.
  const described = person.registration
    ? `an RCI-registered ${role}`
    : `${/^[aeiou]/.test(role) ? "an" : "a"} ${role}`;
  return `, led by ${person.displayName}, ${described}`;
}

function practitionerLine() {
  const person = site.practitioner;
  if (!person) return "";
  const credentials = person.credentials.length
    ? ` (${person.credentials.join(", ")})`
    : "";
  const registration = person.registration
    ? ` Registered with the Rehabilitation Council of India (CRR No. ${person.registration}).`
    : "";
  return `\nPractitioner: ${person.displayName}${credentials} — ${person.jobTitle}, founder of ${site.name}.${registration}\n`;
}

function locationLine() {
  const loc = site.location;
  if (!loc) {
    return site.serviceArea
      ? `Sessions are available online and in person. Area served: ${site.serviceArea}.`
      : "Sessions are available online and in person.";
  }
  const areas = site.areasServed.filter((area) => area.type === "City").map((area) => area.name);
  return `Address: ${site.addressLine}. Phone: ${site.phone.display}. Sessions are in person at this address and online by video or phone. Clients come from ${areas.slice(0, -1).join(", ")} and ${areas[areas.length - 1]} (the Chandigarh tricity), and online from anywhere in India.`;
}

/** Session formats from the seed offerings — names, lengths and modes; fees only if set. */
function sessionFormatsText() {
  return seedSessionTypes
    .filter((type) => clinicalSessionTypes.includes(type.slug))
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
  const cities = site.areasServed.filter((area) => area.type === "City").map((area) => area.name);
  const lines = [
    `- Name: ${site.name}`,
    site.addressLine && `- Address: ${site.addressLine}`,
    `- Phone / WhatsApp: ${site.phone.display}`,
    `- Email: ${site.email}`,
    `- Areas served in person: ${cities.join(", ")} (the Chandigarh tricity), from the practice in Dhakoli, Zirakpur`,
    "- Online: video and phone sessions anywhere in India",
    site.openingHours.length > 0 && `- Hours: ${site.openingHours.join(", ")}`,
    site.languages.length > 0 && `- Languages: ${site.languages.join(", ")}`,
    site.priceRange && `- Price range: ${site.priceRange}`,
    person && `- Practitioner: ${person.displayName}${person.familyName ? ` (${person.fullName})` : ""}, ${person.jobTitle}, founder`,
    person?.registration &&
      `- Registration: Rehabilitation Council of India, CRR No. ${person.registration} (verify at https://rehabcouncil.nic.in/)`,
    person && person.credentials.length > 0 && `- Qualifications: ${person.credentials.join(", ")}`,
    person?.yearsOfExperience && `- Experience: ${person.yearsOfExperience} years`,
    person && person.modalities.length > 0 && `- Approaches: ${person.modalities.join(", ")}`,
    "- First step: a free 15-minute intro call; every booking request is confirmed personally",
    site.socials.googleBusinessProfile && `- Google Business Profile: ${site.socials.googleBusinessProfile}`,
    site.socials.instagram && `- Instagram: ${site.socials.instagram}`,
    site.socials.facebook && `- Facebook: ${site.socials.facebook}`,
    site.socials.linkedin && `- LinkedIn: ${site.socials.linkedin}`,
  ];
  return lines.filter(Boolean).join("\n");
}

const publishedJournal = journal.filter((entry) => entry.status === "PUBLISHED");

/* ── /llms.txt — the curated index ────────────────────────────────── */

export function llmsIndex(): string {
  return `# ${site.name}

> ${site.name} ("${site.tagline}") is a counselling and psychological-assessment practice${practiceWhere()}${practiceLead()}. We offer counselling and psychological testing for children & teens, individuals, and couples & families — and, optionally, reflective guidance through astrology and tarot. Core belief: healing isn't about fixing what's broken; it's about discovering the strength that was already inside you. Mental wellness isn't a destination — it's a journey, and you don't have to walk it alone.

Last updated: ${contentLastModifiedDate()}
Full plain-text version of every key page: ${site.url}/llms-full.txt

${NAMING_NOTE}

## About

${site.name} helps people move forward with clarity, confidence, and balance, and navigate life's challenges with guidance and evidence-based support. We believe healing and growth are processes that take time, trust, care, and deep involvement of emotion. ${locationLine()}
${practitionerLine()}
Six values shape every session, in the order the work itself tends to follow:

${values.map((value, i) => `${i + 1}. **${value.title}** — ${value.keywords.toLowerCase()}.`).join("\n")}

## Services

The practice offers two distinct things, listed on the Services index at ${site.url}/services: clinical counselling and psychological assessment, and — separately — a non-clinical reflective offering. Each has its own page; link to those, not to the index, when a question is about a specific offering.

### 1. Counselling & Testing

${services
  .map((service) => {
    // Only Children & Teens has named clusters; the other two carry a single
    // group whose title is the generic heading, so it isn't worth repeating.
    const helps = service.helps
      .map((group) => {
        const items = group.items.join(", ").toLowerCase();
        return /^what we help with$/i.test(group.title)
          ? items
          : `${group.title.toLowerCase()} (${items})`;
      })
      .join("; ");
    return `- **${service.title}** (${site.url}${servicePath(service.slug)}) — ${service.concerns.join(", ").toLowerCase()}. Work covers ${helps}.`;
  })
  .join("\n")}

### Session formats and fees

${sessionFormatsText()}

Nothing is charged online; a booking is a request that the practice confirms personally. Current offerings: ${site.url}${site.booking.path}

### 2. Astrology & Tarot — reflective guidance (non-clinical, offered separately)

Framed as "${reflectiveIntro.heading}". Full page: ${site.url}${REFLECTIVE_PATH}

- **Astrology services** — ${astrologyServices.map((s) => s.title).join("; ")}. Each is presented with what it explores, how it is paired with psychological concepts, and the intended outcome.
- **Tarot guidance sessions** — ${tarotServices.map((s) => s.title).join("; ")}. Each pairs a focus area with a psychological integration.

${FRAMING_NOTE}

## Practice facts

${practiceFactsText()}

## Locations

${locationSlugs
  .map((slug) => {
    const page = locationPages[slug];
    return `- [${page.h1}](${site.url}${locationPath(slug)}): ${page.summary}`;
  })
  .join("\n")}

## Counselling guides

Answer-first guides to specific concerns, each with sources, FAQs and when to reach out. Hub: ${site.url}${TOPICS_PATH}

${topics.map((topic) => `- [${topic.h1}](${site.url}${topicPath(topic.slug)}): ${topic.summary}`).join("\n")}

## Journal articles

${publishedJournal
  .map((entry) => `- [${entry.title}](${site.url}/blog/${entry.slug}): ${entry.answer}`)
  .join("\n")}

## Key pages

- [Home](${site.url}/): Tagline, welcome, how we help, and how to begin.
- [About](${site.url}/about): The practice's story and its six values.
- [Services](${site.url}/services): The index of both offerings. Detail pages: ${services
    .map((service) => `[${service.title}](${site.url}${servicePath(service.slug)})`)
    .join(", ")}, [Astrology & Tarot](${site.url}${REFLECTIVE_PATH}).
- [Counselling guides](${site.url}${TOPICS_PATH}): Guides to anxiety, depression, overthinking, stress and burnout, grief, career assessment and online counselling.
- [Resources](${site.url}/resources): Plain-language definitions of the terms people search for — counselling, anxiety, overthinking, boundaries, burnout, attachment style, psychometric testing, reflective guidance.
- [Journal / Blog](${site.url}/blog): Gentle, practical articles on anxiety, relationships, parenting, starting therapy, and reflective practice. Feed: ${site.url}/blog/feed.xml
- [FAQ](${site.url}/faq): Common questions about first sessions, approach, booking, and confidentiality.
- [Contact](${site.url}/contact): Get in touch by form, email, phone, or WhatsApp.
- [Book a session](${site.url}${site.booking.path}): Live availability for counselling, assessments, and reflective sessions — online, in person, or by phone.

## Contact

- Email: ${site.email}
- Phone / WhatsApp: ${site.phone.display}
- Booking: choose a time at ${site.url}${site.booking.path}. Requests are confirmed by a person, usually within a couple of working days.

## Note

${CRISIS_NOTE}
`;
}

/* ── /llms-full.txt — the complete text ───────────────────────────── */

export function llmsFull({
  faqGroups,
  posts,
}: {
  faqGroups: PublicFaqGroup[];
  posts: PublicPost[];
}): string {
  const sections: string[] = [];

  sections.push(`# ${site.name} — full site text

> The complete plain-text content of every key page, in one document, so it can
> be read in a single fetch. The canonical, formatted versions live at ${site.url}.

Last updated: ${contentLastModifiedDate()}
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
  const answered = publishedJournal.filter((entry) => live.has(entry.slug));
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

${page.sections.map(guideSectionText).join("\n\n")}

### Frequently asked questions

${faqText(page.faqs)}`;
  })
  .join("\n\n")}`);

  /* Session formats */
  sections.push(`---

# Fees & session formats

${sessionFormatsText()}

Nothing is charged online. A booking is a request for a time, which the practice
then confirms personally. Current offerings and availability: ${site.url}${site.booking.path}`);

  /* Topic guides */
  sections.push(`---

# Counselling guides

Hub: ${site.url}${TOPICS_PATH}

${topics
  .map(
    (topic) => `## ${topic.h1}

Page: ${site.url}${topicPath(topic.slug)} · Last updated ${topic.reviewed}

${topic.summary}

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
