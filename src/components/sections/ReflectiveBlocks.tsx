import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { TarotIllustration } from "@/components/ui/TarotIllustration";
import {
  reflectiveTerms,
  whatWeBelieve,
  REFLECTIVE_PATH,
  type AstrologyService,
  type TarotService,
} from "@/lib/content/services";
import { bookingCta, site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The astrology & tarot vocabulary, shared by the /services index (the band at
 * the foot of the clinical services) and the /services/astrology-tarot page.
 *
 * It has its own palette on purpose — `ink` and `brass`, used nowhere else —
 * so the reflective offering can never be mistaken for one of the clinical
 * services. Contrast: brass on ink 5.8:1, brass-deep on paper 5.3:1, paper on
 * ink 12.8:1. Ink bands carry `on-forest`, which flips the global focus ring to
 * mint (≈5.9:1 against ink).
 *
 * The framing is the offering here, so the disclaimer is a designed feature of
 * the page rather than fine print: always open, always above the readings it
 * qualifies, and repeated before the reader books.
 */

/* ── Small marks ──────────────────────────────────────────────────── */

/** A four-point star — the reflective pages' bullet. Decorative. */
export function Spark({ className }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 16 16"
      aria-hidden="true"
      className={cn("size-3.5 shrink-0", className)}
      fill="currentColor"
    >
      <path d="M8 0.8C8.5 5 11 7.5 15.2 8 11 8.5 8.5 11 8 15.2 7.5 11 5 8.5 0.8 8 5 7.5 7.5 5 8 0.8Z" />
    </svg>
  );
}

/** A label set in brass — sentence case, never letter-spaced capitals. */
export function BrassLabel({
  children,
  tone = "ink",
  className,
  as: Tag = "p",
}: {
  children: ReactNode;
  /** `ink` = sitting on an ink surface (brass), `paper` = on light (brass-deep). */
  tone?: "ink" | "paper";
  className?: string;
  as?: "p" | "span" | "h3";
}) {
  return (
    <Tag
      className={cn(
        "flex items-center gap-2 text-[0.95rem] font-semibold",
        tone === "ink" ? "text-brass" : "text-brass-deep",
        className,
      )}
    >
      <Spark className="size-3" />
      {children}
    </Tag>
  );
}

/** The reflective pages' call to action: ink type on a brass fill (5.8:1). */
export function BrassButton({
  href,
  children,
  className,
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={cn(
        "group inline-flex min-h-12 items-center justify-center gap-2 rounded-full bg-brass px-6 py-3 font-semibold text-ink shadow-soft transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:brightness-[1.06] hover:shadow-lift active:translate-y-0 active:scale-[0.985]",
        className,
      )}
    >
      {children}
      <ArrowRight
        className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
        aria-hidden="true"
      />
    </Link>
  );
}

/** A deckled top edge, so an ink band is laid onto the paper, not ruled. */
export function InkEdge({ flip = false, className }: { flip?: boolean; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 40"
      preserveAspectRatio="none"
      className={cn("block h-6 w-full text-ink sm:h-10", flip && "rotate-180", className)}
    >
      <path
        d="M0 40V22C120 14 210 26 330 20S560 6 700 14 930 28 1060 18 1300 8 1440 16V40Z"
        fill="currentColor"
      />
    </svg>
  );
}

/* ── The terms ────────────────────────────────────────────────────── */

export function TermsCallout({
  className,
  /** Unique per instance — the astrology page shows the callout twice. */
  headingId = "reflective-terms-heading",
  /** Distinct per instance too, so one page never repeats the same h2. */
  heading = "Please read this first",
}: {
  className?: string;
  headingId?: string;
  heading?: string;
}) {
  return (
    <aside
      aria-labelledby={headingId}
      className={cn(
        "overflow-hidden rounded-[0.5rem] border border-brass-deep/40 bg-cream shadow-paper",
        className,
      )}
    >
      {/* An ink header makes this read as a notice, not just another card. */}
      <div className="on-forest flex items-start gap-3 bg-ink px-6 py-5 sm:px-7">
        <Spark className="mt-1.5 size-4 text-brass" />
        <div>
          <p className="text-[0.95rem] font-semibold text-brass">Important</p>
          <h2 id={headingId} className="mt-0.5 font-display text-xl leading-snug text-paper sm:text-2xl">
            {heading}
          </h2>
        </div>
      </div>

      <ul className="space-y-4 p-6 sm:p-7">
        {reflectiveTerms.map((term, i) => (
          <li key={term.slice(0, 32)} className="flex items-start gap-3">
            <Spark className="mt-[0.4em] text-brass-deep" />
            <span
              className={cn(
                "leading-[1.7] text-ink",
                // The first term is the substantive one; the rest are its spirit.
                i === 0 && "font-semibold",
              )}
            >
              {term}
            </span>
          </li>
        ))}
      </ul>
    </aside>
  );
}

/* ── /services: the separate, non-clinical band ───────────────────── */

/**
 * The reflective offering on the services index — deliberately its own ink
 * band below the clinical work, labelled as non-clinical before anything else,
 * with the plain-language notice set where it can't be skipped.
 */
export function ReflectiveBand({
  id,
  label,
  heading,
  notice,
  astrology,
  tarot,
}: {
  id?: string;
  label: string;
  heading: string;
  notice: string;
  astrology: { slug: string; title: string }[];
  tarot: { slug: string; title: string }[];
}) {
  return (
    <section id={id} aria-labelledby={id ? `${id}-heading` : undefined} className="relative scroll-mt-24 pt-4 sm:pt-8">
      <InkEdge />
      <div className="on-forest relative overflow-hidden bg-ink pb-20 pt-10 sm:pb-28 sm:pt-14">
        <Container size="wide">
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            <div className="lg:col-span-7">
              <Reveal>
                <BrassLabel>{label}</BrassLabel>
                <h2
                  id={id ? `${id}-heading` : undefined}
                  className="mt-4 max-w-[18ch] font-display text-title text-paper"
                >
                  {heading}
                </h2>
              </Reveal>

              <Reveal delay={0.06}>
                <p className="mt-8 max-w-[58ch] border-l-2 border-brass pl-5 text-lg leading-[1.75] text-paper/90">
                  {notice}
                </p>
              </Reveal>

              <Reveal delay={0.1} className="mt-12 grid gap-10 sm:grid-cols-2">
                <ReadingList title="Astrology readings" items={astrology} />
                <ReadingList title="Tarot guidance sessions" items={tarot} />
              </Reveal>

              <Reveal delay={0.12} className="mt-12">
                <BrassButton href={REFLECTIVE_PATH}>Explore astrology &amp; tarot</BrassButton>
              </Reveal>
            </div>

            <Reveal motion="fade" className="mx-auto w-full max-w-[15rem] sm:max-w-sm lg:col-span-5 lg:mx-0 lg:max-w-none lg:pt-8">
              <TarotIllustration className="h-auto w-full" />
            </Reveal>
          </div>
        </Container>
      </div>
      <InkEdge flip />
    </section>
  );
}

function ReadingList({
  title,
  items,
}: {
  title: string;
  items: { slug: string; title: string }[];
}) {
  return (
    <div>
      <h3 className="font-display text-xl text-paper">{title}</h3>
      <ul className="mt-3 border-t border-brass/30">
        {items.map((item) => (
          <li key={item.slug} className="border-b border-brass/20">
            <Link
              href={`${REFLECTIVE_PATH}#${item.slug}`}
              className="group flex min-h-12 items-center justify-between gap-4 py-2 text-paper/90 transition-colors duration-300 hover:text-brass"
            >
              <span className="underline decoration-brass/0 underline-offset-4 transition-colors duration-300 group-hover:decoration-brass">
                {item.title}
              </span>
              <ArrowRight
                className="size-4 shrink-0 text-brass transition-transform duration-300 group-hover:translate-x-0.5"
                aria-hidden="true"
              />
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

/* ── One astrology reading ────────────────────────────────────────── */

/**
 * A reading, set as an editorial spread rather than a card: a brass numeral
 * and the title on one side; what it explores and how psychology comes into it
 * on the other; and what you leave with on a small ink plate — the part a
 * reader is actually scanning for.
 */
export function AstrologyBlock({
  service,
  index,
}: {
  service: AstrologyService;
  index: number;
}) {
  const reversed = index % 2 === 1;
  return (
    <article id={service.slug} className="scroll-mt-28">
      <div className="grid gap-8 lg:grid-cols-12 lg:gap-10">
        <Reveal
          motion={reversed ? "fade" : "settle"}
          className={cn("lg:col-span-4", reversed && "lg:order-2 lg:col-start-9")}
        >
          <p aria-hidden="true" className="font-display text-[3.5rem] leading-none text-brass-deep [font-variation-settings:'SOFT'_100]">
            {String(index + 1).padStart(2, "0")}
          </p>
          <h3 className="mt-3 font-display text-[clamp(1.7rem,2.8vw,2.3rem)] leading-[1.1] text-ink">
            {service.title}
          </h3>
          <div className="mt-6 rounded-[0.4rem] bg-ink p-5 sm:p-6">
            <BrassLabel as="p">You leave with</BrassLabel>
            <p className="mt-2 text-[1.05rem] leading-[1.65] text-paper">{service.outcome}</p>
          </div>
        </Reveal>

        <Reveal
          delay={0.06}
          className={cn(
            "grid gap-8 sm:grid-cols-2 lg:col-span-8",
            reversed ? "lg:order-1 lg:col-start-1" : "lg:col-start-5",
          )}
        >
          <div>
            <BrassLabel tone="paper">What it explores</BrassLabel>
            <ul className="mt-4 space-y-3">
              {service.explores.map((item) => (
                <li key={item} className="flex items-start gap-3 leading-[1.65] text-ink/85">
                  <span aria-hidden="true" className="mt-[0.72em] h-px w-4 shrink-0 bg-brass-deep" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <BrassLabel tone="paper">Psychology collaboration</BrassLabel>
            <p className="mt-4 leading-[1.75] text-ink/85">{service.collaboration}</p>
          </div>
        </Reveal>
      </div>
    </article>
  );
}

/* ── One tarot session ────────────────────────────────────────────── */

const NUMERALS = ["I", "II", "III", "IV", "V", "VI", "VII", "VIII", "IX", "X"];

/**
 * A tarot session set as a card — literally: a double brass border, a roman
 * numeral at the head, laid down slightly askew. For the ink band.
 */
export function TarotCard({
  service,
  index,
}: {
  service: TarotService;
  index: number;
}) {
  const tilt = ["-rotate-[1.4deg]", "rotate-[1deg]", "-rotate-[0.6deg]", "rotate-[1.6deg]", "-rotate-[1deg]"][
    index % 5
  ];
  return (
    <Reveal as="article" id={service.slug} motion="unfold" delay={index * 0.05} className="h-full scroll-mt-28">
      <div
        className={cn(
          "h-full rounded-[1.1rem] border border-brass/60 bg-ink p-2 shadow-float transition-transform duration-500 ease-soft hover:rotate-0",
          tilt,
        )}
      >
        <div className="flex h-full flex-col rounded-[0.75rem] border border-brass/25 px-6 pb-7 pt-6">
          <p aria-hidden="true" className="flex items-center justify-center gap-3 font-display text-lg text-brass">
            <span className="h-px w-6 bg-brass/50" />
            {NUMERALS[index] ?? index + 1}
            <span className="h-px w-6 bg-brass/50" />
          </p>
          <h3 className="mt-4 text-center font-display text-[1.45rem] leading-tight text-paper">
            {service.title}
          </h3>
          <div className="mt-6">
            <p className="text-[0.9rem] font-semibold text-brass">Focus</p>
            <p className="mt-1.5 leading-[1.65] text-paper/90">{service.focus}</p>
          </div>
          <div className="mt-5 border-t border-brass/25 pt-5">
            <p className="text-[0.9rem] font-semibold text-brass">Psychological integration</p>
            <p className="mt-1.5 leading-[1.65] text-paper/80">{service.integration}</p>
          </div>
        </div>
      </div>
    </Reveal>
  );
}

/* ── The closing belief ───────────────────────────────────────────── */

export function WhatWeBelieveBand() {
  return (
    <section className="relative">
      <InkEdge />
      <div className="on-forest relative overflow-hidden bg-ink pb-16 pt-10 sm:pb-24 sm:pt-14">
        <TarotStars />
        <Container size="prose" className="relative">
          <Reveal>
            <BrassLabel>{whatWeBelieve.eyebrow}</BrassLabel>
            <p className="mt-5 font-display text-[clamp(1.35rem,2.6vw,1.85rem)] leading-[1.5] text-paper">
              {whatWeBelieve.body}
            </p>
            <div className="mt-9 flex flex-col items-start gap-4 sm:flex-row sm:items-center sm:gap-7">
              <BrassButton href={bookingCta.href}>Book a session</BrassButton>
              <a
                href={`mailto:${site.email}`}
                className="inline-flex min-h-11 items-center text-[1rem] font-medium text-paper underline decoration-brass/60 underline-offset-[6px] transition-colors hover:decoration-brass"
              >
                Or ask us a question first
              </a>
            </div>
          </Reveal>
        </Container>
      </div>
      <InkEdge flip />
    </section>
  );
}

/** A scatter of faint stars for the corners of an ink band. Decorative. */
export function TarotStars({ className }: { className?: string }) {
  const stars: [number, number, number][] = [
    [2.5, 14, 8],
    [96, 9, 6],
    [3, 62, 6],
    [95.5, 48, 10],
    [94, 88, 6],
    [1.5, 92, 7],
  ];
  return (
    <div aria-hidden="true" className={cn("pointer-events-none absolute inset-0 hidden xl:block", className)}>
      {stars.map(([x, y, s]) => (
        <span
          key={`${x}-${y}`}
          className="absolute text-brass/40"
          style={{ left: `${x}%`, top: `${y}%`, width: s * 2, height: s * 2 }}
        >
          <Spark className="size-full" />
        </span>
      ))}
    </div>
  );
}
