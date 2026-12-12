import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { ExploreServices } from "@/components/sections/InternalLinks";
import { ValuesWave } from "@/components/sections/ValuesWave";
import { PractitionerBio } from "@/components/sections/PractitionerBio";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { Botanical } from "@/components/ui/Botanical";
import { PathDivider } from "@/components/ui/PathDivider";
import { aboutIntro, aboutPage, aboutSeo, ourStory } from "@/lib/content/about";
import { img } from "@/lib/images";
import { bookingCta } from "@/lib/site";
import { JsonLd } from "@/components/seo/JsonLd";
import { aboutPageJsonLd } from "@/lib/structured-data";
import { AtAGlance } from "@/components/sections/AtAGlance";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: aboutSeo.title,
  description: aboutSeo.description,
  path: "/about",
});

/**
 * About, told as a short walk: the client's three opening questions set as
 * steps down the page, then the counsellor herself, the story of the practice,
 * and the six values laid out as stepping stones — ending in the dawn CTA.
 */
// The At a glance box reads the live session types; the same short
// revalidate every content page carries, so a database-less build self-heals.
export const revalidate = 300;

export default function AboutPage() {
  return (
    <>
      <JsonLd
        data={aboutPageJsonLd({
          name: aboutSeo.heading,
          description: aboutSeo.description,
          dateModified: aboutPage.updated,
        })}
      />
      <PageHeader
        trail={[{ name: "About", path: "/about" }]}
        eyebrow={aboutSeo.eyebrow}
        title={aboutSeo.heading}
        intro={aboutSeo.intro}
      />

      {/* The client's opening lines, each a step further in — then the invitation */}
      <section className="relative pb-24 pt-6 sm:pb-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <ul className="space-y-8 lg:col-span-8 lg:row-start-1">
              {aboutIntro.map((line, i) => (
                <Reveal
                  as="li"
                  key={line}
                  delay={i * 0.06}
                  className={cn(
                    "max-w-[30ch] font-display text-[clamp(1.6rem,3vw,2.4rem)] leading-[1.25] tracking-[-0.015em] text-forest",
                    i === 1 && "sm:ml-[8%]",
                    i === 2 && "sm:ml-[16%] text-forest-soft",
                  )}
                >
                  {line}
                </Reveal>
              ))}
            </ul>

            {/* Beside both the opening lines and the facts, centred on them,
                so neither leaves an empty column on the right. */}
            <Reveal
              motion="unfold"
              delay={0.12}
              className="lg:col-span-4 lg:col-start-9 lg:row-span-2 lg:row-start-1 lg:self-center"
            >
              <div className="paper-note rotate-[1.2deg] rounded-[0.35rem] px-7 pb-7 pt-9">
                <p className="font-display text-[1.6rem] leading-tight text-forest">
                  {aboutPage.invitation.heading}
                </p>
                <p className="mt-3 text-[1.05rem] leading-relaxed text-muted">
                  {aboutPage.invitation.text}
                </p>
                <Button href={bookingCta.href} variant="cta" className="mt-6">
                  {aboutPage.invitation.cta}
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Button>
              </div>
            </Reveal>

            {/* The practical facts of the practice, after the opening lines. */}
            <AtAGlance
              subject={{ kind: "practice" }}
              className="lg:col-span-8 lg:row-start-2 lg:mt-6"
            />
          </div>
        </Container>
      </section>

      {/* The named, registered practitioner — /about#practitioner, the same
          fragment the Person JSON-LD points at. */}
      <PractitionerBio />

      {/* Our story — a window photo with a postcard pinned over its corner */}
      <section className="relative overflow-hidden bg-paper pb-24 pt-24 sm:pb-32 sm:pt-32">
        <Container>
          <div className="grid items-center gap-16 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6 lg:col-start-1 lg:pr-8">
              <Reveal>
                <Eyebrow>{aboutPage.story.eyebrow}</Eyebrow>
                <h2 className="max-w-[16ch] font-display text-title text-forest">
                  {aboutPage.story.heading}
                </h2>
              </Reveal>
              <Reveal delay={0.08}>
                <div className="mt-8 max-w-[58ch] space-y-5 text-lg leading-[1.8] text-muted">
                  {ourStory.map((paragraph, i) => (
                    <p key={paragraph.slice(0, 32)} className={i === 0 ? "dropcap" : undefined}>
                      {paragraph}
                    </p>
                  ))}
                </div>
              </Reveal>
            </div>

            <div className="relative mx-auto w-full max-w-md pb-16 lg:col-span-5 lg:col-start-8 lg:max-w-none lg:pb-20">
              <Reveal motion="fade">
                <Photo
                  image={img.about}
                  mask="window"
                  sizes="(max-width: 1024px) 92vw, 38vw"
                  className="aspect-[4/5] w-[86%] shadow-lift"
                />
              </Reveal>
              <Reveal motion="unfold" delay={0.15} className="absolute bottom-0 right-0 w-[52%]">
                <Photo
                  image={img.welcome}
                  mask="postcard"
                  sizes="(max-width: 1024px) 48vw, 20vw"
                  className="aspect-[4/3] w-full rotate-[3deg] shadow-lift"
                />
              </Reveal>
              <Botanical
                name="pebbles"
                className="absolute -bottom-2 left-2 h-10 text-sage-deep/60"
              />
            </div>
          </div>
        </Container>
      </section>

      <PathDivider side="left" />

      {/* The six values, as stepping stones */}
      <section className="relative bg-paper pb-24 pt-24 sm:pb-32 sm:pt-28">
        <Container>
          <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-4">
              <Reveal className="lg:sticky lg:top-28">
                <Eyebrow>{aboutPage.values.eyebrow}</Eyebrow>
                <h2 className="font-display text-title text-forest">
                  {aboutPage.values.heading}
                </h2>
                <p className="mt-6 max-w-[36ch] text-lg leading-[1.75] text-muted">
                  {aboutPage.values.intro}
                </p>
              </Reveal>
            </div>
            <div className="lg:col-span-8">
              <ValuesWave />
            </div>
          </div>
        </Container>
      </section>

      <ExploreServices
        surface="sand"
        eyebrow={aboutPage.inPractice.eyebrow}
        heading={aboutPage.inPractice.heading}
        intro={aboutPage.inPractice.intro}
        extra={[
          { href: "/faq", label: "Questions about starting therapy" },
          { href: "/resources", label: "Therapy terms in plain language" },
          { href: "/blog", label: "Read the journal" },
        ]}
      />

      <FinalCta />
    </>
  );
}
