import { Reveal } from "@/components/ui/Reveal";
import { Stone } from "@/components/ui/Stone";
import { values } from "@/lib/content/about";
import { cn } from "@/lib/utils";

/** Each stretch of path between two stones leans a little differently. */
const SEGMENTS = [
  "M32 0C52 40 10 80 30 130S56 210 32 260",
  "M32 0C10 46 56 92 34 140S8 214 32 260",
  "M32 0C48 56 18 96 36 150S50 220 32 260",
];

/**
 * The six values as stepping stones across the page — Safety first, Closure
 * last, because that's the arc of a course of work. A pencilled path winds
 * from one numbered stone to the next; the values sit to either side of it,
 * alternating, so the eye walks the path rather than scanning a grid.
 *
 * Each row draws its own stretch of path, stretched to the row's height, so
 * the line always lands on the next stone whatever the text length. Below `lg`
 * the path runs down the left edge with every value on its right.
 *
 * Static and server-rendered: only the text settles in as it arrives.
 */
export function ValuesWave() {
  const last = values.length - 1;
  return (
    <ol className="relative">
      {values.map((value, i) => {
        const left = i % 2 === 0;
        return (
          <li
            key={value.title}
            className={cn(
              "relative grid grid-cols-[3.5rem_1fr] gap-x-5 lg:grid-cols-[1fr_6rem_1fr] lg:gap-x-6",
              i < last ? "pb-14 lg:pb-10" : "pb-0",
            )}
          >
            {/* The stone, and the path on to the next one */}
            <div className="relative col-start-1 row-start-1 flex justify-center lg:col-start-2">
              <Stone tone={i === last ? "ember" : "paper"} shape={i} className="relative z-10">
                {String(i + 1).padStart(2, "0")}
              </Stone>
              {i < last && (
                <svg
                  aria-hidden="true"
                  viewBox="0 0 64 260"
                  preserveAspectRatio="none"
                  className="absolute left-1/2 top-14 h-full w-16 lg:h-[calc(100%-1rem)] -translate-x-1/2 overflow-visible"
                >
                  <path
                    d={SEGMENTS[i % SEGMENTS.length]}
                    fill="none"
                    stroke="var(--color-mint-deep)"
                    strokeOpacity="0.6"
                    strokeWidth="1.6"
                    strokeDasharray="2 7"
                    strokeLinecap="round"
                    vectorEffect="non-scaling-stroke"
                  />
                </svg>
              )}
            </div>

            <Reveal
              delay={0.04}
              className={cn(
                "col-start-2 row-start-1 pt-2 lg:pt-1",
                left ? "lg:col-start-1 lg:text-right" : "lg:col-start-3",
              )}
            >
              <h3 className="font-display text-[clamp(1.6rem,2.4vw,2rem)] leading-[1.1] text-forest">
                {value.title}
              </h3>
              <p className="mt-2 text-[0.95rem] font-semibold leading-snug text-mint-deep">
                {value.keywords}
              </p>
              <p
                className={cn(
                  "mt-3 max-w-[40ch] text-[1.05rem] leading-[1.75] text-muted",
                  left && "lg:ml-auto",
                )}
              >
                {value.text}
              </p>
            </Reveal>
          </li>
        );
      })}
    </ol>
  );
}
