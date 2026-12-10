import { cn } from "@/lib/utils";

const CREST =
  "M0 34 C 180 56 340 8 560 14 C 800 21 980 54 1180 44 C 1290 38 1380 26 1440 18 L 1440 56 L 0 56 Z";

/**
 * Organic section edge: a gentle, asymmetric crest painted in `currentColor`
 * over whatever sits behind it, so bands meet with a soft wave instead of a
 * hard rectangular break. Set the color via `text-*` on the svg:
 *
 *   <WaveEdge className="text-forest" />        // top edge of a forest band
 *   <WaveEdge className="text-forest" flip />   // bottom edge of a forest band
 *
 * Static on purpose. It used to swell in on scroll, but it server-rendered at
 * half height and half opacity and — under prefers-reduced-motion — never
 * animated to full, leaving a grey band with a paper seam above every forest
 * section. An edge doesn't need to move. (`animate` is accepted and ignored so
 * existing call sites keep compiling.)
 */
export function WaveEdge({
  className,
  flip = false,
}: {
  className?: string;
  flip?: boolean;
  animate?: boolean;
}) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 1440 56"
      preserveAspectRatio="none"
      className={cn("block h-8 w-full sm:h-12", flip && "rotate-180", className)}
    >
      <path d={CREST} fill="currentColor" />
    </svg>
  );
}
