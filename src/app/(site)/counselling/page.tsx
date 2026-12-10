import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { CrisisHelplines } from "@/components/sections/CrisisHelplines";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { topics, topicPath, topicsHub, TOPICS_PATH } from "@/lib/content/topics";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: topicsHub.metaTitle,
  description: topicsHub.metaDescription,
  path: TOPICS_PATH,
});

/** The hub for the topic guides: one card per guide, linking down to each. */
export default function CounsellingGuidesPage() {
  return (
    <>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "CollectionPage",
          "@id": `${site.url}${TOPICS_PATH}#webpage`,
          url: `${site.url}${TOPICS_PATH}`,
          name: topicsHub.title,
          description: topicsHub.metaDescription,
          isPartOf: { "@id": `${site.url}/#website` },
          mainEntity: {
            "@type": "ItemList",
            itemListElement: topics.map((topic, i) => ({
              "@type": "ListItem",
              position: i + 1,
              name: topic.h1,
              url: `${site.url}${topicPath(topic.slug)}`,
            })),
          },
        }}
      />

      <PageHeader
        trail={[{ name: "Counselling guides", path: TOPICS_PATH }]}
        eyebrow={topicsHub.eyebrow}
        title={topicsHub.title}
        intro={topicsHub.intro}
      />

      <Section spacing="lg">
        <Container>
          <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {topics.map((topic, i) => (
              <Reveal as="li" key={topic.slug} delay={(i % 3) * 0.05} className="h-full">
                <Link
                  href={topicPath(topic.slug)}
                  className="group flex h-full flex-col rounded-[1.5rem] border border-sage-deep/25 bg-cream p-6 shadow-soft transition-all duration-500 ease-soft hover:-translate-y-1 hover:border-mint-deep/40 hover:shadow-lift"
                >
                  <p className="text-[0.72rem] font-semibold uppercase tracking-[0.18em] text-mint-deep">
                    {topic.eyebrow}
                  </p>
                  <h2 className="mt-3 font-display text-xl leading-snug text-forest">
                    <span className="link-underline group-hover:bg-[length:100%_1px]">
                      {topic.h1}
                    </span>
                  </h2>
                  <p className="mt-3 line-clamp-4 flex-1 text-sm leading-relaxed text-muted">
                    {topic.summary}
                  </p>
                  <span className="mt-5 inline-flex items-center gap-2 text-sm font-semibold text-forest">
                    Read the guide
                    <ArrowRight
                      className="size-4 text-mint-deep transition-transform duration-300 group-hover:translate-x-0.5"
                      aria-hidden="true"
                    />
                  </span>
                </Link>
              </Reveal>
            ))}
          </ul>

          <Reveal className="mt-12 max-w-3xl">
            <CrisisHelplines />
          </Reveal>
        </Container>
      </Section>

      <FinalCta />
    </>
  );
}
