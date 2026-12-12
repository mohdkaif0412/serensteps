import Link from "next/link";
import { pageMetadata } from "@/lib/seo";
import { ArrowRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Stone } from "@/components/ui/Stone";
import { HandIcon } from "@/components/ui/HandIcon";
import { Botanical } from "@/components/ui/Botanical";
import { GlossaryExplorer, GlossaryTerm } from "@/components/sections/Glossary";
import { CrisisHelplines } from "@/components/sections/CrisisHelplines";
import { JsonLd } from "@/components/seo/JsonLd";
import { glossaryJsonLd } from "@/lib/structured-data";
import {
  glossary,
  glossaryEntries,
  resourcesIntro,
  resourcesNote,
  resourcesReading,
  resourcesUpdated,
} from "@/lib/content/resources";
import { topics, topicPath } from "@/lib/content/topics";
import { getPublishedPostBySlug, getPublishedSlugSet } from "@/lib/queries";
import { onlyPublished } from "@/lib/links";

export const metadata = pageMetadata({
  title: "Therapy Terms Explained in Plain Language",
  description:
    "Plain-language definitions of therapy terms like counselling, anxiety, boundaries, burnout and psychometric testing, and what each looks like in a session.",
  path: "/resources",
});

/**
 * The definitional hub.
 *
 * Deliberately answer-first: every term is an `h3`, its one-sentence definition
 * is the first thing under it, and each definition stands on its own if it's
 * lifted out of context. That's the shape search snippets and answer engines
 * quote, and it's also simply the clearest way to read a glossary.
 *
 * Every word of it is server-rendered, including the nuance behind each term:
 * the expandable detail is collapsed with CSS, never unmounted, so nothing here
 * depends on JavaScript to be readable or indexable. The client layer adds only
 * navigation — a scroll-spy rail and a filter over terms already on the page.
 */
// The reading list includes journal guides once they're published; the same
// short revalidate every content page carries. See src/lib/db.ts.
export const revalidate = 300;

export default async function ResourcesPage() {
  const published = await getPublishedSlugSet();
  const readingPosts = (
    await Promise.all(
      onlyPublished(resourcesReading.posts, published).map((slug) => getPublishedPostBySlug(slug)),
    )
  ).filter((post) => post !== null);
  const reading = [
    ...topics.map((topic) => ({ href: topicPath(topic.slug), label: topic.label, note: topic.h1 })),
    ...readingPosts.map((post) => ({ href: `/blog/${post.slug}`, label: post.title, note: post.excerpt })),
  ];
  const clusters = glossary.map((cluster) => ({
    slug: cluster.slug,
    title: cluster.title,
  }));

  return (
    <>
      <JsonLd data={glossaryJsonLd(glossaryEntries)} />

      <PageHeader
        trail={[{ name: "Resources", path: "/resources" }]}
        eyebrow="Resources"
        title="Therapy terms explained in plain language"
        intro={resourcesIntro}
      />

      {/* Orientation first: this is information, not diagnosis — and if today
          is an emergency, the numbers come before any glossary. */}
      <section className="pb-12 pt-4 sm:pb-16">
        <Container>
          <div className="grid items-start gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal motion="unfold" className="lg:col-span-4">
              <aside className="paper-note -rotate-[0.6deg] rounded-[0.35rem] px-6 pb-7 pt-10 sm:px-8">
                <HandIcon name="leaf" className="size-7 text-ember" />
                <p className="mt-4 font-display text-[1.3rem] leading-[1.45] text-forest">
                  {resourcesNote}
                </p>
              </aside>
            </Reveal>
            <Reveal className="lg:col-span-8">
              <CrisisHelplines />
            </Reveal>
          </div>
        </Container>
      </section>

      <section className="border-t border-forest/10 py-14 sm:py-20">
        <Container>
          <GlossaryExplorer clusters={clusters} totalTerms={glossaryEntries.length}>
            <div className="space-y-20">
              {glossary.map((cluster, i) => (
                <section
                  key={cluster.slug}
                  id={cluster.slug}
                  data-glossary-cluster=""
                  className="scroll-mt-28"
                >
                  <Reveal className="flex items-start gap-5 border-b border-forest/20 pb-6">
                    <Stone shape={i} className="mt-1 hidden sm:inline-grid">
                      {i + 1}
                    </Stone>
                    <div>
                      <h2 className="font-display text-title text-forest">{cluster.title}</h2>
                      <p className="mt-3 max-w-[58ch] text-lede text-muted">{cluster.intro}</p>
                    </div>
                  </Reveal>

                  <div>
                    {cluster.entries.map((entry) => (
                      <GlossaryTerm key={entry.slug} entry={entry} />
                    ))}
                  </div>
                </section>
              ))}
            </div>
          </GlossaryExplorer>
        </Container>
      </section>

      {/* A reading list: the long-form guides, for going deeper. */}
      <section aria-labelledby="read-further" className="bg-linen py-16 sm:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-12">
            <Reveal className="lg:col-span-4">
              <h2 id="read-further" className="font-display text-title text-forest">
                {resourcesReading.heading}
              </h2>
              <p className="mt-4 max-w-[40ch] text-lg leading-[1.7] text-muted">
                {resourcesReading.intro}
              </p>
              <Botanical name="sprig" className="mt-8 hidden h-24 w-auto text-sage-deep/60 lg:block" />
            </Reveal>
            <ol className="border-t border-forest/15 lg:col-span-8">
              {reading.map((item, i) => (
                <Reveal
                  as="li"
                  key={item.href}
                  motion="fade"
                  delay={0.03 * i}
                  className="border-b border-forest/15"
                >
                  <Link
                    href={item.href}
                    className="group grid min-h-16 grid-cols-[2.5rem_1fr_auto] items-baseline gap-3 py-5"
                  >
                    <span
                      aria-hidden="true"
                      className="font-display text-[1.1rem] text-ember [font-variation-settings:'SOFT'_100]"
                    >
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    <span>
                      <span className="link-underline font-display text-[1.3rem] leading-snug text-forest">
                        {item.label}
                      </span>
                      <span className="mt-1 block text-[0.98rem] leading-relaxed text-muted">
                        {item.note}
                      </span>
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-4 self-center text-ember transition-transform duration-300 group-hover:translate-x-1"
                    />
                  </Link>
                </Reveal>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="py-10">
        <Container>
          <p className="text-[0.95rem] text-muted">
            Last updated{" "}
            <time dateTime={resourcesUpdated}>{resourcesUpdated}</time>
            . Missing a word?{" "}
            <Link href="/contact" className="link-underline font-semibold text-forest">
              Ask us
            </Link>{" "}
            and we&rsquo;ll add it.
          </p>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}
