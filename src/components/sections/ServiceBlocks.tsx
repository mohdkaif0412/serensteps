import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { Photo } from "@/components/ui/Photo";
import { Button } from "@/components/ui/Button";
import { Stone } from "@/components/ui/Stone";
import { HandIcon, type HandIconName } from "@/components/ui/HandIcon";
import { Botanical } from "@/components/ui/Botanical";
import { RevealText, RiseIn } from "@/components/ui/RevealText";
import {
  serviceJourney,
  services,
  servicePath,
  type Service,
} from "@/lib/content/services";
import { homeHero } from "@/lib/content/home";
import type { SiteImage } from "@/lib/images";
import { bookingCta, site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The building blocks of a service detail page.
 *
 * Every page is composed from the same vocabulary, but each audience arranges
 * it differently — photo side and frame, how the concerns are set (paper
 * scraps, a ruled list, or chips on a forest band), and whether the work reads
 * as pinned notes or a typographic list. Those choices live in the `variants`
 * map in src/app/(site)/services/[slug]/page.tsx, not here.
 *
 * Copy is never written in this file: it all comes from
 * src/lib/content/services.ts (and the shared CTA from content/home.ts), which
 * is also what feeds the JSON-LD and the llms.txt documents.
 */

/* ── Hero ─────────────────────────────────────────────────────────── */

/**
 * The page opener: the heading off-centre, the audience photograph in one of
 * the sweeping "window" frames, and a pinned note of what the work covers
 * overlapping its corner.
 *
 * The entrance is CSS (`RevealText` / `.rise-in`), never Framer Motion — this
 * h1 is the LCP element, so it animates from the first paint rather than
 * waiting for hydration. The photograph is `priority` for the same reason.
 */
export function ServiceHero({
  service,
  answer,
  image = service.image,
  position,
  imageSide = "right",
}: {
  service: Service;
  /**
   * The direct 40–60-word answer set right under the h1 (from
   * service-guides.ts). The client's own intro follows below the hero.
   */
  answer: string;
  /** Override the registry photo (e.g. to avoid a weak image). */
  image?: SiteImage;
  position?: string;
  imageSide?: "left" | "right";
}) {
  const left = imageSide === "left";
  const glimpse = service.helps.flatMap((group) => group.items).slice(0, 4);

  return (
    <section className="relative overflow-hidden pb-20 pt-8 sm:pb-28 sm:pt-12">
      <div
        aria-hidden="true"
        className={cn(
          "light-drift pointer-events-none absolute -top-24 h-[32rem] w-[32rem] rounded-full bg-[radial-gradient(circle,var(--color-dawn)_0%,transparent_62%)]",
          left ? "-left-48" : "-right-48",
        )}
      />
      <Botanical
        name="fern"
        className={cn(
          "absolute bottom-6 hidden h-60 text-sage-deep/35 xl:block",
          left ? "right-6 rotate-12" : "left-0 -rotate-12",
        )}
      />
      <Container size="wide" className="relative">
        <Breadcrumbs
          trail={[
            { name: "Services", path: "/services" },
            { name: service.breadcrumb, path: servicePath(service.slug) },
          ]}
        />

        <div className="mt-8 grid items-center gap-12 lg:mt-10 lg:grid-cols-12 lg:gap-10">
          <div
            className={cn(
              "min-w-0 lg:col-span-6",
              left ? "lg:order-2 lg:col-start-7" : "lg:col-start-1",
            )}
          >
            <h1 className="font-display text-display text-forest">
              <RevealText>
                {service.heading.lead} {service.heading.accent}
              </RevealText>
            </h1>
            {/* The LCP element: settles in place, no delay or lift (.lede-in). */}
            <p className="lede-in mt-7 max-w-[54ch] text-lede text-muted">{answer}</p>
            <RiseIn delay={4} className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
              <Button href={bookingCta.href} variant="cta" size="lg">
                {homeHero.cta}
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
              <a
                href={`mailto:${site.email}`}
                className="link-underline inline-flex min-h-11 items-center font-semibold text-forest"
              >
                Or ask us a question first
              </a>
            </RiseIn>
            <RiseIn delay={4} as="div" className="mt-10">
              <ul className="flex flex-wrap gap-x-6 gap-y-3 text-[0.98rem] text-muted">
                {homeHero.trust.map((t) => (
                  <li key={t.label} className="flex items-center gap-2">
                    <HandIcon name={t.icon} className="size-5 text-mint-deep" />
                    {t.label}
                  </li>
                ))}
              </ul>
            </RiseIn>
          </div>

          <div
            className={cn(
              "relative min-w-0 lg:col-span-5",
              left ? "lg:order-1 lg:col-start-1" : "lg:col-start-8",
            )}
          >
            <div className="rise-in rise-delay-2">
              <Photo
                image={image}
                mask={left ? "window-left" : "window"}
                position={position}
                priority
                sizes="(max-width: 1024px) 92vw, 40vw"
                className="aspect-[4/3] w-full shadow-lift sm:aspect-[5/4] lg:aspect-[4/5]"
              />
            </div>
            {/* What the work covers, pinned over the photograph's corner. */}
            <div
              className={cn(
                "rise-in rise-delay-4 paper-note relative z-10 mx-4 -mt-8 rounded-[0.35rem] px-6 pb-6 pt-8 sm:mx-10 sm:max-w-sm lg:absolute lg:-bottom-12 lg:mx-0 lg:w-[min(20rem,80%)]",
                left ? "lg:-right-10 lg:rotate-[1.4deg]" : "lg:-left-14 lg:-rotate-[1.4deg]",
              )}
            >
              <p className="font-display text-lg text-forest">What we work on</p>
              <ul className="mt-3 space-y-1.5">
                {glimpse.map((item) => (
                  <li key={item} className="flex items-start gap-2.5 text-[1rem] text-muted">
                    <HandIcon name="check" className="mt-0.5 size-5 text-ember" />
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/**
 * A band's vertical padding. Two bands on the same surface, each with its full
 * padding, stack into an empty screen of paper between them rather than one
 * section break, so a band that `continues` the surface above it takes only a
 * short top padding. The page decides, since only it knows the order.
 */
function bandPadding(continues: boolean) {
  return continues ? "pb-20 pt-4 sm:pb-28 sm:pt-8" : "py-20 sm:py-28";
}

/* ── What you might be carrying ───────────────────────────────────── */

export type ConcernsStyle = "scraps" | "list" | "forest";

/**
 * The concerns, three ways:
 *  - `scraps` — torn paper slips laid on a linen table (children & teens)
 *  - `list`   — a ruled, two-column list with pen ticks (adults)
 *  - `forest` — chips on a deep band, one held moment for a long list (couples)
 */
export function ConcernsBand({
  concerns,
  style,
  heading,
  lede,
  label,
  continues = false,
}: {
  concerns: string[];
  style: ConcernsStyle;
  heading: string;
  lede: string;
  label?: string;
  /** Follows a band on the same surface: see `bandPadding`. */
  continues?: boolean;
}) {
  const onForest = style === "forest";

  return (
    <section
      className={cn(
        "relative overflow-hidden",
        bandPadding(continues),
        onForest ? "on-forest bg-forest text-paper" : style === "scraps" ? "bg-linen" : "bg-paper",
      )}
    >
      {onForest && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-40 -top-40 size-[34rem] rounded-full bg-[radial-gradient(circle,rgb(242_194_123/0.18)_0%,transparent_62%)]"
        />
      )}
      <Container size="wide" className="relative">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* Five columns, not four: at four, a question-shaped heading like
              "What brings couples and families to counselling?" broke into
              four lines with one word stranded on its own. */}
          <Reveal className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              {label && <Eyebrow tone={onForest ? "light" : "dark"}>{label}</Eyebrow>}
              <h2 className={cn("font-display text-title", onForest ? "text-paper" : "text-forest")}>
                {heading}
              </h2>
              <p
                className={cn(
                  "mt-5 max-w-[44ch] text-lg leading-[1.75]",
                  onForest ? "text-mint-pale" : "text-muted",
                )}
              >
                {lede}
              </p>
            </div>
          </Reveal>

          <div className="lg:col-span-7 lg:col-start-6">
            {style === "scraps" && <Scraps concerns={concerns} />}
            {style === "list" && <RuledList concerns={concerns} />}
            {style === "forest" && <ForestChips concerns={concerns} />}
          </div>
        </div>
      </Container>
    </section>
  );
}

const SCRAP_TILT = ["-rotate-[1.6deg]", "rotate-[1deg]", "-rotate-[0.6deg]", "rotate-[1.8deg]", "rotate-[0.4deg]", "-rotate-[1.2deg]"];

function Scraps({ concerns }: { concerns: string[] }) {
  return (
    <Reveal motion="unfold" as="div">
      <ul className="flex flex-wrap gap-x-3 gap-y-4 lg:pt-4">
        {concerns.map((concern, i) => (
          <li
            key={concern}
            className={cn(
              "rounded-[0.2rem] bg-cream px-4 py-3 text-[1.05rem] leading-snug text-forest shadow-paper",
              SCRAP_TILT[i % SCRAP_TILT.length],
              // A few slips are a touch larger, so the table doesn't look stamped out.
              i % 4 === 0 && "font-display text-[1.25rem]",
            )}
          >
            {concern}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

function RuledList({ concerns }: { concerns: string[] }) {
  return (
    <ul className="grid gap-x-10 sm:grid-cols-2">
      {concerns.map((concern, i) => (
        <Reveal
          as="li"
          key={concern}
          delay={(i % 2) * 0.05}
          className="flex items-start gap-3 border-b border-forest/10 py-4 text-[1.05rem] leading-[1.6] text-forest"
        >
          <HandIcon name="check" className="mt-0.5 size-5 text-ember" />
          {concern}
        </Reveal>
      ))}
    </ul>
  );
}

function ForestChips({ concerns }: { concerns: string[] }) {
  return (
    <Reveal motion="fade" as="div">
      <ul className="flex flex-wrap gap-2.5 lg:pt-4">
        {concerns.map((concern) => (
          <li
            key={concern}
            className="rounded-full border border-mint/30 bg-paper/[0.06] px-4 py-2.5 text-[1.02rem] leading-snug text-mint-pale"
          >
            {concern}
          </li>
        ))}
      </ul>
    </Reveal>
  );
}

/* ── How we help ──────────────────────────────────────────────────── */

const ITEM_ICONS: HandIconName[] = ["leaf", "sun", "chat", "cup", "path"];

/**
 * The work itself.
 *
 * Children & Teens carries three named clusters of sub-services, so each
 * becomes a pinned note, laid out loosely across the band. The other two
 * audiences carry a single flat list, which is set as large type, one line per
 * kind of work — the heading already says what the list is.
 */
export function HelpsBand({
  service,
  heading,
  lede,
  label,
  surface = "paper",
  continues = false,
}: {
  service: Service;
  heading: string;
  lede: string;
  label?: string;
  surface?: "paper" | "linen";
  /** Follows a band on the same surface: see `bandPadding`. */
  continues?: boolean;
}) {
  const grouped = service.helps.length > 1;
  const bg = surface === "linen" ? "bg-linen" : "bg-paper";

  if (grouped) {
    return (
      <section className={cn("relative overflow-hidden", bandPadding(continues), bg)}>
        <Botanical
          name="sprig"
          className="absolute -right-6 top-16 hidden w-52 rotate-12 text-sage-deep/45 lg:block"
        />
        <Container size="wide" className="relative">
          <Reveal className="max-w-2xl">
            {label && <Eyebrow>{label}</Eyebrow>}
            <h2 className="font-display text-title text-forest">{heading}</h2>
            <p className="mt-5 max-w-[56ch] text-lg leading-[1.75] text-muted">{lede}</p>
          </Reveal>

          <ul className="mt-14 grid gap-12 lg:mt-16 lg:grid-cols-12 lg:gap-x-10 lg:gap-y-0">
            {service.helps.map((group, i) => (
              <Reveal
                as="li"
                key={group.title}
                motion="unfold"
                delay={i * 0.06}
                className={cn(
                  i === 0 && "lg:col-span-5",
                  i === 1 && "lg:col-span-5 lg:col-start-8 lg:mt-20",
                  i === 2 && "lg:col-span-5 lg:col-start-3 lg:-mt-10",
                )}
              >
                <article
                  className={cn(
                    "paper-note rounded-[0.35rem] px-7 pb-8 pt-9 sm:px-9",
                    ["-rotate-[1deg]", "rotate-[1.2deg]", "-rotate-[0.5deg]"][i % 3],
                  )}
                >
                  <div className="flex items-center gap-4">
                    <Stone shape={i} tone={i === 0 ? "ember" : "paper"} className="size-12">
                      {String(i + 1).padStart(2, "0")}
                    </Stone>
                    <h3 className="font-display text-[1.6rem] leading-tight text-forest">
                      {group.title}
                    </h3>
                  </div>
                  <ul className="mt-6 space-y-2.5 border-t border-forest/10 pt-5">
                    {group.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-[1.05rem] text-muted">
                        <HandIcon name="check" className="mt-0.5 size-5 text-mint-deep" />
                        {item}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            ))}
          </ul>
        </Container>
      </section>
    );
  }

  const { items, notes } = service.helps[0];
  return (
    <section className={cn("relative overflow-hidden", bandPadding(continues), bg)}>
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-5">
            {label && <Eyebrow>{label}</Eyebrow>}
            <h2 className="font-display text-title text-forest">{heading}</h2>
            <p className="mt-5 max-w-[46ch] text-lg leading-[1.75] text-muted">{lede}</p>
          </Reveal>
          <ul className="border-t border-forest/15 lg:col-span-6 lg:col-start-7 lg:mt-2">
            {items.map((item, i) => (
              <Reveal
                as="li"
                key={item}
                delay={i * 0.04}
                className={cn(
                  "flex gap-5 border-b border-forest/15 py-5 sm:py-6",
                  notes?.[item] ? "items-start" : "items-center",
                  i % 2 === 1 && "sm:pl-10",
                )}
              >
                <HandIcon
                  name={ITEM_ICONS[i % ITEM_ICONS.length]}
                  className={cn("size-7 shrink-0 text-ember", notes?.[item] && "mt-1")}
                />
                <div className="min-w-0">
                  <h3 className="font-display text-[clamp(1.45rem,2.4vw,2rem)] leading-tight tracking-[-0.015em] text-forest">
                    {item}
                  </h3>
                  {notes?.[item] && (
                    <p className="mt-1.5 max-w-[48ch] text-[1.02rem] leading-[1.65] text-muted">
                      {notes[item]}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}

/* ── The journey ──────────────────────────────────────────────────── */

/**
 * How a course of work unfolds, as five stepping stones climbing gently up
 * and to the right — towards the light, which is where the last stone is lit.
 * On a phone the same stones run down a dotted path. Static drawing; the text
 * arrives with ordinary reveals.
 */
export function JourneySection({
  label = "How the work unfolds",
  title = "What happens after I reach out?",
}: {
  label?: string;
  title?: string;
}) {
  const last = serviceJourney.length - 1;
  return (
    <section className="relative overflow-hidden bg-linen py-20 sm:py-28">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-32 -top-32 size-[30rem] rounded-full bg-[radial-gradient(circle,rgb(242_194_123/0.35)_0%,transparent_62%)]"
      />
      <Container size="wide" className="relative">
        <Reveal className="max-w-2xl">
          <Eyebrow>{label}</Eyebrow>
          <h2 className="font-display text-title text-forest">{title}</h2>
        </Reveal>

        <ol className="relative mt-14 grid gap-0 lg:mt-12 lg:grid-cols-5 lg:gap-6">
          {serviceJourney.map((step, i) => (
            <li
              key={step.title}
              className="relative grid grid-cols-[3.5rem_1fr] gap-x-5 pb-10 last:pb-0 lg:block lg:pb-0"
              // The stair: each stone sits a step higher than the one before.
              style={{ ["--rise" as string]: `${(last - i) * 3.25}rem` }}
            >
              <div className="relative lg:mt-[var(--rise)]">
                <Stone tone={i === last ? "ember" : "paper"} shape={i} className="size-14">
                  {String(i + 1).padStart(2, "0")}
                </Stone>
                {i < last && (
                  <>
                    {/* phone: a dotted line down to the next stone */}
                    <span
                      aria-hidden="true"
                      className="absolute left-7 top-16 h-[calc(100%-1.5rem)] border-l-2 border-dotted border-sage-deep/70 lg:hidden"
                    />
                    {/* desktop: a rising dashed stroke to the next stone */}
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 100 40"
                      preserveAspectRatio="none"
                      className="absolute left-[3.75rem] top-[-1.5rem] hidden h-[3.25rem] w-[calc(100%-2.5rem)] overflow-visible lg:block"
                    >
                      <path
                        d="M0 40C30 40 52 4 100 2"
                        fill="none"
                        stroke="var(--color-sage-deep)"
                        strokeWidth="1.6"
                        strokeDasharray="2 7"
                        strokeLinecap="round"
                        vectorEffect="non-scaling-stroke"
                      />
                    </svg>
                  </>
                )}
              </div>
              <Reveal delay={i * 0.05} className="lg:mt-5">
                <h3 className="pt-3 font-display text-[1.45rem] leading-tight text-forest lg:pt-0">
                  {step.title}
                </h3>
                <p className="mt-2 text-[1rem] leading-[1.7] text-muted">{step.text}</p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

/* ── Closing reassurance ──────────────────────────────────────────── */

/** The practice's closing note, set large and upright, off-centre. */
export function ClosingQuote({ text }: { text: string }) {
  return (
    <section className="relative overflow-hidden bg-paper py-20 sm:py-28">
      <Botanical
        name="sprig"
        className="absolute -left-8 bottom-10 hidden w-48 -rotate-12 text-sage-deep/45 lg:block"
      />
      <Container size="wide">
        <Reveal className="relative lg:ml-[16%] lg:max-w-[52rem]">
          <span
            aria-hidden="true"
            className="pointer-events-none absolute -left-1 -top-16 select-none font-display text-[7.5rem] leading-none text-ember/70 sm:-left-14"
          >
            &ldquo;
          </span>
          <figure>
            <blockquote className="relative font-display text-[clamp(1.45rem,2.6vw,2.1rem)] leading-[1.45] tracking-[-0.01em] text-forest">
              {text}
            </blockquote>
            <figcaption className="mt-7 flex items-center gap-4 text-[1rem]">
              <span aria-hidden="true" className="h-px w-12 bg-ember" />
              <span className="font-semibold text-forest">{site.name}</span>
            </figcaption>
          </figure>
        </Reveal>
      </Container>
    </section>
  );
}

/* ── Where to go next ─────────────────────────────────────────────── */

/**
 * The other ways in. Every service page links to its siblings, so no page is a
 * dead end for a reader or a crawler. Clinical pages point on to the FAQ rather
 * than to astrology & tarot — the reflective offering is non-clinical and is
 * reached from /services, not suggested as the next step after counselling.
 */
export function RelatedServices({
  currentSlug,
  heading = "Looking for something else?",
}: {
  currentSlug?: string;
  heading?: string;
}) {
  const siblings = services.filter((service) => service.slug !== currentSlug);
  const onReflectivePage = currentSlug === "astrology-tarot";

  const rows = [
    ...siblings.map((service) => ({
      href: servicePath(service.slug),
      title: service.breadcrumb,
      blurb: service.helps.flatMap((group) => group.items).slice(0, 3).join(" · "),
    })),
    ...(onReflectivePage
      ? []
      : [{ href: "/faq", title: "Common questions", blurb: "Fees, privacy, first sessions" }]),
  ];

  return (
    <section className="relative bg-paper py-20 sm:py-28">
      <Container size="wide">
        <div className="grid gap-10 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <h2 className="font-display text-title text-forest">{heading}</h2>
          </Reveal>
          <ul className="border-t border-forest/15 lg:col-span-7 lg:col-start-6">
            {rows.map((row, i) => (
              <Reveal as="li" key={row.href} delay={i * 0.04} className="border-b border-forest/15">
                <Link
                  href={row.href}
                  className="group flex min-h-11 items-center gap-5 py-5 sm:py-6"
                >
                  <span className="min-w-0 flex-1">
                    <span className="block font-display text-[clamp(1.35rem,2.2vw,1.8rem)] leading-tight text-forest">
                      <span className="link-underline">{row.title}</span>
                    </span>
                    <span className="mt-1 block text-[0.98rem] text-muted">{row.blurb}</span>
                  </span>
                  <ArrowRight
                    className="size-5 shrink-0 text-ember transition-transform duration-300 group-hover:translate-x-1"
                    aria-hidden="true"
                  />
                </Link>
              </Reveal>
            ))}
          </ul>
        </div>
      </Container>
    </section>
  );
}
