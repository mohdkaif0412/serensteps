import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/** A few pebble outlines, so a row of stones never looks stamped out. */
const SHAPES = [
  "M6 30C3 17 15 5 31 4s32 8 30 24-15 28-31 28S9 43 6 30Z",
  "M5 33C4 18 18 6 33 6c16 0 27 11 26 26-1 16-14 26-29 25C16 56 6 47 5 33Z",
  "M7 27C8 13 22 3 37 5c14 2 23 14 21 28-2 15-16 23-31 22C13 54 6 41 7 27Z",
];

const tones = {
  // Light surface: a linen stone, forest numeral (10:1).
  paper: { fill: "fill-linen", stroke: "stroke-forest/25", text: "text-forest" },
  // A lit stone on light surfaces — ember ink, paper numeral (5.8:1).
  ember: { fill: "fill-ember", stroke: "stroke-ember", text: "text-paper" },
  // On dark surfaces: sunlight stone, forest numeral (6.8:1).
  sun: { fill: "fill-sunlight", stroke: "stroke-sunlight", text: "text-forest-deep" },
} as const;

/**
 * A stepping stone — the unit of the site's path motif. Carries a number or a
 * small mark; purely visual, so the number is aria-hidden by default (the list
 * it sits in already conveys order).
 */
export function Stone({
  children,
  tone = "paper",
  shape = 0,
  className,
}: {
  children?: ReactNode;
  tone?: keyof typeof tones;
  shape?: number;
  className?: string;
}) {
  const t = tones[tone];
  return (
    <span
      aria-hidden="true"
      className={cn("relative inline-grid size-14 shrink-0 place-items-center", className)}
    >
      <svg viewBox="0 0 64 60" className="absolute inset-0 h-full w-full">
        <path
          d={SHAPES[shape % SHAPES.length]}
          className={cn(t.fill, t.stroke, "transition-colors duration-700")}
          strokeWidth="1.25"
        />
      </svg>
      {children !== undefined && (
        <span
          className={cn(
            "relative font-display text-lg leading-none [font-variation-settings:'SOFT'_100]",
            t.text,
          )}
        >
          {children}
        </span>
      )}
    </span>
  );
}
