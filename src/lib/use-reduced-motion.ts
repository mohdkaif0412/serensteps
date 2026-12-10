"use client";

import { useSyncExternalStore } from "react";
import { useReducedMotion } from "motion/react";

const noopSubscribe = () => () => {};

/**
 * `useReducedMotion()`, made safe to branch on during render.
 *
 * The server can't know the preference, so it renders the motion version. If
 * the client's first render already took the reduced branch, its styles would
 * differ from the HTML and React would report a hydration mismatch (and leave
 * the server's attributes in place). This returns `false` for the server render
 * and the hydration pass, then the real preference straight after. The global
 * `prefers-reduced-motion` floor in globals.css keeps that first frame still.
 */
export function useReducedMotionSafe(): boolean {
  const prefersReduced = useReducedMotion();
  const hydrated = useSyncExternalStore(
    noopSubscribe,
    () => true,
    () => false,
  );
  return hydrated && Boolean(prefersReduced);
}
