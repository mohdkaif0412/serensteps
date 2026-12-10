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
 * Renders nothing until `socials.googleBusinessProfile` (or the review link) is
 * set in src/lib/site.ts — a button to nowhere would be worse than no band.
 */
export function GoogleReviews() {
  const readUrl = site.socials.googleBusinessProfile;
  const writeUrl = site.socials.googleReviewUrl;
  if (!readUrl && !writeUrl) return null;

  return (
    <section aria-labelledby="reviews-heading" className="bg-paper py-20 sm:py-24">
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
