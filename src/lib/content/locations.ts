/**
 * The two location landing pages. One keyword, one page:
 *
 *   /counselling-zirakpur            "counselling / counsellor / psychologist in Zirakpur"
 *   /psychologist-chandigarh-tricity "psychologist in Chandigarh / Mohali / Panchkula"
 *
 * Couples and child counselling in Zirakpur are deliberately NOT separate pages:
 * /services/couples-families and /services/children-teens own those searches.
 *
 * Rules for this copy:
 *   - The room is in Dhakoli, Zirakpur. Never imply an office in Chandigarh,
 *     Mohali or Panchkula.
 *   - No travel times, distances, landmarks or parking claims here. Those are
 *     facts only the owner can check, so they live in `directions` in
 *     src/lib/site.ts and render only once filled in.
 *   - The address, phone and hours render from site.ts (identical NAP).
 */

import type { GuideSection, QA, Source } from "@/lib/content/guides/types";
import { site } from "@/lib/site";

export type LocationSlug = "counselling-zirakpur" | "psychologist-chandigarh-tricity";

export type LocationPage = {
  slug: LocationSlug;
  /** <title> before " — Serene Steps", ≤ 45 characters. */
  metaTitle: string;
  metaDescription: string;
  /** Short label for breadcrumbs and links. */
  label: string;
  eyebrow: string;
  h1: string;
  /** 40–60 words under the H1. */
  summary: string;
  /** Question-shaped sections, each opening with a direct answer. */
  sections: GuideSection[];
  faqs: QA[];
  sources: Source[];
  /** The other location page, and the guides most relevant to this audience. */
  related: { href: string; label: string; note: string }[];
  reviewed: string;
};

const person = site.practitioner?.displayName ?? "our psychologist";
const address = site.addressLine;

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
    metaTitle: "Counselling & Psychologist in Zirakpur",
    metaDescription:
      "Confidential counselling with an RCI-registered psychologist in Dhakoli, Zirakpur, for adults, teens, couples and families. Free 15-minute intro call.",
    label: "Counselling in Zirakpur",
    eyebrow: "Zirakpur",
    h1: "Counselling and a psychologist in Zirakpur",
    summary: `${site.name} is a counselling practice in Dhakoli, Zirakpur, led by ${person}, an RCI-registered psychologist. Sessions are in person at the practice, or by video or phone if that's easier. Start with a free 15-minute call to see whether it feels right, with no commitment.`,
    sections: [
      {
        heading: "Where is the counselling room in Zirakpur?",
        answer: `The practice is at ${address}. Sessions are held in a private room. The exact directions and the map pin are shared again with your booking, so you don't need to note anything down now.`,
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
          caption: "In person in Zirakpur, or online?",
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
        answer: `Choose a time on the booking page, or send a WhatsApp message. Every request is read personally by ${person}, and nothing is set until she confirms the time with you, along with the address details. If you'd rather talk first, book the free 15-minute intro call.`,
      },
    ],
    faqs: [
      {
        question: "Is there an RCI-registered psychologist in Zirakpur?",
        answer: `Yes. ${person}, who leads ${site.name} in Dhakoli, Zirakpur, is registered with the Rehabilitation Council of India${site.practitioner?.registration ? ` (CRR No. ${site.practitioner.registration})` : ""}. Anyone can check a registration on the RCI's website, and it's a sensible thing to do before choosing any psychologist.`,
      },
      {
        question: "Do I need a doctor's referral to see a counsellor in Zirakpur?",
        answer:
          "No. You can book directly, without a referral or a diagnosis. If it ever looks as though a medical opinion would help, for example about sleep, physical symptoms or medication, you'll be told so plainly and can see a doctor or psychiatrist alongside counselling.",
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
      {
        question: "Can I come for counselling from Panchkula, Mohali or Chandigarh?",
        answer:
          "Yes, many people across the tricity choose either the Dhakoli room or online sessions. If travel would make it hard to keep going regularly, online sessions are the same counselling and may be the steadier choice.",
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
        label: "Couples counselling in Zirakpur",
        note: "For conflict, communication, trust and family strain.",
      },
      {
        href: "/services/children-teens",
        label: "Child psychologist in Zirakpur",
        note: "Counselling and assessment for children and teens.",
      },
    ],
    reviewed: "2026-12-11",
  },

  "psychologist-chandigarh-tricity": {
    slug: "psychologist-chandigarh-tricity",
    metaTitle: "Psychologist in Chandigarh, Mohali, Panchkula",
    metaDescription:
      "An RCI-registered psychologist for the Chandigarh tricity: in person in Dhakoli, Zirakpur, or online from Chandigarh, Mohali and Panchkula. Free intro call.",
    label: "Psychologist for the tricity",
    eyebrow: "Chandigarh tricity",
    h1: "A psychologist for Chandigarh, Mohali and Panchkula",
    summary: `${site.name} serves the whole tricity from one practice in Dhakoli, Zirakpur. People from Chandigarh, Mohali and Panchkula either come in person or meet ${person}, an RCI-registered psychologist, by video or phone. It's the same counselling either way, so choose what you can keep up.`,
    sections: [
      {
        heading: "Is Serene Steps in Chandigarh?",
        answer: `The practice itself is in Dhakoli, Zirakpur, in the Chandigarh tricity area, not inside Chandigarh city. Clients from Chandigarh, Mohali and Panchkula come to the Dhakoli room, or have their sessions online by video or phone. There is no second branch, so you always see ${person}.`,
        body: [
          "Being clear about this matters: a search for \"psychologist in Chandigarh\" should lead you to someone you can actually reach. If travelling to Zirakpur isn't practical, online sessions are the simpler route.",
        ],
      },
      {
        heading: "Should I choose in-person or online sessions from the tricity?",
        answer:
          "Choose the format you can keep up week after week, because regular sessions tend to matter more than the setting. In person suits people who want a room away from home. Online suits long workdays, college timetables, small children at home, or anyone who'd rather not travel when they're feeling low.",
        table: {
          caption: "Choosing a format from Chandigarh, Mohali or Panchkula",
          columns: ["Your situation", "Often works well"],
          rows: [
            ["No private space at home (joint family, shared flat)", "In person in Dhakoli"],
            ["Long office hours or shift work", "Online, early or late in the day"],
            ["A young child's assessment or counselling", "In person"],
            ["A college student living in a hostel or PG", "Online, from a quiet room, or in person"],
            ["A couple living in different cities", "Online, joined from two places"],
          ],
        },
        body: [
          "You can change format later. Many people start in person to build the relationship, then move online when life gets busy, or the other way round.",
        ],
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
        answer: `No. There is one practice, in Dhakoli, Zirakpur. People from across the tricity come there in person, or meet ${person} online by video or phone. The counselling is the same in each format.`,
      },
      {
        question: "Is online counselling as good as seeing someone in person?",
        answer:
          "For many people and many concerns, research finds video-based therapy can work about as well as meeting in person. What matters most is a private space, a steady connection, and a counsellor you trust. Young children are usually better seen in person.",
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
        label: "Counselling in Zirakpur",
        note: "The Dhakoli room: where it is, what a first visit is like, and how to book.",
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
    reviewed: "2026-12-11",
  },
};

export const locationPath = (slug: LocationSlug) => `/${slug}`;

export const locationSlugs = Object.keys(locationPages) as LocationSlug[];
