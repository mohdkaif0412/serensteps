import Link from "next/link";
import { pageMetadata, SITE_SHARE_IMAGES } from "@/lib/seo";
import type { ReactNode } from "react";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { Stone } from "@/components/ui/Stone";
import { HandIcon } from "@/components/ui/HandIcon";
import { ContactMark } from "@/components/sections/ContactDetails";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { BookingFlow } from "@/components/booking/BookingFlow";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { getActiveSessionTypes } from "@/lib/queries";
import { bookingConfig } from "@/lib/booking/config";
import { bookingPage } from "@/lib/content/booking";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Book a Counselling or Assessment Session",
  description: `Book counselling, an assessment or a reflective session with ${site.name}. Pick a time that suits you, tell us what brings you here, and we'll confirm by email.`,
  path: "/book",
  // No route-level opengraph-image file here, so name the sitewide card.
  images: SITE_SHARE_IMAGES,
});

// Session types are database-backed, so a database-less build self-heals.
export const revalidate = 300;

export default async function BookPage() {
  const sessionTypes = await getActiveSessionTypes();

  return (
    <>
      <PageHeader
        trail={[{ name: "Book a session", path: "/book" }]}
        eyebrow={bookingPage.eyebrow}
        title="Find a time that suits you"
        intro={bookingPage.intro}
      />

      <section className="relative overflow-x-clip pb-24 pt-4 sm:pb-32">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
            {/* The flow, on a sheet of paper with another just beneath it */}
            <Reveal motion="fade" className="relative self-start lg:col-span-7">
              <div
                aria-hidden="true"
                className="absolute inset-0 translate-x-2 translate-y-3 rotate-[1.2deg] rounded-[0.35rem] bg-linen shadow-paper"
              />
              <BookingFlow sessionTypes={sessionTypes} timeZone={bookingConfig.timeZone} />
            </Reveal>

            <aside className="lg:col-span-4 lg:col-start-9 lg:pt-4">
              <Reveal>
                <h2 className="font-display text-[clamp(1.6rem,2.4vw,2rem)] leading-[1.15] text-forest">
                  What happens next
                </h2>
                <ol className="mt-7">
                  {bookingPage.whatHappensNext.map((item, index, all) => (
                    <li
                      key={item.title}
                      className="relative grid grid-cols-[3rem_1fr] gap-x-4 pb-8 last:pb-0"
                    >
                      {index < all.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1 left-6 top-13 border-l-[1.5px] border-dashed border-mint-deep/45"
                        />
                      )}
                      <Stone
                        tone={index === all.length - 1 ? "ember" : "paper"}
                        shape={index}
                        className="size-12"
                      >
                        {index + 1}
                      </Stone>
                      <div className="pt-2">
                        <h3 className="font-display text-[1.25rem] leading-snug text-forest">
                          {item.title}
                        </h3>
                        <p className="mt-1.5 text-[1.02rem] leading-[1.7] text-muted">{item.text}</p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>

              <Reveal motion="unfold" delay={0.08} className="mt-12">
                <ul className="paper-note -rotate-[1deg] space-y-3 rounded-[0.35rem] px-6 pb-6 pt-8">
                  {bookingPage.reassurance.map((line) => (
                    <li
                      key={line}
                      className="flex items-start gap-3 text-[1.02rem] leading-relaxed text-forest"
                    >
                      <HandIcon name="check" className="mt-0.5 size-5 text-ember" />
                      {line}
                    </li>
                  ))}
                </ul>
              </Reveal>

              {/* Some people would rather not fill in anything at all. */}
              <Reveal delay={0.1} className="mt-12">
                <h2 className="font-display text-[1.4rem] leading-snug text-forest">
                  Would rather just talk?
                </h2>
                <ul className="mt-4 border-t border-forest/15">
                  <TalkLine
                    href={site.phone.whatsapp}
                    external
                    icon={<WhatsAppIcon className="size-5" />}
                  >
                    WhatsApp us on {site.phone.display}
                  </TalkLine>
                  <TalkLine href={site.phone.tel} icon={<ContactMark name="phone" className="size-5" />}>
                    Call {site.phone.display}
                  </TalkLine>
                  <TalkLine href="/contact#enquiry" icon={<ContactMark name="envelope" className="size-5" />}>
                    Send a message instead
                  </TalkLine>
                </ul>
              </Reveal>
            </aside>
          </div>
        </Container>
      </section>
    </>
  );
}

function TalkLine({
  href,
  icon,
  external = false,
  children,
}: {
  href: string;
  icon: ReactNode;
  external?: boolean;
  children: ReactNode;
}) {
  const className =
    "group flex min-h-12 items-center gap-3 py-3 text-[1.02rem] font-semibold text-forest";
  const inner = (
    <>
      <span className="text-mint-deep">{icon}</span>
      <span className="link-underline">{children}</span>
      <ArrowRight
        aria-hidden="true"
        className="ml-auto size-4 text-forest/40 transition-transform duration-300 group-hover:translate-x-1 group-hover:text-ember"
      />
    </>
  );
  return (
    <li className="border-b border-forest/15">
      {external || href.startsWith("tel:") ? (
        <a
          href={href}
          className={className}
          {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
        >
          {inner}
          {external && <span className="sr-only">(opens in a new tab)</span>}
        </a>
      ) : (
        <Link href={href} className={className}>
          {inner}
        </Link>
      )}
    </li>
  );
}
