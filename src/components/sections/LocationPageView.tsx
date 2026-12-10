import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Byline } from "@/components/sections/Byline";
import { AuthorBox } from "@/components/sections/AuthorBox";
import { CrisisHelplines } from "@/components/sections/CrisisHelplines";
import { SessionFormats } from "@/components/sections/SessionFormats";
import { FinalCta } from "@/components/sections/FinalCta";
import { GuideSections, GuideFaqs, GuideSources } from "@/components/sections/GuideBlocks";
import { ContactMark } from "@/components/sections/ContactDetails";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd, locationPageJsonLd } from "@/lib/structured-data";
import { locationPath, type LocationPage } from "@/lib/content/locations";
import { bookingCta, site } from "@/lib/site";

/**
 * A location landing page. The two pages share this frame but not their copy:
 * each answers the questions its own searchers ask (see
 * src/lib/content/locations.ts). The visit card is the one block they share,
 * on purpose — name, address and phone must read identically everywhere.
 */
export function LocationPageView({ page }: { page: LocationPage }) {
  const path = locationPath(page.slug);
  const { directions } = site;
  const directionLines = [
    directions.landmarks && { term: "Nearby", detail: directions.landmarks },
    directions.parking && { term: "Parking", detail: directions.parking },
    directions.access && { term: "Access", detail: directions.access },
  ].filter((line): line is { term: string; detail: string } => Boolean(line));

  return (
    <>
      <JsonLd data={locationPageJsonLd(page)} />
      <JsonLd data={faqJsonLd(page.faqs, path)} />

      <PageHeader
        trail={[{ name: page.label, path }]}
        eyebrow={page.eyebrow}
        title={page.h1}
        intro={page.summary}
      />
      <Container>
        <Byline updated={page.reviewed} role="publisher" />
      </Container>

      {/* The visit card: identical NAP, then the map. Deep green, so it breaks
          the run of paper sections and reads as "the practical bit". */}
      <section
        aria-labelledby="visit-heading"
        className="on-forest relative mt-12 overflow-hidden bg-forest py-16 text-paper sm:mt-16 sm:py-20"
      >
        <Container size="wide">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <h2 id="visit-heading" className="font-display text-title text-paper">
                Visit or meet online
              </h2>
              <address className="mt-8 space-y-5 not-italic text-[1.08rem] leading-relaxed text-mint-pale">
                <p className="flex gap-3.5">
                  <ContactMark name="pin" className="mt-0.5 size-6 shrink-0 text-sunlight" />
                  <span>
                    <strong className="block font-semibold text-paper">{site.name}</strong>
                    {site.addressLine}
                  </span>
                </p>
                <p className="flex gap-3.5">
                  <ContactMark name="phone" className="mt-0.5 size-6 shrink-0 text-sunlight" />
                  <a href={site.phone.tel} className="link-underline font-semibold text-paper">
                    {site.phone.display}
                  </a>
                </p>
              </address>
              {site.openingHours.length > 0 && (
                <p className="mt-5 text-[1rem] text-mint-pale">
                  Hours: {site.openingHours.join(", ")}
                </p>
              )}
              {directionLines.length > 0 ? (
                <dl className="mt-8 border-t border-mint-pale/20">
                  {directionLines.map((line) => (
                    <div
                      key={line.term}
                      className="grid gap-1 border-b border-mint-pale/20 py-3 sm:grid-cols-[6rem_1fr]"
                    >
                      <dt className="font-semibold text-mint">{line.term}</dt>
                      <dd className="text-mint-pale">{line.detail}</dd>
                    </div>
                  ))}
                </dl>
              ) : (
                <p className="mt-8 max-w-[44ch] text-[1rem] leading-relaxed text-mint-pale">
                  Directions are sent again with your booking, once {site.practitioner?.displayName ?? "we"}{" "}
                  {site.practitioner ? "confirms" : "confirm"} your time.
                </p>
              )}
              <div className="mt-9 flex flex-wrap gap-4">
                <Button href={bookingCta.href} variant="cta" size="lg">
                  {bookingCta.label}
                  <ArrowRight className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
            <div className="lg:col-span-6 lg:col-start-7">
              <MapEmbed
                embedUrl={site.mapEmbedUrl}
                linkUrl={site.mapLinkUrl}
                title={`Map: ${site.name}, ${site.addressLine}`}
              />
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-[44rem]">
            <GuideSections sections={page.sections} className="space-y-16" />
            <Reveal className="mt-12">
              <CrisisHelplines />
            </Reveal>
            <GuideFaqs faqs={page.faqs} className="mt-20" />
            <GuideSources sources={page.sources} className="mt-14" />
            <AuthorBox />
          </div>
        </Container>
      </section>

      <SessionFormats surface="linen" />

      <section aria-labelledby="related-heading" className="py-16 sm:py-24">
        <Container>
          <h2 id="related-heading" className="font-display text-title text-forest">
            Related pages
          </h2>
          <ul className="mt-10 grid gap-10 md:grid-cols-3">
            {page.related.map((link) => (
              <li key={link.href} className="border-t border-forest/15 pt-5">
                <Link
                  href={link.href}
                  className="group inline-flex items-start gap-2 font-display text-[1.35rem] leading-snug text-forest"
                >
                  <span className="link-underline">{link.label}</span>
                  <ArrowRight
                    className="mt-1.5 size-4 shrink-0 text-ember transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
                <p className="mt-2 text-[1rem] leading-relaxed text-muted">{link.note}</p>
              </li>
            ))}
          </ul>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
