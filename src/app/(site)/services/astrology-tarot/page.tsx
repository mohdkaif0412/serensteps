import { pageMetadata } from "@/lib/seo";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { RevealText, RiseIn } from "@/components/ui/RevealText";
import { TarotIllustration } from "@/components/ui/TarotIllustration";
import { FinalCta } from "@/components/sections/FinalCta";
import { RelatedServices } from "@/components/sections/ServiceBlocks";
import { KeepReading } from "@/components/sections/InternalLinks";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import {
  TermsCallout,
  AstrologyBlock,
  TarotCard,
  WhatWeBelieveBand,
  BrassLabel,
  InkEdge,
  Spark,
  TarotStars,
} from "@/components/sections/ReflectiveBlocks";
import { JsonLd } from "@/components/seo/JsonLd";
import { reflectiveServiceJsonLd } from "@/lib/structured-data";
import { getPublishedPosts } from "@/lib/queries";
import { glossaryForService, postsForService } from "@/lib/links";
import {
  astrologyServices,
  tarotServices,
  tarotIntro,
  reflectiveIntro,
  servicesIndexCopy,
  REFLECTIVE_PATH,
} from "@/lib/content/services";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Astrology & Tarot as Reflective Guidance",
  description: `At ${site.name}, astrology and tarot are reflective tools, never predictions and never a substitute for therapy. Explore chart readings and tarot sessions.`,
  path: REFLECTIVE_PATH,
});

/**
 * The reflective offering, on a page of its own — and in a palette of its own
 * (ink and brass, used nowhere else on the site), so it never reads as one of
 * the clinical services.
 *
 * The framing is load-bearing and comes first: the terms sit in the opener,
 * above every reading, and again before the reader books. They are never an
 * accordion and never move to the foot of the page.
 */
// The journal strip underneath reads the database — same short revalidate as
// every other content page, so a database-less build self-heals.
export const revalidate = 300;

/** Breadcrumbs are styled for paper; these flip them for the ink opener. */
const INK_CRUMBS =
  "[&_nav]:text-paper/80 [&_span]:text-paper [&_svg]:text-brass [&_a:hover]:text-brass";

export default async function AstrologyTarotPage() {
  const { posts } = await getPublishedPosts({ pageSize: 12 });

  return (
    <>
      <JsonLd data={reflectiveServiceJsonLd()} />

      {/* ── Opener ───────────────────────────────────────────────── */}
      <InkEdge className="mt-2" />
      <section className="on-forest relative overflow-hidden bg-ink pb-20 pt-8 sm:pb-28 sm:pt-12">
        <TarotStars className="opacity-70" />
        <Container size="wide" className="relative">
          <div className={INK_CRUMBS}>
            <Breadcrumbs
              trail={[
                { name: "Services", path: "/services" },
                { name: "Astrology & tarot", path: REFLECTIVE_PATH },
              ]}
            />
          </div>

          <div className="mt-10 grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              {/* The label sits above the h1, not inside it; the h1 names the
                  offering and its framing on its own. */}
              <p className="rise-in mb-4 flex w-fit items-center gap-2 text-[0.95rem] font-semibold leading-normal tracking-[0.01em] text-brass">
                <Spark className="size-3" />
                {servicesIndexCopy.reflective.eyebrow}
              </p>
              <h1 className="font-display text-display text-paper">
                <RevealText>{reflectiveIntro.title}</RevealText>
              </h1>
              <div className="mt-7 max-w-[56ch] space-y-4 text-lede text-paper/85">
                {/* The first paragraph is the LCP element: it settles in place
                    with no delay or lift (.lede-in); the second follows. */}
                {reflectiveIntro.body.map((paragraph, i) =>
                  i === 0 ? (
                    <p key={paragraph.slice(0, 32)} className="lede-in">
                      {paragraph}
                    </p>
                  ) : (
                    <RiseIn as="p" key={paragraph.slice(0, 32)} delay={4}>
                      {paragraph}
                    </RiseIn>
                  ),
                )}
              </div>

              <div className="rise-in rise-delay-4 mt-12 max-w-2xl">
                <TermsCallout />
              </div>
            </div>

            <div className="mx-auto w-full max-w-[18rem] sm:max-w-xs lg:col-span-4 lg:col-start-9 lg:max-w-none">
              <div className="lg:sticky lg:top-28">
                <TarotIllustration draw className="h-auto w-full" />
              </div>
            </div>
          </div>
        </Container>
      </section>
      <InkEdge flip />

      {/* ── Astrology ────────────────────────────────────────────── */}
      <section id="astrology" className="relative scroll-mt-24 bg-paper py-20 sm:py-28">
        <Container size="wide">
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <BrassLabel tone="paper">Astrology services</BrassLabel>
              <h2 className="mt-3 font-display text-title text-ink">Three ways to read the map</h2>
            </div>
            <p className="max-w-[50ch] text-lg leading-[1.75] text-ink/80 lg:col-span-5 lg:col-start-8 lg:self-end">
              Each reading is set out the same way: what it explores, how it is
              paired with psychological understanding, and what you actually
              leave with.
            </p>
          </Reveal>

          <div className="mt-16 space-y-16 sm:space-y-20">
            {astrologyServices.map((service, i) => (
              <div key={service.slug} className={i > 0 ? "border-t border-brass-deep/25 pt-16 sm:pt-20" : undefined}>
                <AstrologyBlock service={service} index={i} />
              </div>
            ))}
          </div>
        </Container>
      </section>

      {/* ── Tarot ────────────────────────────────────────────────── */}
      <InkEdge />
      <section id="tarot" className="on-forest relative scroll-mt-24 overflow-hidden bg-ink py-20 sm:py-28">
        <TarotStars />
        <Container size="wide" className="relative">
          <Reveal className="max-w-2xl">
            <BrassLabel>Tarot guidance sessions</BrassLabel>
            <h2 className="mt-3 font-display text-title text-paper">A mirror, not a forecast</h2>
            <p className="mt-5 text-lg leading-[1.75] text-paper/85">{tarotIntro}</p>
          </Reveal>

          <div className="mt-14 flex flex-wrap justify-center gap-8 lg:gap-6">
            {tarotServices.map((service, i) => (
              <div
                key={service.slug}
                className="w-full sm:w-[calc(50%-1rem)] lg:w-[calc((100%-3rem)/3)]"
              >
                <TarotCard service={service} index={i} />
              </div>
            ))}
          </div>
        </Container>
      </section>
      <InkEdge flip />

      {/* The terms again, before booking — a reader who scrolled straight to a
          reading should still meet them before they book. */}
      <section className="relative bg-paper py-16 sm:py-24">
        <Container size="prose">
          <Reveal motion="unfold">
            <TermsCallout
              headingId="reflective-terms-heading-footer"
              heading="Before you book a reading"
              className="-rotate-[0.5deg]"
            />
          </Reveal>
        </Container>
      </section>

      <WhatWeBelieveBand />
      <KeepReading
        posts={postsForService("astrology-tarot", posts)}
        terms={glossaryForService(REFLECTIVE_PATH)}
      />
      <RelatedServices currentSlug="astrology-tarot" heading="Looking for counselling instead?" />
      <FinalCta />
    </>
  );
}
