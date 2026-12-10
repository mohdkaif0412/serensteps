import { ExternalLink } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { Placeholder } from "@/components/ui/Placeholder";
import { Botanical } from "@/components/ui/Botanical";
import { HandIcon } from "@/components/ui/HandIcon";
import { practitionerBio, RCI_URL } from "@/lib/content/about";
import { site } from "@/lib/site";

/**
 * "Meet your counsellor" — the named, registered practitioner, which is the
 * single strongest trust signal a mental-health site can carry (YMYL / E-E-A-T).
 *
 * Told editorially: a tall portrait held still on the left, her story on the
 * right, and the credentials set as a ruled register rather than a grid of
 * cards — the kind of thing you'd find printed inside a book's back cover.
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
    ...(site.languages.length
      ? [{ term: "Languages", detail: site.languages.join(", ") }]
      : []),
    {
      term: "Sessions",
      detail: site.location
        ? `In person in ${site.location.locality}, online by video, and by phone`
        : "Online by video, and by phone",
    },
  ];

  return (
    <section
      id="practitioner"
      className="relative scroll-mt-24 overflow-hidden bg-linen py-24 sm:py-32"
    >
      <Botanical
        name="sprig"
        className="absolute -right-6 top-16 hidden h-32 rotate-[200deg] text-sage-deep/45 xl:block"
      />
      <Container>
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Portrait — the same brief as the homepage slot, so one photo fills both */}
          <Reveal motion="fade" className="relative lg:sticky lg:top-28 lg:col-span-5">
            {person.photo ? (
              <Photo
                image={{ src: person.photo, alt: `${person.displayName}, ${person.jobTitle}` }}
                mask="window-left"
                sizes="(max-width: 1024px) 92vw, 38vw"
                className="aspect-[4/5] w-full shadow-lift"
              />
            ) : (
              <Placeholder
                label={`Portrait of ${person.displayName}`}
                brief="Vertical 4:5, at least 1600 × 2000 px. Natural window light from one side, in the counselling room; seated, relaxed, looking just past the camera, soft smile. Plain warm background (wall, plant, shelf). No studio backdrop, no heavy retouching."
                className="aspect-[4/5] w-full rounded-[0.75rem] rounded-tl-[9rem] shadow-lift sm:rounded-tl-[14rem]"
              />
            )}
            <p className="mt-5 text-[0.95rem] text-muted">
              {person.displayName} · {person.jobTitle}
            </p>
          </Reveal>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-8">
            <Reveal>
              <Eyebrow>{practitionerBio.eyebrow}</Eyebrow>
              <h2 className="font-display text-title text-forest">
                {person.displayName}
                <span className="sr-only">, </span>
                <span className="mt-2 block text-[0.55em] leading-tight text-forest-soft">
                  {person.jobTitle}
                </span>
              </h2>
              <div className="mt-8 max-w-[58ch] space-y-5 text-lg leading-[1.8] text-muted">
                {practitionerBio.paragraphs.map((paragraph, i) => (
                  <p
                    key={paragraph.slice(0, 32)}
                    className={i === 0 ? "text-[1.2rem] leading-[1.7] text-forest" : undefined}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* The register: one ruled line per fact */}
            <Reveal delay={0.08} className="mt-12">
              <dl className="border-t border-forest/15">
                {facts.map((fact) => (
                  <div
                    key={fact.term}
                    className="grid gap-1 border-b border-forest/15 py-4 sm:grid-cols-[9rem_1fr] sm:gap-6"
                  >
                    <dt className="text-[0.95rem] font-semibold text-mint-deep">{fact.term}</dt>
                    <dd className="text-[1.05rem] leading-relaxed text-forest">{fact.detail}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

            {person.registration && (
              <Reveal motion="unfold" delay={0.12} className="mt-10">
                <div className="paper-note max-w-md -rotate-[1deg] rounded-[0.35rem] px-6 pb-6 pt-8">
                  <p className="flex items-start gap-3 text-[1.02rem] leading-relaxed text-forest">
                    <HandIcon name="check" className="mt-0.5 size-5 text-ember" />
                    <span>{practitionerBio.verifyNote}</span>
                  </p>
                  <a
                    href={RCI_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group mt-3 ml-8 inline-flex min-h-11 items-center gap-1.5 font-semibold text-ember"
                  >
                    <span className="link-underline">rehabcouncil.nic.in</span>
                    <ExternalLink className="size-4" aria-hidden="true" />
                    <span className="sr-only">(opens in a new tab)</span>
                  </a>
                </div>
              </Reveal>
            )}
          </div>
        </div>
      </Container>
    </section>
  );
}
