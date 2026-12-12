/**
 * The two location landing pages. One keyword, one page:
 *
 *   /counselling-zirakpur            "counsellor / psychologist / counselling in Zirakpur":
 *                                    the page about visiting the room in Dhakoli
 *   /psychologist-chandigarh-tricity "psychologist in Chandigarh / Mohali / Panchkula",
 *                                    in person or online from across the tricity
 *
 * The homepage owns "counselling & therapy in the Chandigarh tricity", so the
 * three never share a title, h1 or opening line.
 *
 * Couples and child counselling in Zirakpur are deliberately NOT separate pages:
 * /services/couples-families and /services/children-teens own those searches.
 *
 * Rules for this copy:
 *   - "Zirakpur" appears only on /counselling-zirakpur, in the postal address,
 *     and in the anchor text of links pointing to that page. Everywhere else
 *     the practice serves "the Chandigarh tricity" (site.serviceArea).
 *   - The room is in Dhakoli. Never imply an office in Chandigarh, Mohali or
 *     Panchkula.
 *   - No travel times, distances, landmarks, routes or parking claims here.
 *     Those are facts only the owner can check, so they live in `directions`
 *     in src/lib/site.ts and render only once filled in.
 *   - The address, phone and hours render from site.ts (identical NAP).
 */

import type { GuideSection, InlineLink, QA, Source } from "@/lib/content/guides/types";
import { practitionerName, registrationBadge, site } from "@/lib/site";

export type LocationSlug = "counselling-zirakpur" | "psychologist-chandigarh-tricity";

export type LocationPage = {
  slug: LocationSlug;
  /** <title> before " — Serene Steps", ≤ 45 characters. */
  metaTitle: string;
  /** 140–155 characters. */
  metaDescription: string;
  /** Short label for breadcrumbs and links. */
  label: string;
  /** One plain line, "Who it's for" in the At a glance box and llms-full.txt. */
  forWhom: string;
  /** Visible label above the H1 (not part of it). */
  eyebrow: string;
  h1: string;
  /** 40–60 words under the H1. */
  summary: string;
  /**
   * `visit`: the page about coming to the room — directions, parking, access,
   * hours and the map. `area`: the page for the wider tricity, which points
   * to the visit page for directions instead of repeating them.
   */
  kind: "visit" | "area";
  /** Heading of the practical band: address, phone, and how to get there. */
  visitHeading: string;
  /** Question-shaped sections, each opening with a direct answer. */
  sections: GuideSection[];
  /** 5–8 questions, unique to this page. */
  faqs: QA[];
  sources: Source[];
  /** The other location page, and the guides most relevant to this audience. */
  related: { href: string; label: string; note: string }[];
  /** For the share card. */
  og: { eyebrow: string; headline: string; alt: string };
  reviewed: string;
};

const person = practitionerName();
/** "RCI-registered (CRR No. …)" until the register category is confirmed. */
const badge = registrationBadge();
const address = site.addressLine;
const { directions } = site;

/** The opening hours as a sentence, or "" until they're confirmed. */
const hoursSentence = site.openingHoursText.length
  ? `The practice is open ${site.openingHoursText.join("; ")}, by appointment.`
  : "";

/**
 * Links to the two location pages, for body copy elsewhere: the homepage,
 * every service and topic page (beside fees and formats) and the contact page.
 * The anchor names the place, so a reader knows where it leads.
 */
export const locationLinks: (InlineLink & { prompt: string })[] = [
  {
    prompt: "Prefer to meet in person?",
    label: "Visit the counselling room in Dhakoli, Zirakpur",
    href: "/counselling-zirakpur",
  },
  {
    prompt: "Coming from across the tricity?",
    label: "Sessions from Chandigarh, Mohali or Panchkula",
    href: "/psychologist-chandigarh-tricity",
  },
];

/** Fixed lines in the location pages' practical band. */
export const locationCopy = {
  directionsWithBooking: site.practitioner
    ? `Directions are shared with your booking, once ${person} confirms your time.`
    : "Directions are shared with your booking, once your time is confirmed.",
  hoursLabel: "Hours",
  areaDirectionsLead: "For directions, parking and what a first visit is like:",
  areaFormats: [
    {
      title: "Online, by video or phone",
      text: "From home, the office or a quiet parked car, anywhere in the tricity or beyond. It's the same counselling as in the room.",
    },
    {
      title: "In person in the tricity",
      text: "A private room away from home: often the better choice for young children, and for anyone without a quiet space of their own.",
    },
  ],
} as const;

const TELEMANAS: Source = {
  title: "Tele-MANAS: National Tele Mental Health Programme",
  publisher: "Ministry of Health and Family Welfare, Government of India",
  url: "https://telemanas.mohfw.gov.in/",
};
const RCI: Source = {
  title: "Rehabilitation Council of India",
  publisher: "Government of India",
  url: "https://rehabcouncil.nic.in/",
};
const NIMHANS_NMHS: Source = {
  title: "National Mental Health Survey of India, 2015–16",
  publisher: "NIMHANS",
  url: "https://indianmhs.nimhans.ac.in/phase1",
};

export const locationPages: Record<LocationSlug, LocationPage> = {
  "counselling-zirakpur": {
    slug: "counselling-zirakpur",
    kind: "visit",
    metaTitle: "Counselling & Psychologist in Zirakpur",
    metaDescription:
      "Visit our counselling room in Dhakoli, Zirakpur: confidential sessions with an RCI-registered psychologist for adults, teens, couples and families.",
    label: "Counselling in Zirakpur",
    forWhom: "Adults, teens, couples and families who would like to meet in person",
    eyebrow: "Visit us in Dhakoli",
    h1: "Counselling with a psychologist in Zirakpur",
    summary: `The ${site.name} counselling room is in Dhakoli, Zirakpur. It's where ${person}${badge ? `, ${badge}, ` : " "}sees adults, teens, couples and families in person. Here's how to find it, what a first visit is like and how to book. Not sure yet? Start with a free 15-minute call, with no commitment.`,
    visitHeading: "Finding the counselling room",
    sections: [
      {
        heading: "Where is the counselling room in Zirakpur?",
        answer: `The room is at ${address}. Sessions are held in a private room, by appointment. The address details are shared again when your time is confirmed, so you don't need to note anything down now.`,
        body: [
          "Dhakoli is a neighbourhood of Zirakpur. If you're coming for the first time, give yourself a few extra minutes: arriving unhurried makes the first conversation easier.",
        ],
      },
      {
        heading: "What can I get counselling for in Zirakpur?",
        answer:
          "Most people come for something that has felt heavy for a while: anxiety, overthinking, low mood, stress at work, grief, a relationship under strain, or worry about a child. You don't need a diagnosis or a referral. If you're not sure it's \"big enough\", that's a good thing to say in the intro call.",
        bullets: [
          "Adults: anxiety, overthinking, low mood, burnout, grief, self-esteem and life changes",
          "Children and teens: emotions, behaviour, school stress, confidence, and developmental assessment",
          "Couples and families: communication, recurring conflict, trust, in-law tension and parenting stress",
          "Students: psychometric career assessment and stream or course choices",
        ],
      },
      {
        heading: "What is a first in-person session like?",
        answer: `A first session is a conversation, not a test. ${person} asks what has brought you, how it's affecting your days, and what you'd like to be different. You decide how much to share. You'll also hear how confidentiality works and what the next steps could be, so you leave knowing where you stand.`,
        bullets: [
          "Nothing to prepare or bring, unless you'd like to jot down a few notes",
          "Parents usually meet first, then the child or teen, depending on their age",
          "Couples are seen together, and sometimes individually as well",
          "You don't have to commit to a set number of sessions",
        ],
      },
      {
        heading: "Can I have sessions online instead of in person?",
        answer:
          "Yes. The same counselling is available by video call or phone, which suits people with long commutes, small children at home or a schedule that changes week to week. Many people mix the two: in person to begin with, then online when life is busy.",
        table: {
          caption: "In person in Dhakoli, or online?",
          columns: ["", "In person (Dhakoli)", "Video or phone"],
          rows: [
            ["Best for", "A quiet room away from home", "Saving travel, or a busy week"],
            ["Privacy", "A private room, away from home", "Needs a private spot at your end"],
            ["Children", "Usually preferred for younger children", "Works well for many teens"],
            ["Couples", "Both in the same room", "Possible from one or two locations"],
          ],
        },
      },
      {
        heading: "How do I book a session in Zirakpur?",
        answer: `Choose a time on the booking page and pick "in person", or send a WhatsApp message. Every request is read personally by ${person}, and nothing is set until she confirms the time with you, along with the address details. If you'd rather talk first, book the free 15-minute intro call.`,
      },
    ],
    faqs: [
      {
        question: "Is there an RCI-registered psychologist in Zirakpur?",
        answer: `Yes. ${person}, who sees clients at ${site.name} in Dhakoli, Zirakpur, is registered with the Rehabilitation Council of India${site.practitioner?.registration ? ` (CRR No. ${site.practitioner.registration})` : ""}. Anyone can check a registration on the RCI's website, and it's a sensible thing to do before choosing any psychologist.`,
      },
      {
        question: "Do I need a doctor's referral to see a counsellor in Zirakpur?",
        answer:
          "No. You can book directly, without a referral or a diagnosis. If it ever looks as though a medical opinion would help, for example about sleep, physical symptoms or medication, you'll be told so plainly and can see a doctor or psychiatrist alongside counselling.",
      },
      {
        question: "Can I walk in without an appointment?",
        answer:
          "Please book before you come. Every session is arranged in advance, so the room is private and the time is yours, and the address details are confirmed with you before you travel. The booking page shows the times that are currently open.",
      },
      {
        question: "When is the counselling room open?",
        answer:
          hoursSentence ||
          "Sessions are by appointment. The booking page shows the times that are currently open, and if none of them suits you, send a WhatsApp message and ask.",
      },
      {
        question: "Is there parking near the counselling room?",
        answer: directions.parking
          ? directions.parking
          : "Ask when you book an in-person session: parking and access details are shared with you along with the address, once your time is confirmed.",
      },
      {
        question: "Will anyone know I'm seeing a counsellor?",
        answer:
          "What you share stays confidential. It isn't passed to family, employers or schools without your consent, with rare and specific limits, such as a serious risk of harm, which are explained at the start.",
      },
      {
        question: "Can counselling in Zirakpur help if I need medication?",
        answer:
          "Counsellors and psychologists don't prescribe medicine. Only medical doctors, such as psychiatrists, can. Many people use both: medication from a psychiatrist, and counselling for understanding and skills. If that would help you, you'll be pointed to the right kind of doctor.",
      },
    ],
    sources: [RCI, TELEMANAS],
    related: [
      {
        href: "/psychologist-chandigarh-tricity",
        label: "Psychologist for Chandigarh, Mohali & Panchkula",
        note: "Coming from across the tricity: in person or online, and how to check a psychologist's registration.",
      },
      {
        href: "/services/couples-families",
        label: "Couples & family counselling",
        note: "For conflict, communication, trust and family strain.",
      },
      {
        href: "/services/children-teens",
        label: "Child psychologist & teen counselling",
        note: "Counselling and assessment for children and teens.",
      },
    ],
    og: {
      eyebrow: "Visit us in Dhakoli, Zirakpur",
      headline: "Counselling with an RCI-registered psychologist, in a quiet room in Zirakpur.",
      alt: `${site.name}: counselling with a psychologist in Zirakpur`,
    },
    reviewed: "2026-12-12",
  },

  "psychologist-chandigarh-tricity": {
    slug: "psychologist-chandigarh-tricity",
    kind: "area",
    metaTitle: "Psychologist in Chandigarh, Mohali, Panchkula",
    metaDescription:
      "An RCI-registered psychologist for Chandigarh, Mohali and Panchkula: meet online by video or phone, or in person in the tricity. Free 15-minute intro call.",
    label: "Psychologist for the tricity",
    forWhom: "Children, teens, adults, couples and families in Chandigarh, Mohali and Panchkula",
    eyebrow: "Chandigarh tricity",
    h1: "A psychologist for Chandigarh, Mohali and Panchkula",
    summary: `${site.name} serves the whole tricity from one counselling room. People from Chandigarh, Mohali and Panchkula either come in person or meet ${person}${badge ? `, ${badge}, ` : " "}online by video or phone. It's the same counselling either way, so choose what you can keep up.`,
    visitHeading: "Meet online, or come in person",
    sections: [
      {
        heading: "Is Serene Steps in Chandigarh?",
        answer: `The counselling room is in the tricity, but not inside Chandigarh city: its full address is on this page. Clients from Chandigarh, Mohali and Panchkula come to the room in person, or have their sessions online by video or phone. There is no second branch, so you always see ${person}.`,
        body: [
          "Being clear about this matters: a search for \"psychologist in Chandigarh\" should lead you to someone you can actually reach. If travelling isn't practical, online sessions are the simpler route.",
        ],
        link: {
          before: "Planning to come in person? ",
          label: "Find the counselling room in Dhakoli, Zirakpur",
          href: "/counselling-zirakpur",
          after: ", with what a first visit is like.",
        },
      },
      {
        heading: "Should I choose in-person or online sessions from the tricity?",
        answer:
          "Choose the format you can keep up week after week, because regular sessions tend to matter more than the setting. In person suits people who want a room away from home. Online suits long workdays, college timetables, small children at home, or anyone who'd rather not travel when they're feeling low.",
        table: {
          caption: "Choosing a format from Chandigarh, Mohali or Panchkula",
          columns: ["Your situation", "Often works well"],
          rows: [
            ["No private space at home (joint family, shared flat)", "In person"],
            ["Long office hours or shift work", "Online, early or late in the day"],
            ["A young child's assessment or counselling", "In person"],
            ["A college student living in a hostel or PG", "Online, from a quiet room, or in person"],
            ["A couple living in different cities", "Online, joined from two places"],
          ],
        },
        body: [
          "You can change format later. Many people start in person to build the relationship, then move online when life gets busy, or the other way round.",
        ],
        link: {
          before: "Read how ",
          label: "online counselling works",
          href: "/counselling/online-counselling",
          after: ", and how to keep a video session private.",
        },
      },
      {
        heading: "How do I check that a psychologist is qualified in India?",
        answer:
          "Ask for their Rehabilitation Council of India (RCI) registration number and check it on the RCI's website. Under India's Mental Healthcare Act, 2017, a \"clinical psychologist\" must hold an RCI-recognised qualification. Titles such as \"counsellor\" or \"therapist\" aren't regulated in the same way, so asking about training is reasonable.",
        bullets: [
          `${person}'s registration${site.practitioner?.registration ? `: CRR No. ${site.practitioner.registration}` : ""}, verifiable on the RCI site`,
          "Psychiatrists are medical doctors (MBBS with a postgraduate degree in psychiatry) and can prescribe medication",
          "Psychologists and counsellors offer talking therapy and assessment, and don't prescribe",
        ],
        // A draft post: the sentence appears once it's published (see withLiveLinks).
        link: {
          before: "For a step-by-step check, read ",
          label: "how to choose a counsellor or psychologist in the tricity",
          href: "/blog/choosing-a-counsellor-zirakpur-tricity",
          after: ".",
        },
      },
      {
        heading: "What support is there for students, professionals and families in the tricity?",
        answer:
          "Counselling here is shaped around the stages of life people bring. Students come for exam stress, low motivation and career choices. Working adults come for burnout, anxiety and decisions. Couples and families come for conflict, in-law tension and parenting. Each has its own page explaining how the work goes.",
        bullets: [
          "Students and teens: school and exam stress, confidence, and psychometric career assessment",
          "Working adults: stress and burnout, anxiety, overthinking, low mood and grief",
          "Couples and families: communication, recurring conflict, trust and parenting",
        ],
      },
      {
        heading: "What if I need urgent or psychiatric help in the tricity?",
        answer:
          "Counselling is not an emergency service. If you or someone else is in danger, call the emergency number or go to the nearest hospital emergency department. For psychiatric (medical) care, the government hospitals in Chandigarh, such as PGIMER and GMCH Sector 32, have psychiatry departments. Tele-MANAS offers free support by phone.",
        body: [
          "Mental-health difficulties are common. NIMHANS's National Mental Health Survey of India found that most people living with a mental-health condition had not received treatment. Reaching out, in whatever way suits you, is a reasonable step, not an overreaction.",
        ],
      },
    ],
    faqs: [
      {
        question: "Do you have a clinic in Chandigarh, Mohali or Panchkula?",
        answer: `No. There is one counselling room, in the tricity, and its full address is on this page. People from across the tricity come there in person, or meet ${person} online by video or phone. The counselling is the same in each format.`,
      },
      {
        question: "Is online counselling as good as seeing someone in person?",
        answer:
          "For many people and many concerns, research finds video-based therapy can work about as well as meeting in person. What matters most is a private space, a steady connection, and a counsellor you trust. Young children are usually better seen in person.",
      },
      {
        question: "Can I switch between online and in-person sessions?",
        answer:
          "Yes. Many people start in person to build the relationship and move online when life gets busy, or the other way round. The counselling is the same either way; just choose the format when you request your next session.",
      },
      {
        question: "Can I see a psychologist in the tricity without my family knowing?",
        answer:
          "Adults can book on their own, and sessions are confidential. Online sessions need a private spot: a parked car, a quiet room or an early-morning slot all work. Young people under 18 will usually need a parent or guardian involved, which can be discussed in the intro call.",
      },
      {
        question: "Which languages are sessions offered in?",
        answer: site.languages.length
          ? `Sessions are offered in ${site.languages.join(", ")}. If you're more comfortable mixing languages, that's fine too.`
          : "Ask in the free intro call. Speaking in the language you think and feel in makes a real difference, so it's worth checking before you begin.",
      },
      {
        question: "How do I book from Chandigarh, Mohali or Panchkula?",
        answer: `Use the booking page and choose online or in person, or send a WhatsApp message. ${person} reads every request personally and confirms the time with you. The free 15-minute intro call is a good first step if you're unsure.`,
      },
    ],
    sources: [RCI, NIMHANS_NMHS, TELEMANAS],
    related: [
      {
        href: "/counselling-zirakpur",
        label: "Visit the counselling room in Dhakoli, Zirakpur",
        note: "Where the room is, what a first visit is like, and how to book.",
      },
      {
        href: "/counselling/online-counselling",
        label: "Online counselling",
        note: "How video and phone sessions work, and how to keep them private.",
      },
      {
        href: "/counselling/stress-burnout",
        label: "Stress & burnout counselling",
        note: "For long hours, pressure at work and running on empty.",
      },
    ],
    og: {
      eyebrow: "Chandigarh · Mohali · Panchkula",
      headline: "An RCI-registered psychologist for the tricity, in person or online.",
      alt: `${site.name}: a psychologist for Chandigarh, Mohali and Panchkula`,
    },
    reviewed: "2026-12-12",
  },
};

export const locationPath = (slug: LocationSlug) => `/${slug}`;

export const locationSlugs = Object.keys(locationPages) as LocationSlug[];
