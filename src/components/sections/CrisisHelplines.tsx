import { HeartHandshake, Phone } from "lucide-react";
import { crisisCopy, helplines } from "@/lib/content/crisis";
import { cn } from "@/lib/utils";

/**
 * The crisis notice, naming real helplines with tap-to-call links.
 *
 * `onForest` for the deep-green footer band; the default is a light panel for
 * articles, topic pages and Resources. Numbers come from src/lib/content/crisis.ts
 * only — never type a helpline number into a page.
 */
export function CrisisHelplines({
  onForest = false,
  className,
}: {
  onForest?: boolean;
  className?: string;
}) {
  // The footer and an in-page panel can share a page, so ids differ by variant.
  const headingId = onForest ? "crisis-heading-footer" : "crisis-heading";
  return (
    <aside
      aria-labelledby={headingId}
      className={cn(
        "flex flex-col gap-4 rounded-2xl border p-5 sm:flex-row sm:items-start sm:gap-5 sm:p-6",
        onForest ? "border-mint/25 bg-paper/[0.04]" : "border-mint-deep/25 bg-mint-soft",
        className,
      )}
    >
      <span
        className={cn(
          "grid size-10 shrink-0 place-items-center rounded-full",
          onForest ? "bg-mint/15 text-mint" : "bg-paper text-mint-deep",
        )}
      >
        <HeartHandshake className="size-5" strokeWidth={1.75} aria-hidden="true" />
      </span>
      <div className="min-w-0 flex-1">
        <h2
          id={headingId}
          className={cn(
            "text-base font-semibold",
            onForest ? "text-paper" : "text-forest",
          )}
        >
          {crisisCopy.heading}
        </h2>
        <p
          className={cn(
            "mt-1 text-sm leading-relaxed",
            onForest ? "text-sage/90" : "text-muted",
          )}
        >
          {crisisCopy.lead}
        </p>
        <ul className="mt-3 grid gap-3 sm:grid-cols-2">
          {helplines.map((line) => (
            <li key={line.name} className="text-sm leading-relaxed">
              <span className={cn("font-semibold", onForest ? "text-paper" : "text-forest")}>
                {line.name}:{" "}
              </span>
              {line.numbers.map((number, i) => (
                <span key={number.tel}>
                  {i > 0 && <span className={onForest ? "text-sage/80" : "text-muted"}> or </span>}
                  <a
                    href={`tel:${number.tel}`}
                    className={cn(
                      "inline-flex items-center gap-1 font-semibold underline underline-offset-2",
                      onForest ? "text-mint" : "text-mint-deep",
                    )}
                  >
                    <Phone className="size-3.5" strokeWidth={2} aria-hidden="true" />
                    {number.display}
                  </a>
                </span>
              ))}
              <span className={cn("block", onForest ? "text-sage/80" : "text-muted")}>
                {line.detail}
              </span>
            </li>
          ))}
        </ul>
      </div>
    </aside>
  );
}
