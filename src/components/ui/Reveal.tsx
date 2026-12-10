"use client";

import { motion, type Variants } from "motion/react";
import type { ReactNode } from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";

type RevealProps = {
  children: ReactNode;
  className?: string;
  /** Stagger later elements in with a small delay (capped — see MAX_DELAY). */
  delay?: number;
  /** Distance (px) the element settles up from. */
  y?: number;
  /** Render as a different element for correct semantics/layout. */
  as?: "div" | "li" | "span" | "section" | "article";
  /** Anchor target, when the revealed block is itself a deep-link destination. */
  id?: string;
  /**
   * The entrance. Different content arrives differently, so the page doesn't
   * fade up in one uniform way:
   *  - `settle` — rises a short distance (default; text blocks)
   *  - `fade`   — opacity only (images, things already in their place)
   *  - `unfold` — a paper note laid down: a small turn and drop
   */
  motion?: "settle" | "fade" | "unfold";
};

// Cap any caller-supplied stagger so nothing ever waits long enough to read as
// a blank screen. Combined with the short settle below, total reveal ≈ 0.5s.
const MAX_DELAY = 0.18;

/**
 * Scroll-triggered entrance (settle / fade / unfold) with a calm ease-out. Runs once
 * and reveals *early* — the viewport trigger fires as the element approaches
 * (low threshold + negative bottom margin), so during normal scrolling content
 * is already visible on arrival; no blank-then-pop-in frames.
 *
 * Respects prefers-reduced-motion: renders at full opacity with no transform
 * and no transition (instantly visible). The one reusable motion wrapper for
 * section reveals across the site.
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  as = "div",
  id,
  motion: kind = "settle",
}: RevealProps) {
  const reduceMotion = useReducedMotionSafe();
  const cappedDelay = Math.min(delay, MAX_DELAY);

  const variants: Variants = reduceMotion
    ? {
        // No transform, no transition — always fully visible. `y` and `rotate`
        // are reset explicitly: the server renders the motion variant (it can't
        // know the preference), and a variant that only names opacity would
        // leave that offset and tilt in place after hydration.
        hidden: { opacity: 1, y: 0, rotate: 0 },
        visible: { opacity: 1, y: 0, rotate: 0, transition: { duration: 0 } },
      }
    : {
        // Start *nearly* opaque (0.001) rather than fully transparent so a
        // brief pre-reveal frame is imperceptible instead of a blank flash.
        hidden: {
          opacity: 0.001,
          y: kind === "fade" ? 0 : kind === "unfold" ? y * 1.4 : y,
          rotate: kind === "unfold" ? -2.5 : 0,
        },
        visible: {
          opacity: 1,
          y: 0,
          rotate: 0,
          // Calm ease-out, no spring: nothing on this site should bounce.
          transition: {
            duration: kind === "unfold" ? 0.9 : kind === "fade" ? 0.8 : 0.7,
            ease: [0.22, 1, 0.36, 1],
            delay: cappedDelay,
          },
        },
      };

  const MotionTag = motion[as];

  return (
    <MotionTag
      id={id}
      className={className}
      // Hook for the <noscript> rule in the (site) layout: without JS the
      // reveal never runs, so the server-rendered opacity:0.001 would leave
      // the section blank. Crawlers read the text either way; people need it.
      data-reveal=""
      variants={variants}
      initial="hidden"
      whileInView="visible"
      // Fire early: the observed area extends 20% of a viewport *below* the
      // screen (a positive bottom margin), and any pixel inside it counts, so
      // an element starts settling just before it scrolls into view and is
      // readable on arrival. (It used to be -10%, which shrinks the area
      // instead: content stayed blank until it was well up the screen.)
      // `once` keeps it from replaying; whileInView guarantees no
      // permanently-hidden state — the element always resolves to `visible`.
      viewport={{ once: true, amount: 0, margin: "0px 0px 20% 0px" }}
    >
      {children}
    </MotionTag>
  );
}
