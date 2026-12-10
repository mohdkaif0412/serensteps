/**
 * Crisis helplines — the one source for every crisis notice on the site (the
 * footer, articles, topic pages, Resources, the booking flow and llms.txt).
 *
 * Load-bearing: a wrong number here is the worst error this site could make.
 * Each entry was checked against an official government source on the date
 * below; re-check them at least once a year, and change them only from an
 * official source. Deliberately short — two numbers that are certain beat a
 * long list of ones that may have changed.
 */

export const helplinesVerified = "2026-12-10";

export type Helpline = {
  name: string;
  /** One line: who runs it, when, what it's for. */
  detail: string;
  numbers: { display: string; tel: string }[];
  /** The official page the number was verified against. */
  source: string;
};

export const helplines: Helpline[] = [
  {
    name: "Tele-MANAS",
    detail:
      "Free, 24/7 national mental-health helpline from the Government of India, in 20 languages.",
    numbers: [
      { display: "14416", tel: "14416" },
      { display: "1-800-891-4416", tel: "18008914416" },
    ],
    source: "https://telemanas.mohfw.gov.in/",
  },
  {
    name: "Emergency",
    detail: "Police, fire and ambulance, anywhere in India.",
    numbers: [{ display: "112", tel: "112" }],
    source: "https://www.mha.gov.in/en/commoncontent/emergency-response-support-system-erss",
  },
];

export const crisisCopy = {
  heading: "If you need help right now",
  lead: "If you or someone you love is in crisis or immediate danger, please don't wait for an appointment. Call now:",
  /** For the booking flow and other places that are not monitored around the clock. */
  notMonitored:
    "This form and our inbox aren't monitored around the clock — please don't wait for a reply here.",
} as const;

/** One line of plain text naming every number — for emails, llms.txt, short notes. */
export const helplinesInline = helplines
  .map((line) => `${line.name} ${line.numbers.map((n) => n.display).join(" or ")}`)
  .join(" · ");
