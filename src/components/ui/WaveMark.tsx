"use client";

import { useRef, type CSSProperties } from "react";
import { useInViewOnce } from "@/lib/use-in-view";
import { cn } from "@/lib/utils";

/**
 * The brand mark as line art: the wave of faces, drawing itself once.
 *
 * The lockup in `public/brand/` is a raster PNG, so it can't be drawn — this is
 * the same motif reconstructed as SVG geometry (identical sine construction to
 * the logo mark, laid horizontally) purely so it can be animated. The line traces
 * itself left to right, then each face wakes in turn.
 *
 * Decorative: `aria-hidden`, no text alternative, never load-bearing. Under
 * prefers-reduced-motion it renders complete and still.
 *
 * The drawing is CSS (`.wave-mark` in globals.css), started when half the mark
 * is on screen. It sits in the footer on every page, so it must not pull an
 * animation library into the shared bundle.
 */

const W = 480;
const H = 96;
const MID = H / 2;
const AMP = 26;
const PERIODS = 3;
const SAMPLES = 160;

const yAt = (t: number) => MID - AMP * Math.sin(t * Math.PI * 2 * PERIODS);

const PATH = Array.from({ length: SAMPLES + 1 }, (_, i) => {
  const t = i / SAMPLES;
  return `${i === 0 ? "M" : "L"}${(t * W).toFixed(1)} ${yAt(t).toFixed(1)}`;
}).join(" ");

// A face on every crest and trough — six across three periods.
const FACES = Array.from({ length: PERIODS * 2 }, (_, i) => {
  const t = (0.25 + i * 0.5) / PERIODS;
  return { x: t * W, y: yAt(t), crest: i % 2 === 0, at: t };
});

export function WaveMark({ className }: { className?: string }) {
  const ref = useRef<SVGSVGElement>(null);
  const drawn = useInViewOnce(ref, { threshold: 0.5 });

  return (
    <svg
      ref={ref}
      aria-hidden="true"
      viewBox={`0 0 ${W} ${H}`}
      className={cn("wave-mark block h-16 w-auto", className)}
      data-drawn={drawn || undefined}
      fill="none"
    >
      <path
        d={PATH}
        pathLength={1}
        className="wave-line"
        stroke="currentColor"
        strokeWidth="3"
        strokeLinecap="round"
      />
      {FACES.map((face, i) => (
        <g
          key={i}
          className="wave-face"
          // Each face lands just after the line has passed through it.
          style={{ "--wake-delay": `${(0.25 + face.at * 1.35).toFixed(2)}s` } as CSSProperties}
        >
          <circle cx={face.x - 5} cy={face.y - 4} r="2.1" fill="currentColor" />
          <circle cx={face.x + 5} cy={face.y - 4} r="2.1" fill="currentColor" />
          <path
            // Crests smile, troughs rest — the wave's own rise and fall.
            d={
              face.crest
                ? `M${face.x - 6} ${face.y + 3}C${face.x - 3} ${face.y + 8} ${face.x + 3} ${face.y + 8} ${face.x + 6} ${face.y + 3}`
                : `M${face.x - 6} ${face.y + 5}C${face.x - 3} ${face.y + 7} ${face.x + 3} ${face.y + 7} ${face.x + 6} ${face.y + 5}`
            }
            stroke="currentColor"
            strokeWidth="2.4"
            strokeLinecap="round"
          />
        </g>
      ))}
    </svg>
  );
}
