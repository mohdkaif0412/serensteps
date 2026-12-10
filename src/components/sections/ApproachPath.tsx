"use client";

import Link from "next/link";
import { useRef } from "react";
import {
  motion,
  useScroll,
  useSpring,
  useTransform,
  type MotionValue,
} from "motion/react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Stone } from "@/components/ui/Stone";
import { Reveal } from "@/components/ui/Reveal";
import { img } from "@/lib/images";
import { cn } from "@/lib/utils";

type Step = { title: string; text: string };

/** Each segment of path, from one stone down to the next, with its own lean. */
const SEGMENTS = [
  "M30 0C60 60 6 120 34 190S58 300 30 360",
  "M30 0C2 70 58 130 26 200S6 300 30 360",
  "M30 0C54 50 8 110 30 170",
];

/**
 * Our approach as a walk: three stones on a path that draws itself as you
 * scroll down the section. The photo and heading hold still (sticky) on
 * desktop while the steps go by.
 *
 * Only the path is scroll-linked; the step text arrives with an ordinary
 * in-view reveal, so it can never be stranded half-visible. Reduced motion:
 * the path is drawn in full and nothing moves.
 */
export function ApproachPath({
  heading,
  intro,
  steps,
  link,
}: {
  heading: string;
  intro: string;
  steps: readonly Step[];
  link: string;
}) {
  const track = useRef<HTMLOListElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: track,
    offset: ["start 0.75", "end 0.55"],
  });
  const progress = useSpring(scrollYProgress, { stiffness: 70, damping: 24 });

  return (
    <section className="relative bg-linen py-24 sm:py-32">
      <Container size="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <div className="lg:sticky lg:top-28">
              <Reveal>
                <h2 className="font-display text-display text-forest">{heading}</h2>
                <p className="mt-6 max-w-[44ch] text-lg leading-[1.75] text-muted">{intro}</p>
              </Reveal>
              <Reveal motion="fade" className="mt-10 hidden lg:block">
                <Photo
                  image={img.approach}
                  mask="window-left"
                  sizes="36vw"
                  className="aspect-[5/4] w-full max-w-md shadow-lift"
                />
              </Reveal>
            </div>
          </div>

          <div className="lg:col-span-6 lg:col-start-7 lg:pt-24">
          <ol ref={track} className="relative">
            {steps.map((step, i) => (
              <li
                key={step.title}
                className={cn(
                  "relative grid grid-cols-[3.5rem_1fr] gap-x-6 sm:gap-x-8",
                  i < steps.length - 1 ? "pb-20 sm:pb-28" : "pb-2",
                  // The walk zig-zags gently: alternate steps sit further in.
                  i % 2 === 1 && "lg:pl-16",
                )}
              >
                <div className="relative">
                  <LitStone
                    index={i}
                    count={steps.length}
                    progress={progress}
                    reduce={!!reduce}
                  />
                  {i < steps.length - 1 && (
                    <svg
                      aria-hidden="true"
                      viewBox="0 0 60 360"
                      preserveAspectRatio="none"
                      className="absolute left-0 top-16 h-[calc(100%+1rem)] w-14 overflow-visible"
                    >
                      <path
                        d={SEGMENTS[i % SEGMENTS.length]}
                        fill="none"
                        stroke="var(--color-sage-deep)"
                        strokeOpacity="0.55"
                        strokeWidth="1.5"
                        strokeDasharray="2 7"
                        vectorEffect="non-scaling-stroke"
                      />
                      <Segment
                        d={SEGMENTS[i % SEGMENTS.length]}
                        index={i}
                        count={steps.length}
                        progress={progress}
                        reduce={!!reduce}
                      />
                    </svg>
                  )}
                </div>
                <Reveal delay={0.05}>
                  <h3 className="pt-2 font-display text-[clamp(1.7rem,2.6vw,2.3rem)] leading-[1.1] text-forest">
                    {step.title}
                  </h3>
                  <p className="mt-3 max-w-[40ch] text-lg leading-[1.7] text-muted">
                    {step.text}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
            <div className="mt-14 pl-[5.5rem] sm:pl-[6rem]">
              <Link
                href="/about"
                className="group inline-flex min-h-11 items-center gap-2 font-semibold text-ember"
              >
                <span className="link-underline">{link}</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

/** Where along the walk (0–1) a step's stone sits. */
const at = (i: number, count: number) => i / Math.max(1, count - 1);

function Segment({
  d,
  index,
  count,
  progress,
  reduce,
}: {
  d: string;
  index: number;
  count: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const length = useTransform(progress, [at(index, count), at(index + 1, count)], [0, 1], {
    clamp: true,
  });
  return (
    <motion.path
      d={d}
      fill="none"
      stroke="var(--color-mint-deep)"
      strokeWidth="2.4"
      strokeLinecap="round"
      vectorEffect="non-scaling-stroke"
      style={{ pathLength: reduce ? 1 : length }}
    />
  );
}

/** A stone that "lights" (ember) once the path reaches it. */
function LitStone({
  index,
  count,
  progress,
  reduce,
}: {
  index: number;
  count: number;
  progress: MotionValue<number>;
  reduce: boolean;
}) {
  const start = at(index, count) - 0.04;
  const lit = useTransform(progress, [start, start + 0.06], [0, 1], { clamp: true });
  return (
    <div className="relative size-14">
      <Stone tone="paper" shape={index} className="absolute inset-0 size-14">
        {String(index + 1).padStart(2, "0")}
      </Stone>
      <motion.div className="absolute inset-0" style={{ opacity: reduce ? 1 : lit }}>
        <Stone tone="ember" shape={index} className="size-14">
          {String(index + 1).padStart(2, "0")}
        </Stone>
      </motion.div>
    </div>
  );
}
