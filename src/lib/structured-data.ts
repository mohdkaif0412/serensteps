import { site } from "@/lib/site";
import { MODE_LABELS } from "@/lib/booking/constants";
import type { PublicPost, PublicFaqGroup } from "@/lib/queries";
import {
  services,
  astrologyServices,
  tarotServices,
  reflectiveIntro,
  tarotIntro,
  servicePath,
  REFLECTIVE_PATH,
  type Service,
} from "@/lib/content/services";
import { topicPath, type Topic } from "@/lib/content/topics";
import { locationPath, type LocationPage } from "@/lib/content/locations";
import type { JournalEntry } from "@/lib/content/journal";

/**
 * JSON-LD for the whole site.
 *
 * One business entity, not several: `MedicalBusiness` is a subtype of
 * `Organization`, so it is multi-typed and given a single stable `@id` that
 * every other node points at. That keeps search engines and answer engines from
 * seeing two competing descriptions of the same practice.
 *
 * IDs (fragment-scoped, so they're stable across environments):
 *   #organization  the practice
 *   #website       the site itself
 *   #practitioner  the named clinician, when configured
 *   #blog          the journal
 */
export const ORG_ID = `${site.url}/#organization`;
export const SITE_ID = `${site.url}/#website`;
export const PERSON_ID = `${site.url}/about#practitioner`;
export const BLOG_ID = `${site.url}/blog#blog`;

// The full lockup, not the favicon — search engines prefer a real logo asset.
const orgLogo = `${site.url}${site.logo.onLight}`;

type Json = Record<string, unknown>;

/**
 * Where the practice serves, as places rather than a sentence: the town and
 * neighbourhood it sits in and the tricity around it (in person), and India
 * (online sessions). Falls back to the country alone with no location set.
 */
const areaServed: Json[] = site.location
  ? [
      // In person: the town, the neighbourhood the room is in, and the tricity
      // around it. Online: the whole country.
      ...site.areasServed.map((area) => ({
        "@type": area.type,
        name: area.name,
        containedInPlace: {
          "@type": area.type === "Place" ? "City" : "AdministrativeArea",
          name: area.within,
        },
      })),
      { "@type": "Country", name: "India" },
    ]
  : [{ "@type": "Country", name: "India" }];


/** Drop keys whose value is empty, so no node carries a blank field. */
function compact(node: Json): Json {
  return Object.fromEntries(
    Object.entries(node).filter(([, v]) => {
      if (v === undefined || v === null || v === "") return false;
      if (Array.isArray(v) && v.length === 0) return false;
      return true;
    }),
  );
}

/* ── The practice ─────────────────────────────────────────────────── */

function postalAddress(): Json | undefined {
  const loc = site.location;
  if (!loc) return undefined;
  return compact({
    "@type": "PostalAddress",
    streetAddress: loc.street,
    addressLocality: loc.locality,
    addressRegion: loc.region,
    postalCode: loc.postalCode,
    addressCountry: loc.country,
  });
}

function geoCoordinates(): Json | undefined {
  const loc = site.location;
  if (!loc?.latitude || !loc?.longitude) return undefined;
  return {
    "@type": "GeoCoordinates",
    latitude: Number(loc.latitude),
    longitude: Number(loc.longitude),
  };
}

/**
 * "Mo-Fr 10:00-18:00" → an OpeningHoursSpecification. Anything that doesn't
 * parse is skipped rather than emitted malformed.
 */
function openingHoursSpecification(): Json[] {
  const DAYS: Record<string, string> = {
    mo: "Monday",
    tu: "Tuesday",
    we: "Wednesday",
    th: "Thursday",
    fr: "Friday",
    sa: "Saturday",
    su: "Sunday",
  };
  const ORDER = Object.keys(DAYS);

  return site.openingHours.flatMap((entry) => {
    const match = entry.match(
      /^([A-Za-z]{2})(?:\s*-\s*([A-Za-z]{2}))?\s+(\d{1,2}:\d{2})\s*-\s*(\d{1,2}:\d{2})$/,
    );
    if (!match) return [];
    const [, from, to, opens, closes] = match;
    const start = ORDER.indexOf(from.toLowerCase());
    if (start === -1) return [];
    const end = to ? ORDER.indexOf(to.toLowerCase()) : start;
    if (end === -1) return [];
    const span = ORDER.slice(start, end + 1).map((d) => DAYS[d]);
    return [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: span,
        opens,
        closes,
      },
    ];
  });
}

/**
 * Clinical topics only. Astrology and tarot (`site.reflectiveTopics`) are a
 * separate, non-clinical offering and are kept out of the practice's and the
 * practitioner's `knowsAbout`, so search engines read the clinical focus.
 */
const clinicalTopics = [...site.topics];

/**
 * How sessions are delivered — the same three modes, with the same labels, as
 * the booking flow (src/lib/booking/constants.ts).
 */
function serviceChannels(): Json[] {
  const languages = site.languages.length ? { availableLanguage: site.languages } : {};
  return [
    {
      "@type": "ServiceChannel",
      name: MODE_LABELS.ONLINE,
      serviceUrl: `${site.url}${site.booking.path}`,
      ...languages,
    },
    {
      "@type": "ServiceChannel",
      name: MODE_LABELS.PHONE,
      servicePhone: { "@type": "ContactPoint", telephone: `+${site.phone.digits}` },
      ...languages,
    },
    ...(site.location
      ? [
          compact({
            "@type": "ServiceChannel",
            name: `${MODE_LABELS.IN_PERSON}, ${site.location.locality}`,
            serviceLocation: compact({
              "@type": "Place",
              name: site.name,
              address: postalAddress(),
              geo: geoCoordinates(),
              hasMap: site.mapLinkUrl,
            }),
            ...languages,
          }),
        ]
      : []),
  ];
}

/** The practice: Organization + MedicalBusiness, fully enriched. */
function organizationNode(): Json {
  return compact({
    "@type": ["Organization", "MedicalBusiness"],
    "@id": ORG_ID,
    name: site.name,
    // The previous public name — see `formerName` in src/lib/site.ts.
    alternateName: site.formerName,
    slogan: site.tagline,
    description: site.description,
    url: site.url,
    email: site.email,
    telephone: `+${site.phone.digits}`,
    logo: {
      "@type": "ImageObject",
      url: orgLogo,
      width: site.logo.width,
      height: site.logo.height,
    },
    image: `${site.url}/opengraph-image`,
    priceRange: site.priceRange,
    areaServed,
    address: postalAddress(),
    geo: geoCoordinates(),
    hasMap: site.mapLinkUrl,
    openingHoursSpecification: openingHoursSpecification(),
    // No `medicalSpecialty`: "Psychiatric" claimed psychiatry (medical doctors)
    // and "Public Health" didn't describe the practice at all. Restore a
    // specialty only once the practitioner's registration is confirmed.
    knowsAbout: clinicalTopics,
    contactPoint: [
      compact({
        "@type": "ContactPoint",
        contactType: "customer support",
        email: site.email,
        telephone: `+${site.phone.digits}`,
        availableLanguage: site.languages,
        areaServed,
      }),
    ],
    // The clinical services, by reference to their full nodes on each service
    // page. (`availableService` is only valid on Hospital/MedicalClinic/
    // Physician, so it isn't used here.) Astrology & tarot is deliberately not
    // in this catalogue — see reflectiveNode().
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Counselling & psychological assessment",
      itemListElement: services.map((service) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": ["Service", "PsychologicalTreatment"],
          "@id": `${site.url}${servicePath(service.slug)}#service`,
          name: `${service.title} counselling`,
          url: `${site.url}${servicePath(service.slug)}`,
        },
      })),
    },
    // The practice takes its own bookings, so say where. `ReserveAction` is what
    // turns a "book" intent in search and assistants into this page rather than
    // a phone number.
    potentialAction: {
      "@type": "ReserveAction",
      name: "Book a session",
      target: {
        "@type": "EntryPoint",
        urlTemplate: `${site.url}${site.booking.path}`,
        actionPlatform: [
          "https://schema.org/DesktopWebPlatform",
          "https://schema.org/MobileWebPlatform",
        ],
      },
      result: {
        "@type": "Reservation",
        name: "Counselling session",
      },
    },
    ...(site.practitioner
      ? { employee: { "@id": PERSON_ID }, founder: { "@id": PERSON_ID } }
      : {}),
    sameAs: [
      site.socials.googleBusinessProfile,
      site.socials.instagram,
      site.socials.facebook,
      site.socials.linkedin,
    ].filter(Boolean),
  });
}

/** The site itself, published by the practice. */
function webSiteNode(): Json {
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    url: site.url,
    name: site.name,
    alternateName: site.formerName,
    description: site.description,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
  };
}

/**
 * The named practitioner. Returns `undefined` until the real name is set —
 * see `practitioner` in src/lib/site.ts.
 */
function personNode(): Json | undefined {
  const person = site.practitioner;
  if (!person) return undefined;
  return compact({
    "@type": "Person",
    "@id": PERSON_ID,
    name: person.fullName,
    givenName: person.name,
    familyName: person.familyName,
    honorificPrefix: person.honorificPrefix,
    jobTitle: person.jobTitle,
    // Schema.org has no "years of experience" property on Person, so it's
    // stated in the description, the way it reads on the About page. Left out
    // until `yearsOfExperience` is confirmed in site.ts.
    description: person.yearsOfExperience
      ? `${person.displayName} is a ${person.jobTitle.toLowerCase()} and the founder of ${site.name}, with ${person.yearsOfExperience} years in practice.`
      : undefined,
    url: `${site.url}/about`,
    image: person.photo ? `${site.url}${person.photo}` : undefined,
    worksFor: { "@id": ORG_ID },
    alumniOf: person.alumniOf.map((name) => ({
      "@type": "CollegeOrUniversity",
      name,
    })),
    knowsAbout: [...person.modalities, ...clinicalTopics],
    knowsLanguage: site.languages,
    memberOf: person.memberships.map((name) => ({ "@type": "Organization", name })),
    hasCredential: [
      ...(person.registration
        ? [
            compact({
              "@type": "EducationalOccupationalCredential",
              credentialCategory: "Professional registration",
              name: [
                "Rehabilitation Council of India — Central Rehabilitation Register",
                person.registrationCategory,
              ]
                .filter(Boolean)
                .join(", "),
              identifier: `CRR No. ${person.registration}`,
              recognizedBy: {
                "@type": "Organization",
                name: "Rehabilitation Council of India",
                url: "https://rehabcouncil.nic.in/",
              },
            }),
          ]
        : []),
      ...person.credentials.map((credential) => ({
        "@type": "EducationalOccupationalCredential",
        credentialCategory: "degree",
        name: credential,
      })),
    ],
  });
}

/**
 * The sitewide graph: practice + site (+ practitioner). Rendered once from the
 * public layout, so every indexable page carries it.
 */
export function siteGraphJsonLd(): Json {
  const person = personNode();
  return {
    "@context": "https://schema.org",
    "@graph": [organizationNode(), webSiteNode(), ...(person ? [person] : [])],
  };
}

/* ── Breadcrumbs ──────────────────────────────────────────────────── */

export type Crumb = { name: string; path: string };

/**
 * BreadcrumbList for an inner page. Home is prepended automatically, so a page
 * passes only its own trail:
 *
 *   breadcrumbJsonLd([{ name: "Journal", path: "/blog" }, { name: post.title, path: `/blog/${slug}` }])
 */
export function breadcrumbJsonLd(trail: Crumb[]): Json {
  const crumbs: Crumb[] = [{ name: "Home", path: "/" }, ...trail];
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((crumb, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: crumb.name,
      item: `${site.url}${crumb.path}`,
    })),
  };
}

/* ── Services ─────────────────────────────────────────────────────── */

/**
 * One audience's counselling work, as a node.
 *
 * Multi-typed `MedicalTherapy` — this is clinical work. Every node is `@id`'d
 * at its own page (`/services/<slug>#service`) rather than at a fragment of the
 * index, so the detail page and the index agree on one canonical entity.
 */
function serviceNode(service: Service): Json {
  const url = `${site.url}${servicePath(service.slug)}`;
  return compact({
    // `PsychologicalTreatment`: "care relying upon counseling, dialogue and
    // communication aimed at improving a mental health condition without use of
    // drugs" — the precise clinical type, delivered by an RCI-registered
    // practitioner. `Service` carries provider, area and offers.
    "@type": ["Service", "PsychologicalTreatment"],
    "@id": `${url}#service`,
    name: `${service.title} counselling`,
    alternateName: service.audience,
    description: service.intro,
    serviceType: "Counselling and psychological assessment",
    url,
    provider: { "@id": ORG_ID },
    areaServed,
    availableChannel: serviceChannels(),
    audience: { "@type": "PeopleAudience", name: service.audience },
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `What we help with — ${service.title}`,
      itemListElement: service.helps.flatMap((group) =>
        group.items.map((item) => ({
          "@type": "Offer",
          itemOffered: compact({
            "@type": "Service",
            name: item,
            category: group.title,
            provider: { "@id": ORG_ID },
          }),
        })),
      ),
    },
  });
}

/**
 * The reflective offering, as a node. Deliberately plain `Service`, never
 * `MedicalTherapy`: the practice is explicit that it is reflective and not
 * treatment, and the markup says exactly the same thing.
 */
function reflectiveNode(): Json {
  const url = `${site.url}${REFLECTIVE_PATH}`;
  return compact({
    "@type": "Service",
    "@id": `${url}#service`,
    name: "Astrology & tarot — reflective guidance",
    description: reflectiveIntro.body.join(" "),
    // Load-bearing framing: keep it in the markup as well as on the page.
    disambiguatingDescription:
      "Reflective tools offered alongside counselling. Never a substitute for mental-health treatment, and never used to predict the future.",
    serviceType: "Reflective guidance",
    url,
    provider: { "@id": ORG_ID },
    areaServed,
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Reflective guidance sessions",
      itemListElement: [
        ...astrologyServices.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: service.title,
            category: "Astrology",
            description: service.outcome,
            url: `${url}#${service.slug}`,
          },
        })),
        ...tarotServices.map((service) => ({
          "@type": "Offer",
          itemOffered: {
            "@type": "Service",
            name: `Tarot guidance — ${service.title}`,
            category: "Tarot",
            description: `${service.focus} ${tarotIntro}`,
            url: `${url}#${service.slug}`,
          },
        })),
      ],
    },
  });
}

/** Every offering at once — for the /services index. */
export function servicesJsonLd(): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [...services.map(serviceNode), reflectiveNode()],
  };
}

/** Just this audience's node — for a /services/[slug] detail page. */
export function serviceJsonLd(service: Service): Json {
  return { "@context": "https://schema.org", ...serviceNode(service) };
}

/** Just the reflective node — for /services/astrology-tarot. */
export function reflectiveServiceJsonLd(): Json {
  return { "@context": "https://schema.org", ...reflectiveNode() };
}

/**
 * The /services index as a browsable list, so a crawler gets the whole set of
 * detail pages from the index in one node.
 */
export function servicesItemListJsonLd(): Json {
  const entries = [
    ...services.map((service) => ({
      name: `${service.title} counselling`,
      path: servicePath(service.slug),
    })),
    { name: "Astrology & tarot — reflective guidance", path: REFLECTIVE_PATH },
  ];
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    "@id": `${site.url}/services#list`,
    name: `${site.name} — services`,
    itemListElement: entries.map((entry, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: entry.name,
      url: `${site.url}${entry.path}`,
    })),
  };
}

/* ── Blog ─────────────────────────────────────────────────────────── */

/** Author: the named practitioner when known, otherwise the practice itself. */
/**
 * The author, written out rather than as a bare `@id`: Google's Article
 * guidelines want the author's name and a URL on the article itself, and an
 * inline node can't fail to resolve. The `@id` still merges it with the full
 * Person node in the site graph.
 */
function authorRef(): Json {
  const person = site.practitioner;
  return person
    ? compact({
        "@type": "Person",
        "@id": PERSON_ID,
        name: person.name,
        honorificPrefix: person.honorificPrefix,
        jobTitle: person.jobTitle,
        url: `${site.url}/about`,
      })
    : { "@type": "Organization", "@id": ORG_ID, name: site.name, url: site.url };
}

/** The journal, inline, so a post's `isPartOf` resolves on the post page. */
const blogRef: Json = {
  "@type": "Blog",
  "@id": BLOG_ID,
  name: `${site.name} — Journal`,
  url: `${site.url}/blog`,
};

/** Topics from `site.topics` that the piece actually talks about. */
function keywordsFor(post: PublicPost): string[] {
  const haystack = `${post.title} ${post.excerpt} ${post.content}`
    .replace(/<[^>]*>/g, " ")
    .toLowerCase();
  const matched = [...site.topics, ...site.reflectiveTopics].filter((topic) =>
    haystack.includes(topic.toLowerCase()),
  );
  return [...new Set([post.category, ...matched])];
}

/**
 * BlogPosting schema for a single post. With its journal entry, it also
 * carries the sources it cites, the pillar page it belongs to, and the date
 * the copy was last reviewed.
 */
export function blogPostingJsonLd(post: PublicPost, entry?: JournalEntry): Json {
  const url = `${site.url}/blog/${post.slug}`;
  const modified =
    entry?.reviewed && entry.reviewed > post.updatedAt ? entry.reviewed : post.updatedAt;
  return compact({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: [post.coverImage],
    datePublished: post.publishedAt,
    dateModified: modified,
    articleSection: post.category,
    abstract: entry?.answer,
    citation: entry?.sources.map((source) => ({
      "@type": "CreativeWork",
      name: source.title,
      url: source.url,
      publisher: { "@type": "Organization", name: source.publisher },
    })),
    wordCount: post.wordCount,
    timeRequired: `PT${post.readingMinutes}M`,
    keywords: keywordsFor(post),
    inLanguage: "en",
    url,
    author: authorRef(),
    publisher: { "@id": ORG_ID },
    isPartOf: blogRef,
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": url,
      // The cluster's pillar page, which every article links up to.
      ...(entry ? { relatedLink: [`${site.url}${entry.pillar}`] } : {}),
      // Only claimed when it's true — see `editorial` in src/lib/site.ts.
      ...(site.practitioner && site.editorial.practitionerReviewsArticles
        ? { reviewedBy: { "@id": PERSON_ID }, lastReviewed: modified }
        : {}),
    },
  });
}

/** Blog schema for the journal index — gives crawlers the whole list at once. */
export function blogJsonLd(posts: PublicPost[]): Json {
  return {
    "@context": "https://schema.org",
    "@type": "Blog",
    "@id": BLOG_ID,
    name: `${site.name} — Journal`,
    description:
      "Gentle, practical writing on anxiety, relationships, parenting, starting therapy, and reflective practice.",
    url: `${site.url}/blog`,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
    blogPost: posts.map((post) => ({
      "@type": "BlogPosting",
      "@id": `${site.url}/blog/${post.slug}#article`,
      publisher: { "@id": ORG_ID },
      headline: post.title,
      description: post.excerpt,
      image: post.coverImage,
      url: `${site.url}/blog/${post.slug}`,
      datePublished: post.publishedAt,
      dateModified: post.updatedAt,
      author: authorRef(),
    })),
  };
}

/* ── Topic guides (/counselling/<slug>) ───────────────────────────── */

/**
 * A topic guide: the page itself (`MedicalWebPage` — health information, with
 * its review date and cited sources) and the counselling service it describes.
 * Assessment isn't treatment, so the career page's service is a plain
 * `Service`; every other topic is `PsychologicalTreatment`, like the service
 * pages. `reviewedBy` is only claimed when it's true — see `editorial` in
 * src/lib/site.ts. The FAQ block is a separate node, via `faqJsonLd`.
 */
export function topicPageJsonLd(topic: Topic): Json {
  const url = `${site.url}${topicPath(topic.slug)}`;
  const reviewed = Boolean(site.practitioner && site.editorial.practitionerReviewsArticles);
  const isAssessment = topic.slug === "career-assessment";
  return {
    "@context": "https://schema.org",
    "@graph": [
      compact({
        "@type": "MedicalWebPage",
        "@id": `${url}#webpage`,
        url,
        name: topic.h1,
        description: topic.metaDescription,
        inLanguage: "en",
        isPartOf: { "@id": SITE_ID },
        publisher: { "@id": ORG_ID },
        about: { "@id": `${url}#service` },
        dateModified: topic.reviewed,
        ...(reviewed ? { reviewedBy: { "@id": PERSON_ID }, lastReviewed: topic.reviewed } : {}),
        citation: topic.sources.map((source) => ({
          "@type": "CreativeWork",
          name: source.title,
          url: source.url,
          publisher: { "@type": "Organization", name: source.publisher },
        })),
        relatedLink: topic.relatedServices.map((slug) => `${site.url}${servicePath(slug)}`),
      }),
      compact({
        "@type": isAssessment ? "Service" : ["Service", "PsychologicalTreatment"],
        "@id": `${url}#service`,
        name: topic.eyebrow,
        description: topic.summary,
        serviceType: isAssessment
          ? "Career and psychometric assessment"
          : "Counselling and psychological assessment",
        url,
        provider: { "@id": ORG_ID },
        areaServed,
        availableChannel: serviceChannels(),
      }),
    ],
  };
}

/* ── FAQ ──────────────────────────────────────────────────────────── */

/**
 * FAQPage for any page that *shows* these questions and answers — /faq, and
 * the FAQ block on a service page. Markup must match visible text, so only
 * pass items that are rendered in full on `path`. Returns null for an empty
 * list rather than an invalid FAQPage.
 */
export function faqJsonLd(
  items: { question: string; answer: string }[],
  path: string,
): Json | null {
  if (!items.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    "@id": `${site.url}${path}#faq`,
    inLanguage: "en",
    isPartOf: { "@id": SITE_ID },
    mainEntity: items.map((item) => ({
      "@type": "Question",
      name: item.question,
      acceptedAnswer: { "@type": "Answer", text: item.answer },
    })),
  };
}

/** FAQPage schema built from the published FAQ groups on /faq. */
export function faqPageJsonLd(groups: PublicFaqGroup[]): Json | null {
  return faqJsonLd(
    groups.flatMap((g) => g.items),
    "/faq",
  );
}

/**
 * DefinedTermSet for the glossary on /resources — the shape answer engines
 * quote from. Each entry is a term plus its short, self-contained definition.
 */
export function glossaryJsonLd(
  entries: { term: string; short: string; slug: string }[],
): Json {
  return {
    "@context": "https://schema.org",
    "@type": "DefinedTermSet",
    "@id": `${site.url}/resources#glossary`,
    name: `${site.name} — plain-language guide to therapy terms`,
    url: `${site.url}/resources`,
    inLanguage: "en",
    publisher: { "@id": ORG_ID },
    hasDefinedTerm: entries.map((entry) => ({
      "@type": "DefinedTerm",
      "@id": `${site.url}/resources#${entry.slug}`,
      name: entry.term,
      description: entry.short,
      inDefinedTermSet: { "@id": `${site.url}/resources#glossary` },
      url: `${site.url}/resources#${entry.slug}`,
    })),
  };
}

/**
 * A location landing page (/counselling-zirakpur, /psychologist-chandigarh-
 * tricity). The business is NOT re-declared here: one practice, one entity.
 * The page points at the sitewide MedicalBusiness (a LocalBusiness subtype)
 * as its `about` and `mainEntity`, and names the places it speaks to.
 */
export function locationPageJsonLd(page: LocationPage): Json {
  const url = `${site.url}${locationPath(page.slug)}`;
  return {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: page.h1,
    description: page.metaDescription,
    inLanguage: "en",
    isPartOf: { "@id": SITE_ID },
    publisher: { "@id": ORG_ID },
    about: { "@id": ORG_ID },
    mainEntity: { "@id": ORG_ID },
    dateModified: page.reviewed,
    spatialCoverage: areaServed,
    citation: page.sources.map((source) => ({
      "@type": "CreativeWork",
      name: source.title,
      url: source.url,
    })),
  };
}
