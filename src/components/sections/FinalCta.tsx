import { ArrowRight } from "lucide-react";
import { Button } from "@/components/ui/Button";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { HandUnderline } from "@/components/ui/HandUnderline";
import { BreathingSun } from "@/components/ui/BreathingSun";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { closing, homeHero } from "@/lib/content/home";
import { bookingCta, site } from "@/lib/site";

/**
 * The light at the end of the path. Dawn colours, a sun that can lead a short
 * breathing exercise, and the two ways to begin: book, or just message.
 *
 * Used at the foot of most pages, so it stands on its own.
 */
export function FinalCta() {
  return (
    <section className="relative -mb-8 overflow-hidden sm:-mb-12 bg-[linear-gradient(180deg,var(--color-paper)_0%,var(--color-dawn)_55%,#f6d3a2_100%)]">
      {/* Horizon: soft hills the path comes over, in front of the sun's glow */}
      <svg
        aria-hidden="true"
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="pointer-events-none absolute inset-x-0 bottom-0 h-32 w-full sm:h-44"
      >
        <path d="M0 150C220 96 400 120 620 132S1020 86 1440 120V220H0Z" fill="#ecc68f" fillOpacity="0.55" />
        <path d="M0 186C260 150 520 170 760 178S1180 150 1440 168V220H0Z" fill="#e3b277" fillOpacity="0.5" />
        <path
          d="M120 214C300 196 380 170 560 168S820 150 980 120"
          fill="none"
          stroke="var(--color-ember)"
          strokeOpacity="0.55"
          strokeWidth="2"
          strokeDasharray="2 8"
          strokeLinecap="round"
        />
      </svg>

      <Container size="wide" className="relative pb-40 pt-16 sm:pb-52 sm:pt-20">
        <div className="grid items-center gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-7">
            <h2 className="font-display text-display tracking-[-0.03em] text-forest-deep [font-variation-settings:'SOFT'_100]">
              {closing.heading.before}{" "}
              <HandUnderline tone="ember">{closing.heading.emphasis}</HandUnderline>
            </h2>
            <p className="mt-6 max-w-[46ch] text-lede text-forest/85">{closing.text}</p>
            <div className="mt-10 flex flex-col items-start gap-4 sm:flex-row sm:items-center">
              <Button href={bookingCta.href} variant="ember" size="lg">
                {homeHero.cta}
                <ArrowRight
                  className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                  aria-hidden="true"
                />
              </Button>
              <Button href={site.phone.whatsapp} variant="outline" size="lg">
                <WhatsAppIcon className="size-5 text-mint-deep" />
                {closing.whatsapp}
              </Button>
            </div>
          </Reveal>

          <Reveal motion="fade" className="flex justify-center lg:col-span-5">
            <BreathingSun
              label={closing.breathe.label}
              stopLabel={closing.breathe.stop}
              cues={closing.breathe.cues}
              note={closing.breathe.note}
            />
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
