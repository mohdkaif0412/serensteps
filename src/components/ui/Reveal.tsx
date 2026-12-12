"use client";

import { useRef, type CSSProperties, type ReactNode } from "react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";
import { useInViewOnce } from "@/lib/use-in-view";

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
/** Calm ease-out, no spring: nothing on this site should bounce. */
const EASE = "cubic-bezier(0.22, 1, 0.36, 1)";

/**
 * Scroll-triggered entrance (settle / fade / unfold) with a calm ease-out. Runs once
 * and reveals *early* — the observed area extends 20% of a viewport below the
 * screen and any pixel inside it counts, so during normal scrolling content
 * starts settling just before it arrives; no blank-then-pop-in frames.
 *
 * A CSS transition on opacity and transform, started by an
 * IntersectionObserver (`useInViewOnce`) — no animation library, so pages that
 * only need this don't ship one.
 *
 * Respects prefers-reduced-motion: renders at full opacity with no transform
 * and no transition (instantly visible). The one reusable motion wrapper for
 * section reveals across the site. Below the fold only — above it, use
 * `RevealText` / `RiseIn` (CSS from the first paint; see AGENTS.md).
 */
export function Reveal({
  children,
  className,
  delay = 0,
  y = 18,
  as: Tag = "div",
  id,
  motion: kind = "settle",
}: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);
  // One element type for the ref; `as` only changes the tag name.
  const Element = Tag as "div";
  const reduceMotion = useReducedMotionSafe();
  const inView = useInViewOnce(ref, { rootMargin: "0px 0px 20% 0px" });
  const cappedDelay = Math.min(delay, MAX_DELAY);

  const offset = kind === "fade" ? 0 : kind === "unfold" ? y * 1.4 : y;
  const duration = kind === "unfold" ? 0.9 : kind === "fade" ? 0.8 : 0.7;

  // The server renders the hidden pose (it can't know the preference or the
  // scroll position). Start *nearly* opaque (0.001) rather than fully
  // transparent so a brief pre-reveal frame is imperceptible instead of a
  // blank flash.
  const style: CSSProperties = reduceMotion
    ? { opacity: 1, transform: "none" }
    : inView
      ? {
          opacity: 1,
          transform: "none",
          transition: `opacity ${duration}s ${EASE} ${cappedDelay}s, transform ${duration}s ${EASE} ${cappedDelay}s`,
        }
      : {
          opacity: 0.001,
          transform:
            kind === "unfold" ? `translateY(${offset}px) rotate(-2.5deg)` : `translateY(${offset}px)`,
        };

  return (
    <Element
      ref={ref}
      id={id}
      className={className}
      // Hook for the <noscript> rule in the (site) layout and the reduced-motion
      // floor in globals.css: without JS the reveal never runs, so the
      // server-rendered opacity:0.001 would leave the section blank. Crawlers
      // read the text either way; people need it.
      data-reveal=""
      style={style}
    >
      {children}
    </Element>
  );
}
