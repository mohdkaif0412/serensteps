import { ArrowRight, Clock, MapPin, Phone, Video, type LucideIcon } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Button } from "@/components/ui/Button";
import { MODE_LABELS, type SessionMode } from "@/lib/booking/constants";
import { getSessionTypesOrSeed, type PublicSessionType } from "@/lib/queries";
import { feesCopy, clinicalSessionTypes } from "@/lib/content/fees";
import { locationLinks } from "@/lib/content/locations";
import { InlineLinkText } from "@/components/sections/GuideBlocks";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const MODE_ICONS: Record<SessionMode, LucideIcon> = {
  ONLINE: Video,
  PHONE: Phone,
  IN_PERSON: MapPin,
};

const INTRO_SLUG = "intro-call";

const SURFACES = {
  paper: "bg-paper",
  linen: "bg-linen",
  // Older call sites still pass these; they map onto the warm surfaces.
  mist: "bg-linen",
  sand: "bg-linen",
  sage: "bg-paper",
} as const;

/**
 * Fees & session formats — what a session is, how long, in which formats, and
 * what it costs. Set like a menu card rather than a grid of boxes: the free
 * intro call is pinned on its own note (it's the one most people should start
 * with), and every other session is a ruled line.
 *
 * Reads the live session types (the practitioner edits them at
 * /admin/session-types) and falls back to the seed when there's no database,
 * so a database-less build still renders the block. A blank price is shown as
 * "on request", never guessed — once for the whole list while none is set.
 */
export async function SessionFormats({
  only = clinicalSessionTypes,
  surface = "linen",
  id = "fees",
  showLocations = false,
}: {
  /** Session-type slugs to show, in this order. */
  only?: string[];
  surface?: keyof typeof SURFACES;
  id?: string;
  /**
   * Add the two "where we meet" links (the Dhakoli room, and the tricity
   * page) under the lede — for service and topic pages, where the format
   * question comes up. Off on the location pages themselves.
   */
  showLocations?: boolean;
}) {
  const source = await getSessionTypesOrSeed();

  const types = only
    .map((slug) => source.find((type) => type.slug === slug))
    .filter((type): type is PublicSessionType => Boolean(type));
  if (!types.length) return null;

  const intro = types.find((type) => type.slug === INTRO_SLUG);
  const rest = types.filter((type) => type.slug !== INTRO_SLUG);
  // Until the practice sets a fee, one quiet note says so instead of the same
  // "Fee on request" on every row. One real price brings the per-row column back.
  const priced = rest.some((type) => type.price);
  // The intro call's note normally sits under the heading. With only one other
  // session beside it, that left a tall left column against a single short
  // row; there it heads the list instead, so the two columns balance.
  const besideList = rest.length <= 1;
  const introNote = intro && (
    <Reveal motion="unfold" delay={0.08} className={besideList ? "mb-12" : "mt-12"}>
      <article className="paper-note -rotate-[1.2deg] rounded-[0.35rem] px-7 pb-7 pt-9 sm:px-8">
        <div className="flex items-baseline justify-between gap-4">
          <h3 className="font-display text-[1.6rem] leading-tight text-forest">
            {intro.name}
          </h3>
          <p className="shrink-0 font-display text-[1.6rem] leading-none text-ember">
            <span className="sr-only">{feesCopy.feeLabel}: </span>
            {intro.price || feesCopy.priceOnRequest}
          </p>
        </div>
        {intro.blurb && (
          <p className="mt-3 text-[1.02rem] leading-[1.7] text-muted">{intro.blurb}</p>
        )}
        <Facts type={intro} className="mt-5 border-t border-forest/10 pt-4" />
        <Button href="/book" variant="cta" className="mt-6">
          {feesCopy.introCta}
          <ArrowRight
            className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
            aria-hidden="true"
          />
        </Button>
      </article>
    </Reveal>
  );

  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={cn("relative scroll-mt-24 overflow-hidden py-20 sm:py-28", SURFACES[surface])}
    >
      <Container size="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <Reveal>
              <Eyebrow>{feesCopy.eyebrow}</Eyebrow>
              <h2 id={`${id}-heading`} className="font-display text-title text-forest">
                {feesCopy.heading}
              </h2>
              <p className="mt-5 max-w-[46ch] text-lg leading-[1.75] text-muted">{feesCopy.lede}</p>
              {showLocations && (
                <ul className="mt-5 max-w-[46ch] space-y-2 text-[1.02rem] leading-[1.7] text-muted">
                  {locationLinks.map((link) => (
                    <li key={link.href}>
                      <InlineLinkText link={{ ...link, before: `${link.prompt} `, after: "." }} />
                    </li>
                  ))}
                </ul>
              )}
              {site.openingHoursText.length > 0 && (
                <p className="mt-5 text-[1rem] text-muted">
                  <span className="font-semibold text-forest">{feesCopy.hoursLabel}:</span>{" "}
                  {site.openingHoursText.join("; ")}
                </p>
              )}
            </Reveal>

            {!besideList && introNote}
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-4">
            {besideList && introNote}
            {rest.length > 0 && !priced && (
              <p className="mb-4 text-[1rem] text-muted">{feesCopy.allOnRequest}</p>
            )}
            {rest.length > 0 && (
              <ul className="border-t border-forest/15">
                {rest.map((type, i) => (
                  <Reveal
                    as="li"
                    key={type.slug}
                    delay={i * 0.04}
                    className="border-b border-forest/15 py-6 sm:py-7"
                  >
                    <article>
                      <div className="flex flex-wrap items-baseline justify-between gap-x-6 gap-y-1">
                        <h3 className="font-display text-[1.5rem] leading-tight text-forest">
                          {type.name}
                        </h3>
                        {priced && (
                          <p className="text-[1rem] text-muted">
                            <span className="sr-only">{feesCopy.feeLabel}: </span>
                            <span className="font-semibold text-forest">
                              {type.price || feesCopy.priceOnRequest}
                            </span>
                          </p>
                        )}
                      </div>
                      {type.blurb && (
                        <p className="mt-2 max-w-[54ch] text-[1.02rem] leading-[1.7] text-muted">
                          {type.blurb}
                        </p>
                      )}
                      <Facts type={type} className="mt-3" />
                    </article>
                  </Reveal>
                ))}
              </ul>
            )}

            <Reveal className="mt-8 flex flex-col gap-5">
              <p className="max-w-[56ch] text-[1rem] leading-relaxed text-muted">
                {feesCopy.paymentNote}
              </p>
              {!intro && (
                <Button href="/book" variant="cta" className="self-start">
                  {feesCopy.cta}
                </Button>
              )}
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Length and formats, as one quiet line of facts. */
function Facts({ type, className }: { type: PublicSessionType; className?: string }) {
  return (
    <dl className={cn("flex flex-wrap items-center gap-x-5 gap-y-2 text-[0.98rem] text-forest", className)}>
      <div className="flex items-center gap-2">
        <dt className="sr-only">{feesCopy.durationLabel}</dt>
        <Clock className="size-[1.1rem] shrink-0 text-mint-deep" strokeWidth={1.7} aria-hidden="true" />
        <dd>{type.durationMin} minutes</dd>
      </div>
      <div className="flex items-center">
        <dt className="sr-only">{feesCopy.formatsLabel}</dt>
        <dd className="flex flex-wrap gap-x-5 gap-y-2">
          {type.modes.map((mode) => {
            const Icon = MODE_ICONS[mode];
            return (
              <span key={mode} className="inline-flex items-center gap-2">
                <Icon className="size-[1.1rem] shrink-0 text-mint-deep" strokeWidth={1.7} aria-hidden="true" />
                {MODE_LABELS[mode]}
              </span>
            );
          })}
        </dd>
      </div>
    </dl>
  );
}
