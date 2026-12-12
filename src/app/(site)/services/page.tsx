import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { Stone } from "@/components/ui/Stone";
import { LegacyHashRedirect } from "@/components/ui/LegacyHashRedirect";
import { ServiceChapters } from "@/components/sections/ServiceChapters";
import { ReflectiveBand } from "@/components/sections/ReflectiveBlocks";
import { TestimonialDuo } from "@/components/sections/Testimonials";
import { SessionFormats } from "@/components/sections/SessionFormats";
import { JsonLd } from "@/components/seo/JsonLd";
import {
  servicesJsonLd,
  servicesItemListJsonLd,
} from "@/lib/structured-data";
import {
  services,
  astrologyServices,
  tarotServices,
  servicesIndexCopy as copy,
  servicePath,
  REFLECTIVE_PATH,
} from "@/lib/content/services";
import { audiences, homeHero } from "@/lib/content/home";
import { getPublishedTestimonials, getSessionTypesOrSeed } from "@/lib/queries";
import { bookingCta } from "@/lib/site";

export const metadata = pageMetadata({
  title: copy.metaTitle,
  description: copy.metaDescription,
  path: "/services",
});

// Safety net for a build that ran without a database — see the note in
// src/app/(site)/page.tsx.
export const revalidate = 300;

/**
 * Old deep links into earlier versions of this page. `astrology-tarot` and
 * `counselling-testing` are deliberately not in the map — they're section ids
 * on this same page, so the browser's own hash handling already gets a reader
 * there. Every audience slug and reading slug now lives on its own page.
 * See components/ui/LegacyHashRedirect.tsx.
 */
const LEGACY_ANCHORS: Record<string, string> = {
  ...Object.fromEntries(
    services.map((service) => [service.slug, servicePath(service.slug)]),
  ),
  ...Object.fromEntries(
    [...astrologyServices, ...tarotServices].map((service) => [
      service.slug,
      `${REFLECTIVE_PATH}#${service.slug}`,
    ]),
  ),
};

/** A few concrete things each counselling audience's work includes. */
const INCLUDES: Record<string, string[]> = Object.fromEntries(
  services.map((service) => [
    service.slug,
    service.helps.flatMap((group) => group.items).slice(0, 6),
  ]),
);

/**
 * The services index.
 *
 * Its whole job is to route people well. Counselling and assessment come
 * first, as four differently-composed chapters, then fees and formats; the
 * reflective offering follows on its own ink band, labelled non-clinical
 * before anything else — never presented alongside the clinical work as
 * another kind of therapy. Full detail lives on each one's own page.
 */
export default async function ServicesPage() {
  const testimonials = await getPublishedTestimonials();
  const voices =
    testimonials.length > 2 ? testimonials.slice(1, 3) : testimonials.slice(0, 2);

  return (
    <>
      <LegacyHashRedirect map={LEGACY_ANCHORS} />
      {/* One Service / PsychologicalTreatment node per audience, plus the
          reflective offering — each `@id`'d at its own page. */}
      <JsonLd data={servicesJsonLd(await getSessionTypesOrSeed())} />
      <JsonLd data={servicesItemListJsonLd()} />

      <PageHeader
        trail={[{ name: "Services", path: "/services" }]}
        eyebrow={copy.eyebrow}
        title={copy.title}
        intro={copy.intro}
      />

      {/* ── Counselling & psychological assessment ── */}
      <section id="counselling-testing" aria-labelledby="counselling-testing-heading" className="relative scroll-mt-24 bg-paper pb-24 pt-10 sm:pb-32 sm:pt-14">
        <Container size="wide">
          <Reveal className="grid gap-6 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-6">
              <Eyebrow>{copy.clinical.eyebrow}</Eyebrow>
              <h2 id="counselling-testing-heading" className="font-display text-title text-forest">
                Who is the support for?
              </h2>
            </div>
            <p className="max-w-[52ch] text-lg leading-[1.75] text-muted lg:col-span-5 lg:col-start-8 lg:self-end">
              {copy.clinical.lede}
            </p>
          </Reveal>

          <ServiceChapters audiences={audiences} includes={INCLUDES} />

          {/* Not sure which chapter is yours? That's what the intro call is for. */}
          <Reveal className="mt-24 sm:mt-32">
            <div className="flex flex-col gap-6 border-y border-forest/15 py-10 sm:flex-row sm:items-center sm:justify-between sm:gap-10">
              <div className="flex items-start gap-5">
                <Stone tone="ember" shape={2} className="mt-1 size-12" />
                <p className="max-w-[46ch] font-display text-[clamp(1.35rem,2.2vw,1.75rem)] leading-[1.35] text-forest">
                  {copy.notSure}
                </p>
              </div>
              <Button href={bookingCta.href} variant="cta" size="lg" className="shrink-0 self-start sm:self-center">
                {homeHero.cta}
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
            </div>
          </Reveal>
        </Container>
      </section>

      <SessionFormats surface="linen" showLocations />

      <TestimonialDuo items={voices} />

      {/* ── Separate, non-clinical: astrology & tarot ── */}
      <ReflectiveBand
        id="astrology-tarot"
        label={copy.reflective.eyebrow}
        heading={copy.reflective.heading}
        notice={copy.reflective.notice}
        astrology={astrologyServices}
        tarot={tarotServices}
      />

      <FinalCta />
    </>
  );
}
