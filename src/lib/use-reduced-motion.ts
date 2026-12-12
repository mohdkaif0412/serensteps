"use client";

import { useSyncExternalStore } from "react";

const QUERY = "(prefers-reduced-motion: reduce)";

function subscribe(onChange: () => void) {
  const media = window.matchMedia(QUERY);
  media.addEventListener("change", onChange);
  return () => media.removeEventListener("change", onChange);
}

/**
 * The reader's `prefers-reduced-motion` preference, made safe to branch on
 * during render.
 *
 * The server can't know the preference, so it renders the motion version. If
 * the client's first render already took the reduced branch, its styles would
 * differ from the HTML and React would report a hydration mismatch (and leave
 * the server's attributes in place). This returns `false` for the server render
 * and the hydration pass (the server snapshot), then the real preference
 * straight after, and follows it if it changes. The global
 * `prefers-reduced-motion` floor in globals.css keeps that first frame still.
 *
 * Plain `matchMedia`, not Framer Motion's hook: the header uses this on every
 * page, and it shouldn't pull the animation library into the shared bundle.
 */
export function useReducedMotionSafe(): boolean {
  return useSyncExternalStore(
    subscribe,
    () => window.matchMedia(QUERY).matches,
    () => false,
  );
}
