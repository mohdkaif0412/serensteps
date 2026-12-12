import Link from "next/link";
import { Mail, Phone, MapPin, Clock } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { WaveEdge } from "@/components/ui/WaveEdge";
import { Logo } from "@/components/ui/Logo";
import { WaveMark } from "@/components/ui/WaveMark";
import {
  InstagramIcon,
  FacebookIcon,
  WhatsAppIcon,
} from "@/components/ui/BrandIcons";
import { CrisisHelplines } from "@/components/sections/CrisisHelplines";
import { site } from "@/lib/site";
import { services, servicePath, REFLECTIVE_PATH } from "@/lib/content/services";
import { topics, topicPath, TOPICS_PATH } from "@/lib/content/topics";
import { locationPages, locationPath, locationSlugs } from "@/lib/content/locations";

const explore = site.nav.filter((item) => item.href !== "/");

// Every service by name, on every page: the detail pages are where the depth is,
// and the header only reaches the index. Short labels, so they fit the column.
const serviceNav = [
  ...services.map((service) => ({
    href: servicePath(service.slug),
    label: service.breadcrumb,
  })),
  { href: REFLECTIVE_PATH, label: "Astrology & tarot (non-clinical)" },
  ...locationSlugs.map((slug) => ({
    href: locationPath(slug),
    label: locationPages[slug].label,
  })),
];

// The topic guides — the concerns people search for by name.
const topicNav = [
  ...topics.map((topic) => ({ href: topicPath(topic.slug), label: topic.label })),
  { href: TOPICS_PATH, label: "All guides" },
];

export function Footer() {
  const year = new Date().getFullYear();

  return (
    // `on-forest` flips focus rings to pure mint inside this deep-green band —
    // mint-deep (the light-surface ring) would vanish against forest.
    <footer className="on-forest relative mt-auto">
      {/* Organic top edge — the footer rises out of whatever section precedes it. */}
      <WaveEdge className="-mb-px text-forest-deep" />
      <div className="bg-forest-deep text-paper">
        {/* The bottom padding is deliberately generous: the booking assistant's
            launcher is fixed to the bottom-right, and the legal links here are
            right-aligned from sm up — without this the pill sits on top of them
            once you reach the end of the page. */}
        <Container className="pb-24 pt-10 sm:pt-12">
          {/* No call to action here: every page that needs one ends with
              FinalCta directly above, and two in a row read as pushy. */}
          <div className="grid gap-12 pt-6 lg:grid-cols-[minmax(0,1fr)_minmax(0,2.2fr)] lg:gap-16">
            {/* Brand + contact — one column, so the link groups get the width. */}
            <div className="max-w-sm">
              <Link
                href="/"
                className="group inline-flex items-center"
                aria-label={`${site.name} — home`}
              >
                <Logo
                  tone="dark"
                  className="h-14 transition-transform duration-500 ease-soft group-hover:scale-[1.03] sm:h-16"
                />
              </Link>
              <p className="mt-5 text-[1rem] leading-relaxed text-mint-pale/85">
                We walk alongside you, one gentle step at a time.
              </p>
              <WaveMark className="mt-5 h-10 text-mint/60" />
              <div className="mt-6 flex items-center gap-3">
                {/* Social icons appear only when a real profile URL is configured
                    (see NEXT_PUBLIC_INSTAGRAM_URL / _FACEBOOK_URL) — no dead links. */}
                {site.socials.instagram && (
                  <SocialLink href={site.socials.instagram} label="Instagram">
                    <InstagramIcon className="size-4.5" />
                  </SocialLink>
                )}
                {site.socials.facebook && (
                  <SocialLink href={site.socials.facebook} label="Facebook">
                    <FacebookIcon className="size-4.5" />
                  </SocialLink>
                )}
                <SocialLink
                  href={site.phone.whatsapp}
                  label={`Message us on WhatsApp at ${site.phone.display}`}
                >
                  <WhatsAppIcon className="size-4.5" />
                </SocialLink>
                <SocialLink href={`mailto:${site.email}`} label="Email us">
                  <Mail className="size-4.5" strokeWidth={1.75} />
                </SocialLink>
              </div>
              {/* Get in touch */}
              <div className="mt-10 text-[0.95rem]">
                {/* Footer labels aren't headings: they'd add the same four h2s
                    to the outline of every page. */}
                <p className="font-display text-[1.2rem] text-paper">
                  Get in touch
                </p>
                {/* On a phone every row is a full 44px tap target; from lg the
                    rows sit at their reading rhythm again. */}
                <ul className="mt-3 lg:mt-5 lg:space-y-3">
                  <li>
                    <a
                      href={`mailto:${site.email}`}
                      className="group inline-flex min-h-11 items-center gap-2.5 text-sage/85 transition-colors hover:text-paper lg:min-h-0"
                    >
                      <Mail
                        className="size-4 shrink-0 text-mint"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="link-underline">{site.email}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.phone.tel}
                      className="group inline-flex min-h-11 items-center gap-2.5 text-sage/85 transition-colors hover:text-paper lg:min-h-0"
                    >
                      <Phone
                        className="size-4 shrink-0 text-mint"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span className="link-underline">{site.phone.display}</span>
                    </a>
                  </li>
                  <li>
                    <a
                      href={site.phone.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 items-center gap-2.5 text-sage/85 transition-colors hover:text-paper lg:min-h-0"
                    >
                      <WhatsAppIcon className="size-4 shrink-0 text-mint" />
                      <span className="link-underline">WhatsApp us</span>
                    </a>
                  </li>
                  {/* NAP: the name, address and phone here must read exactly the
                      same as the JSON-LD, a Google Business Profile, and any
                      directory listing — that consistency is what local search
                      matches on. All of it comes from site.ts, so there's one
                      source of truth. Hidden entirely until an address is
                      configured; see `location` in src/lib/site.ts. */}
                  {site.location && (
                    <li className="pt-2 lg:pt-0">
                      <address className="flex items-start gap-2.5 not-italic text-sage/85">
                        <MapPin
                          className="mt-1 size-4 shrink-0 text-mint"
                          strokeWidth={1.75}
                          aria-hidden="true"
                        />
                        <span>
                          <span className="block font-medium text-paper">
                            {site.name}
                          </span>
                          {site.addressLine}{" "}
                          <a
                            href={site.mapLinkUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="link-underline whitespace-nowrap text-mint-pale"
                          >
                            View map
                          </a>
                        </span>
                      </address>
                    </li>
                  )}
                  {site.openingHours.length > 0 && (
                    <li className="flex items-start gap-2.5 text-sage/85">
                      <Clock
                        className="mt-1 size-4 shrink-0 text-mint"
                        strokeWidth={1.75}
                        aria-hidden="true"
                      />
                      <span>
                        {site.openingHoursText.map((slot) => (
                          <span key={slot} className="block">
                            {slot}
                          </span>
                        ))}
                      </span>
                    </li>
                  )}
                </ul>
              </div>
            </div>

            {/* Three link groups side by side rather than one long stack. */}
            <nav
              aria-label="Footer"
              className="grid grid-cols-2 gap-x-8 gap-y-10 text-[0.95rem] sm:grid-cols-[0.8fr_1.3fr_1fr]"
            >
              <FooterLinkGroup title="Explore" links={explore} />
              <FooterLinkGroup title="Services" links={serviceNav} />
              <FooterLinkGroup title="Counselling for" links={topicNav} />
            </nav>
          </div>

          {/* Crisis note — deliberately the most visible card in the footer,
              naming real helplines with tap-to-call links. */}
          <CrisisHelplines onForest className="mt-14" />

          <div className="mt-10 flex flex-col gap-4 border-t border-sage/10 pt-8 text-sm text-sage/75 sm:flex-row sm:items-center sm:justify-between">
            <p>
              &copy; {year} {site.name}. All rights reserved.
            </p>
            <div className="flex items-center gap-5">
              <Link href="/privacy" className="group inline-flex min-h-11 items-center transition-colors hover:text-paper">
                <span className="link-underline">Privacy</span>
              </Link>
              <Link href="/terms" className="group inline-flex min-h-11 items-center transition-colors hover:text-paper">
                <span className="link-underline">Terms</span>
              </Link>
            </div>
          </div>
        </Container>
      </div>
    </footer>
  );
}

function FooterLinkGroup({
  title,
  links,
}: {
  title: string;
  links: { href: string; label: string }[];
}) {
  return (
    <div>
      <p className="font-display text-[1.2rem] text-paper">
        {title}
      </p>
      {/* 44px tap targets on a phone, the reading rhythm from lg. */}
      <ul className="mt-3 lg:mt-5 lg:space-y-3">
        {links.map((item) => (
          <li key={item.href}>
            <Link
              href={item.href}
              className="group inline-flex min-h-11 items-center py-1 text-sage/85 transition-colors hover:text-paper lg:min-h-0 lg:py-0"
            >
              <span className="link-underline">{item.label}</span>
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

function SocialLink({
  href,
  label,
  children,
}: {
  href: string;
  label: string;
  children: React.ReactNode;
}) {
  const external = href.startsWith("http");
  return (
    <a
      href={href}
      aria-label={label}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="grid size-10 place-items-center rounded-full border border-sage/20 text-sage/85 transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:border-mint hover:text-mint"
    >
      {children}
    </a>
  );
}
