import { img, type SiteImage } from "@/lib/images";

/**
 * The practice offers two distinct things, and the Services page tabs between
 * them: evidence-based counselling & testing, and optional reflective guidance
 * through astrology & tarot.
 *
 * Copy here is the client's own, from the brand content document — normalised
 * for capitalisation and typos only. Keep it that way: it's their voice, and the
 * astrology/tarot framing in particular is deliberate and shouldn't be loosened.
 */

/* ── Tab 1: Counselling & Testing ─────────────────────────────────── */

/** A named cluster of concrete sub-services under "What we help with". */
export type SubServiceGroup = {
  title: string;
  items: string[];
  /**
   * An optional one-line gloss per item, keyed by the item, shown under it in
   * the single-list "How we help" layout. Drawn from the page's own concerns
   * list, so no new claims are made — it only says which of those concerns
   * each kind of work takes in. Page-only: the JSON-LD and llms documents
   * read `items`.
   */
  notes?: Record<string, string>;
};

export type Service = {
  slug: "children-teens" | "individuals" | "couples-families";
  /** Short name for cards, breadcrumbs and links. */
  title: string;
  /** Breadcrumb label: descriptive on its own, short enough for a phone. */
  breadcrumb: string;
  /**
   * The detail page's H1, as `lead` + an italic `accent` (the site's display
   * heading style). It names the service in the words people search for —
   * "Individual" alone told neither readers nor search engines what the page
   * was about.
   */
  heading: { lead: string; accent: string };
  /** <title> text, before the " — <brand>" template. At most 45 chars, so it fits with the brand. */
  metaTitle: string;
  /** Meta description, 140–155 chars. */
  metaDescription: string;
  /** Short audience label for chips/nav. */
  audience: string;
  /** One plain line, "Who it's for" in the At a glance box and llms-full.txt. */
  forWhom: string;
  intro: string;
  /** What people arrive carrying. */
  concerns: string[];
  /** The work itself, grouped. */
  helps: SubServiceGroup[];
  /** A closing reassurance in the practice's voice. */
  closing: string;
  image: SiteImage;
};

export const services: Service[] = [
  {
    slug: "children-teens",
    title: "Children & Teens",
    breadcrumb: "Child & teen counselling",
    heading: { lead: "Child psychologist & teen counselling", accent: "in the Chandigarh tricity and online" },
    metaTitle: "Child Psychologist in the Tricity & Online",
    metaDescription:
      "Child and teen counselling, developmental screening and career assessment with an RCI-registered psychologist, in the Chandigarh tricity or online.",
    audience: "Children & Teens",
    forWhom: "Children and teenagers, with parents involved as much or as little as helps",
    intro:
      "We support children and adolescents in building emotional resilience, confidence, and healthy relationships, while helping them navigate the challenges of growing up. We provide a safe, compassionate, and non-judgmental space where young people can express themselves, understand their emotions, and develop practical coping skills.",
    concerns: [
      "Overthinking everything",
      "Feeling anxious or overwhelmed",
      "Struggling with friendships or fitting in",
      "Low self-esteem or self-worth",
      "Comparing themselves to others constantly",
      "Unsure of who they are or where they're headed",
      "Constant pressure to be perfect",
      "Feeling numb, sad, or stuck",
      "Difficulty setting boundaries",
      "Social anxiety or fear of being judged",
      "School burnout or lack of motivation",
      "Not feeling understood by parents or peers",
    ],
    helps: [
      {
        title: "Early childhood assessment",
        items: [
          "Developmental screening",
          "Observational assessment",
          "Portfolio assessment",
          "Developmental assessment",
        ],
      },
      {
        title: "Career planning assessment & tests",
        items: [
          "Psychometric test",
          "Career report",
          "Personalised roadmap",
          "1:1 counselling session",
        ],
      },
      {
        title: "Child & adolescent counselling",
        items: [
          "Mental health",
          "Behaviour",
          "Life changes",
          "Social skills",
          "Social support",
        ],
      },
    ],
    closing:
      "We believe every child and adolescent deserves to feel heard, valued, and empowered. By working collaboratively with young people and their families, we help them develop the emotional, social, and personal skills they need to flourish both in school and in life.",
    image: img.teens,
  },
  {
    slug: "individuals",
    title: "Individual",
    breadcrumb: "Individual counselling",
    heading: { lead: "Individual counselling for adults", accent: "in the Chandigarh tricity and online" },
    // Framed by who it's for, not by concern: /counselling/anxiety and
    // /counselling/stress-burnout own those searches.
    metaTitle: "Individual Counselling for Adults",
    metaDescription:
      "Individual counselling for adults in the Chandigarh tricity and online: a confidential space to work through worry, low mood, grief, burnout or change.",
    audience: "Individuals",
    forWhom: "Adults who want a confidential space of their own",
    intro:
      "Life can be overwhelming, and you don't have to face it alone. We provide a safe, confidential, and supportive space where adults can explore their thoughts, emotions, and life experiences without judgment. Together, we work to understand the root of your concerns, develop healthy coping strategies, and build resilience for lasting emotional well-being.",
    concerns: [
      "Anxiety, overthinking, and constant worry",
      "People-pleasing and difficulty setting boundaries",
      "Perfectionism, burnout, and feeling never good enough",
      "Feeling stuck, lost, or emotionally numb",
      "Low self-worth and a harsh inner critic",
      "Struggling with trauma, triggers, or emotional flashbacks",
      "Guilt, shame, or unresolved past experiences",
      "Trouble trusting others or forming close relationships",
      "Grieving a loss or navigating life after major change",
      "Questioning your identity, purpose, or sense of self",
    ],
    helps: [
      {
        title: "What we help with",
        items: [
          "Stress and anxiety",
          "Depression and sadness",
          "Grief and loss",
          "Relationship problems",
          "Life changes and transitions",
        ],
        notes: {
          "Stress and anxiety": "Overthinking, constant worry, perfectionism and burnout.",
          "Depression and sadness": "Feeling stuck, low or emotionally numb, or never good enough.",
          "Grief and loss": "Grieving a loss, and finding your feet after a major change.",
          "Relationship problems": "People-pleasing, boundaries, and trouble trusting others.",
          "Life changes and transitions": "Questioning your identity, purpose or sense of self.",
        },
      },
    ],
    closing:
      "Our counselling sessions are tailored to your unique needs, using evidence-based psychological approaches to help you gain clarity, strengthen emotional well-being, improve relationships, and create meaningful, lasting change.",
    image: img.individual,
  },
  {
    slug: "couples-families",
    title: "Couples & Family",
    breadcrumb: "Couples & family counselling",
    heading: { lead: "Couples & family counselling", accent: "in the Chandigarh tricity and online" },
    metaTitle: "Couples Counselling in the Tricity & Online",
    metaDescription:
      "Couples and family counselling in the Chandigarh tricity or online: conflict, communication, trust, in-law tension and parenting stress. Free intro call.",
    audience: "Couples & Families",
    forWhom: "Couples, and families who want to work on how they get along",
    intro:
      "Strong relationships are built on trust, understanding, and meaningful communication — but every family and couple experiences challenges along the way. We provide a safe, compassionate, and non-judgmental space where couples and families can work through conflicts, strengthen emotional connections, and build healthier relationships. Whether you're facing communication difficulties, recurring conflicts, parenting challenges, major life transitions, or the impact of past emotional wounds, our goal is to help every family member feel heard, respected, and supported.",
    concerns: [
      "Communication breakdowns",
      "Repeating the same fights",
      "Feeling disconnected or distant",
      "Trust issues or emotional wounds",
      "Struggles with parenting and co-parenting",
      "Resentment and unresolved conflict",
      "Difficulty setting shared boundaries",
      "Stress from life transitions or caregiving",
      "Navigating healing after betrayal",
      "Longing to feel close and understood again",
      "Trauma from past relationships showing up in the present",
      "Wanting to rebuild intimacy and emotional safety",
    ],
    helps: [
      {
        title: "What we help with",
        items: [
          "Couple counselling",
          "Relationship management",
          "Major life transitions",
        ],
        notes: {
          "Couple counselling":
            "Communication breakdowns, repeating fights, and healing after betrayal.",
          "Relationship management":
            "Shared boundaries, resentment, and rebuilding trust and closeness.",
          "Major life transitions":
            "Parenting and co-parenting, caregiving, and the stress of big changes.",
        },
      },
    ],
    closing:
      "We believe that healthier relationships create happier families. By working together, we help couples and families strengthen their bonds, resolve conflicts with empathy, and build a home where every member feels valued, understood, and connected.",
    image: img.couples,
  },
];

export const getService = (slug: string) =>
  services.find((s) => s.slug === slug);

/** Every counselling slug, for `generateStaticParams` and the sitemap. */
export const serviceSlugs = services.map((s) => s.slug);

/** Canonical path for an audience's own page. */
export const servicePath = (slug: Service["slug"]) => `/services/${slug}`;

/** Canonical path for the reflective offering. */
export const REFLECTIVE_PATH = "/services/astrology-tarot";

/** The note pinned beside the guide on each counselling page. */
export const serviceDetailCopy = {
  aside:
    "Wondering whether this is the right fit? Talk it through on a free 15-minute call first — no commitment, and no need to have the words ready.",
} as const;

export type JourneyStep = { title: string; text: string };

export const serviceJourney: JourneyStep[] = [
  {
    title: "Reach out",
    text: "One message, in whatever words you have. No form to fill in perfectly, and no commitment beyond a first conversation.",
  },
  {
    title: "A first session",
    text: "Mostly orientation: what brings you here, what you'd like to be different, and whether working together feels right.",
  },
  {
    title: "A shared plan",
    text: "We agree what we're working towards and at what pace. It's your life, so it's your plan — we bring the map, not the destination.",
  },
  {
    title: "The work",
    text: "Evidence-based approaches, skills you can actually use, and room to go slowly where going slowly is the point.",
  },
  {
    title: "Closing well",
    text: "Endings are part of it. We look back at what shifted, and leave you clear about what comes next.",
  },
];

/* ── Tab 2: Astrology & Tarot ─────────────────────────────────────── */

/**
 * Copy for the /services index. Counselling and assessment come first and
 * stand alone; the reflective offering is a separate, clearly non-clinical
 * section below them — never presented as a kind of therapy.
 */
export const servicesIndexCopy = {
  /** Last change to this page's copy, `YYYY-MM-DD`. Bump it when you edit the copy (see src/lib/content-date.ts). */
  updated: "2026-12-12",
  metaTitle: "Counselling & Assessment Services",
  metaDescription:
    "Counselling and psychological assessment for children, teens, adults, couples and families in the Chandigarh tricity and online. Fees, formats and booking.",
  eyebrow: "Our services",
  /** The h1. The eyebrow above it is a visible label, not part of it. */
  title: "Counselling & assessment services, whichever way you begin",
  intro:
    "Counselling and psychological assessment for children and teens, individuals, and couples and families — online, by phone, or in person in the Chandigarh tricity. Choose the page that fits who the support is for.",
  clinical: {
    eyebrow: "Counselling & psychological assessment",
    lede: "Evidence-based counselling and testing, shaped around who is in the room. Each page explains what we work on, how sessions run, and common questions.",
  },
  reflective: {
    eyebrow: "Offered separately · non-clinical",
    heading: "Astrology & tarot, as optional reflective tools",
    notice:
      "Astrology and tarot are not counselling, therapy or a psychological assessment, and they are never used to diagnose, predict or treat anything. They're a separate, optional offering for people who find them meaningful — if you're looking for mental-health support, the counselling services above are the place to start.",
  },
  /** Under the clinical chapters, beside the intro-call button. */
  notSure:
    "Not sure which of these fits? That’s what the free intro call is for: fifteen minutes to talk it through, with no commitment.",
  /** One line for the homepage, under the three counselling cards. */
  homeLine: "Also offered separately, and not a form of therapy:",
  homeLinkLabel: "astrology & tarot as optional reflective tools",
} as const;

export const reflectiveIntro = {
  /** Last change to /services/astrology-tarot's copy, `YYYY-MM-DD`. Bump it when you edit the copy (see src/lib/content-date.ts). */
  updated: "2026-12-12",
  /** The /services/astrology-tarot h1. */
  title: "Astrology & tarot as reflective guidance, not prediction",
  heading: "Reflective Guidance Through a Unique Integrative Approach",
  body: [
    "At Serene Steps, astrology and tarot are not used to predict or control your future. Instead, they are used as reflective tools that help you explore patterns, emotions, relationships, strengths, fears, and life decisions alongside evidence-based psychological understanding.",
    "By combining psychology, astrology, and tarot, we help clients gain deeper self-awareness, emotional clarity, and practical direction for personal growth.",
  ],
} as const;

export type AstrologyService = {
  slug: string;
  title: string;
  /** "What it explores" */
  explores: string[];
  /** "Psychology Collaboration" */
  collaboration: string;
  /** "Outcome" */
  outcome: string;
};

export const astrologyServices: AstrologyService[] = [
  {
    slug: "birth-chart-analysis",
    title: "Birth Chart Analysis",
    explores: [
      "Personality traits and emotional patterns",
      "Communication style and relationships",
      "Strengths, challenges, and inner motivations",
      "Areas of personal growth and self-development",
    ],
    collaboration:
      "We connect chart themes with psychological concepts such as self-esteem, attachment style, emotional regulation, coping patterns, and identity development. This helps clients understand why they respond to situations in certain ways, and how they can develop healthier behaviours.",
    outcome:
      "Greater self-awareness, confidence, and understanding of personal strengths and emotional needs.",
  },
  {
    slug: "year-ahead-transit-reading",
    title: "Year-Ahead Transit Reading",
    explores: [
      "Major themes for the coming year",
      "Career, relationships, health, and personal growth periods",
      "Times of change, transition, and reflection",
      "Opportunities for learning and development",
    ],
    collaboration:
      "Instead of viewing transits as fixed events, we use them to discuss goal setting, stress management, resilience building, decision-making, and emotional preparation for upcoming life changes.",
    outcome:
      "A practical and emotionally grounded roadmap for navigating the year ahead.",
  },
  {
    slug: "relationship-chart-reading",
    title: "Relationship Chart Reading",
    explores: [
      "Relationship dynamics and compatibility",
      "Communication patterns",
      "Emotional needs and expectations",
      "Areas of harmony and potential conflict",
    ],
    collaboration:
      "We integrate relationship psychology, attachment theory, conflict resolution, and communication skills to help couples understand each other more deeply and build healthier connections.",
    outcome:
      "Better communication, emotional understanding, and relationship awareness.",
  },
];

export type TarotService = {
  slug: string;
  title: string;
  focus: string;
  integration: string;
};

export const tarotIntro =
  "Tarot at Serene Steps is used as a guided reflection tool to explore thoughts, emotions, and life situations.";

export const tarotServices: TarotService[] = [
  {
    slug: "love-relationships",
    title: "Love & Relationships",
    focus:
      "Emotional patterns, communication, boundaries, and relationship expectations.",
    integration:
      "Exploring attachment needs, trust issues, people-pleasing tendencies, and emotional safety in relationships.",
  },
  {
    slug: "health-wellness",
    title: "Health & Wellness",
    focus: "Emotional well-being, stress levels, self-care, and balance.",
    integration:
      "Identifying stress triggers, burnout patterns, emotional exhaustion, and healthy coping strategies.",
  },
  {
    slug: "career-finances",
    title: "Career & Finances",
    focus: "Career direction, confidence, opportunities, and decision-making.",
    integration:
      "Addressing self-doubt, fear of failure, motivation, perfectionism, and career-related anxiety.",
  },
  {
    slug: "spiritual-growth",
    title: "Spiritual Growth",
    focus: "Inner reflection, personal values, meaning, and life purpose.",
    integration:
      "Encouraging mindfulness, self-reflection, emotional awareness, and personal development.",
  },
  {
    slug: "life-guidance",
    title: "Life Guidance",
    focus: "Current challenges, crossroads, and future direction.",
    integration:
      "Helping clients explore options, clarify priorities, and make thoughtful decisions aligned with their values.",
  },
];

export const whatWeBelieve = {
  eyebrow: "What we believe",
  body: "We believe every person carries a unique story. Sometimes you need evidence-based psychological support, and sometimes you need a different perspective that helps you reflect on your life. We offer a thoughtful blend of professional counselling, psychological techniques, and optional reflective guidance through astrology and tarot to help you gain clarity, confidence, and emotional balance.",
} as const;

/**
 * The terms that frame the astrology & tarot offering. These are load-bearing,
 * not boilerplate — they must stay visible on the page, not tucked into a
 * footer or an accordion.
 */
export const reflectiveTerms = [
  "At Serene Steps, astrology and tarot are never used as substitutes for mental health treatment, or as tools to predict the future. When clients choose them, they are used as reflective conversations that complement professional counselling.",
  "We don't tell you what your future will be.",
  "We help you understand yourself, strengthen your resilience, and make decisions with greater awareness.",
  "Because the most powerful answers often come from within — you simply need the right guidance to discover them.",
] as const;
