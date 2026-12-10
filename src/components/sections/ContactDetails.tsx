import type { ReactNode } from "react";
import { ArrowUpRight } from "lucide-react";
import { HandIcon } from "@/components/ui/HandIcon";
import { InstagramIcon } from "@/components/ui/BrandIcons";
import { contactPage } from "@/lib/content/contact";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * Hand-drawn marks for the contact lines — same pen as `HandIcon` (24px box,
 * 1.6 stroke, a little wobble), drawn here because they're only needed here.
 * Decorative: every one sits beside a visible label.
 */
const MARKS = {
  envelope: (
    <>
      <path d="M3.8 7.1c5.4-.6 10.9-.6 16.4.1.4 3.4.4 6.8-.1 10.2-5.4.5-10.8.5-16.2-.1-.5-3.4-.5-6.8-.1-10.2Z" />
      <path d="M4.3 7.6c2.4 2.2 4.9 4 7.7 5.2 2.9-1.3 5.4-3.1 7.8-5.3" />
    </>
  ),
  phone: (
    <>
      <path d="M7.9 3.6c-1.1-.1-2.5.6-3.2 1.7-.9 1.7-.6 4.1.8 6.7 1.9 3.6 4.7 6.4 8.1 8.1 2.4 1.2 4.7 1.4 6.2.5.9-.6 1.5-1.6 1.4-2.5l-3.4-2.4c-.8.4-1.5 1.1-2.1 1.6-2.5-1.1-4.6-3.3-5.8-5.8.6-.6 1.3-1.2 1.6-2L7.9 3.6Z" />
    </>
  ),
  pin: (
    <>
      <path d="M12 21.1c-3.6-3.9-6.4-7.4-6.3-11 .1-3.4 2.9-6 6.4-5.9 3.4.1 6 2.8 5.9 6.1-.1 3.5-2.6 7-6 10.8Z" />
      <path d="M12.1 7.7c1.4 0 2.4 1.1 2.4 2.4-.1 1.3-1.1 2.3-2.4 2.3-1.3 0-2.4-1.1-2.3-2.4 0-1.3 1-2.3 2.3-2.3Z" />
    </>
  ),
} as const;

export function ContactMark({
  name,
  className = "size-6",
}: {
  name: keyof typeof MARKS;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.6"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      className={cn("shrink-0", className)}
    >
      {MARKS[name]}
    </svg>
  );
}

/**
 * The same address the footer and the LocalBusiness schema print — one source
 * (`location` in src/lib/site.ts), so name/address/phone can never disagree.
 * Until the exact map pin is configured, the link searches the address itself.
 */
const address = site.location
  ? [
      site.location.street,
      site.location.locality,
      `${site.location.region} ${site.location.postalCode}`.trim(),
      "India",
    ].filter(Boolean)
  : null;
const mapHref = site.location
  ? site.location.mapUrl ||
    `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
      [site.name, ...(address ?? [])].join(", "),
    )}`
  : null;

/**
 * Direct lines, set as a ruled list rather than a stack of cards: WhatsApp
 * first (the lowest-friction way to begin), then email, phone and the room.
 */
export function ContactDetails() {
  const copy = contactPage.direct;
  return (
    <div>
      <h2 className="font-display text-[clamp(1.7rem,2.6vw,2.1rem)] leading-[1.15] text-forest">
        {copy.heading}
      </h2>
      <p className="mt-3 max-w-[36ch] text-[1.05rem] leading-relaxed text-muted">
        {copy.intro}
      </p>

      <ul className="mt-7 border-t border-forest/15">
        <Line
          icon={<HandIcon name="chat" className="size-6" />}
          href={site.phone.whatsapp}
          label={copy.whatsapp}
          value={site.phone.display}
          note={copy.whatsappNote}
          external
          lead
        />
        <Line
          icon={<ContactMark name="envelope" />}
          href={`mailto:${site.email}`}
          label={copy.email}
          value={site.email}
        />
        <Line
          icon={<ContactMark name="phone" />}
          href={site.phone.tel}
          label={copy.phone}
          value={site.phone.display}
        />
        {address && mapHref && (
          <Line
            icon={<ContactMark name="pin" />}
            href={mapHref}
            label={copy.address}
            value={address.join(", ")}
            note={copy.directions}
            external
          />
        )}
        {/* Shown only once a real handle is configured — no dead links.
            See NEXT_PUBLIC_INSTAGRAM_URL. */}
        {site.socials.instagram && (
          <Line
            icon={<InstagramIcon className="size-5" />}
            href={site.socials.instagram}
            label={copy.instagram}
            value="Instagram"
            external
          />
        )}
      </ul>
    </div>
  );
}

function Line({
  icon,
  href,
  label,
  value,
  note,
  external = false,
  lead = false,
}: {
  icon: ReactNode;
  href: string;
  label: string;
  value: string;
  note?: string;
  external?: boolean;
  /** The first, preferred way in — given a little warmth. */
  lead?: boolean;
}) {
  return (
    <li className="border-b border-forest/15">
      <a
        href={href}
        {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        className={cn(
          "group -mx-3 grid min-h-11 grid-cols-[2rem_1fr_auto] items-start gap-x-4 rounded-[0.5rem] px-3 py-4 transition-colors duration-300 hover:bg-linen/70",
          lead && "bg-dawn/45",
        )}
      >
        <span className="mt-0.5 text-mint-deep">{icon}</span>
        <span className="min-w-0">
          <span className="block text-[0.95rem] font-semibold text-mint-deep">{label}</span>
          <span className="mt-0.5 block break-words text-[1.1rem] leading-snug text-forest">
            {value}
          </span>
          {note && <span className="mt-1 block text-[0.95rem] text-muted">{note}</span>}
        </span>
        <ArrowUpRight
          aria-hidden="true"
          className="mt-1 size-4 text-forest/40 transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5 group-hover:text-ember"
        />
        {external && <span className="sr-only">(opens in a new tab)</span>}
      </a>
    </li>
  );
}
