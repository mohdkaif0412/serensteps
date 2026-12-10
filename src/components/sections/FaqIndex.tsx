"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type FaqTopic = { id: string; label: string; count: number };

/**
 * The FAQ's table of contents. Plain in-page links (they work without
 * JavaScript); once hydrated, the topic you're reading is marked with
 * `aria-current` and a small ember stone, so the index doubles as a "you are
 * here" on a long page.
 */
export function FaqIndex({ topics }: { topics: FaqTopic[] }) {
  const [active, setActive] = useState<string | null>(topics[0]?.id ?? null);

  useEffect(() => {
    const sections = topics
      .map((topic) => document.getElementById(topic.id))
      .filter((el): el is HTMLElement => Boolean(el));
    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
        if (visible[0]) setActive(visible[0].target.id);
      },
      // A band across the upper part of the viewport: the topic whose heading
      // has most recently passed into it is the one being read.
      { rootMargin: "-20% 0px -60% 0px" },
    );
    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [topics]);

  return (
    <nav aria-label="FAQ topics">
      <p className="text-[0.95rem] font-semibold text-mint-deep">Topics</p>
      <ol className="mt-3 border-l border-forest/15">
        {topics.map((topic, i) => {
          const current = active === topic.id;
          return (
            <li key={topic.id} className="relative">
              <span
                aria-hidden="true"
                className={cn(
                  "absolute -left-[5px] top-1/2 size-2.5 -translate-y-1/2 rounded-[45%_55%_50%_50%] bg-ember transition-[opacity,transform] duration-500 ease-soft",
                  current ? "scale-100 opacity-100" : "scale-50 opacity-0",
                )}
              />
              <a
                href={`#${topic.id}`}
                aria-current={current ? "location" : undefined}
                className={cn(
                  "flex min-h-11 items-baseline gap-3 py-2 pl-5 pr-2 text-[1.02rem] leading-snug transition-colors duration-300",
                  current ? "font-semibold text-forest" : "text-muted hover:text-forest",
                )}
              >
                <span aria-hidden="true" className="w-5 shrink-0 font-display text-[0.95rem] text-mint-deep">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <span>
                  {topic.label}
                  <span className="sr-only">, {topic.count} questions</span>
                </span>
              </a>
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
