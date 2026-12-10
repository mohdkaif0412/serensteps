import { ArrowRight } from "lucide-react";
import { pageMetadata } from "@/lib/seo";
import { PageHeader } from "@/components/sections/PageHeader";
import Link from "next/link";
import { ContactDetails } from "@/components/sections/ContactDetails";
import { MapEmbed } from "@/components/ui/MapEmbed";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Stone } from "@/components/ui/Stone";
import { Button } from "@/components/ui/Button";
import { Botanical } from "@/components/ui/Botanical";
import { ContactForm } from "@/components/forms/ContactForm";
import { WhatsAppIcon } from "@/components/ui/BrandIcons";
import { contactPage } from "@/lib/content/contact";
import { site, bookingCta } from "@/lib/site";

export const metadata = pageMetadata({
  title: "Contact Us by Email, Phone or WhatsApp",
  description: site.location
    ? `Reach ${site.name} in ${site.location.locality}, ${site.location.region} by email, phone or WhatsApp, or book a session online or in person. No pressure.`
    : `Reach ${site.name} by email, phone or WhatsApp, or book your first session. Take a step forward: there's no pressure, and we're here whenever you're ready.`,
  path: "/contact",
});

/**
 * Contact: the form on a sheet of paper, the direct lines beside it, three
 * stepping stones for what happens after you write — and a deep-green band
 * pointing at the calendar, which lives at /book.
 */
export default async function ContactPage() {
  return (
    <>
      <PageHeader
        trail={[{ name: "Contact", path: "/contact" }]}
        eyebrow="Contact & booking"
        title="Let’s take the first step together"
        intro="Whether you have a question or you're ready to begin, we'd love to hear from you. Share a little about what's bringing you here, and we'll take it from there."
      />

      <section id="enquiry" className="relative scroll-mt-24 overflow-x-clip pb-20 pt-6 sm:pb-28">
        <Container>
          <div className="grid gap-16 lg:grid-cols-12 lg:gap-10">
            {/* The form — a sheet of paper, with another just beneath it */}
            <div className="order-2 lg:order-1 lg:col-span-7">
              <Reveal motion="unfold" className="relative lg:sticky lg:top-28">
                <div
                  aria-hidden="true"
                  className="absolute inset-0 -rotate-[1.6deg] translate-x-2 translate-y-3 rounded-[0.35rem] bg-linen shadow-paper"
                />
                <div className="paper-note rounded-[0.35rem] px-6 pb-8 pt-10 sm:px-10 sm:pb-10 sm:pt-12">
                  <h2 className="font-display text-[clamp(1.7rem,2.6vw,2.1rem)] leading-[1.15] text-forest">
                    {contactPage.form.heading}
                  </h2>
                  <p className="mb-8 mt-3 max-w-[48ch] text-[1.02rem] leading-relaxed text-muted">
                    {contactPage.form.note}
                  </p>
                  <ContactForm />
                </div>
              </Reveal>
            </div>

            <aside className="order-1 lg:order-2 lg:col-span-4 lg:col-start-9 lg:pt-4">
              <Reveal>
                <ContactDetails />
              </Reveal>
              <MapEmbed
                embedUrl={site.mapEmbedUrl}
                linkUrl={site.mapLinkUrl}
                title={`Map: ${site.name}, ${site.addressLine}`}
                className="mt-8"
              />
              <p className="mt-4 text-[0.98rem] leading-relaxed text-muted">
                Coming from elsewhere in the tricity?{" "}
                <Link href="/psychologist-chandigarh-tricity" className="link-underline font-semibold text-forest">
                  In person or online from Chandigarh, Mohali and Panchkula
                </Link>
                .
              </p>

              {/* What happens after you write — three stones down a short path */}
              <Reveal delay={0.08} className="mt-14">
                <h2 className="font-display text-[clamp(1.5rem,2.2vw,1.8rem)] leading-[1.15] text-forest">
                  {contactPage.expect.heading}
                </h2>
                <ol className="mt-7">
                  {contactPage.expect.steps.map((step, i, all) => (
                    <li
                      key={step.title}
                      className="relative grid grid-cols-[3rem_1fr] gap-x-4 pb-8 last:pb-0"
                    >
                      {i < all.length - 1 && (
                        <span
                          aria-hidden="true"
                          className="absolute bottom-1 left-6 top-13 border-l-[1.5px] border-dashed border-mint-deep/45"
                        />
                      )}
                      <Stone
                        tone={i === all.length - 1 ? "ember" : "paper"}
                        shape={i}
                        className="size-12"
                      >
                        {i + 1}
                      </Stone>
                      <div className="pt-2">
                        <h3 className="font-display text-[1.25rem] leading-snug text-forest">
                          {step.title}
                        </h3>
                        <p className="mt-1.5 text-[1.02rem] leading-[1.7] text-muted">
                          {step.text}
                        </p>
                      </div>
                    </li>
                  ))}
                </ol>
              </Reveal>
            </aside>
          </div>
        </Container>
      </section>

      {/* The calendar itself lives at /book — one place that owns availability,
          rather than a second copy of the flow embedded here. */}
      <section id="book" className="relative scroll-mt-24 pb-24 sm:pb-32">
        <Container>
          <div className="on-forest relative overflow-hidden rounded-[0.75rem] rounded-tr-[7rem] bg-forest-deep px-6 py-14 text-paper shadow-lift sm:rounded-tr-[12rem] sm:px-12 sm:py-20">
            <div
              aria-hidden="true"
              className="light-drift pointer-events-none absolute -right-32 -top-40 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,rgb(242_194_123/0.24)_0%,transparent_62%)]"
            />
            <Botanical
              name="fern"
              className="absolute -left-6 -bottom-4 hidden h-64 -rotate-12 text-mint/25 lg:block"
            />
            <div className="relative grid items-end gap-10 lg:grid-cols-12">
              <Reveal className="lg:col-span-7 lg:col-start-2">
                <h2 className="font-display text-title text-paper">{contactPage.book.heading}</h2>
                <p className="mt-6 max-w-[50ch] text-lede text-mint-pale">{contactPage.book.text}</p>
                <p className="mt-4 max-w-[50ch] text-[1.02rem] leading-relaxed text-mint-pale">
                  {contactPage.book.detail}
                </p>
              </Reveal>
              <Reveal
                motion="fade"
                delay={0.1}
                className="flex flex-col items-start gap-4 lg:col-span-4 lg:items-end"
              >
                <Button href={bookingCta.href} variant="cta" size="lg">
                  {bookingCta.label}
                  <ArrowRight
                    className="size-4 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </Button>
                <Button href={site.phone.whatsapp} variant="outline-light" size="lg">
                  <WhatsAppIcon className="size-5 text-mint" />
                  {contactPage.book.whatsapp}
                </Button>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>
    </>
  );
}
