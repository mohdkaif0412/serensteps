import { site } from "@/lib/site";
import { MODE_LABELS, type SessionMode } from "@/lib/booking/constants";
import type { PublicPost, PublicFaqGroup, PublicSessionType } from "@/lib/queries";
import { sessionTypesForService, sessionTypesForTopic } from "@/lib/content/fees";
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
import { getJournalEntry, type JournalEntry } from "@/lib/content/journal";
import { postLastModified } from "@/lib/content-date";
import { absoluteUrl } from "@/lib/seo";

/**
 * JSON-LD for the whole site.
 *
 * One business entity, not several: `MedicalBusiness` is a subtype of
 * `Organization`, so it is multi-typed and given a single stable `@id` that
 * every other node points at. That keeps search engines and answer engines from
 * seeing two competing descriptions of the same practice.
 *
 * The page's nodes and the sitewide ones form one connected graph: every
 * page-level node points at the sitewide nodes by `@id`, and every bare
 * `{ "@id" }` reference resolves to a node emitted on the same page (the
 * sitewide graph from the layout, plus the page's own blocks). Several
 * <script> blocks on one page are one graph to a JSON-LD processor: nodes
 * merge by `@id`.
 *
 * IDs (fragment-scoped, so they're stable across environments):
 *   /#organization          the practice
 *   /#website               the site itself
 *   /about#practitioner     the named clinician, when configured
 *   /blog#blog              the journal
 *   <page>#webpage          the page itself (WebPage / MedicalWebPage / ProfilePage)
 *   <page>#breadcrumb       its BreadcrumbList (rendered by <Breadcrumbs>)
 *   <page>#service          the service a service or topic page describes
 *   <page>#faq              the FAQPage, only where the questions are visible
 *   /blog/<slug>#article    a post
 *
 * Never add Review or AggregateRating: the practice publishes no reviews.
 */
export const ORG_ID = `${site.url}/#organization`;
export const SITE_ID = `${site.url}/#website`;
export const PERSON_ID = `${site.url}/about#practitioner`;
export const BLOG_ID = `${site.url}/blog#blog`;

// The full lockup, not the favicon — search engines prefer a real logo asset.
const orgLogo = `${site.url}${site.logo.onLight}`;

/** `<page path>#webpage` and `#breadcrumb`, the ids every page-level node shares. */
const pageUrl = (path: string) => `${site.url}${path === "/" ? "" : path}`;
const webPageId = (path: string) => `${pageUrl(path)}#webpage`;
const breadcrumbId = (path: string) => `${pageUrl(path)}#breadcrumb`;

/**
 * Photographs of the practice for the business `image`. Only real ones: the
 * practitioner's portrait. The licensed stock on the site (public/images/
 * CREDITS.md) isn't of the practice, so it is never offered as its image. The
 * share card closes the list as a fallback. Add photos of the room here once
 * they exist.
 */
const practiceImages: Json[] = [
  ...(site.practitioner?.photo
    ? [
        {
          "@type": "ImageObject",
          url: `${site.url}${site.practitioner.photo}`,
          caption: `${site.practitioner.displayName}, ${site.practitioner.jobTitle}, ${site.name}`,
        },
      ]
    : []),
  { "@type": "ImageObject", url: `${site.url}/opengraph-image`, width: 1200, height: 630 },
];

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
 * The ways a set of sessions is offered (the union of their modes), from the
 * live session types — the same list the page's fees block shows.
 */
function modesOf(types: PublicSessionType[], slugs: string[]): SessionMode[] {
  const modes = new Set(
    types.filter((type) => slugs.includes(type.slug) && type.slug !== "intro-call").flatMap((type) => type.modes),
  );
  return (["ONLINE", "IN_PERSON", "PHONE"] as const).filter((mode) => modes.has(mode));
}

/**
 * `Offer`s for the sessions that have a real, numeric fee (e.g. "₹1,500").
 * None today: every fee is "on request", and a guessed price is never emitted.
 */
function offersOf(types: PublicSessionType[], slugs: string[]): Json[] {
  return types
    .filter((type) => slugs.includes(type.slug) && type.slug !== "intro-call")
    .flatMap((type) => {
      const match = type.price.trim().match(/^(?:₹|Rs\.?|INR)\s*([\d,]+)$/i);
      if (!match) return [];
      return [
        {
          "@type": "Offer",
          name: type.name,
          price: Number(match[1].replace(/,/g, "")),
          priceCurrency: "INR",
          url: `${site.url}${site.booking.path}`,
        },
      ];
    });
}

/**
 * How sessions are delivered — the same three modes, with the same labels, as
 * the booking flow (src/lib/booking/constants.ts). Pass the modes a service
 * actually offers; all three by default.
 */
function serviceChannels(modes: readonly SessionMode[] = ["ONLINE", "IN_PERSON", "PHONE"]): Json[] {
  const languages = site.languages.length ? { availableLanguage: site.languages } : {};
  return [
    ...(modes.includes("ONLINE")
      ? [
          {
            "@type": "ServiceChannel",
            name: MODE_LABELS.ONLINE,
            serviceUrl: `${site.url}${site.booking.path}`,
            ...languages,
          },
        ]
      : []),
    ...(modes.includes("PHONE")
      ? [
          {
            "@type": "ServiceChannel",
            name: MODE_LABELS.PHONE,
            servicePhone: { "@type": "ContactPoint", telephone: `+${site.phone.digits}` },
            ...languages,
          },
        ]
      : []),
    ...(site.location && modes.includes("IN_PERSON")
      ? [
          compact({
            "@type": "ServiceChannel",
            name: `${MODE_LABELS.IN_PERSON}, Chandigarh tricity`,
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

/**
 * The practice: Organization + MedicalBusiness, fully enriched.
 *
 * Why MedicalBusiness: schema.org has no `Psychologist` (or counselling
 * practice) type. MedicalBusiness is the LocalBusiness subtype for health
 * practices, so it carries the local-business properties (address, geo,
 * hours, areaServed) Google reads, without claiming a hospital, clinic or
 * physician. `availableLanguage` isn't a LocalBusiness property, so the
 * languages sit on the ContactPoint and each ServiceChannel instead.
 */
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
    image: practiceImages,
    priceRange: site.priceRange,
    areaServed,
    address: postalAddress(),
    geo: geoCoordinates(),
    hasMap: site.mapLinkUrl,
    openingHoursSpecification: openingHoursSpecification(),
    // No `medicalSpecialty`: the MedicalSpecialty enumeration has no
    // psychology or counselling value. "Psychiatric" would claim psychiatry
    // (medical doctors) and "PublicHealth" doesn't describe the practice.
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
    // Every profile and directory listing that's filled in (src/lib/site.ts).
    sameAs: [
      site.socials.googleBusinessProfile,
      site.socials.instagram,
      site.socials.facebook,
      site.socials.linkedin,
      site.socials.youtube,
      site.socials.practo,
      site.socials.lybrate,
      site.socials.justdial,
      site.socials.sulekha,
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
      ? `${person.displayName} is a ${person.jobTitle.toLowerCase()} and the founder of ${site.name}, with ${person.yearsOfExperience}+ years in practice.`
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
    sameAs: site.practitionerLinks,
    hasCredential: [
      ...(person.registration
        ? [
            compact({
              "@type": "EducationalOccupationalCredential",
              credentialCategory: "registration",
              // The category (e.g. "Clinical Psychologist") is named only once
              // confirmed against the register; until then, none is claimed.
              name: [
                `${site.registrationBody.name}, Central Rehabilitation Register (CRR)`,
                person.registrationCategory,
              ]
                .filter(Boolean)
                .join(" — "),
              identifier: person.registration,
              // The public register search, where anyone can check the number.
              url: site.registrationBody.verifyUrl,
              recognizedBy: {
                "@type": "Organization",
                name: site.registrationBody.name,
                url: site.registrationBody.url,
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
    // Keyed by the current page, so its WebPage node can point at it.
    "@id": breadcrumbId(crumbs[crumbs.length - 1].path),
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
function serviceNode(service: Service, types: PublicSessionType[]): Json {
  const url = `${site.url}${servicePath(service.slug)}`;
  const slugs = sessionTypesForService[service.slug] ?? [];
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
    availableChannel: serviceChannels(modesOf(types, slugs)),
    // Only real, numeric fees (none yet): a guessed price is never emitted.
    offers: offersOf(types, slugs),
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
export function servicesJsonLd(types: PublicSessionType[]): Json {
  return {
    "@context": "https://schema.org",
    "@graph": [...services.map((service) => serviceNode(service, types)), reflectiveNode()],
  };
}

/**
 * A /services/[slug] detail page: the page (`#webpage`, with its breadcrumb)
 * and the service it's about. No review claim: service pages are the
 * practice's own description of its work (see `editorial` in site.ts).
 */
export function serviceJsonLd(
  service: Service,
  types: PublicSessionType[],
  page: { name: string; description: string; dateModified: string },
): Json {
  const path = servicePath(service.slug);
  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebPage",
        "@id": webPageId(path),
        url: pageUrl(path),
        name: page.name,
        description: page.description,
        inLanguage: "en",
        isPartOf: { "@id": SITE_ID },
        publisher: { "@id": ORG_ID },
        about: { "@id": `${pageUrl(path)}#service` },
        mainEntity: { "@id": `${pageUrl(path)}#service` },
        breadcrumb: { "@id": breadcrumbId(path) },
        dateModified: page.dateModified,
      },
      serviceNode(service, types),
    ],
  };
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
        name: person.fullName,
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
  // Shared with the sitemap and the visible "Last updated" line.
  const modified = postLastModified(post.updatedAt, entry?.reviewed);
  return compact({
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${url}#article`,
    headline: post.title,
    description: post.seoDescription || post.excerpt,
    image: [absoluteUrl(post.coverImage)],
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
    // The page that carries the article. `reviewedBy` and `lastReviewed` are
    // WebPage properties, so the clinical review is stated here — only when
    // it's true (see `editorial` in src/lib/site.ts), and matching the
    // visible "Written and clinically reviewed by … · Last updated" line.
    mainEntityOfPage: compact({
      "@type": "WebPage",
      "@id": `${url}#webpage`,
      url,
      name: post.title,
      inLanguage: "en",
      isPartOf: { "@id": SITE_ID },
      breadcrumb: { "@id": `${url}#breadcrumb` },
      datePublished: post.publishedAt,
      dateModified: modified,
      // The cluster's pillar page, which every article links up to.
      relatedLink: entry ? [`${site.url}${entry.pillar}`] : undefined,
      ...(site.practitioner && site.editorial.practitionerReviewsArticles
        ? { reviewedBy: { "@id": PERSON_ID }, lastReviewed: modified }
        : {}),
    }),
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
      image: absoluteUrl(post.coverImage),
      url: `${site.url}/blog/${post.slug}`,
      datePublished: post.publishedAt,
      dateModified: postLastModified(post.updatedAt, getJournalEntry(post.slug)?.reviewed),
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
export function topicPageJsonLd(topic: Topic, types: PublicSessionType[]): Json {
  const path = topicPath(topic.slug);
  const url = pageUrl(path);
  // Matches the visible "Reviewed by … · Last updated" line (Byline role="reviewer").
  const reviewed = Boolean(site.practitioner && site.editorial.practitionerReviewsGuides);
  const isAssessment = topic.slug === "career-assessment";
  const slugs = sessionTypesForTopic(topic);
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
        mainEntity: { "@id": `${url}#service` },
        breadcrumb: { "@id": breadcrumbId(path) },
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
        availableChannel: serviceChannels(modesOf(types, slugs)),
        offers: offersOf(types, slugs),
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
    url: `${site.url}${path}`,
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
  const path = locationPath(page.slug);
  const url = pageUrl(path);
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
    breadcrumb: { "@id": breadcrumbId(path) },
    // No reviewedBy: location pages describe the practice, not health
    // information, and make no review claim.
    dateModified: page.reviewed,
    spatialCoverage: areaServed,
    citation: page.sources.map((source) => ({
      "@type": "CreativeWork",
      name: source.title,
      url: source.url,
    })),
  };
}

/* ── About (/about) ───────────────────────────────────────────────── */

/**
 * /about as a ProfilePage about the practitioner — the page type Google reads
 * for a person's profile. Its main entity is the sitewide Person node.
 */
export function aboutPageJsonLd(page: { name: string; description: string; dateModified: string }): Json {
  const path = "/about";
  return compact({
    "@context": "https://schema.org",
    "@type": site.practitioner ? "ProfilePage" : "AboutPage",
    "@id": webPageId(path),
    url: pageUrl(path),
    name: page.name,
    description: page.description,
    inLanguage: "en",
    isPartOf: { "@id": SITE_ID },
    publisher: { "@id": ORG_ID },
    about: { "@id": ORG_ID },
    mainEntity: site.practitioner ? { "@id": PERSON_ID } : { "@id": ORG_ID },
    breadcrumb: { "@id": breadcrumbId(path) },
    dateModified: page.dateModified,
  });
}
