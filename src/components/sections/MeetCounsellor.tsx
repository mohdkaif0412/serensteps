import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Placeholder } from "@/components/ui/Placeholder";
import { Botanical } from "@/components/ui/Botanical";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { counsellorNote } from "@/lib/content/home";
import { practitionerSummary } from "@/lib/content/trust";
import { PractitionerRegistration } from "@/components/sections/PractitionerRegistration";
// Intro video is switched off until the "Meet Ms. Isha" video exists (brief in
// design-audit/PLACEHOLDERS.md). To restore: uncomment this import and the
// <IntroVideo /> below, then set introVideo.src in src/lib/site.ts.
// import { IntroVideo } from "@/components/ui/IntroVideo";
import { practitionerName, site } from "@/lib/site";

/**
 * The person behind the practice — the section that most separates this site
 * from a template. A large portrait, a pinned note in her voice, a signature,
 * and the credentials anyone can verify.
 *
 * Renders nothing if no practitioner is configured (see site.ts).
 */
export function MeetCounsellor() {
  const person = site.practitioner;
  if (!person) return null;

  const firstName = person.name.split(" ")[0];

  return (
    <section className="relative overflow-hidden bg-paper py-24 sm:py-32">
      <Botanical
        name="fern"
        className="absolute -left-10 bottom-0 hidden h-[26rem] -rotate-12 text-sage-deep/40 xl:block"
      />
      <Container size="wide">
        <div className="grid items-start gap-14 lg:grid-cols-12 lg:gap-10">
          {/* Portrait */}
          <Reveal motion="fade" className="relative lg:sticky lg:top-28 lg:col-span-5 lg:col-start-2">
            {person.photo ? (
              <Photo
                image={{ src: person.photo, alt: `Portrait of ${practitionerName()}` }}
                mask="window-left"
                sizes="(max-width: 1024px) 92vw, 36vw"
                className="aspect-[4/5] w-full shadow-lift"
              />
            ) : (
              <Placeholder
                label={`Portrait of ${practitionerName()}`}
                brief="Vertical 4:5, at least 1600 × 2000 px. Natural window light from one side, in the counselling room; seated, relaxed, looking just past the camera, soft smile. Plain warm background (wall, plant, shelf). No studio backdrop, no heavy retouching."
                className="aspect-[4/5] w-full rounded-[0.75rem] rounded-tl-[9rem] shadow-lift sm:rounded-tl-[14rem]"
              />
            )}
            <p className="mt-5 text-[0.95rem] text-muted">
              {practitionerName()} · {person.jobTitle}
            </p>
            {/* Qualifications · years · languages — each part only once it's
                confirmed in site.ts — then the registration anyone can check. */}
            {practitionerSummary.line && (
              <p className="mt-2 max-w-[48ch] text-[1.02rem] leading-relaxed text-forest">
                {practitionerSummary.line}
              </p>
            )}
            <PractitionerRegistration />
            {/* <IntroVideo className="mt-10" /> */}
          </Reveal>

          {/* Words */}
          <div className="lg:col-span-5 lg:col-start-8 lg:pt-10">
            <Reveal>
              <Eyebrow>Meet your counsellor</Eyebrow>
              {/* Her role completes the heading for the outline and screen
                  readers; the portrait caption shows it to everyone else. */}
              <h2 className="font-display text-display text-forest">
                {practitionerName()}
                <span className="sr-only">, {person.jobTitle}</span>
              </h2>
              <p className="mt-4 max-w-[46ch] text-lg leading-[1.7] text-muted">
                {counsellorNote.intro}
              </p>
            </Reveal>

            {/* The note, pinned slightly askew */}
            <Reveal motion="unfold" delay={0.1} className="mt-12">
              <figure className="paper-note -rotate-[1.4deg] rounded-[0.35rem] px-7 pb-7 pt-9 sm:px-10 sm:pb-9">
                <p className="font-display text-[1.7rem] leading-tight text-forest [font-variation-settings:'SOFT'_100]">
                  {counsellorNote.greeting}
                </p>
                <div className="mt-4 space-y-4 text-lg leading-[1.75] text-forest/90">
                  {counsellorNote.paragraphs.map((p) => (
                    <p key={p}>{p}</p>
                  ))}
                </div>
                <figcaption className="mt-6 flex items-end justify-between gap-4">
                  {/* Stand-in until her real signature is scanned to SVG. */}
                  <span className="-rotate-3 font-display-italic text-[2.6rem] italic leading-none text-ember [font-variation-settings:'SOFT'_100]">
                    {firstName}
                  </span>
                  <span className="text-[0.9rem] text-muted">{person.jobTitle}</span>
                </figcaption>
              </figure>
            </Reveal>

            <Reveal delay={0.12}>
              {/* Registration sits under the portrait, beside her other credentials. */}
              <dl className="mt-12 border-t border-forest/10 pt-8">
                <div>
                  <dt className="text-[0.9rem] font-semibold text-mint-deep">Sessions</dt>
                  <dd className="mt-1 text-[1.02rem] leading-relaxed text-forest">
                    {site.location
                      ? `In person in ${site.serviceArea}, online by video, and by phone`
                      : "Online by video, and by phone"}
                  </dd>
                </div>
              </dl>
              <Link
                href="/about"
                className="group mt-10 inline-flex min-h-11 items-center gap-2 rounded-full border border-forest/25 px-6 py-3 font-semibold text-forest transition-colors hover:border-forest hover:bg-linen"
              >
                Meet {practitionerName()}
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
