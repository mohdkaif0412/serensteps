"use client";

import Link from "next/link";
import { useId, useRef, useState, type KeyboardEvent } from "react";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Stone } from "@/components/ui/Stone";
import { HandIcon } from "@/components/ui/HandIcon";
import { Botanical } from "@/components/ui/Botanical";
import { Reveal } from "@/components/ui/Reveal";
import type { Audience } from "@/lib/content/home";
import { cn } from "@/lib/utils";

/**
 * Who we help — four audiences as a large typographic list. Pointing at one
 * (or focusing / tapping it) changes the picture and the note beside it.
 *
 * A proper tabs pattern: arrow keys move between audiences, Home/End jump, and
 * every panel is server-rendered in the HTML (inactive ones `hidden`), so all
 * four descriptions and links are crawlable and work without JavaScript as far
 * as reading goes.
 */
export function WhoWeHelp({
  audiences,
  heading,
  intro,
  reflective,
}: {
  audiences: Audience[];
  heading: string;
  intro: string;
  reflective: { line: string; label: string; href: string };
}) {
  const [active, setActive] = useState(0);
  const base = useId();
  const tabs = useRef<(HTMLButtonElement | null)[]>([]);

  const onKey = (event: KeyboardEvent<HTMLButtonElement>) => {
    const last = audiences.length - 1;
    const to =
      event.key === "ArrowDown" || event.key === "ArrowRight"
        ? (active + 1) % audiences.length
        : event.key === "ArrowUp" || event.key === "ArrowLeft"
          ? (active - 1 + audiences.length) % audiences.length
          : event.key === "Home"
            ? 0
            : event.key === "End"
              ? last
              : null;
    if (to === null) return;
    event.preventDefault();
    setActive(to);
    tabs.current[to]?.focus();
  };

  return (
    <section className="relative overflow-hidden bg-paper pb-20 pt-24 sm:pb-28 sm:pt-32">
      <Botanical
        name="sprig"
        className="absolute -right-8 top-10 hidden w-56 rotate-12 text-sage-deep/50 lg:block"
      />
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          {/* The list */}
          <div className="min-w-0 lg:col-span-6 xl:col-span-5">
            <Reveal>
              <h2 className="font-display text-title text-forest">{heading}</h2>
              <p className="mt-4 max-w-[46ch] text-lg leading-[1.7] text-muted">{intro}</p>
            </Reveal>

            <div
              role="tablist"
              aria-orientation="vertical"
              aria-label="Who we help"
              className="mt-10 flex gap-2 overflow-x-auto pb-2 lg:mt-12 lg:flex-col lg:gap-0 lg:overflow-visible lg:pb-0"
            >
              {audiences.map((a, i) => {
                const selected = i === active;
                return (
                  <button
                    key={a.key}
                    ref={(el) => {
                      tabs.current[i] = el;
                    }}
                    role="tab"
                    id={`${base}-tab-${i}`}
                    aria-selected={selected}
                    aria-controls={`${base}-panel-${i}`}
                    tabIndex={selected ? 0 : -1}
                    onClick={() => setActive(i)}
                    onFocus={() => setActive(i)}
                    // Hover previews on devices that have it; touch uses tap.
                    onPointerEnter={(e) => {
                      if (e.pointerType === "mouse") setActive(i);
                    }}
                    onKeyDown={onKey}
                    className={cn(
                      "group flex shrink-0 items-center gap-4 text-left transition-colors duration-500",
                      // Phones: a row of pills. Desktop: big typographic lines.
                      "min-h-11 rounded-full border px-4 py-2 lg:rounded-none lg:border-0 lg:border-b lg:border-forest/10 lg:px-0 lg:py-5",
                      selected
                        ? "border-forest bg-forest text-paper lg:bg-transparent lg:text-forest"
                        : "border-field/50 text-muted hover:text-forest",
                    )}
                  >
                    <Stone
                      tone={selected ? "ember" : "paper"}
                      shape={i}
                      className="hidden size-12 lg:inline-grid"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </Stone>
                    <span className="font-semibold lg:font-display lg:text-[clamp(1.9rem,2.9vw,2.7rem)] lg:font-normal lg:leading-[1.05] lg:tracking-[-0.025em]">
                      {a.label}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className={cn(
                        "ml-auto hidden size-6 text-ember transition-all duration-500 lg:block",
                        selected ? "translate-x-0 opacity-100" : "-translate-x-3 opacity-0",
                      )}
                    />
                  </button>
                );
              })}
            </div>

            {/* Non-clinical work is deliberately not a fifth audience. */}
            <p className="mt-8 hidden max-w-[52ch] text-[0.95rem] text-muted lg:block">
              {reflective.line}{" "}
              <Link href={reflective.href} className="link-underline font-semibold text-forest">
                {reflective.label}
              </Link>
            </p>
          </div>

          {/* The picture and the note */}
          <div className="relative min-w-0 lg:col-span-6 xl:col-span-6 xl:col-start-7">
            <div className="relative aspect-[4/3] w-full sm:aspect-[16/11] lg:aspect-[5/6]">
              {audiences.map((a, i) => (
                <div
                  key={a.key}
                  aria-hidden="true"
                  className={cn(
                    "absolute inset-0 transition-opacity duration-700 ease-soft",
                    i === active ? "opacity-100" : "opacity-0",
                  )}
                >
                  {a.image ? (
                    <Photo
                      image={{ ...a.image, alt: "" }}
                      mask="window"
                      position={a.position}
                      sizes="(max-width: 1024px) 92vw, 46vw"
                      className="h-full w-full shadow-lift"
                    />
                  ) : (
                    <AssessmentArt />
                  )}
                </div>
              ))}
            </div>

            {audiences.map((a, i) => (
              <div
                key={a.key}
                role="tabpanel"
                id={`${base}-panel-${i}`}
                aria-labelledby={`${base}-tab-${i}`}
                hidden={i !== active}
                className="paper-note relative z-10 mx-3 -mt-16 rounded-[0.35rem] p-6 sm:mx-8 sm:p-8 lg:absolute lg:-bottom-10 lg:-left-16 lg:mx-0 lg:mt-0 lg:w-[min(30rem,82%)] lg:-rotate-[1.2deg]"
              >
                <p className="text-lg leading-[1.65] text-forest">{a.summary}</p>
                <ul className="mt-4 space-y-1.5 text-[1rem] text-muted">
                  {a.glimpses.map((g) => (
                    <li key={g} className="flex items-start gap-2.5">
                      <HandIcon name="check" className="mt-0.5 size-5 text-mint-deep" />
                      {g}
                    </li>
                  ))}
                </ul>
                <Link
                  href={a.href}
                  className="group mt-5 inline-flex min-h-11 items-center gap-2 font-semibold text-ember"
                >
                  <span className="link-underline">{a.linkLabel}</span>
                  <ArrowRight
                    aria-hidden="true"
                    className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                  />
                </Link>
              </div>
            ))}
          </div>
        </div>

        <p className="mt-10 max-w-[52ch] text-[0.95rem] text-muted lg:hidden">
          {reflective.line}{" "}
          <Link href={reflective.href} className="link-underline font-semibold text-forest">
            {reflective.label}
          </Link>
        </p>
      </Container>
    </section>
  );
}

/** Assessments have no photograph: a notebook, a pencil and three stones. */
function AssessmentArt() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[0.75rem] rounded-tr-[9rem] bg-linen shadow-lift sm:rounded-tr-[14rem]">
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_85%_5%,rgb(242_194_123/0.45),transparent_60%)]" />
      <svg
        viewBox="0 0 400 480"
        className="absolute inset-0 h-full w-full"
        fill="none"
        stroke="var(--color-forest)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* notebook */}
        <path d="M92 132c58-6 128-6 196 2 6 82 6 166-2 250-66 6-132 6-196-2-6-84-6-168 2-250Z" fill="var(--color-cream)" />
        <path d="M118 128v258" stroke="var(--color-ember)" strokeOpacity="0.6" />
        {[178, 214, 250, 286, 322].map((y) => (
          <path key={y} d={`M140 ${y}c40-2 86 2 124-1`} strokeOpacity="0.35" />
        ))}
        {/* a small chart being drawn */}
        <path d="M146 300c20-18 34-8 50-26s30-6 44-28 26-10 34-22" stroke="var(--color-mint-deep)" strokeWidth="2.6" />
        {/* pencil */}
        <path d="M262 96l70-46 12 16-70 48-16 4 4-22Z" fill="var(--color-sunlight)" />
        <path d="M262 96l12 16" />
        {/* stones */}
        <path d="M70 420c-2-12 10-20 26-20s26 8 24 18-12 14-26 14-22-4-24-12Z" fill="var(--color-sage)" />
        <path d="M150 432c0-9 9-14 20-14 10 0 17 6 16 13-1 8-9 10-18 10s-18-2-18-9Z" fill="var(--color-dawn)" />
        <path d="M216 428c0-6 6-10 13-10s12 4 12 9-6 8-13 8-12-2-12-7Z" fill="var(--color-mint-pale)" />
      </svg>
    </div>
  );
}
