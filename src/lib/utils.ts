import { clsx, type ClassValue } from "clsx";
import { extendTailwindMerge } from "tailwind-merge";

/**
 * tailwind-merge has to be told about the theme's custom font sizes
 * (globals.css `--text-*`), or it reads `text-lede` as a colour and drops it
 * whenever a real colour class (`text-forest`) follows it.
 */
const twMerge = extendTailwindMerge({
  extend: {
    theme: {
      text: ["hero", "display", "title", "lede"],
    },
  },
});

/**
 * Merge Tailwind class names, resolving conflicts (later wins).
 * Use everywhere instead of manual template strings.
 */
export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

/** Turn a title into a clean, human-readable URL slug. */
export function slugify(input: string) {
  return input
    .toLowerCase()
    .trim()
    .replace(/['"]/g, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

/** Format a date as e.g. "18 July 2026" for display. */
export function formatDate(date: Date | string | number) {
  return new Intl.DateTimeFormat("en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
  }).format(new Date(date));
}

/** Words in an HTML string: tags and entities stripped, punctuation-only tokens ignored. */
export function countWords(html: string) {
  return html
    .replace(/<[^>]*>/g, " ")
    .replace(/&[a-z#0-9]+;/gi, " ")
    .split(/\s+/)
    .filter((token) => /[\p{L}\p{N}]/u.test(token)).length;
}

/**
 * Reading time in whole minutes, rounded up: 210 words a minute, a typical
 * rate for careful reading of non-fiction on screen. A 290-word piece is
 * "2 min", not "1 min". Always computed from the live body, never stored.
 */
export function readingMinutes(html: string) {
  return Math.max(1, Math.ceil(countWords(html) / 210));
}

/** Format a date as YYYY-MM-DD for <input type="date">. */
export function toDateInputValue(date: Date | string | number) {
  const d = new Date(date);
  const yyyy = d.getFullYear();
  const mm = String(d.getMonth() + 1).padStart(2, "0");
  const dd = String(d.getDate()).padStart(2, "0");
  return `${yyyy}-${mm}-${dd}`;
}
