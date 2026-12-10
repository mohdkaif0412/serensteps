"use client";

import { useId, useState } from "react";
import { cn } from "@/lib/utils";

export type AccordionItem = {
  question: string;
  answer: string;
};

/**
 * Accessible single-open disclosure list. Keyboard operable (native buttons),
 * proper aria-expanded / aria-controls wiring, reduced-motion aware. Every
 * answer is server-rendered, open or not — see the panel below.
 * Questions are set upright and calm; a plus that folds into a minus says
 * which rows are open, and an ember rule marks your place.
 */
export function Accordion({
  items,
  defaultOpen = 0,
}: {
  items: AccordionItem[];
  defaultOpen?: number | null;
}) {
  const [open, setOpen] = useState<number | null>(defaultOpen);
  const baseId = useId();

  return (
    <div className="border-t border-forest/15">
      {items.map((item, i) => {
        const isOpen = open === i;
        const buttonId = `${baseId}-button-${i}`;
        const panelId = `${baseId}-panel-${i}`;
        return (
          <div
            key={i}
            className={cn(
              "relative border-b border-forest/15 transition-colors duration-500 ease-soft",
              isOpen && "bg-cream/70",
            )}
          >
            {/* A short ember rule marks the open question, like a finger
                keeping your place on the page. */}
            <span
              aria-hidden="true"
              className={cn(
                "absolute left-0 top-5 h-8 w-[3px] origin-top rounded-full bg-ember transition-transform duration-500 ease-soft",
                isOpen ? "scale-y-100" : "scale-y-0",
              )}
            />
            <h3 className="m-0">
              <button
                id={buttonId}
                type="button"
                aria-expanded={isOpen}
                aria-controls={panelId}
                onClick={() => setOpen(isOpen ? null : i)}
                className="group flex min-h-14 w-full items-center justify-between gap-6 py-5 pl-5 pr-2 text-left sm:pl-7 sm:pr-4"
              >
                <span className="font-display text-[1.18rem] leading-snug text-forest transition-colors duration-300 group-hover:text-ember sm:text-[1.3rem]">
                  {item.question}
                </span>
                {/* Plus and minus: the upright stroke folds away when open. */}
                <span
                  aria-hidden="true"
                  className={cn(
                    "relative grid size-10 shrink-0 place-items-center rounded-full border transition-colors duration-300",
                    isOpen
                      ? "border-ember bg-ember text-paper"
                      : "border-forest/25 text-forest group-hover:border-ember group-hover:text-ember",
                  )}
                >
                  <span className="absolute h-[1.5px] w-3.5 rounded-full bg-current" />
                  <span
                    className={cn(
                      "absolute h-3.5 w-[1.5px] rounded-full bg-current transition-transform duration-300 ease-soft",
                      isOpen ? "scale-y-0" : "scale-y-100",
                    )}
                  />
                </span>
              </button>
            </h3>

            {/* Always in the DOM, collapsed with CSS. The answer used to be
                unmounted while closed, so the server HTML carried one answer
                out of thirteen — crawlers that don't run JavaScript (most AI
                bots) saw questions with no answers, and the FAQPage JSON-LD
                described text that wasn't on the page. `inert` keeps a closed
                answer out of the tab order and the accessibility tree, exactly
                as unmounting did. Reduced motion is handled by the global
                transition floor in globals.css. */}
            <div
              id={panelId}
              role="region"
              aria-labelledby={buttonId}
              inert={!isOpen}
              className={cn(
                "grid transition-[grid-template-rows,opacity] duration-[350ms] ease-soft",
                isOpen ? "grid-rows-[1fr] opacity-100" : "grid-rows-[0fr] opacity-0",
              )}
            >
              <div className="overflow-hidden">
                <p className="max-w-[62ch] pb-7 pl-5 pr-14 text-[1.05rem] leading-[1.8] text-muted sm:pl-7 sm:pr-20">
                  {item.answer}
                </p>
              </div>
            </div>
          </div>
        );
      })}
    </div>
  );
}
