import { HeartHandshake, Phone } from "lucide-react";
import { crisisCopy, helplines } from "@/lib/content/crisis";
import { cn } from "@/lib/utils";

/**
 * The crisis notice, naming real helplines with tap-to-call links.
 *
 * `onForest` for the deep-green footer band; the default is a light panel for
 * articles, topic pages and Resources. Numbers come from src/lib/content/crisis.ts
 * only — never type a helpline number into a page.
 *
 * Calm, not alarming — but never small: the numbers are set large in the
 * display face and every one is a 44px tap target.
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
  const HeadingTag = onForest ? "p" : "h2";
  return (
    <aside
      aria-labelledby={headingId}
      className={cn(
        "relative overflow-hidden rounded-[0.5rem] border p-6 sm:p-8",
        onForest
          ? "on-forest border-mint/30 bg-paper/[0.05]"
          : "border-forest/15 bg-cream shadow-paper",
        className,
      )}
    >
      {/* A steady bar down the left edge — the one place it says "important". */}
      <span
        aria-hidden="true"
        className={cn(
          "absolute inset-y-0 left-0 w-1.5",
          onForest ? "bg-sunlight" : "bg-ember",
        )}
      />

      <div className="flex items-start gap-4">
        <span
          className={cn(
            "grid size-11 shrink-0 place-items-center rounded-[46%_54%_48%_52%/55%_45%_55%_45%]",
            onForest ? "bg-sunlight/15 text-sunlight" : "bg-dawn text-ember",
          )}
        >
          <HeartHandshake className="size-5" strokeWidth={1.75} aria-hidden="true" />
        </span>
        <div className="min-w-0">
          {/* A heading in the page, a styled label in the footer: on pages
              that carry both, the outline would otherwise list it twice. */}
          <HeadingTag
            id={headingId}
            className={cn(
              "font-display text-[1.45rem] leading-tight sm:text-[1.6rem]",
              onForest ? "text-paper" : "text-forest",
            )}
          >
            {crisisCopy.heading}
          </HeadingTag>
          <p
            className={cn(
              "mt-2 max-w-[60ch] text-[1.02rem] leading-relaxed",
              onForest ? "text-mint-pale" : "text-muted",
            )}
          >
            {crisisCopy.lead}
          </p>
        </div>
      </div>

      <ul
        className={cn(
          "mt-6 grid gap-6 border-t pt-6 sm:grid-cols-2 sm:gap-8",
          onForest ? "border-mint/20" : "border-forest/10",
        )}
      >
        {helplines.map((line) => (
          <li key={line.name}>
            <p className={cn("font-semibold", onForest ? "text-paper" : "text-forest")}>
              {line.name}
            </p>
            <p className="mt-1 flex flex-wrap items-center gap-x-3 gap-y-1">
              {line.numbers.map((number, i) => (
                <span key={number.tel} className="inline-flex items-center gap-x-3">
                  {i > 0 && (
                    <span className={onForest ? "text-mint-pale" : "text-muted"}>or</span>
                  )}
                  <a
                    href={`tel:${number.tel}`}
                    aria-label={`Call ${line.name} on ${number.display}`}
                    className={cn(
                      "inline-flex min-h-11 items-center gap-2 font-display text-[1.6rem] leading-none underline decoration-[1.5px] underline-offset-[0.2em] [font-variation-settings:'SOFT'_100]",
                      onForest
                        ? "text-sunlight decoration-sunlight/50 hover:decoration-sunlight"
                        : "text-ember decoration-ember/40 hover:decoration-ember",
                    )}
                  >
                    <Phone className="size-4 shrink-0" strokeWidth={2} aria-hidden="true" />
                    {number.display}
                  </a>
                </span>
              ))}
            </p>
            <p
              className={cn(
                "mt-1 text-[0.95rem] leading-relaxed",
                onForest ? "text-mint-pale" : "text-muted",
              )}
            >
              {line.detail}
            </p>
          </li>
        ))}
      </ul>
    </aside>
  );
}
