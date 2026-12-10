/**
 * Homepage copy. Everything here was already on the site (hero, welcome
 * letter, approach pillars) — it moved out of the components so the copy has
 * one home, per AGENTS.md. The audience summaries are *derived* from
 * services.ts rather than retyped, so the two can't drift apart.
 */

import { img, type SiteImage } from "@/lib/images";
import { services, servicePath } from "@/lib/content/services";
import { faqs } from "@/lib/content/faqs";
import { site } from "@/lib/site";

export const homeHero = {
  /** The visual lead (not the h1 — see Hero.tsx). The underlined words are the
   *  first of the site's two emphasis moments. */
  tagline: { before: "Step into", emphasis: "your light." },
  lede: "Healing isn’t about fixing what’s broken — it’s about discovering the strength that was already inside you.",
  cta: "Book a free 15-min intro call",
  whatsapp: "Or message us on WhatsApp",
  trust: [
    { icon: "path", label: "Online & in person" },
    { icon: "lock", label: "Confidential, always" },
    {
      icon: "leaf",
      label: site.practitioner?.registration
        ? "RCI-registered psychologist"
        : "Qualified psychologist",
    },
  ],
} as const;

/* ── Who we help ─────────────────────────────────────────────────── */

export const whoWeHelp = {
  heading: "Who we walk alongside",
  intro:
    "Whoever you are and whatever you’re facing, there’s a gentle place to begin — counselling and psychological testing, online or in person.",
} as const;

export type Audience = {
  key: string;
  label: string;
  summary: string;
  /** Three things people often arrive with — a recognisable glimpse. */
  glimpses: string[];
  href: string;
  linkLabel: string;
  /** Omitted for the assessments row, which uses an illustration. */
  image?: SiteImage;
  /** object-position for the photo crop. */
  position?: string;
};

const firstSentence = (text: string) => {
  const end = text.indexOf(". ");
  return end === -1 ? text : text.slice(0, end + 1);
};

const byslug = (slug: (typeof services)[number]["slug"]) => {
  const s = services.find((x) => x.slug === slug);
  if (!s) throw new Error(`Unknown service ${slug}`);
  return s;
};

const teens = byslug("children-teens");
const individuals = byslug("individuals");
const couples = byslug("couples-families");

export const audiences: Audience[] = [
  {
    key: teens.slug,
    label: "Children & Teens",
    summary: firstSentence(teens.intro),
    glimpses: teens.concerns.slice(0, 3),
    href: servicePath(teens.slug),
    linkLabel: teens.breadcrumb,
    image: img.teens,
    // Crops the photo's bottom-right corner, which carries a stamp.
    position: "18% 40%",
  },
  {
    key: individuals.slug,
    label: "Individuals",
    summary: firstSentence(individuals.intro),
    glimpses: individuals.concerns.slice(0, 3),
    href: servicePath(individuals.slug),
    linkLabel: individuals.breadcrumb,
    image: img.about,
    position: "40% 50%",
  },
  {
    key: couples.slug,
    label: "Couples & Families",
    summary: firstSentence(couples.intro),
    glimpses: couples.concerns.slice(0, 3),
    href: servicePath(couples.slug),
    linkLabel: couples.breadcrumb,
    image: img.couples,
    position: "50% 40%",
  },
  {
    key: "assessments",
    label: "Assessments",
    image: img.assessments,
    position: "36% 50%",
    summary:
      "Psychological assessment for children and adults — developmental screening for young children, and psychometric career testing with a written report you talk through one-to-one.",
    glimpses: [
      "Developmental screening",
      "Psychometric & career tests",
      "A written report, explained",
    ],
    href: "/counselling/career-assessment",
    linkLabel: "Career counselling & assessment",
  },
];

/* ── Approach ───────────────────────────────────────────────────── */

export const approach = {
  heading: "We walk alongside you, step by step",
  intro:
    "We believe healing and growth take time, trust, care, and real emotional involvement. Our unprocessed emotions and beliefs quietly keep shaping our lives — so we look at them gently, together, and work them through.",
  steps: [
    {
      title: "In its own time",
      text: "Healing can't be rushed. We move at a pace that honours exactly where you are.",
    },
    {
      title: "With real care",
      text: "This is honest, human work — built on trust, warmth, and genuine emotional involvement.",
    },
    {
      title: "Toward growth",
      text: "We help you gently clear what's been holding you back, and grow toward who you want to be.",
    },
  ],
  link: "Read our story and the six values behind it",
} as const;

/* ── Meet the counsellor ────────────────────────────────────────── */

/**
 * The note pinned beside the portrait. This is the site's existing welcome
 * letter, now set as a note from the practitioner. DRAFT: Ms. Isha should
 * read it and rewrite it in her own words before launch.
 */
export const counsellorNote = {
  intro: `Founder of ${site.name}, and the person you’ll work with — whether you’re coming for yourself, for your child, or for your relationship.`,
  greeting: "Hello, and welcome.",
  paragraphs: [
    "If you’ve found your way here, chances are you or someone you love is navigating a heavy season — the weight of anxiety, feeling stuck in your career, or trying to figure out how best to support your child.",
    "Whatever it is, take a deep breath. You are in the right place. And you don’t have to walk it alone.",
  ],
};

/* ── When there are no testimonials yet ─────────────────────────── */

const firstFaq = faqs.find((f) => /never been to therapy/i.test(f.question));

export const firstSession = {
  heading: "What your first session is like",
  question: firstFaq?.question ?? "I've never been to therapy before. What happens first?",
  answer: firstFaq?.answer ?? "",
  notes: [
    "No preparation, no right words needed",
    "You decide how much to share",
    "Reaching out isn’t a commitment",
  ],
  link: "More questions, gently answered",
} as const;

/* ── Closing ────────────────────────────────────────────────────── */

export const closing = {
  /** The second (and last) emphasis moment on the site. */
  heading: { before: "Your journey can begin with a", emphasis: "single step." },
  text: "Whenever you’re ready, we’re here. Start with a free, no-pressure 15-minute call — or simply send a message.",
  whatsapp: "Message on WhatsApp",
  breathe: {
    label: "Breathe with the light",
    stop: "Stop",
    cues: { in: "Breathe in…", hold: "Hold…", out: "And out…" },
    note: "In for four, hold for four, out for six. Stop whenever you like.",
  },
} as const;

/* ── Full-bleed editorial band ──────────────────────────────────── */

/**
 * The one full-bleed moment on the page: the room, drawn edge to edge, under a
 * single sentence. No session length or room details here: those are facts
 * for site.ts and the fees block.
 */
export const editorialBand = {
  eyebrow: "The room",
  heading: "Time and space that belong to you.",
  text: "Counselling is a conversation with room to think: unhurried, confidential and paced by you. Sit with us in Dhakoli, or join from somewhere that feels like your own. Either way, the time is yours.",
  link: { label: "What a first session is like", href: "/counselling-zirakpur" },
} as const;

/* ── Meet Ms. Isha video ────────────────────────────────────────── */

export const introVideoCopy = {
  label: `A short hello from ${site.practitioner?.displayName ?? site.name}`,
  play: "Play the video",
  captionsNote: "Captions are on by default.",
  /** The brief, shown in development until the video exists. */
  brief:
    "60–90 s, landscape 16:9, 1080p. Ms. Isha seated in the counselling room in window light, speaking to camera: who she is, who she works with, what a first session is like. Natural sound, no music bed. Deliver as H.264 MP4 under 8 MB plus an English WebVTT caption file; a Hindi caption file is a bonus.",
} as const;
