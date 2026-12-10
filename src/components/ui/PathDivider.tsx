"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "motion/react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";
import { Stone } from "@/components/ui/Stone";
import { cn } from "@/lib/utils";

/**
 * A stretch of the hand-drawn path between two sections. It overlaps both
 * (negative margins), draws itself as it scrolls through the viewport, and
 * ends on a stepping stone — so consecutive sections read as steps along one
 * walk rather than stacked boxes.
 *
 * Decorative and transform/stroke-only. Reduced motion: drawn in full, static.
 */
export function PathDivider({
  className,
  side = "left",
  stone,
}: {
  className?: string;
  /** Which way the path leans as it comes down the page. */
  side?: "left" | "right";
  /** Optional mark inside the stone (e.g. a step number). */
  stone?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.95", "end 0.55"],
  });
  const drawn = useSpring(scrollYProgress, { stiffness: 80, damping: 26 });

  // One meander, mirrored for `right`.
  const d =
    side === "left"
      ? "M300 2C250 40 120 30 92 78s70 66 40 112"
      : "M100 2C150 40 280 30 308 78s-70 66-40 112";

  return (
    <div
      ref={ref}
      aria-hidden="true"
      className={cn(
        "pointer-events-none relative z-10 mx-auto -my-16 h-48 w-full max-w-6xl px-5 sm:-my-20 sm:px-8",
        className,
      )}
    >
      <div
        className={cn(
          "absolute top-0 h-full w-[22rem] max-w-[80%]",
          side === "left" ? "left-0 sm:left-8" : "right-0 sm:right-8",
        )}
      >
        <svg viewBox="0 0 400 200" className="absolute inset-0 h-full w-full">
          {/* The faint pencil line of the path still to walk… */}
          <path
            d={d}
            fill="none"
            stroke="var(--color-sage-deep)"
            strokeOpacity="0.45"
            strokeWidth="1.5"
            strokeDasharray="2 7"
            strokeLinecap="round"
          />
          {/* …and the inked line drawing over it. */}
          <motion.path
            d={d}
            fill="none"
            stroke="var(--color-mint-deep)"
            strokeWidth="2.2"
            strokeLinecap="round"
            style={{ pathLength: reduce ? 1 : drawn }}
          />
        </svg>
        {/* The stone sits where the line ends (x = 132 or 268 of 400). */}
        <Stone
          tone="sun"
          shape={side === "left" ? 1 : 2}
          className={cn(
            "absolute bottom-0 size-12 -translate-x-1/2 translate-y-1/3",
            side === "left" ? "left-[33%]" : "left-[67%]",
          )}
        >
          {stone}
        </Stone>
      </div>
    </div>
  );
}
