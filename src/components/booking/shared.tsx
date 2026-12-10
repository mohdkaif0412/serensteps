"use client";

import type { ReactNode } from "react";
import { Check } from "lucide-react";
import { cn } from "@/lib/utils";

/**
 * The small pieces both booking shells share. Matching the contact form's
 * fields (see ContactForm) — wells pressed into a cream sheet — so the two
 * never look like different sites.
 */

export const bookingField =
  "min-h-12 w-full rounded-[0.6rem] border border-field bg-paper px-4 py-3 text-[1.02rem] text-forest placeholder:text-hint shadow-[inset_0_1px_2px_rgba(60,40,20,0.05)] transition-colors duration-200 focus:border-forest focus:bg-cream aria-[invalid=true]:border-red-700";

export function BookingField({
  label,
  htmlFor,
  error,
  hint,
  children,
}: {
  label: string;
  htmlFor: string;
  error?: string;
  hint?: string;
  children: ReactNode;
}) {
  return (
    <div>
      <label htmlFor={htmlFor} className="mb-2 block text-base font-semibold text-forest">
        {label}
      </label>
      {children}
      {hint && !error && (
        <p id={`${htmlFor}-hint`} className="mt-1.5 text-[0.9rem] text-muted">
          {hint}
        </p>
      )}
      {error && (
        <p id={`${htmlFor}-error`} className="mt-1.5 text-[0.95rem] text-red-700" role="alert">
          {error}
        </p>
      )}
    </div>
  );
}

/**
 * A pickable card — used for session types and for how you'd like to meet.
 * Set like a line in a printed menu: a ruled paper slip, the title in the
 * display face. Selected state is a forest fill rather than a mint outline:
 * mint only reaches 2.1:1 on paper, so it can carry a large fill but never a
 * thin border that has to be seen.
 */
export function OptionCard({
  title,
  description,
  meta,
  selected,
  onClick,
  icon,
}: {
  title: string;
  description?: string;
  meta?: string;
  selected?: boolean;
  onClick: () => void;
  icon?: ReactNode;
}) {
  return (
    <button
      type="button"
      onClick={onClick}
      aria-pressed={selected}
      className={cn(
        "group flex min-h-14 w-full items-start gap-3 rounded-[0.6rem] border p-4 text-left transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:shadow-paper @md:gap-4 @md:px-5",
        selected
          ? "border-forest bg-forest text-paper shadow-paper"
          : "border-forest/15 bg-paper hover:border-ember/50",
      )}
    >
      {icon && (
        <span
          className={cn(
            "mt-0.5 grid shrink-0 place-items-center transition-colors",
            selected ? "text-mint" : "text-mint-deep",
          )}
        >
          {icon}
        </span>
      )}
      <span className="min-w-0 flex-1">
        <span className="flex flex-wrap items-baseline gap-x-2">
          <span
            className={cn(
              "font-display text-[1.1rem] leading-snug @md:text-[1.2rem]",
              selected ? "text-paper" : "text-forest",
            )}
          >
            {title}
          </span>
          {meta && (
            <span
              className={cn(
                "text-[0.85rem] font-semibold @md:text-[0.9rem]",
                selected ? "text-mint-pale" : "text-mint-deep",
              )}
            >
              {meta}
            </span>
          )}
        </span>
        {description && (
          <span
            className={cn(
              "mt-1 block text-[0.92rem] leading-relaxed @md:text-[0.98rem]",
              selected ? "text-mint-pale" : "text-muted",
            )}
          >
            {description}
          </span>
        )}
      </span>
      {selected && (
        <Check className="mt-0.5 size-5 shrink-0 text-sunlight" strokeWidth={2.5} aria-hidden="true" />
      )}
    </button>
  );
}

/** The quiet "one step back" link that sits under every question. */
export function BackLink({ onClick, label = "Back" }: { onClick: () => void; label?: string }) {
  return (
    <button
      type="button"
      onClick={onClick}
      className="inline-flex min-h-11 items-center text-[0.95rem] font-semibold text-forest underline decoration-forest/30 underline-offset-4 transition-colors hover:decoration-ember"
    >
      {label}
    </button>
  );
}

/** Minutes → "50 minutes" / "1 hour 15 minutes", for session-type meta. */
export function formatDuration(minutes: number) {
  if (minutes < 60) return `${minutes} minutes`;
  const hours = Math.floor(minutes / 60);
  const rest = minutes % 60;
  const hourLabel = `${hours} hour${hours === 1 ? "" : "s"}`;
  return rest ? `${hourLabel} ${rest} minutes` : hourLabel;
}
