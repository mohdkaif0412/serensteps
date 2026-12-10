import type { CSSProperties, ReactNode } from "react";
import { cn } from "@/lib/utils";

const tones = {
  sun: "text-sunlight",
  ember: "text-ember",
  mint: "text-mint",
} as const;

/**
 * A brush stroke under a phrase — the site's one emphasis device, used at most
 * twice (hero and closing CTA). Replaces the old italic-phrase headings.
 *
 * `draw` makes the stroke paint itself on load with CSS (safe above the fold:
 * the text is never hidden, only the decorative stroke animates).
 */
export function HandUnderline({
  children,
  tone = "sun",
  draw = false,
  delay = 0.5,
  className,
}: {
  children: ReactNode;
  tone?: keyof typeof tones;
  draw?: boolean;
  /** Seconds before the stroke starts, when `draw`. */
  delay?: number;
  className?: string;
}) {
  return (
    <span className={cn("relative inline-block whitespace-nowrap", className)}>
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden="true"
        viewBox="0 0 300 24"
        preserveAspectRatio="none"
        className={cn(
          "pointer-events-none absolute -bottom-[0.3em] -left-[3%] z-0 h-[0.34em] w-[106%]",
          tones[tone],
        )}
      >
        {/* Two passes of the pen: a broad, slightly transparent body and a
            thinner, firmer line — what makes it read as drawn, not ruled. */}
        <path
          d="M5 15.5C48 9.8 96 17.6 150 12.4S246 8.2 295 11.6"
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeOpacity="0.55"
          strokeWidth="12"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className={draw ? "pen-draw" : undefined}
          style={draw ? ({ "--pen-delay": `${delay}s`, "--pen-duration": "1.1s" } as CSSProperties) : undefined}
        />
        <path
          d="M9 17C60 12.4 110 18.8 168 14.2S252 11 292 14"
          pathLength={1}
          fill="none"
          stroke="currentColor"
          strokeWidth="4"
          strokeLinecap="round"
          vectorEffect="non-scaling-stroke"
          className={draw ? "pen-draw" : undefined}
          style={draw ? ({ "--pen-delay": `${delay + 0.15}s`, "--pen-duration": "1s" } as CSSProperties) : undefined}
        />
      </svg>
    </span>
  );
}
