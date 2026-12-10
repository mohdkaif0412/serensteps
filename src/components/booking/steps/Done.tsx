"use client";

import Link from "next/link";
import { Check } from "lucide-react";
import { bookingConfirmation } from "@/lib/content/booking";
import { MODE_LABELS, type SessionMode } from "@/lib/booking/constants";
import { formatLongDate, formatTime } from "@/lib/booking/timezone";
import type { BookingFlowState } from "@/components/booking/useBookingFlow";

/**
 * The end of the flow. Careful with the words here: what's been made is a
 * *request*, and saying "confirmed" would send someone to an appointment that
 * doesn't exist yet.
 */
export function Done({ flow, timeZone }: { flow: BookingFlowState; timeZone: string }) {
  const start = flow.startsAt ? new Date(flow.startsAt) : null;

  return (
    <div className="py-2">
      <Check className="size-9 text-ember" strokeWidth={1.6} aria-hidden="true" />
      <h3 className="mt-4 font-display text-[clamp(1.7rem,2.6vw,2.2rem)] leading-[1.15] text-forest">
        {bookingConfirmation.heading}
      </h3>

      {flow.sessionType && start && (
        <p className="mt-5 max-w-[46ch] border-y border-forest/10 py-3 font-display text-[1.15rem] leading-snug text-forest">
          {flow.sessionType.name} · {formatLongDate(start, timeZone)} at{" "}
          {formatTime(start, timeZone)}
          {flow.mode ? ` · ${MODE_LABELS[flow.mode as SessionMode]}` : ""}
        </p>
      )}

      <p className="mt-4 max-w-[52ch] text-[1.05rem] leading-relaxed text-muted">
        {bookingConfirmation.body}
      </p>

      {flow.token && (
        <Link
          href={`/booking/${flow.token}`}
          className="mt-6 inline-flex min-h-12 items-center justify-center rounded-full bg-ember px-7 py-3 font-semibold text-paper shadow-paper transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:bg-ember-hover hover:shadow-lift"
        >
          View your booking
        </Link>
      )}

      <p className="mt-5 max-w-[52ch] text-[0.92rem] leading-relaxed text-muted">
        {bookingConfirmation.note}
      </p>
    </div>
  );
}
