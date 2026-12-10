import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { FaqIndex, type FaqTopic } from "@/components/sections/FaqIndex";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Accordion } from "@/components/ui/Accordion";
import { Botanical } from "@/components/ui/Botanical";
import { ExploreServices } from "@/components/sections/InternalLinks";
import { getPublishedFaqGroups } from "@/lib/queries";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqPageJsonLd } from "@/lib/structured-data";
import { faqPage } from "@/lib/content/faqs";
import { slugify } from "@/lib/utils";

export const metadata = pageMetadata({
  title: "Starting Therapy: Common Questions Answered",
  description: `Answers to common questions about starting therapy at ${site.name}: first sessions, our approach, booking, confidentiality and how astrology and tarot are used.`,
  path: "/faq",
});

// Safety net for a build that ran without a database — see the note in
// src/app/(site)/page.tsx.
export const revalidate = 300;

export default async function FaqPage() {
  const groups = await getPublishedFaqGroups();
  // An FAQPage with no questions is invalid markup — skip it when the database
  // is empty or unreachable (e.g. a database-less build) rather than emit one.
  const hasQuestions = groups.some((group) => group.items.length > 0);

  const topics: FaqTopic[] = groups.map((group) => ({
    id: `faq-${slugify(group.category)}`,
    label: group.category,
    count: group.items.length,
  }));

  return (
    <>
      {hasQuestions && <JsonLd data={faqPageJsonLd(groups)} />}
      <PageHeader
        trail={[{ name: "FAQ", path: "/faq" }]}
        eyebrow="Starting therapy FAQ"
        title="Questions, gently answered"
        intro="It's completely normal to have questions before you begin. Here are some of the ones we hear most — and if yours isn't here, we'd love to hear from you."
      />

      <section className="relative pb-24 pt-4 sm:pb-32">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
            {/* The index: sticky beside the questions on desktop, a short
                contents list above them on smaller screens. */}
            {topics.length > 1 && (
              <div className="lg:col-span-3">
                <div className="lg:sticky lg:top-28">
                  <FaqIndex topics={topics} />
                </div>
              </div>
            )}

            <div className="space-y-20 lg:col-span-9 lg:pl-6">
              {groups.map((group, groupIndex) => {
                const topic = topics[groupIndex];
                return (
                  <section
                    key={group.category}
                    id={topic.id}
                    aria-labelledby={`${topic.id}-title`}
                    className="scroll-mt-28"
                  >
                    <Reveal>
                      <div className="mb-6 flex items-baseline gap-4">
                        <span
                          aria-hidden="true"
                          className="font-display text-[1.1rem] text-mint-deep"
                        >
                          {String(groupIndex + 1).padStart(2, "0")}
                        </span>
                        <h2
                          id={`${topic.id}-title`}
                          className="font-display text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.1] text-forest"
                        >
                          {group.category}
                        </h2>
                      </div>
                    </Reveal>
                    <Reveal motion="fade">
                      <Accordion
                        items={group.items.map((item) => ({
                          question: item.question,
                          answer: item.answer,
                        }))}
                        defaultOpen={groupIndex === 0 ? 0 : null}
                      />
                    </Reveal>
                  </section>
                );
              })}

              {/* The closing note, pinned slightly askew */}
              <Reveal motion="unfold" className="relative max-w-xl">
                <Botanical
                  name="sprig"
                  className="absolute -right-24 -top-10 hidden h-24 text-sage-deep/50 sm:block"
                />
                <div className="paper-note -rotate-[0.8deg] rounded-[0.35rem] px-7 pb-8 pt-10 sm:px-10">
                  <h2 className="font-display text-[clamp(1.6rem,2.4vw,2rem)] leading-tight text-forest">
                    {faqPage.stillAsking.heading}
                  </h2>
                  <p className="mt-3 text-[1.05rem] leading-[1.75] text-muted">
                    {faqPage.stillAsking.text}
                  </p>
                  <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3">
                    <Link
                      href="/contact"
                      className="group inline-flex min-h-11 items-center gap-2 rounded-full bg-ember px-6 py-2.5 font-semibold text-paper shadow-paper transition-all duration-300 ease-soft hover:-translate-y-0.5 hover:bg-ember-hover hover:shadow-lift"
                    >
                      {faqPage.stillAsking.cta}
                      <ArrowRight
                        className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                        aria-hidden="true"
                      />
                    </Link>
                    <a
                      href={site.phone.whatsapp}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="group inline-flex min-h-11 items-center font-semibold text-forest"
                    >
                      <span className="link-underline">{faqPage.stillAsking.whatsapp}</span>
                      <span className="sr-only">(opens in a new tab)</span>
                    </a>
                  </div>
                </div>
              </Reveal>
            </div>
          </div>
        </Container>
      </section>

      <ExploreServices
        surface="sand"
        eyebrow={faqPage.related.eyebrow}
        heading={faqPage.related.heading}
        extra={[
          { href: "/resources", label: "Therapy terms in plain language" },
          { href: "/blog", label: "Read the journal" },
          { href: "/about", label: "Our approach and values" },
        ]}
      />
    </>
  );
}
