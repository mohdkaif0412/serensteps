import { BadgeCheck, ExternalLink } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { practitionerBio, RCI_URL } from "@/lib/content/about";
import { site } from "@/lib/site";

/**
 * "Meet your counsellor" — the named, registered practitioner, which is the
 * single strongest trust signal a mental-health site can carry (YMYL / E-E-A-T).
 *
 * Every fact comes from `site.practitioner` (src/lib/site.ts). A detail that's
 * still a PLACEHOLDER there simply isn't rendered — no empty rows, no "TBC".
 * The section's id is the fragment the Person JSON-LD points at
 * (`/about#practitioner`), so the markup and the page describe the same person.
 */
export function PractitionerBio() {
  const person = site.practitioner;
  if (!person) return null;

  const facts: { term: string; detail: string }[] = [
    ...(person.registration
      ? [
          {
            term: "Registration",
            detail: [
              `Rehabilitation Council of India (RCI), CRR No. ${person.registration}`,
              person.registrationCategory,
            ]
              .filter(Boolean)
              .join(" — "),
          },
        ]
      : []),
    ...(person.credentials.length
      ? [{ term: "Qualifications", detail: person.credentials.join(", ") }]
      : []),
    ...(person.alumniOf.length
      ? [{ term: "Studied at", detail: person.alumniOf.join(", ") }]
      : []),
    ...(person.yearsOfExperience
      ? [{ term: "Experience", detail: `${person.yearsOfExperience} years in practice` }]
      : []),
    ...(person.modalities.length
      ? [{ term: "Approaches", detail: person.modalities.join(", ") }]
      : []),
    {
      term: "Sessions",
      detail: site.location
        ? `In person in ${site.location.locality}, online by video, and by phone`
        : "Online by video, and by phone",
    },
  ];

  return (
    <Section spacing="lg" surface="mist" id="practitioner">
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
          <Reveal className="lg:col-span-4">
            {person.photo ? (
              <Photo
                image={{ src: person.photo, alt: `${person.displayName}, ${person.jobTitle}` }}
                mask="arch"
                sizes="(max-width: 1024px) 80vw, 30vw"
                className="mx-auto aspect-[4/5] w-full max-w-xs shadow-lift"
                toned
              />
            ) : (
              // No photo yet: a quiet monogram rather than a stock face.
              <div
                aria-hidden="true"
                className="mx-auto grid aspect-square w-40 place-items-center rounded-full bg-forest font-display text-6xl text-mint shadow-lift lg:mx-0"
              >
                {person.name.charAt(0)}
              </div>
            )}
          </Reveal>

          <div className="lg:col-span-8">
            <Reveal>
              <Eyebrow>{practitionerBio.eyebrow}</Eyebrow>
              <h2 className="font-display text-[clamp(2rem,4.2vw,2.9rem)] leading-[1.12] text-forest">
                {person.displayName}, <em>{person.jobTitle.toLowerCase()}</em>
              </h2>
              <div className="mt-5 max-w-[62ch] space-y-4 text-lg leading-[1.8] text-muted">
                {practitionerBio.paragraphs.map((paragraph) => (
                  <p key={paragraph.slice(0, 32)}>{paragraph}</p>
                ))}
              </div>
            </Reveal>

            <Reveal delay={0.06}>
              <dl className="mt-8 grid gap-4 sm:grid-cols-2">
                {facts.map((fact) => (
                  <div
                    key={fact.term}
                    className="rounded-2xl border border-sage-deep/25 bg-paper p-5"
                  >
                    <dt className="text-sm font-semibold uppercase tracking-wide text-mint-deep">
                      {fact.term}
                    </dt>
                    <dd className="mt-1.5 leading-relaxed text-forest">{fact.detail}</dd>
                  </div>
                ))}
              </dl>
              {person.registration && (
                <p className="mt-5 flex items-start gap-2 text-sm leading-relaxed text-muted">
                  <BadgeCheck className="mt-0.5 size-4 shrink-0 text-mint-deep" aria-hidden="true" />
                  <span>
                    {practitionerBio.verifyNote}{" "}
                    <a
                      href={RCI_URL}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 font-semibold text-mint-deep underline underline-offset-2"
                    >
                      rehabcouncil.nic.in
                      <ExternalLink className="size-3.5" aria-hidden="true" />
                    </a>
                  </span>
                </p>
              )}
            </Reveal>
          </div>
        </div>
      </Container>
    </Section>
  );
}
