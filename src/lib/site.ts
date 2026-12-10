/**
 * Central site configuration — brand, contact details, navigation, and every
 * real-world fact the site states about the practice.
 *
 * Facts come from `PRACTICE_FACTS` just below. Each one can still be overridden
 * by an env var (documented in `.env.example`) so the owner can change it from
 * the hosting dashboard without a deploy of new code.
 *
 * Nothing here is ever guessed. A fact that hasn't been confirmed is left as
 * `PLACEHOLDER` (an empty string), and every surface that would show it — page
 * copy, the footer NAP block, JSON-LD, llms.txt — omits it until it's filled in.
 */

/**
 * ─── Practice facts: the single place to fill in real data ──────────────────
 *
 * Confirmed by the owner on 10 Dec 2026: the postal address, and that the
 * practice is run by its founder, Ms. Isha, a psychologist & counsellor.
 *
 * Search the repo for `PLACEHOLDER` to find every value still needed. Keep the
 * address byte-for-byte identical to the Google Business Profile listing.
 */
const PLACEHOLDER = "";

const PRACTICE_FACTS = {
  practitioner: {
    /** As the owner gave it. Add the surname here once confirmed. */
    name: "Isha",
    honorificPrefix: "Ms.",
    jobTitle: "Psychologist & Counsellor",
    /** Comma-separated degrees, e.g. "M.A. Psychology, PG Diploma in Counselling". */
    credentials: PLACEHOLDER,
    /**
     * Rehabilitation Council of India, Central Rehabilitation Register number.
     * Confirmed by the owner on 10 Dec 2026.
     */
    registration: "B136702",
    /**
     * The category the RCI register lists for that number, e.g. "Clinical
     * Psychologist". Shown beside the CRR number once confirmed.
     */
    registrationCategory: PLACEHOLDER,
    /** Whole years in practice, e.g. "8". */
    yearsOfExperience: PLACEHOLDER,
    /** Universities, comma-separated — becomes `alumniOf`. */
    alumniOf: PLACEHOLDER,
    /** Approaches she actually uses, comma-separated, e.g. "CBT, Person-centred therapy". */
    modalities: PLACEHOLDER,
    /** Path under /public, e.g. "/images/isha.jpg". */
    photo: "/images/isha-portrait.jpg",
  },
  address: {
    street: "68 C, Platinum Homes, Dhakoli",
    locality: "Zirakpur",
    region: "Punjab",
    postalCode: "140603",
    country: "IN",
    /** Decimal degrees from the Google Business Profile pin. */
    latitude: PLACEHOLDER,
    longitude: PLACEHOLDER,
    /** The "Share → link" URL of the Google Business Profile / Maps pin. */
    mapUrl: PLACEHOLDER,
  },
  /** City + state used in titles and descriptions. */
  serviceArea: "Zirakpur, Punjab",
  /** "Day-Day HH:MM-HH:MM", comma-separated, e.g. "Mo-Fr 10:00-18:00, Sa 10:00-14:00". */
  openingHours: PLACEHOLDER,
  /** Schema.org priceRange, e.g. "₹1000-₹2500". */
  priceRange: PLACEHOLDER,
  /**
   * Languages sessions are offered in, comma-separated, e.g. "English, Hindi".
   * The site used to claim "English, Hindi, Urdu" without confirmation.
   */
  languages: PLACEHOLDER,
  editorial: {
    /**
     * Set to true only once Ms. Isha has actually read and approved every
     * published article (including the expanded ones). Articles then say
     * "Written and clinically reviewed by …"; until then, "Written by …".
     * A review claim that isn't true is worse than none on a health site.
     */
    practitionerReviewsArticles: false,
  },
  socials: {
    instagram: PLACEHOLDER,
    facebook: PLACEHOLDER,
    linkedin: PLACEHOLDER,
    /** The Google Business Profile URL — the strongest `sameAs` for local search. */
    googleBusinessProfile: PLACEHOLDER,
  },
} as const;

const fromEnv = (value: string | undefined) => value?.trim() ?? "";

/** Split a comma-separated value into a clean list. */
const toList = (value: string) =>
  value
    .split(",")
    .map((part) => part.trim())
    .filter(Boolean);

/** An env override if set, otherwise the confirmed fact (or blank placeholder). */
const fact = (envValue: string | undefined, fallback: string) =>
  fromEnv(envValue) || fallback;

const siteUrl = fromEnv(process.env.NEXT_PUBLIC_SITE_URL) || "https://serenesteps.net";
// The display name "Serene Steps" matches the logo, domain and mailbox.
const contactEmail =
  fromEnv(process.env.NEXT_PUBLIC_CONTACT_EMAIL) || "steps@serenesteps.net";

// Phone is stored as digits only; the display and link forms are derived below.
// PLACEHOLDER to confirm: is 70067 88155 the number on the Google Business
// Profile? NAP must match it exactly.
const phoneLocal = fromEnv(process.env.NEXT_PUBLIC_CONTACT_PHONE) || "7006788155";
const phoneCountry = fromEnv(process.env.NEXT_PUBLIC_PHONE_COUNTRY) || "91";
const phoneDigits = `${phoneCountry}${phoneLocal}`;
/** "+91 70067 88155" — the international form, identical everywhere it's printed. */
const phoneDisplay =
  phoneCountry === "91" && phoneLocal.length === 10
    ? `+91 ${phoneLocal.slice(0, 5)} ${phoneLocal.slice(5)}`
    : `+${phoneCountry} ${phoneLocal}`;

/**
 * The named practitioner, for the About page, article bylines and Person
 * schema. Fields still marked PLACEHOLDER are omitted wherever they'd appear.
 */
const P = PRACTICE_FACTS.practitioner;
const practitionerName = fact(process.env.NEXT_PUBLIC_PRACTITIONER_NAME, P.name);
const practitioner = practitionerName
  ? {
      name: practitionerName,
      honorificPrefix: P.honorificPrefix,
      /** "Ms. Isha" — how the name reads in bylines and copy. */
      displayName: [P.honorificPrefix, practitionerName].filter(Boolean).join(" "),
      jobTitle: fact(process.env.NEXT_PUBLIC_PRACTITIONER_TITLE, P.jobTitle),
      role: "Founder",
      credentials: toList(
        fact(process.env.NEXT_PUBLIC_PRACTITIONER_CREDENTIALS, P.credentials),
      ),
      registration: P.registration,
      registrationCategory: P.registrationCategory,
      yearsOfExperience: P.yearsOfExperience,
      alumniOf: toList(P.alumniOf),
      modalities: toList(P.modalities),
      photo: P.photo,
    }
  : null;

/**
 * Physical location, for LocalBusiness rich results and local search. A postal
 * address is only emitted once the locality (city) is known — a half-filled
 * address is worse for local SEO than none at all.
 */
const A = PRACTICE_FACTS.address;
const addressLocality = fact(process.env.NEXT_PUBLIC_ADDRESS_LOCALITY, A.locality);
const location = addressLocality
  ? {
      street: fact(process.env.NEXT_PUBLIC_ADDRESS_STREET, A.street),
      locality: addressLocality,
      region: fact(process.env.NEXT_PUBLIC_ADDRESS_REGION, A.region),
      postalCode: fact(process.env.NEXT_PUBLIC_ADDRESS_POSTAL_CODE, A.postalCode),
      /** ISO 3166-1 alpha-2. */
      country: fact(process.env.NEXT_PUBLIC_ADDRESS_COUNTRY, A.country),
      latitude: fact(process.env.NEXT_PUBLIC_GEO_LAT, A.latitude),
      longitude: fact(process.env.NEXT_PUBLIC_GEO_LNG, A.longitude),
      mapUrl: fact(process.env.NEXT_PUBLIC_MAP_URL, A.mapUrl),
    }
  : null;

/**
 * Opening hours as `Day-Day HH:MM-HH:MM` entries, comma-separated —
 * e.g. "Mo-Fr 10:00-18:00, Sa 10:00-14:00". Omitted entirely when unset.
 */
const openingHours = toList(
  fact(process.env.NEXT_PUBLIC_OPENING_HOURS, PRACTICE_FACTS.openingHours),
);

/**
 * Where the practice is. It flows into the description, the homepage title,
 * the footer NAP block and JSON-LD in one move — the consistency local search
 * rewards.
 */
const serviceArea = fact(
  process.env.NEXT_PUBLIC_SERVICE_AREA,
  PRACTICE_FACTS.serviceArea,
);

const baseDescription =
  "Serene Steps is a warm, human mental-wellness practice offering counselling and psychological testing for children & teens, individuals, and couples & families — plus optional reflective guidance through astrology and tarot. We walk alongside you, one gentle step at a time.";

export const site = {
  name: "Serene Steps",
  /**
   * The name the site was published under until November 2026. Kept as
   * `alternateName` in JSON-LD and named in llms.txt so search and answer
   * engines merge the two into one entity instead of treating the rename as a
   * new business. Safe to drop once the old name has dropped out of results
   * (roughly 6–12 months).
   */
  formerName: "Serene Step",
  tagline: "Step into your light",
  description: serviceArea
    ? `${baseDescription} Based in ${serviceArea}, with sessions online and in person.`
    : baseDescription,
  url: siteUrl,
  email: contactEmail,
  phone: {
    /** Digits only, with country code — for wa.me and tel: links. */
    digits: phoneDigits,
    /** How the number is written on the page. */
    display: phoneDisplay,
    tel: `tel:+${phoneDigits}`,
    /** Click-to-chat. A prefilled note lowers the bar to that first message. */
    whatsapp: `https://wa.me/${phoneDigits}?text=${encodeURIComponent(
      "Hi Serene Steps, I'd like to know more about your sessions.",
    )}`,
  },
  /** Logo lockups, keyed by the surface they sit on. */
  logo: {
    /** Dark-green ink — for paper and other light surfaces. */
    onLight: "/brand/serene-steps-forest.png",
    /** Mint ink — for deep forest surfaces. */
    onDark: "/brand/serene-steps-mint.png",
    /** The wave-of-faces mark on its own. */
    markOnLight: "/brand/mark-forest.png",
    markOnDark: "/brand/mark-mint.png",
    /** Intrinsic size of the lockups, for next/image. */
    width: 795,
    height: 305,
  },
  /**
   * The practice runs its own calendar at /book — availability, requests and
   * client records all live in this app's database (see prisma/schema.prisma
   * and src/lib/booking/). There is no third-party scheduler to configure.
   */
  booking: {
    path: "/book",
  },
  socials: {
    // Empty string = no account yet → the icon is hidden and the URL is left
    // out of JSON-LD. Set the env var to switch it on.
    instagram: fact(process.env.NEXT_PUBLIC_INSTAGRAM_URL, PRACTICE_FACTS.socials.instagram),
    facebook: fact(process.env.NEXT_PUBLIC_FACEBOOK_URL, PRACTICE_FACTS.socials.facebook),
    linkedin: fact(process.env.NEXT_PUBLIC_LINKEDIN_URL, PRACTICE_FACTS.socials.linkedin),
    googleBusinessProfile: fact(
      process.env.NEXT_PUBLIC_GBP_URL,
      PRACTICE_FACTS.socials.googleBusinessProfile,
    ),
  },
  /** The named expert behind the practice, or `null` until confirmed. */
  practitioner,
  /** Postal address + geo, or `null` for an online-only practice. */
  location,
  openingHours,
  serviceArea,
  /** Schema.org priceRange, e.g. "₹₹". Omitted from JSON-LD when blank. */
  priceRange: fact(process.env.NEXT_PUBLIC_PRICE_RANGE, PRACTICE_FACTS.priceRange),
  editorial: PRACTICE_FACTS.editorial,
  /** Languages sessions are offered in; empty until confirmed. */
  languages: toList(PRACTICE_FACTS.languages),
  /**
   * Search-console ownership tokens. Server-only vars: they end up in a `<meta>`
   * tag rendered on the server, so they don't need the NEXT_PUBLIC_ prefix.
   */
  verification: {
    google: fromEnv(process.env.GOOGLE_SITE_VERIFICATION),
    bing: fromEnv(process.env.BING_SITE_VERIFICATION),
  },
  /**
   * Privacy-friendly analytics. Set NEXT_PUBLIC_PLAUSIBLE_DOMAIN to switch the
   * (cookieless, no-personal-data) script on; leave it blank and nothing at all
   * is loaded. Self-hosters can point NEXT_PUBLIC_PLAUSIBLE_SRC at their own
   * instance — an Umami script URL works here too.
   */
  analytics: {
    plausibleDomain: fromEnv(process.env.NEXT_PUBLIC_PLAUSIBLE_DOMAIN),
    plausibleSrc:
      fromEnv(process.env.NEXT_PUBLIC_PLAUSIBLE_SRC) ||
      "https://plausible.io/js/script.js",
  },
  /**
   * The practice's clinical subject matter — `knowsAbout` in JSON-LD and blog
   * keyword derivation.
   */
  topics: [
    "Therapy",
    "Counselling",
    "Anxiety",
    "Overthinking",
    "Depression",
    "Relationships",
    "Couples counselling",
    "Family counselling",
    "Trauma",
    "Grief and loss",
    "Boundaries",
    "Burnout",
    "Self-esteem",
    "Mental wellness",
    "Child and adolescent therapy",
    "Career counselling",
    "Psychometric and career assessment",
  ],
  /**
   * Kept apart from `topics` on purpose: astrology and tarot are a separate,
   * non-clinical offering, and must never appear in the practice's or the
   * practitioner's clinical `knowsAbout`.
   */
  reflectiveTopics: ["Astrology and tarot as reflective tools"],
  nav: [
    { href: "/", label: "Home" },
    { href: "/about", label: "About" },
    { href: "/services", label: "Services" },
    { href: "/resources", label: "Resources" },
    { href: "/blog", label: "Blog" },
    { href: "/faq", label: "FAQ" },
    { href: "/contact", label: "Contact" },
  ],
} as const;

export type NavItem = (typeof site.nav)[number];

/**
 * The single booking call-to-action used by every "Book"-style button sitewide.
 * It reads "Book a session" and goes to the practice's own calendar at /book,
 * where a request is made and confirmed by a person — so the wording promises
 * exactly what happens, and no more.
 */
export const bookingCta = {
  label: "Book a session",
  href: site.booking.path,
} as const;
