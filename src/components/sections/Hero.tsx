import type { CSSProperties } from "react";
import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Parallax } from "@/components/ui/Parallax";
import { HandUnderline } from "@/components/ui/HandUnderline";
import { HandIcon } from "@/components/ui/HandIcon";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { RevealText, RiseIn } from "@/components/ui/RevealText";
import { img } from "@/lib/images";
import { homeHero, homeSeo } from "@/lib/content/home";
import { bookingCta, site } from "@/lib/site";


/** The path, in the hero's 1440×900 space: from the lower left, past the copy,
 *  winding up to where the light is. */
const PATH =
  "M-20 884C180 872 330 880 470 866S720 846 850 800s150-150 260-250 210-170 360-330";
const STONES: [number, number][] = [
  [470, 866],
  [690, 850],
  [850, 800],
];

/**
 * The top of the path: forest-night, the darkest point of the page, with the
 * light already showing in the top-right corner.
 *
 * Nothing here waits for JavaScript (AGENTS.md): copy rises in with CSS from
 * the first paint, the path draws itself with CSS, the photo is `priority` and
 * never opacity-gated. The section slides up under the sticky header, which
 * switches to its light-on-dark tone while it's over this band.
 */
export function Hero() {
  return (
    <section className="on-forest relative -mt-16 overflow-hidden bg-forest-deep text-paper sm:-mt-20">
      {/* The light: a warm wash breathing very slowly in the top-right. */}
      <div
        aria-hidden="true"
        className="light-drift pointer-events-none absolute -right-[18rem] -top-[20rem] size-[56rem] rounded-full bg-[radial-gradient(circle,rgb(242_194_123/0.42)_0%,rgb(242_194_123/0.12)_38%,transparent_66%)]"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_15%_100%,rgb(23_66_56/0.9),transparent_70%)]"
      />

      {/* The path drawing itself toward the light, with three stones on it. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 900"
        preserveAspectRatio="xMidYMid slice"
        className="pointer-events-none absolute inset-0 h-full w-full"
      >
        <path
          d={PATH}
          fill="none"
          stroke="var(--color-mint)"
          strokeOpacity="0.22"
          strokeWidth="14"
          strokeLinecap="round"
          pathLength={1}
          className="pen-draw"
          style={{ "--pen-duration": "2.6s", "--pen-delay": "0.2s" } as CSSProperties}
        />
        <path
          d={PATH}
          fill="none"
          stroke="var(--color-sunlight)"
          strokeOpacity="0.75"
          strokeWidth="2"
          strokeLinecap="round"
          pathLength={1}
          className="pen-draw"
          style={{ "--pen-duration": "2.6s", "--pen-delay": "0.35s" } as CSSProperties}
        />
        {STONES.map(([x, y], i) => (
          <ellipse
            key={i}
            cx={x}
            cy={y}
            rx={15 - i * 2}
            ry={10 - i}
            className="face-wake fill-sunlight/80"
            style={{ "--wake-delay": `${0.9 + i * 0.5}s` } as CSSProperties}
          />
        ))}
      </svg>

      <Container size="wide" className="relative pb-24 pt-28 sm:pb-32 sm:pt-36 lg:pb-36 lg:pt-40">
        <div className="grid items-end gap-14 lg:grid-cols-12 lg:gap-6">
          <div className="relative z-10 lg:col-span-7 lg:pb-6">
            {/* The h1 names, in searchable words, what the practice does and
                where. The brand promise beneath it is the visual lead. */}
            <h1 className="rise-in flex w-fit items-center gap-3 text-[1.05rem] font-semibold text-mint-pale">
              <span aria-hidden="true" className="h-px w-10 bg-sunlight/70" />
              {homeSeo.heading}
            </h1>
            <p className="mt-6 font-display text-hero font-[350] tracking-[-0.035em] text-paper [font-variation-settings:'SOFT'_100]">
              <RevealText>{homeHero.tagline.before}</RevealText>{" "}
              <HandUnderline tone="sun" draw delay={0.8}>
                <RevealText offset={2}>{homeHero.tagline.emphasis}</RevealText>
              </HandUnderline>
            </p>
            {/* The LCP element: settles in place, no delay or lift (.lede-in). */}
            <p className="lede-in mt-8 max-w-[36ch] text-lede text-mint-pale">
              {homeHero.lede}
            </p>

            <RiseIn
              delay={3}
              className="mt-10 flex flex-col items-start gap-5 sm:flex-row sm:items-center sm:gap-7"
            >
              <Button href={bookingCta.href} variant="cta" size="lg">
                {homeHero.cta}
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
              <a
                href={site.phone.whatsapp}
                target="_blank"
                rel="noopener noreferrer"
                className="group inline-flex min-h-11 items-center gap-2.5 text-[1.02rem] font-semibold text-paper"
              >
                <WhatsAppIcon className="size-5 text-mint" />
                <span className="link-underline">{homeHero.whatsapp}</span>
              </a>
            </RiseIn>

            <RiseIn as="div" delay={4}>
              <ul className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-mint-pale/15 pt-6 text-[1rem] text-mint-pale">
                {homeHero.trust.map((item) => (
                  <li key={item.label} className="flex items-center gap-2.5">
                    <HandIcon name={item.icon} className="text-sunlight" />
                    {item.label}
                  </li>
                ))}
              </ul>
            </RiseIn>
          </div>

          {/* Two photographs, overlapping: a wide window onto the morning, and
              a small print of someone breathing, pinned over its corner. */}
          <div className="relative mx-auto w-full max-w-md sm:max-w-lg lg:col-span-5 lg:max-w-none">
            <Parallax range={14}>
              <Photo
                image={img.welcome}
                mask="window"
                priority
                // The column is capped at max-w-md / sm:max-w-lg until lg.
                sizes="(max-width: 488px) calc(100vw - 2.5rem), (max-width: 640px) 448px, (max-width: 1024px) 512px, (max-width: 1280px) 38vw, 490px"
                className="aspect-[5/4] w-full shadow-float lg:aspect-[4/5]"
              />
            </Parallax>
            <div className="absolute -bottom-10 -left-4 w-[38%] -rotate-[5deg] sm:-left-10 lg:-bottom-12 lg:-left-16 lg:w-[44%]">
              <Photo
                image={img.hero}
                mask="postcard"
                sizes="(max-width: 1024px) 40vw, 18vw"
                className="aspect-[3/4] w-full shadow-paper"
              />
            </div>
          </div>
        </div>
      </Container>

      {/* A deckled edge: the night tears open onto the paper below. */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 40"
        preserveAspectRatio="none"
        className="absolute inset-x-0 -bottom-px block h-6 w-full text-paper sm:h-9"
      >
        <path
          fill="currentColor"
          d="M0 22 L40 18 L78 24 L120 16 L170 21 L214 14 L260 20 L310 13 L352 19 L398 15 L446 22 L492 16 L540 20 L590 12 L636 18 L684 14 L730 21 L782 15 L826 19 L874 12 L922 18 L968 15 L1016 22 L1064 16 L1110 20 L1160 13 L1206 19 L1252 15 L1300 21 L1348 16 L1394 20 L1440 15 L1440 40 L0 40 Z"
        />
      </svg>
    </section>
  );
}
