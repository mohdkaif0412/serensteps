"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type GuideTocItem = { id: string; label: string };

/**
 * "On this page" for a topic guide. Plain anchor links, server-rendered — the
 * client layer only marks which part you're reading, with one
 * IntersectionObserver (nothing runs on scroll).
 *
 * Desktop: a sticky column beside the article. Mobile: a native <details> at
 * the top, closed by default, so it costs no height until it's wanted.
 */
export function GuideToc({ items }: { items: GuideTocItem[] }) {
  const [active, setActive] = useState(items[0]?.id ?? "");

  useEffect(() => {
    const targets = items
      .map((item) => document.getElementById(item.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!targets.length) return;
    const observer = new IntersectionObserver(
      (records) => {
        const visible = records
          .filter((record) => record.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]?.target.id) setActive(visible[0].target.id);
      },
      { rootMargin: "-20% 0px -65% 0px", threshold: 0 },
    );
    targets.forEach((target) => observer.observe(target));
    return () => observer.disconnect();
  }, [items]);

  const list = (
    <ol className="space-y-0.5">
      {items.map((item, i) => {
        const current = item.id === active;
        return (
          <li key={item.id}>
            <a
              href={`#${item.id}`}
              aria-current={current ? "location" : undefined}
              className={cn(
                "group grid min-h-11 grid-cols-[1.75rem_1fr] items-baseline py-2 text-[0.98rem] leading-snug transition-colors duration-300",
                current ? "font-semibold text-forest" : "text-muted hover:text-forest",
              )}
            >
              <span
                aria-hidden="true"
                className={cn(
                  "font-display text-[0.95rem] transition-colors duration-300",
                  current ? "text-ember" : "text-hint",
                )}
              >
                {String(i + 1).padStart(2, "0")}
              </span>
              <span>{item.label}</span>
            </a>
          </li>
        );
      })}
    </ol>
  );

  return (
    <>
      <details className="group/toc rounded-[0.5rem] border border-forest/15 bg-cream lg:hidden">
        <summary className="flex min-h-12 cursor-pointer list-none items-center justify-between px-5 font-semibold text-forest [&::-webkit-details-marker]:hidden">
          On this page
          <span
            aria-hidden="true"
            className="font-display text-xl text-ember transition-transform duration-300 group-open/toc:rotate-45"
          >
            +
          </span>
        </summary>
        <nav aria-label="On this page" className="border-t border-forest/10 px-5 pb-3 pt-2">
          {list}
        </nav>
      </details>

      <nav aria-label="On this page" className="hidden lg:block">
        <p className="border-b border-forest/15 pb-3 font-display text-[1.15rem] text-forest">
          On this page
        </p>
        <div className="mt-3">{list}</div>
      </nav>
    </>
  );
}
