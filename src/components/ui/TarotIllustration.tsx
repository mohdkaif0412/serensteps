import type { CSSProperties } from "react";
import { cn } from "@/lib/utils";

/**
 * The astrology & tarot page's own picture: three tarot cards fanned in the
 * hand, a crescent moon and a few stars, drawn as brass line-art for the ink
 * surface. It replaces a stock night-sky photograph, so the reflective offering
 * has a visual language of its own and never borrows the clinical pages'
 * photography.
 *
 * Decorative — the page says everything it shows in words. Meant for `bg-ink`
 * (the cards are filled with ink so the fan overlaps cleanly).
 *
 * `draw` lets the pen strokes draw themselves with the CSS `.pen-draw`
 * keyframes, which start at first paint — safe above the fold, since the
 * strokes are never an LCP candidate. Reduced motion collapses it to static.
 */

/** A card outline with a little wobble — drawn, not ruled. Centred on 0,0. */
const CARD =
  "M-58 -94C-22 -97 22 -95 59 -92C61 -32 61 30 58 94C22 97 -22 96 -59 93C-61 30 -61 -30 -58 -94Z";
const CARD_INNER =
  "M-47 -82C-16 -84 16 -83 48 -81C50 -28 50 28 47 82C16 84 -16 84 -48 81C-50 28 -50 -28 -47 -82Z";

/** A four-point sparkle centred on 0,0 with radius `r`. */
const sparkle = (r: number) => {
  const k = r * 0.16;
  return `M0 ${-r}C${k} ${-k * 2} ${k * 2} ${-k} ${r} 0C${k * 2} ${k} ${k} ${k * 2} 0 ${r}C${-k} ${k * 2} ${-k * 2} ${k} ${-r} 0C${-k * 2} ${-k} ${-k} ${-k * 2} 0 ${-r}Z`;
};

type Stroke = { d: string; delay: number; width?: number; dashed?: boolean };

export function TarotIllustration({
  className,
  draw = false,
}: {
  className?: string;
  draw?: boolean;
}) {
  // Each stroke can carry its own start, so the pen moves around the drawing
  // rather than everything appearing at once.
  const pen = (delay: number): CSSProperties | undefined =>
    draw ? ({ "--pen-delay": `${delay}s`, "--pen-duration": "1.4s" } as CSSProperties) : undefined;
  const penClass = draw ? "pen-draw" : undefined;

  const cards: { angle: number; motif: Stroke[] }[] = [
    {
      angle: -17,
      motif: [
        // a crescent
        { d: "M6 -46A27 27 0 1 0 6 8A21 21 0 1 1 6 -46Z", delay: 0.7 },
        { d: "M-22 52C-8 48 8 56 22 52", delay: 1.1, width: 1.2 },
      ],
    },
    {
      angle: 17,
      motif: [
        // a star
        { d: sparkle(30), delay: 0.9 },
        { d: "M-22 52C-8 48 8 56 22 52", delay: 1.2, width: 1.2 },
      ],
    },
    {
      angle: 0,
      motif: [
        // the sun, rising over a little hill — the site's light, in brass
        { d: "M0 -40C10 -40 18 -32 18 -22S10 -4 0 -4-18 -12-18 -22-10 -40 0 -40Z", delay: 0.6 },
        {
          d: "M0 -54v-8M0 18v-8M-32 -22h-8M40 -22h-8M-23 -45l-6-6M29 7l-6-6M-23 1l-6 6M29 -51l-6 6",
          delay: 1,
          width: 1.3,
        },
        { d: "M-36 40C-20 26 -6 30 4 36S28 42 38 32", delay: 1.15 },
        { d: "M-30 60C-14 56 14 62 30 58", delay: 1.3, width: 1.2 },
      ],
    },
  ];

  const sky: Stroke[] = [
    // a large crescent, top right
    { d: "M332 34A40 40 0 1 0 352 110A32 32 0 1 1 332 34Z", delay: 0.2, width: 1.8 },
    // a faint constellation, dotted
    { d: "M58 92L104 54L152 76L190 40", delay: 0.4, width: 1, dashed: true },
  ];

  const stars: [number, number, number][] = [
    [58, 92, 9],
    [104, 54, 13],
    [152, 76, 7],
    [190, 40, 10],
    [262, 96, 6],
    [370, 176, 9],
    [36, 200, 6],
  ];

  return (
    <svg
      viewBox="0 0 400 470"
      fill="none"
      stroke="var(--color-brass)"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    >
      {sky.map((s) => (
        <path
          key={s.d}
          d={s.d}
          pathLength={s.dashed ? undefined : 1}
          strokeWidth={s.width}
          strokeOpacity={s.dashed ? 0.55 : 1}
          strokeDasharray={s.dashed ? "1 6" : undefined}
          className={s.dashed ? undefined : penClass}
          style={s.dashed ? undefined : pen(s.delay)}
        />
      ))}
      {stars.map(([x, y, r], i) => (
        <path
          key={`${x}-${y}`}
          d={sparkle(r)}
          transform={`translate(${x} ${y})`}
          fill="var(--color-brass)"
          fillOpacity={i % 3 === 0 ? 0.9 : 0.35}
          strokeWidth={1.1}
        />
      ))}

      {/* The fan: the two outer cards first, then the centre card over them. */}
      {cards.map((card) => (
        <g key={card.angle} transform={`translate(200 300) rotate(${card.angle} 0 150)`}>
          <path d={CARD} fill="var(--color-ink)" strokeWidth={1.8} />
          <path d={CARD_INNER} strokeWidth={1} strokeOpacity={0.6} />
          {card.motif.map((s) => (
            <path
              key={s.d}
              d={s.d}
              pathLength={1}
              strokeWidth={s.width}
              className={penClass}
              style={pen(s.delay)}
            />
          ))}
        </g>
      ))}

      {/* A hand-drawn ground line the cards rest above. */}
      <path
        d="M70 456C140 450 220 458 330 452"
        strokeWidth={1.2}
        strokeOpacity={0.5}
        strokeDasharray="2 7"
      />
    </svg>
  );
}
