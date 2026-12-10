import { Clock, MapPin, Phone, Video } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { MODE_LABELS, type SessionMode } from "@/lib/booking/constants";
import { getActiveSessionTypes, type PublicSessionType } from "@/lib/queries";
import { seedSessionTypes } from "@/lib/content/session-types";
import { feesCopy, clinicalSessionTypes } from "@/lib/content/fees";
import { cn } from "@/lib/utils";

const MODE_ICONS: Record<SessionMode, LucideIcon> = {
  ONLINE: Video,
  PHONE: Phone,
  IN_PERSON: MapPin,
};

const INTRO_SLUG = "intro-call";

/**
 * Fees & session formats — what a session is, how long, in which formats, and
 * what it costs. Reads the live session types (the practitioner edits them at
 * /admin/session-types) and falls back to the seed when there's no database,
 * so a database-less build still renders the block. A blank price is shown as
 * "on request", never guessed.
 */
export async function SessionFormats({
  only = clinicalSessionTypes,
  surface = "sand",
  id = "fees",
}: {
  /** Session-type slugs to show, in this order. */
  only?: string[];
  surface?: "paper" | "mist" | "sand" | "sage";
  id?: string;
}) {
  const live = await getActiveSessionTypes();
  const source: PublicSessionType[] = live.length
    ? live
    : seedSessionTypes.map((type) => ({
        slug: type.slug,
        name: type.name,
        blurb: type.blurb,
        durationMin: type.durationMin,
        modes: type.modes,
        price: type.price ?? "",
      }));

  const types = only
    .map((slug) => source.find((type) => type.slug === slug))
    .filter((type): type is PublicSessionType => Boolean(type));
  if (!types.length) return null;

  const hasIntro = types.some((type) => type.slug === INTRO_SLUG);

  return (
    <Section id={id} surface={surface} spacing="lg">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>{feesCopy.eyebrow}</Eyebrow>
          <h2 className="font-display text-[clamp(1.8rem,3.6vw,2.5rem)] leading-[1.15] text-forest">
            {feesCopy.heading}
          </h2>
          <p className="mt-4 text-lg leading-[1.8] text-muted">{feesCopy.lede}</p>
        </Reveal>

        <ul className="mt-10 grid gap-4 md:grid-cols-2 lg:grid-cols-3">
          {types.map((type, i) => {
            const intro = type.slug === INTRO_SLUG;
            return (
              <Reveal as="li" key={type.slug} delay={i * 0.05} className="h-full">
                <article
                  className={cn(
                    "flex h-full flex-col rounded-[1.5rem] border p-6 shadow-soft",
                    intro ? "border-mint-deep/40 bg-mint-soft" : "border-sage-deep/25 bg-cream",
                  )}
                >
                  <h3 className="font-display text-xl leading-tight text-forest">
                    {type.name}
                  </h3>
                  {type.blurb && (
                    <p className="mt-2 text-sm leading-relaxed text-muted">{type.blurb}</p>
                  )}
                  <dl className="mt-5 grid gap-2.5 border-t border-sage-deep/20 pt-4 text-sm">
                    <div className="flex items-center gap-2">
                      <dt className="sr-only">{feesCopy.durationLabel}</dt>
                      <Clock className="size-4 shrink-0 text-mint-deep" aria-hidden="true" />
                      <dd className="text-forest">{type.durationMin} minutes</dd>
                    </div>
                    <div className="flex items-start gap-2">
                      <dt className="sr-only">{feesCopy.formatsLabel}</dt>
                      <dd className="flex flex-wrap gap-x-3 gap-y-1.5 text-forest">
                        {type.modes.map((mode) => {
                          const Icon = MODE_ICONS[mode];
                          return (
                            <span key={mode} className="inline-flex items-center gap-1.5">
                              <Icon className="size-4 shrink-0 text-mint-deep" aria-hidden="true" />
                              {MODE_LABELS[mode]}
                            </span>
                          );
                        })}
                      </dd>
                    </div>
                    <div className="flex items-baseline gap-2">
                      <dt className="text-muted">{feesCopy.feeLabel}:</dt>
                      <dd className="font-semibold text-forest">
                        {type.price || feesCopy.priceOnRequest}
                      </dd>
                    </div>
                  </dl>
                </article>
              </Reveal>
            );
          })}
        </ul>

        <Reveal className="mt-8 flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
          <p className="max-w-xl text-sm leading-relaxed text-muted">{feesCopy.paymentNote}</p>
          <Button href="/book" variant="primary" className="shrink-0">
            {hasIntro ? feesCopy.introCta : feesCopy.cta}
          </Button>
        </Reveal>
      </Container>
    </Section>
  );
}
