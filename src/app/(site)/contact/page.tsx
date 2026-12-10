import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { Mail, Phone, Clock, HeartHandshake, CalendarDays, MapPin } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { ContactForm } from "@/components/forms/ContactForm";
import { InstagramIcon, WhatsAppIcon } from "@/components/ui/BrandIcons";
import { site, bookingCta } from "@/lib/site";
import { cn } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Contact Us by Email, Phone or WhatsApp",
  description: site.location
    ? `Reach ${site.name} in ${site.location.locality}, ${site.location.region} by email, phone or WhatsApp, or book a session online or in person. No pressure.`
    : `Reach ${site.name} by email, phone or WhatsApp, or book your first session. Take a step forward: there's no pressure, and we're here whenever you're ready.`,
  path: "/contact",
});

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

const reassurances = [
  {
    icon: HeartHandshake,
    title: "No pressure, ever",
    text: "Reaching out isn't a commitment. It's simply a first conversation to see if we're the right fit.",
  },
  {
    icon: Clock,
    title: "A warm, prompt reply",
    text: "We usually respond within a couple of working days, with care and without judgment.",
  },
];

export default async function ContactPage() {
  return (
    <>
      <PageHeader
        trail={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Contact & booking"
        title={
          <>
            Let&rsquo;s take the <em>first step</em> together
          </>
        }
        intro="Whether you have a question or you're ready to begin, we'd love to hear from you. Share a little about what's bringing you here, and we'll take it from there."
      />

      <Section id="enquiry" spacing="md">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12">
            {/* The form — an elevated sheet of paper */}
            <Reveal className="order-2 lg:order-1 lg:col-span-7">
              <div className="relative rounded-[2rem] border border-sage-deep/20 bg-cream p-6 shadow-lift sm:p-9">
                <span
                  aria-hidden="true"
                  className="absolute inset-x-9 top-0 h-[3px] rounded-b-full bg-mint-deep/70"
                />
                {/* Borrowing the brand's own "Type your thoughts here" line —
                    a gentler invitation than "Send a message". */}
                <h2 className="font-display text-2xl text-forest sm:text-[1.7rem]">
                  Type your thoughts <em>here</em>
                </h2>
                <p className="mb-6 mt-2 text-sm leading-relaxed text-muted">
                  As much or as little as you like. Fields marked optional can be
                  left blank.
                </p>
                <ContactForm />
              </div>
            </Reveal>

            <Reveal className="order-1 lg:order-2 lg:col-span-5">
              <aside className="lg:sticky lg:top-28 lg:pl-4">
                {/* Direct lines first — some people would rather not use a form,
                    and WhatsApp is the lowest-friction option of all. */}
                <h2 className="font-display text-2xl text-forest sm:text-[1.7rem]">
                  Or reach us <em>directly</em>
                </h2>
                <div className="mt-5 space-y-3">
                  <a
                    href={site.phone.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group flex items-center gap-4 rounded-2xl border-2 border-mint-deep/25 bg-mint-soft p-4 transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:shadow-soft"
                  >
                    <span className="grid size-11 shrink-0 place-items-center rounded-full bg-forest text-mint">
                      <WhatsAppIcon className="size-5" />
                    </span>
                    <span className="min-w-0">
                      <span className="block font-semibold text-forest">
                        Message us on WhatsApp
                      </span>
                      <span className="block text-sm text-muted">
                        {site.phone.display} — usually the fastest reply
                      </span>
                    </span>
                  </a>

                  <ContactRow
                    icon={<Mail className="size-5" strokeWidth={1.75} />}
                    href={`mailto:${site.email}`}
                    label="Email us"
                    value={site.email}
                  />
                  <ContactRow
                    icon={<Phone className="size-5" strokeWidth={1.75} />}
                    href={site.phone.tel}
                    label="Call us"
                    value={site.phone.display}
                  />
                  {address && mapHref && (
                    <ContactRow
                      icon={<MapPin className="size-5" strokeWidth={1.75} />}
                      href={mapHref}
                      label="In-person sessions, by appointment"
                      value={address.join(", ")}
                      external
                      wrap
                    />
                  )}
                  {/* Shown only once a real handle is configured — no dead links.
                      See NEXT_PUBLIC_INSTAGRAM_URL. */}
                  {site.socials.instagram && (
                    <ContactRow
                      icon={<InstagramIcon className="size-5" />}
                      href={site.socials.instagram}
                      label="Follow along"
                      value="Instagram"
                      external
                    />
                  )}
                </div>

                {/* What to expect — a small designed sequence, not a plain list */}
                <h2 className="mt-10 font-display text-2xl text-forest sm:text-[1.7rem]">
                  What to <em>expect</em>
                </h2>
                <ul className="relative mt-6 space-y-6 ">
                  {reassurances.map((item) => {
                    const Icon = item.icon;
                    return (
                      <li key={item.title} className="relative">
                        <div className="flex items-start gap-4">
                          <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage text-forest">
                            <Icon className="size-5" strokeWidth={1.75} aria-hidden="true" />
                          </span>
                          <div>
                            <h3 className="font-display text-lg text-forest">
                              {item.title}
                            </h3>
                            <p className="mt-1 leading-[1.7] text-muted">{item.text}</p>
                          </div>
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </aside>
            </Reveal>
          </div>
        </Container>
      </Section>

      {/* The calendar itself lives at /book — one place that owns availability,
          rather than a second copy of the flow embedded here. */}
      <Section id="book" surface="mist" spacing="md">
        <Container>
          <SectionHeading
            eyebrow="Book online"
            title={
              <>
                Ready to <em>book a session?</em>
              </>
            }
            intro="Pick a time from our live calendar. It takes about a minute, and nothing is confirmed until we've written back."
          />
          <Reveal className="mt-8 max-w-3xl">
            <div className="rounded-[2rem] border border-sage-deep/20 bg-cream p-7 shadow-lift sm:p-9">
              <div className="grid size-14 place-items-center rounded-full bg-sage text-forest">
                <CalendarDays className="size-7" strokeWidth={1.6} aria-hidden="true" />
              </div>
              <h3 className="mt-5 font-display text-xl text-forest">
                See what&rsquo;s free and choose your time
              </h3>
              <p className="mt-2 max-w-md leading-[1.75] text-muted">
                Counselling, assessments and reflective sessions — online, in
                person, or over the phone.
              </p>
              <div className="mt-6 flex flex-wrap gap-3">
                <Link
                  href={bookingCta.href}
                  className="inline-flex items-center gap-2 rounded-full bg-forest px-6 py-3 text-sm font-medium text-paper shadow-soft transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:bg-forest-deep hover:shadow-lift active:translate-y-0 active:scale-[0.985]"
                >
                  <CalendarDays className="size-4" aria-hidden="true" />
                  {bookingCta.label}
                </Link>
                <a
                  href={site.phone.whatsapp}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-mint px-6 py-3 text-sm font-medium text-forest shadow-soft transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:shadow-lift active:translate-y-0 active:scale-[0.985]"
                >
                  <WhatsAppIcon className="size-4" />
                  WhatsApp to book
                </a>
              </div>
            </div>
          </Reveal>
        </Container>
      </Section>
    </>
  );
}

function ContactRow({
  icon,
  href,
  label,
  value,
  external = false,
  wrap = false,
}: {
  icon: React.ReactNode;
  href: string;
  label: string;
  value: string;
  external?: boolean;
  /** Let a long value (an address) wrap instead of truncating. */
  wrap?: boolean;
}) {
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group flex items-center gap-4 rounded-2xl border border-sage-deep/25 bg-cream p-4 transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:border-mint-deep/40 hover:shadow-soft"
    >
      <span className="grid size-11 shrink-0 place-items-center rounded-full bg-sage text-forest">
        {icon}
      </span>
      <span className="min-w-0">
        <span className="block text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-muted">
          {label}
        </span>
        <span className={cn("block font-medium text-forest", wrap ? "leading-snug" : "truncate")}>
          {value}
        </span>
      </span>
    </a>
  );
}
