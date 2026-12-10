"use client";

import { usePathname } from "next/navigation";

/**
 * `usePathname()`, with the homepage always reported as "/".
 *
 * When Vercel regenerates the ISR homepage in the background, Next renders it
 * with the route path "/index" (the page payload records it as
 * `"c":["","index"]`), while the browser reports "/". Any markup that depends on
 * the path — the active nav link — then differs between the server HTML and
 * the first client render, React throws hydration error #418 and re-renders
 * that tree on the client. Use this hook for any path-dependent markup.
 */
export function useSitePathname(): string {
  const pathname = usePathname() ?? "/";
  return pathname === "/index" ? "/" : pathname;
}
