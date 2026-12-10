import { cn } from "@/lib/utils";

/**
 * Botanical line drawings — marginalia that break out of the content column.
 * Pen-weight strokes in `currentColor` (usually sage-deep or mint-deep at low
 * opacity). Decorative only.
 */
const DRAWINGS = {
  fern: {
    viewBox: "0 0 120 260",
    body: (
      <>
        <path d="M62 256C58 196 60 128 70 70 76 38 84 18 96 4" />
        {[0, 1, 2, 3, 4, 5, 6, 7, 8].map((i) => {
          const y = 230 - i * 24;
          const x = 60 + i * 2.6;
          const len = 40 - i * 3.4;
          return (
            <g key={i}>
              <path d={`M${x} ${y}c-${len * 0.5} -4 -${len * 0.85} -14 -${len} -26`} />
              <path d={`M${x + 1} ${y - 8}c${len * 0.5} -6 ${len * 0.8} -18 ${len * 0.9} -30`} />
            </g>
          );
        })}
      </>
    ),
  },
  sprig: {
    viewBox: "0 0 160 120",
    body: (
      <>
        <path d="M6 112C40 92 78 62 152 10" />
        <path d="M40 90c-6-14-2-28 10-34 6 12 2 26-10 34Z" />
        <path d="M62 74c4-16 16-24 30-22-2 14-14 22-30 22Z" />
        <path d="M84 58c-4-14 2-26 14-30 4 12-2 24-14 30Z" />
        <path d="M108 40c6-12 18-16 30-12-4 12-16 16-30 12Z" />
        <path d="M24 102c10-8 22-8 30 0-10 6-22 6-30 0Z" />
      </>
    ),
  },
  pebbles: {
    viewBox: "0 0 160 60",
    body: (
      <>
        <path d="M8 44c-2-10 8-18 22-18s24 6 22 16-12 14-24 14S10 52 8 44Z" />
        <path d="M66 40c0-9 9-15 21-14 11 1 18 7 17 15-2 8-10 11-20 11-10-1-18-4-18-12Z" />
        <path d="M118 46c-1-7 6-12 15-12 9 1 15 5 14 11-1 7-8 9-16 9-7 0-13-2-13-8Z" />
      </>
    ),
  },
} as const;

export function Botanical({
  name,
  className,
}: {
  name: keyof typeof DRAWINGS;
  className?: string;
}) {
  const d = DRAWINGS[name];
  return (
    <svg
      viewBox={d.viewBox}
      fill="none"
      stroke="currentColor"
      strokeWidth="1.4"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("pointer-events-none", className)}
    >
      {d.body}
    </svg>
  );
}
