"use client";

import { useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";

type Cues = { in: string; hold: string; out: string };

/** 4s in · 4s hold · 6s out — matches the `breathe` keyframes in globals.css. */
const PHASES: { key: keyof Cues; ms: number }[] = [
  { key: "in", ms: 4000 },
  { key: "hold", ms: 4000 },
  { key: "out", ms: 6000 },
];

/**
 * The sun at the end of the path, which doubles as a breathing guide.
 *
 * Nothing moves until the visitor asks: pressing the button starts the sun
 * swelling and settling on a 4–4–6 rhythm, with the cue spoken to screen
 * readers through a polite live region. Under prefers-reduced-motion the sun
 * stays still (the global CSS floor) but the written cues still change, so
 * the exercise works without any motion at all.
 */
export function BreathingSun({
  label,
  stopLabel,
  cues,
  note,
  className,
}: {
  label: string;
  stopLabel: string;
  cues: Cues;
  note: string;
  className?: string;
}) {
  const [on, setOn] = useState(false);
  const [phase, setPhase] = useState(0);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    if (!on) return;
    let i = 0;
    setPhase(0);
    const step = () => {
      timer.current = setTimeout(() => {
        i = (i + 1) % PHASES.length;
        setPhase(i);
        step();
      }, PHASES[i].ms);
    };
    step();
    return () => {
      if (timer.current) clearTimeout(timer.current);
    };
  }, [on]);

  return (
    <div className={cn("relative flex flex-col items-center", className)}>
      <div className="relative grid size-64 place-items-center sm:size-80">
        {/* Halo — the light reaching outward */}
        <div
          aria-hidden="true"
          className="absolute inset-0 rounded-full bg-[radial-gradient(circle,rgb(242_194_123/0.55)_0%,rgb(242_194_123/0.18)_45%,transparent_70%)]"
        />
        {/* The sun itself */}
        <div
          aria-hidden="true"
          data-on={on}
          className="breathe sun-rise absolute inset-[18%] rounded-full bg-[radial-gradient(circle_at_40%_35%,#fbe3b4,var(--color-sunlight)_55%,#e9a95a)] shadow-glow"
        />
        <p
          aria-live="polite"
          className="relative font-display text-2xl text-forest-deep [font-variation-settings:'SOFT'_100]"
        >
          {on ? cues[PHASES[phase].key] : <span className="sr-only">{note}</span>}
        </p>
      </div>
      <button
        type="button"
        onClick={() => setOn((v) => !v)}
        aria-pressed={on}
        className="mt-2 inline-flex min-h-11 items-center gap-2 rounded-full border border-forest/30 bg-paper/70 px-5 py-2 text-[0.95rem] font-semibold text-forest transition-colors hover:border-forest hover:bg-paper"
      >
        <span
          aria-hidden="true"
          className={cn("size-2 rounded-full", on ? "bg-ember" : "bg-mint-deep")}
        />
        {on ? stopLabel : label}
      </button>
      <p className="mt-3 max-w-[30ch] text-center text-[0.95rem] text-muted">{note}</p>
    </div>
  );
}
