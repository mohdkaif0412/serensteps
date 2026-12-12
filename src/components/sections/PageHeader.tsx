import type { ReactNode } from "react";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Crumb } from "@/lib/structured-data";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { RevealText } from "@/components/ui/RevealText";
import { Botanical } from "@/components/ui/Botanical";
import { homeHero } from "@/lib/content/home";
import { bookingCta } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Editorial page opener: left-aligned by default, confident display scale,
 * a low sunlight wash from the top-right corner and a fern drawn in the
 * margin. Ends on a hand-ruled hairline so the page body starts on paper.
 *
 * The entrance is CSS, not Framer Motion — this h1 is the LCP element on every
 * inner page, so it animates from the first paint rather than waiting for
 * hydration. The words rise in a staggered wave; the eyebrow settles with them
 * and the intro (usually the LCP element) fades in place without a delay.
 * See components/ui/RevealText.tsx.
 */
export function PageHeader({
  eyebrow,
  title,
  intro,
  align = "left",
  trail,
  introCall = false,
}: {
  /**
   * The page's own breadcrumb trail (Home is added). Renders the visible
   * breadcrumb and its BreadcrumbList markup together — see Breadcrumbs.
   */
  trail?: Crumb[];
  eyebrow?: string;
  /** Heading text. `<em>` renders upright (see the emphasis budget in globals.css). */
  title: ReactNode;
  intro?: ReactNode;
  align?: "center" | "left";
  /**
   * A quiet "Book a free 15-min intro call →" text link under the intro, for
   * content pages (topic guides, location pages) whose opener would otherwise
   * have no way in above the fold. A link, not a filled button: these pages
   * are read first and booked from second.
   */
  introCall?: boolean;
}) {
  const centered = align === "center";
  return (
    <section className="relative overflow-hidden pb-6 pt-8 sm:pb-10 sm:pt-14">
      <div
        aria-hidden="true"
        className="light-drift pointer-events-none absolute -right-48 -top-24 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,var(--color-dawn)_0%,transparent_60%)]"
      />
      <Botanical
        name="fern"
        className="absolute -right-4 top-10 hidden h-64 w-auto rotate-12 text-sage-deep/30 md:block lg:right-[6%]"
      />
      <Container>
        {trail && (
          <Breadcrumbs
            trail={trail}
            className={cn("mb-6", centered && "flex justify-center")}
          />
        )}
        <div className={cn("max-w-3xl", centered && "mx-auto text-center")}>
          {/* The eyebrow is a visible label above the h1, not part of it: the
              h1 alone names the page ("Anxiety counselling in…"), so search
              engines and screen readers don't read "Counselling guide:" in
              front of every title. Titles carry the searchable words
              themselves — see each page's content module. */}
          {eyebrow && (
            <Eyebrow className={cn("rise-in flex w-fit", centered && "mx-auto justify-center")}>
              {eyebrow}
            </Eyebrow>
          )}
          <h1 className="font-display text-display text-forest">
            <RevealText>{title}</RevealText>
          </h1>
          {/* Usually the page's LCP element, so it settles in place from the
              first frame: no delay, no lift (.lede-in in globals.css). */}
          {intro && (
            <p
              className={cn(
                "lede-in mt-6 max-w-[58ch] text-lede text-muted",
                centered && "mx-auto",
              )}
            >
              {intro}
            </p>
          )}
          {introCall && (
            <div className={cn("rise-in rise-delay-2 mt-5", centered && "flex justify-center")}>
              <Link
                href={bookingCta.href}
                className="group inline-flex min-h-11 items-center gap-2 text-[1.05rem] font-semibold text-ember"
              >
                <span className="link-underline">{homeHero.cta}</span>
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Link>
            </div>
          )}
        </div>
        <svg
          aria-hidden="true"
          viewBox="0 0 1200 12"
          preserveAspectRatio="none"
          className="mt-10 h-3 w-full text-sage-deep/35 sm:mt-14"
        >
          <path
            d="M2 7c120-3 260 2 400-1s300-4 420 0 260 2 376-2"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.4"
            strokeLinecap="round"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </Container>
    </section>
  );
}
