import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { HandIcon } from "@/components/ui/HandIcon";
import { firstSession } from "@/lib/content/home";

/**
 * Stands where testimonials will go until real, consented ones exist — so the
 * page never shows an empty slot, and never invents a client's words. The
 * question people most often ask, set large, answered on a small stack of
 * paper.
 */
export function FirstSessionNote() {
  return (
    <section className="on-forest relative overflow-hidden bg-forest py-24 sm:py-32">
      <Container size="wide">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-6">
            <h2 className="text-[1rem] font-semibold text-mint">{firstSession.heading}</h2>
            <p className="mt-5 font-display text-[clamp(2rem,3.8vw,3.4rem)] leading-[1.1] tracking-[-0.025em] text-paper">
              “{firstSession.question}”
            </p>
          </Reveal>

          <div className="relative lg:col-span-5 lg:col-start-8">
            {/* Two sheets beneath — the stack */}
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rotate-[2.5deg] rounded-[0.35rem] bg-sunlight/70 shadow-paper"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 -translate-x-2 translate-y-1.5 -rotate-[1.8deg] rounded-[0.35rem] bg-cream shadow-paper"
            />
            <Reveal motion="unfold">
              <div className="paper-note rounded-[0.35rem] p-7 pt-9 sm:p-9 sm:pt-11">
                <p className="text-lg leading-[1.75] text-forest">{firstSession.answer}</p>
                <ul className="mt-6 space-y-2.5 border-t border-forest/10 pt-5">
                  {firstSession.notes.map((n) => (
                    <li key={n} className="flex items-start gap-3 text-[1.02rem] text-muted">
                      <HandIcon name="check" className="mt-0.5 size-5 text-ember" />
                      {n}
                    </li>
                  ))}
                </ul>
                <Link
                  href="/faq"
                  className="group mt-7 inline-flex min-h-11 items-center gap-2 font-semibold text-ember"
                >
                  <span className="link-underline">{firstSession.link}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}
