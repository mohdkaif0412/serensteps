import Link from "next/link";
import type { CSSProperties } from "react";
import { ArrowRight, House } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Button } from "@/components/ui/Button";
import { RevealText } from "@/components/ui/RevealText";
import { MissedPath } from "@/components/sections/MissedPath";
import { notFoundPage as copy } from "@/lib/content/not-found";
import { site } from "@/lib/site";

/* ------------------------------------------------------------------ */
/* The path that doesn't go anywhere: a few sure stepping stones, the   */
/* pen line wavering on, then thinning into dashes that just stop —     */
/* with a small question mark where the next stone should be.          */
/* Decorative. The stroke draws itself in CSS (.pen-draw), so it starts */
/* at first paint and is never the LCP element.                        */
/* ------------------------------------------------------------------ */
const STONES = [
  { cx: 58, cy: 262, rx: 30, ry: 13 },
  { cx: 150, cy: 214, rx: 27, ry: 12 },
  { cx: 232, cy: 176, rx: 25, ry: 11 },
  { cx: 304, cy: 146, rx: 22, ry: 10 },
];

function DeadEndPath() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 520 300"
      fill="none"
      className="h-auto w-full max-w-[34rem] text-forest"
    >
      {/* the sure part of the path */}
      <path
        d="M20 286C70 270 100 240 150 228s66-36 92-48 50-24 76-34"
        stroke="var(--color-ember)"
        strokeOpacity="0.6"
        strokeWidth="2.4"
        strokeLinecap="round"
        pathLength={1}
        className="pen-draw"
        style={{ "--pen-delay": "0.2s", "--pen-duration": "1.4s" } as CSSProperties}
      />
      {/* where it loses its way */}
      <path
        d="M318 146c34-12 40-44 76-46 30-2 30 26 54 20"
        stroke="var(--color-ember)"
        strokeOpacity="0.45"
        strokeWidth="2.4"
        strokeLinecap="round"
        strokeDasharray="2 10"
      />
      {STONES.map((stone, i) => (
        <ellipse
          key={i}
          {...stone}
          className="rise-in fill-linen stroke-forest/30"
          strokeWidth="1.4"
          style={{ animationDelay: `${0.25 + i * 0.18}s` } as CSSProperties}
        />
      ))}
      {/* the missing stone */}
      <ellipse
        cx="472"
        cy="112"
        rx="20"
        ry="9"
        stroke="currentColor"
        strokeOpacity="0.35"
        strokeWidth="1.4"
        strokeDasharray="3 5"
      />
      <text
        x="472"
        y="92"
        textAnchor="middle"
        fontSize="34"
        className="lost-bob fill-ember font-display"
      >
        ?
      </text>
      {/* a fern at the side of the path */}
      <g stroke="currentColor" strokeOpacity="0.3" strokeWidth="1.3" strokeLinecap="round">
        <path d="M402 296c-4-40 0-80 14-112" />
        <path d="M404 270c-14-2-24-10-28-22M405 246c12-4 20-14 22-26M407 224c-12-2-20-10-24-20M410 204c10-4 16-12 18-22" />
      </g>
    </svg>
  );
}

/**
 * The 404 page body. Server-rendered; everything above the fold animates in
 * CSS from first paint (never from opacity 0), per the LCP rule in AGENTS.md.
 */
export function NotFound() {
  return (
    <section className="relative isolate overflow-hidden">
      <div
        aria-hidden="true"
        className="light-drift pointer-events-none absolute -right-40 -top-20 -z-10 h-[34rem] w-[34rem] rounded-full bg-[radial-gradient(circle,var(--color-dawn)_0%,transparent_62%)]"
      />

      <Container className="pb-20 pt-10 sm:pb-28 sm:pt-16">
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="lg:order-2 lg:col-span-6">
            <div className="rise-in mx-auto max-w-md lg:max-w-none">
              <DeadEndPath />
            </div>
          </div>

          <div className="lg:order-1 lg:col-span-6">
            <p className="rise-in text-[1rem] font-semibold text-mint-deep">{copy.eyebrow}</p>

            <h1 className="mt-4 font-display text-display text-forest">
              <RevealText>{`${copy.title.lead} ${copy.title.emphasis}`}</RevealText>
            </h1>

            <p className="rise-in rise-delay-2 mt-6 max-w-[46ch] text-lede text-muted">
              {copy.intro}
            </p>

            <div className="rise-in rise-delay-2 mt-6 max-w-full">
              <MissedPath label={copy.missedLabel} />
            </div>

            <div className="rise-in rise-delay-3 mt-9 flex flex-wrap items-center gap-3">
              <Button href={copy.primary.href} variant="ember" size="lg">
                <House className="size-4" aria-hidden="true" />
                {copy.primary.label}
              </Button>
            </div>
          </div>
        </div>

        {/* Other ways back — a ruled list, not a row of identical cards. */}
        <nav aria-labelledby="nf-elsewhere" className="rise-in rise-delay-4 mt-16 sm:mt-20">
          <h2 id="nf-elsewhere" className="border-b border-forest/15 pb-4 font-display text-[1.35rem] text-forest">
            {copy.suggestionsTitle}
          </h2>
          <ul className="grid sm:grid-cols-2 sm:gap-x-12">
            {copy.suggestions.map((item) => (
              <li key={item.href} className="border-b border-forest/10">
                <Link href={item.href} className="group flex min-h-16 items-baseline justify-between gap-4 py-5">
                  <span>
                    <span className="link-underline font-display text-[1.3rem] text-forest">
                      {item.label}
                    </span>
                    <span className="mt-1 block text-[0.98rem] leading-relaxed text-muted">
                      {item.text}
                    </span>
                  </span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 shrink-0 self-center text-ember transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </li>
            ))}
          </ul>
        </nav>

        <p className="mt-10 max-w-2xl text-[0.98rem] leading-relaxed text-muted">
          <span className="font-semibold text-forest">{copy.support.lead}</span>{" "}
          {copy.support.text}{" "}
          <a
            href={`mailto:${site.email}`}
            className="font-semibold text-forest underline decoration-ember/45 decoration-[1.5px] underline-offset-[0.22em] hover:decoration-ember"
          >
            {site.email}
          </a>{" "}
          {copy.support.or}{" "}
          <a
            href={site.phone.tel}
            className="font-semibold text-forest underline decoration-ember/45 decoration-[1.5px] underline-offset-[0.22em] hover:decoration-ember"
          >
            {site.phone.display}
          </a>
          .
        </p>
      </Container>
    </section>
  );
}
