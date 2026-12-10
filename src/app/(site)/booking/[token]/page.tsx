import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { CalendarPlus, Clock, MapPin, Phone, Video } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Container } from "@/components/ui/Container";
import { CancelBooking } from "@/components/booking/CancelBooking";
import { getBookingByToken } from "@/lib/queries";
import { bookingConfig } from "@/lib/booking/config";
import {
  MODE_LABELS,
  STATUS_LABELS,
  type BookingStatus,
  type SessionMode,
} from "@/lib/booking/constants";
import { formatLongDate, formatTime, timeZoneLabel } from "@/lib/booking/timezone";
import { managePage } from "@/lib/content/booking";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The client's own view of their booking, reached by the token in their email.
 * Never indexed, never linked from anywhere on the site — the token is the only
 * credential, so it must not leak into a sitemap or a search result.
 */
export const metadata: Metadata = {
  title: "Your booking",
  robots: { index: false, follow: false },
};

export const dynamic = "force-dynamic";

const modeIcons: Record<SessionMode, typeof Video> = {
  ONLINE: Video,
  IN_PERSON: MapPin,
  PHONE: Phone,
};

const statusNotes: Record<BookingStatus, string> = {
  PENDING: managePage.pendingNote,
  CONFIRMED: managePage.confirmedNote,
  CANCELLED: managePage.cancelledNote,
  COMPLETED: managePage.completedNote,
  NO_SHOW: managePage.completedNote,
};

export default async function BookingPage({
  params,
}: {
  params: Promise<{ token: string }>;
}) {
  const { token } = await params;
  const booking = await getBookingByToken(token);
  if (!booking) notFound();

  const { timeZone } = bookingConfig;
  const status = booking.status as BookingStatus;
  const mode = booking.mode as SessionMode;
  const ModeIcon = modeIcons[mode];
  const upcoming = booking.startsAt.getTime() > Date.now();
  const cancellable = upcoming && (status === "PENDING" || status === "CONFIRMED");

  return (
    <>
      <PageHeader
        eyebrow={managePage.title}
        title={`${booking.client.name.split(" ")[0]}, here are your details`}
        intro={statusNotes[status]}
      />

      <section className="pb-24 pt-4 sm:pb-32">
        <Container>
          <div className="max-w-2xl space-y-12">
            <div className="paper-note rounded-[0.35rem] px-6 pb-8 pt-10 sm:px-10 sm:pb-10 sm:pt-12">
              <span
                className={cn(
                  "inline-flex items-center gap-2 rounded-full px-3.5 py-1 text-[0.95rem] font-semibold",
                  status === "CONFIRMED" && "bg-mint text-forest",
                  status === "PENDING" && "bg-dawn text-forest",
                  (status === "CANCELLED" || status === "NO_SHOW" || status === "COMPLETED") &&
                    "bg-linen text-forest",
                )}
              >
                <span
                  aria-hidden="true"
                  className={cn(
                    "size-2 rounded-full",
                    status === "CONFIRMED" ? "bg-forest" : status === "PENDING" ? "bg-ember" : "bg-muted",
                  )}
                />
                {STATUS_LABELS[status]}
              </span>

              <h2 className="mt-5 font-display text-[clamp(1.7rem,2.6vw,2.2rem)] leading-[1.15] text-forest">
                {booking.sessionType.name}
              </h2>

              <dl className="mt-7 border-t border-forest/15">
                <Row icon={<Clock className="size-5" strokeWidth={1.75} />} label="When">
                  {formatLongDate(booking.startsAt, timeZone)}
                  <br />
                  {formatTime(booking.startsAt, timeZone)} –{" "}
                  {formatTime(booking.endsAt, timeZone)} (
                  {timeZoneLabel(booking.startsAt, timeZone)})
                </Row>

                <Row
                  icon={<ModeIcon className="size-5" strokeWidth={1.75} />}
                  label={MODE_LABELS[mode]}
                >
                  {mode === "ONLINE" &&
                    (booking.meetingLink ? (
                      <a
                        href={booking.meetingLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="break-all font-semibold text-forest underline decoration-mint-deep/50 underline-offset-4 hover:decoration-forest"
                      >
                        {booking.meetingLink}
                      </a>
                    ) : (
                      "Your video link will reach you before the session."
                    ))}
                  {mode === "IN_PERSON" &&
                    (booking.locationNote ||
                      "We'll send you the address before your session.")}
                  {mode === "PHONE" &&
                    (booking.client.phone
                      ? `We'll call you on ${booking.client.phone}.`
                      : "We'll call you at the agreed time.")}
                </Row>
              </dl>

              {status === "CONFIRMED" && upcoming && (
                <a
                  href={`/api/bookings/${booking.token}/calendar.ics`}
                  className="mt-8 inline-flex min-h-12 items-center gap-2 rounded-full bg-ember px-7 py-3 font-semibold text-paper shadow-paper transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:bg-ember-hover hover:shadow-lift"
                >
                  <CalendarPlus className="size-4" aria-hidden="true" />
                  Add to my calendar
                </a>
              )}
            </div>

            {cancellable ? (
              <CancelBooking token={booking.token} />
            ) : (
              <div className="border-l-[3px] border-mint-deep/40 pl-5">
                <p className="max-w-[60ch] text-[1.05rem] leading-relaxed text-muted">
                  Need anything? Message us on{" "}
                  <a
                    href={site.phone.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="font-semibold text-forest underline decoration-mint-deep/50 underline-offset-4 hover:decoration-forest"
                  >
                    WhatsApp
                  </a>{" "}
                  or email{" "}
                  <a
                    href={`mailto:${site.email}`}
                    className="font-semibold text-forest underline decoration-mint-deep/50 underline-offset-4 hover:decoration-forest"
                  >
                    {site.email}
                  </a>
                  .
                </p>
                {status === "CANCELLED" && (
                  <Link
                    href="/book"
                    className="mt-5 inline-flex min-h-12 items-center rounded-full bg-ember px-7 py-3 font-semibold text-paper shadow-paper transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:bg-ember-hover"
                  >
                    Book another time
                  </Link>
                )}
              </div>
            )}
          </div>
        </Container>
      </section>
    </>
  );
}

function Row({
  icon,
  label,
  children,
}: {
  icon: React.ReactNode;
  label: string;
  children: React.ReactNode;
}) {
  return (
    <div className="flex items-start gap-4 border-b border-forest/15 py-5">
      <span aria-hidden="true" className="mt-0.5 shrink-0 text-mint-deep">
        {icon}
      </span>
      <div className="min-w-0">
        <dt className="text-[0.95rem] font-semibold text-mint-deep">{label}</dt>
        <dd className="mt-1 text-[1.08rem] leading-relaxed text-forest">{children}</dd>
      </div>
    </div>
  );
}
