/**
 * Copy for the trust layer: the credentials strip, the byline on every guide
 * and article, and the Google reviews band.
 *
 * Facts (qualification, registration, years, languages) are never written
 * here. They come from `site.practitioner` and are left out while they're
 * still PLACEHOLDER in src/lib/site.ts, so nothing on the page is guessed.
 */

import { site } from "@/lib/site";

const person = site.practitioner;

/** "Sessions in Hindi and English, or a mix of both" — she works bilingually. */
const sessionLanguages = site.languages.length
  ? `Sessions in ${listJoin(site.languages)}${site.languages.length > 1 ? ", or a mix of both" : ""}`
  : "";

/** The credentials strip under the homepage hero. */
export const credentialsStrip = {
  label: `About ${person?.displayName ?? site.name}`,
  /** Read from site.ts. Each line only renders once its fact is set. */
  qualification: person?.credentials[0] ?? "",
  registration: person?.registration ? `RCI-registered · CRR No. ${person.registration}` : "",
  years: person?.yearsOfExperience ? `${person.yearsOfExperience}+ years in practice` : "",
  languages: sessionLanguages,
  formats: site.location
    ? `Online, by phone & in person in ${site.location.locality}`
    : "Online & by phone",
} as const;

/**
 * The short line under her portrait in "Meet your counsellor" on the homepage:
 * qualifications · years · languages. Each part appears only once its fact is
 * set in src/lib/site.ts, and the whole line is "" until at least one is.
 */
export const practitionerSummary = {
  line: [
    person?.credentials.join(", "),
    person?.yearsOfExperience ? `${person.yearsOfExperience}+ years in practice` : "",
    sessionLanguages,
  ]
    .filter(Boolean)
    .join(" · "),
  registrationLabel: "Registration",
  registration: person?.registration
    ? [`Rehabilitation Council of India, CRR No. ${person.registration}`, person.registrationCategory]
        .filter(Boolean)
        .join(" — ")
    : "",
  verify: "Verify on the RCI website",
} as const;

/**
 * The Google reviews band. Its "Read reviews" button goes to the Google
 * Business Profile once `socials.googleBusinessProfile` is set, and until then
 * to the Google Maps result for the practice's exact name and address, which
 * opens the same listing.
 */
export const reviewsCopy = {
  eyebrow: "Reviews",
  heading: "Read what clients say, in their own words",
  text: "Reviews of the practice live on Google, where clients write them themselves and anyone can read them. We don't copy them onto this site or edit them.",
  readCta: "Read reviews on Google",
  writeCta: "Leave a review",
  writeNote:
    "Worked with us? A few honest lines help someone else take their first step. Share only what you're comfortable with: a review is public.",
} as const;

/** "English, Hindi and Punjabi". */
function listJoin(items: readonly string[]) {
  if (items.length < 2) return items.join("");
  return `${items.slice(0, -1).join(", ")} and ${items[items.length - 1]}`;
}
