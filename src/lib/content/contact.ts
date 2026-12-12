/**
 * Contact-page copy. Kept here rather than in the page, like the rest of
 * `src/lib/content`, so the words have one home.
 */

import { site } from "@/lib/site";

export const contactPage = {
  /** Last change to this page's copy, `YYYY-MM-DD`. Bump it when you edit the copy (see src/lib/content-date.ts). */
  updated: "2026-12-12",
  seo: {
    title: "Contact Us by Email, Phone or WhatsApp",
    description: `Reach ${site.name} by email, phone or WhatsApp, or book a session online or in person in ${site.serviceArea}. Ask anything first: there's no pressure.`,
  },
  form: {
    // Borrowing the brand's own "Type your thoughts here" line — a gentler
    // invitation than "Send a message".
    heading: "Type your thoughts here",
    note: "As much or as little as you like. Fields marked optional can be left blank.",
  },
  direct: {
    heading: "Or reach us directly",
    intro: "Some people would rather not use a form. WhatsApp is usually the quickest.",
    whatsapp: "Message on WhatsApp",
    whatsappNote: "usually the fastest reply",
    email: "Email",
    phone: "Call",
    address: "In-person sessions, by appointment",
    directions: "Open in Google Maps",
    hours: "Opening hours",
    instagram: "Follow along",
  },
  expect: {
    heading: "What to expect",
    steps: [
      {
        title: "No pressure, ever",
        text: "Reaching out isn't a commitment. It's simply a first conversation to see if we're the right fit.",
      },
      {
        title: "A warm, prompt reply",
        text: "We usually respond within a couple of working days, with care and without judgment.",
      },
      {
        title: "Then, only if it feels right",
        text: "We'll suggest a first session at a time that suits you — online, in person or by phone.",
      },
    ],
  },
  book: {
    heading: "Ready to book a session?",
    text: "Pick a time from our live calendar. It takes about a minute, and nothing is confirmed until we've written back.",
    detail: "Counselling, assessments and reflective sessions — online, in person, or over the phone.",
    whatsapp: "WhatsApp to book",
  },
} as const;
