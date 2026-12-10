"use client";

import { useRef, type ReactNode } from "react";
import { motion, useScroll, useTransform } from "motion/react";
import { useReducedMotionSafe } from "@/lib/use-reduced-motion";

/**
 * Subtle scroll parallax — hero imagery only; the rest of the site stays
 * still. Fully disabled under prefers-reduced-motion.
 */
export function Parallax({
  children,
  range = 20,
  className,
}: {
  children: ReactNode;
  /** Total drift in px across the element's time on screen. Keep small. */
  range?: number;
  className?: string;
}) {
  const ref = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotionSafe();
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"],
  });
  const y = useTransform(scrollYProgress, [0, 1], [range, -range]);

  return (
    <motion.div
      ref={ref}
      // A static 0 (not `undefined`) so the drift is actively cleared when the
      // preference is applied just after hydration.
      style={{ y: reduceMotion ? 0 : y }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
