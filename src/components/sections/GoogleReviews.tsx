import { ArrowUpRight, PenLine } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { reviewsCopy } from "@/lib/content/trust";
import { site } from "@/lib/site";

/**
 * Points to the practice's Google reviews instead of reproducing them.
 *
 * Deliberately no review text, no star figure and no Review/AggregateRating
 * schema: self-published ratings on your own site aren't eligible for review
 * rich results, and a quote lifted from Google is one edit away from being
 * misleading. The reviews stay where clients wrote them.
 *
 * "Read reviews" goes to `socials.googleBusinessProfile` once it's set in
 * src/lib/site.ts. Until then it falls back to the Google Maps result for the
 * practice's exact name and address (`site.mapLinkUrl`), which opens the same
 * listing and its reviews. That fallback is deliberately not used for schema
 * `sameAs`, which takes only the real profile URL. "Leave a review" appears
 * only once the GBP review short link is set: a guessed link would be worse
 * than none.
 */
export function GoogleReviews() {
  const readUrl = site.socials.googleBusinessProfile || site.mapLinkUrl;
  const writeUrl = site.socials.googleReviewUrl;
  if (!readUrl && !writeUrl) return null;

  return (
    <section aria-labelledby="reviews-heading" className="bg-linen py-20 sm:py-24">
      <Container>
        <Reveal className="mx-auto max-w-3xl text-center">
          <Eyebrow className="justify-center">{reviewsCopy.eyebrow}</Eyebrow>
          <h2 id="reviews-heading" className="font-display text-title text-forest">
            {reviewsCopy.heading}
          </h2>
          <p className="mx-auto mt-5 max-w-[56ch] text-lg leading-relaxed text-muted">
            {reviewsCopy.text}
          </p>
          <div className="mt-9 flex flex-wrap items-center justify-center gap-4">
            {readUrl && (
              <Button href={readUrl} variant="cta" size="lg">
                {reviewsCopy.readCta}
                <ArrowUpRight className="size-4" aria-hidden="true" />
                <span className="sr-only">(opens Google)</span>
              </Button>
            )}
            {writeUrl && (
              <Button href={writeUrl} variant="outline" size="lg">
                <PenLine className="size-4" aria-hidden="true" />
                {reviewsCopy.writeCta}
                <span className="sr-only">(opens Google)</span>
              </Button>
            )}
          </div>
          {writeUrl && (
            <p className="mx-auto mt-6 max-w-[52ch] text-[0.95rem] leading-relaxed text-muted">
              {reviewsCopy.writeNote}
            </p>
          )}
        </Reveal>
      </Container>
    </section>
  );
}
