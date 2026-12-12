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
import {
  locationCopy,
  locationLinks,
  locationPath,
  type LocationPage,
} from "@/lib/content/locations";
import { bookingCta, site } from "@/lib/site";
import { getPublishedSlugSet } from "@/lib/queries";
import { withLiveLinks } from "@/lib/links";
import { AtAGlance } from "@/components/sections/AtAGlance";

/**
 * A location landing page. The two pages share this frame but not their copy:
 * each answers the questions its own searchers ask (see
 * src/lib/content/locations.ts). Name, address and phone read identically
 * on both, on purpose — that's the NAP local search matches on.
 *
 * The `visit` page (/counselling-zirakpur) carries the practical detail for
 * coming in person: directions from landmarks, parking, access, hours and the
 * map. Each line renders only once its fact is filled in `PRACTICE_FACTS`
 * (src/lib/site.ts); until then the page says the details come with the
 * booking. The `area` page points to it rather than repeating it.
 */
export async function LocationPageView({ page }: { page: LocationPage }) {
  const path = locationPath(page.slug);
  // A closing link to a post that's still a draft is left out until it's live.
  const sections = withLiveLinks(page.sections, await getPublishedSlugSet());
  const isVisit = page.kind === "visit";
  const { directions } = site;
  const routeLines = directions.fromLandmarks
    .split("|")
    .map((line) => line.trim())
    .filter(Boolean);
  const directionLines = [
    directions.landmarks && { term: "Landmarks", detail: [directions.landmarks] },
    routeLines.length > 0 && { term: "Getting there", detail: routeLines },
    directions.parking && { term: "Parking", detail: [directions.parking] },
    directions.access && { term: "Access", detail: [directions.access] },
    site.openingHoursText.length > 0 && { term: "Hours", detail: site.openingHoursText },
  ].filter((line): line is { term: string; detail: string[] } => Boolean(line));
  const visitPage = locationLinks.find((link) => link.href !== path);

  return (
    <>
      <JsonLd data={locationPageJsonLd(page)} />
      <JsonLd data={faqJsonLd(page.faqs, path)} />

      <PageHeader
        trail={[{ name: page.label, path }]}
        eyebrow={page.eyebrow}
        title={page.h1}
        intro={page.summary}
        introCall
      />
      <Container>
        <Byline updated={page.reviewed} role="publisher" />
        {/* The practical facts, under the H1 and summary: below the fold on
            a phone, so it never competes with the LCP. */}
        <AtAGlance subject={{ kind: "location", slug: page.slug }} className="mt-10 max-w-[48rem]" />
      </Container>

      {/* The visit card: identical NAP, then how to get there and the map.
          Deep green, so it breaks the run of paper sections and reads as
          "the practical bit". */}
      <section
        aria-labelledby="visit-heading"
        className="on-forest relative mt-12 overflow-hidden bg-forest py-16 text-paper sm:mt-16 sm:py-20"
      >
        <Container size="wide">
          <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-5">
              <h2 id="visit-heading" className="font-display text-title text-paper">
                {page.visitHeading}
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
              {isVisit && directionLines.length > 0 && (
                <dl className="mt-8 border-t border-mint-pale/20">
                  {directionLines.map((line) => (
                    <div
                      key={line.term}
                      className="grid gap-1 border-b border-mint-pale/20 py-3 sm:grid-cols-[8rem_1fr]"
                    >
                      <dt className="font-semibold text-mint">{line.term}</dt>
                      <dd className="text-mint-pale">
                        {line.detail.map((detail) => (
                          <span key={detail} className="block">
                            {detail}
                          </span>
                        ))}
                      </dd>
                    </div>
                  ))}
                </dl>
              )}
              {isVisit && routeLines.length === 0 && (
                <p className="mt-8 max-w-[44ch] text-[1rem] leading-relaxed text-mint-pale">
                  {locationCopy.directionsWithBooking}
                </p>
              )}
              {!isVisit && site.openingHoursText.length > 0 && (
                <p className="mt-5 text-[1rem] text-mint-pale">
                  {locationCopy.hoursLabel}: {site.openingHoursText.join("; ")}
                </p>
              )}
              {!isVisit && visitPage && (
                <p className="mt-8 max-w-[44ch] text-[1rem] leading-relaxed text-mint-pale">
                  {locationCopy.areaDirectionsLead}{" "}
                  <Link href={visitPage.href} className="link-underline font-semibold text-paper">
                    {visitPage.label}
                  </Link>
                  .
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
              {isVisit ? (
                // Click-to-load: nothing is requested from Google until the
                // visitor asks, and only once the pin is confirmed in site.ts.
                <MapEmbed
                  embedUrl={site.mapEmbedUrl}
                  linkUrl={site.mapLinkUrl}
                  title={`Map: ${site.name}, ${site.addressLine}`}
                  linkFallback
                />
              ) : (
                <ul className="space-y-6 border-t border-mint-pale/20 pt-6">
                  {locationCopy.areaFormats.map((format) => (
                    <li key={format.title} className="border-b border-mint-pale/20 pb-6">
                      <p className="font-display text-[1.45rem] leading-tight text-paper">
                        {format.title}
                      </p>
                      <p className="mt-2 max-w-[48ch] text-[1.02rem] leading-relaxed text-mint-pale">
                        {format.text}
                      </p>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Container>
      </section>

      <section className="py-16 sm:py-24">
        <Container>
          <div className="mx-auto max-w-[44rem]">
            <GuideSections sections={sections} className="space-y-16" />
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
