import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { CrisisHelplines } from "@/components/sections/CrisisHelplines";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Botanical } from "@/components/ui/Botanical";
import { JsonLd } from "@/components/seo/JsonLd";
import { topics, topicPath, topicsHub, TOPICS_PATH } from "@/lib/content/topics";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  title: topicsHub.metaTitle,
  description: topicsHub.metaDescription,
  path: TOPICS_PATH,
});

/** The hub for the topic guides: a numbered contents page, linking down to each. */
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

      {/* An editorial table of contents: numbered, ruled, the guide's own
          one-line answer beside each title — not a grid of identical cards. */}
      <section className="relative overflow-x-clip pb-20 pt-6 sm:pb-28">
        <Botanical
          name="pebbles"
          className="absolute -left-4 bottom-40 hidden h-12 w-auto text-sage-deep/45 xl:block"
        />
        <Container>
          <div className="flex items-end justify-between gap-6 border-b border-forest/20 pb-4">
            <p className="font-display text-[1.35rem] text-forest">Contents</p>
            <p className="text-[0.95rem] text-muted">{topics.length} guides</p>
          </div>
          <ol>
            {topics.map((topic, i) => (
              <Reveal
                as="li"
                key={topic.slug}
                motion={i % 2 ? "fade" : "settle"}
                delay={0.04}
                className="border-b border-forest/10"
              >
                <article className="group relative grid gap-x-10 gap-y-3 py-8 sm:grid-cols-[4.5rem_minmax(0,1fr)] sm:py-10 lg:grid-cols-[5.5rem_minmax(0,6fr)_minmax(0,5fr)_auto] lg:items-baseline">
                  <span
                    aria-hidden="true"
                    className="font-display text-[2.4rem] leading-none text-ember transition-colors duration-500 [font-variation-settings:'SOFT'_100] sm:row-span-2 lg:row-span-1 lg:text-[2.9rem]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <p className="text-[0.95rem] font-semibold text-mint-deep">{topic.label}</p>
                    <h2 className="mt-1.5 max-w-[24ch] font-display text-[clamp(1.5rem,2.4vw,2rem)] leading-[1.15] tracking-[-0.01em] text-forest">
                      <Link
                        href={topicPath(topic.slug)}
                        className="link-underline after:absolute after:inset-0 after:content-['']"
                      >
                        {topic.h1}
                      </Link>
                    </h2>
                  </div>
                  <p className="line-clamp-3 max-w-[52ch] text-[1.05rem] leading-[1.7] text-muted lg:line-clamp-4">
                    {topic.summary}
                  </p>
                  <ArrowRight
                    aria-hidden="true"
                    className="hidden size-5 text-ember transition-transform duration-300 group-hover:translate-x-1 lg:block"
                  />
                </article>
              </Reveal>
            ))}
          </ol>

          <Reveal className="mt-16 max-w-3xl">
            <CrisisHelplines />
          </Reveal>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
