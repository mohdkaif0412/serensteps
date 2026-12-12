import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { Placeholder } from "@/components/ui/Placeholder";
import { Botanical } from "@/components/ui/Botanical";
import { practitionerBio } from "@/lib/content/about";
import { PractitionerRegistration } from "@/components/sections/PractitionerRegistration";
import { practitionerName, site } from "@/lib/site";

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

  // Registration isn't a row here: it sits under the portrait, as on the homepage.
  const facts: { term: string; detail: string }[] = [
    ...(person.credentials.length
      ? [{ term: "Qualifications", detail: person.credentials.join(", ") }]
      : []),
    ...(person.alumniOf.length
      ? [{ term: "Studied at", detail: person.alumniOf.join(", ") }]
      : []),
    ...(person.yearsOfExperience
      ? [{ term: "Experience", detail: `${person.yearsOfExperience}+ years in practice` }]
      : []),
    ...(person.modalities.length
      ? [{ term: "Approaches", detail: person.modalities.join(", ") }]
      : []),
    ...(site.languages.length
      ? [{ term: "Languages", detail: `${site.languages.join(", ")}${site.languages.length > 1 ? " (or a mix of both)" : ""}` }]
      : []),
    {
      term: "Sessions",
      detail: site.location
        ? `In person in ${site.serviceArea}, online by video, and by phone`
        : "Online by video, and by phone",
    },
  ];

  return (
    <section
      id="practitioner"
      className="relative scroll-mt-24 overflow-hidden bg-linen py-16 sm:py-20"
    >
      <Botanical
        name="sprig"
        className="absolute -right-6 top-16 hidden h-32 rotate-[200deg] text-sage-deep/45 xl:block"
      />
      <Container>
        <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-10">
          {/* Portrait — the same brief as the homepage slot, so one photo fills both */}
          <Reveal motion="fade" className="relative mx-auto w-full max-w-sm lg:sticky lg:top-28 lg:col-span-4 lg:mx-0">
            {person.photo ? (
              <Photo
                image={{ src: person.photo, alt: `${practitionerName()}, ${person.jobTitle}` }}
                mask="window-left"
                sizes="(max-width: 1024px) 384px, 30vw"
                className="aspect-[4/5] w-full shadow-lift"
              />
            ) : (
              <Placeholder
                label={`Portrait of ${practitionerName()}`}
                brief="Vertical 4:5, at least 1600 × 2000 px. Natural window light from one side, in the counselling room; seated, relaxed, looking just past the camera, soft smile. Plain warm background (wall, plant, shelf). No studio backdrop, no heavy retouching."
                className="aspect-[4/5] w-full rounded-[0.75rem] rounded-tl-[9rem] shadow-lift sm:rounded-tl-[14rem]"
              />
            )}
            <p className="mt-4 text-[0.95rem] text-muted">
              {practitionerName()} · {person.jobTitle}
            </p>
            <PractitionerRegistration />
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6">
            <Reveal>
              <Eyebrow>{practitionerBio.eyebrow}</Eyebrow>
              <h2 className="font-display text-title text-forest">
                {practitionerName()}
                <span className="sr-only">, </span>
                <span className="mt-2 block text-[0.55em] leading-tight text-forest-soft">
                  {person.jobTitle}
                </span>
              </h2>
              <div className="mt-5 max-w-[60ch] space-y-3 text-[1.05rem] leading-relaxed text-muted">
                {practitionerBio.paragraphs.map((paragraph, i) => (
                  <p
                    key={paragraph.slice(0, 32)}
                    className={i === 0 ? "text-[1.12rem] text-forest" : undefined}
                  >
                    {paragraph}
                  </p>
                ))}
              </div>
            </Reveal>

            {/* The register: one ruled line per fact */}
            <Reveal delay={0.08} className="mt-7">
              <dl className="border-t border-forest/15">
                {facts.map((fact) => (
                  <div
                    key={fact.term}
                    className="grid gap-0.5 border-b border-forest/15 py-2.5 sm:grid-cols-[8rem_1fr] sm:gap-5"
                  >
                    <dt className="text-[0.9rem] font-semibold text-mint-deep">{fact.term}</dt>
                    <dd className="text-[0.98rem] leading-snug text-forest">{fact.detail}</dd>
                  </div>
                ))}
              </dl>
            </Reveal>

          </div>
        </div>
      </Container>
    </section>
  );
}
