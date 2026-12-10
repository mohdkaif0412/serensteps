import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * A quiet section label led by a small stepping stone. Sentence case, not
 * letter-spaced capitals — use sparingly; most redesigned sections don't need
 * one at all.
 *
 * Tone flips with the surface: mint-deep on light (5.7:1), mint-pale on forest.
 */
export function Eyebrow({
  children,
  tone = "dark",
  className,
  as: Tag = "p",
}: {
  children: ReactNode;
  /** `light` for forest surfaces. */
  tone?: "dark" | "light";
  className?: string;
  /**
   * `span` when the eyebrow sits *inside* a heading as its kicker — it then
   * becomes part of the heading text (e.g. "About Serene Steps: A gentle place
   * to heal and grow"), which is what search engines and screen readers read.
   * Laid out as its own line so it looks identical to the standalone `p`.
   */
  as?: "p" | "span";
}) {
  return (
    <Tag
      className={cn(
        "mb-3 items-center gap-2.5 text-[0.95rem] font-semibold tracking-[0.01em]",
        Tag === "span" ? "flex w-fit leading-normal" : "inline-flex",
        tone === "light" ? "text-mint-pale" : "text-mint-deep",
        className,
      )}
    >
      {/* A small stepping stone rather than a dash — the path motif in miniature. */}
      <svg
        viewBox="0 0 16 10"
        className={cn("h-2.5 w-4 shrink-0", tone === "light" ? "text-mint" : "text-mint-deep")}
        aria-hidden="true"
      >
        <path
          d="M2 6.2C1.4 3.6 4.6 1.4 8.4 1.6c3.9.2 6.3 2.1 5.6 4.4-.6 2-3.6 2.8-6.6 2.6C4.6 8.4 2.5 7.9 2 6.2Z"
          fill="currentColor"
        />
      </svg>
      {children}
    </Tag>
  );
}

/**
 * An `Eyebrow` set inside a heading as its kicker, plus a separator only
 * assistive tech and text extractors see — so the heading reads
 * "Kicker: Title" rather than "Kicker Title".
 */
export function HeadingKicker({
  children,
  className,
  tone,
}: {
  children: ReactNode;
  className?: string;
  tone?: "dark" | "light";
}) {
  return (
    <>
      <Eyebrow as="span" tone={tone} className={className}>
        {children}
      </Eyebrow>
      <span className="sr-only">: </span>
    </>
  );
}
