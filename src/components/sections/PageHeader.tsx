import type { ReactNode } from "react";
import { Container } from "@/components/ui/Container";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import type { Crumb } from "@/lib/structured-data";
import { HeadingKicker } from "@/components/ui/Eyebrow";
import { RevealText, RiseIn } from "@/components/ui/RevealText";
import { Botanical } from "@/components/ui/Botanical";
import { cn } from "@/lib/utils";

/**
 * Editorial page opener: left-aligned by default, confident display scale,
 * a low sunlight wash from the top-right corner and a fern drawn in the
 * margin. Ends on a hand-ruled hairline so the page body starts on paper.
 *
 * The entrance is CSS, not Framer Motion — this h1 is the LCP element on every
 * inner page, so it animates from the first paint rather than waiting for
 * hydration. The words rise in a staggered wave; the eyebrow and intro follow.
 * See components/ui/RevealText.tsx.
 */
export function PageHeader({
  eyebrow,
  title,
  intro,
  align = "left",
  trail,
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
          {/* The eyebrow is the h1's kicker, not a separate paragraph: the
              display titles are deliberately poetic ("A gentle place to heal
              and grow"), so the kicker is what tells search engines and
              screen readers what the page actually is. */}
          <h1 className="font-display text-display text-forest">
            {eyebrow && (
              <HeadingKicker className={cn("rise-in", centered && "mx-auto justify-center")}>
                {eyebrow}
              </HeadingKicker>
            )}
            <RevealText>{title}</RevealText>
          </h1>
          {intro && (
            <RiseIn
              as="p"
              delay={3}
              className={cn(
                "mt-6 max-w-[58ch] text-lede text-muted",
                centered && "mx-auto",
              )}
            >
              {intro}
            </RiseIn>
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
