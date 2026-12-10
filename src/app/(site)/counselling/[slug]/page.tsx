import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { CrisisHelplines } from "@/components/sections/CrisisHelplines";
import { SessionFormats } from "@/components/sections/SessionFormats";
import {
  GuideSections,
  GuideFaqs,
  GuideSources,
  guideSectionId,
} from "@/components/sections/GuideBlocks";
import { GuideToc } from "@/components/sections/GuideToc";
import { HandIcon } from "@/components/ui/HandIcon";
import { Botanical } from "@/components/ui/Botanical";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd, topicPageJsonLd } from "@/lib/structured-data";
import {
  TOPICS_PATH,
  getTopic,
  topicPath,
  topicSlugs,
  type Topic,
} from "@/lib/content/topics";
import { services, servicePath } from "@/lib/content/services";
import { getPublishedPosts } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

// The guide is static; the related posts come from the database — the same
// short revalidate every content page carries, so a database-less build
// self-heals. See src/lib/db.ts.
export const revalidate = 300;
export const dynamicParams = false;

export function generateStaticParams() {
  return topicSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) return {};
  return pageMetadata({
    title: topic.metaTitle,
    description: topic.metaDescription,
    path: topicPath(topic.slug),
  });
}

/** Which bookable sessions to show for a topic: the intro call, then the work itself. */
const SESSION_FOR_SERVICE: Record<Topic["relatedServices"][number], string> = {
  individuals: "individual-counselling",
  "children-teens": "children-teens",
  "couples-families": "couples-family",
};

function sessionTypesFor(topic: Topic): string[] {
  const work =
    topic.slug === "career-assessment"
      ? ["career-assessment"]
      : topic.relatedServices.map((slug) => SESSION_FOR_SERVICE[slug]);
  return ["intro-call", ...new Set(work)];
}

const dateFormat = new Intl.DateTimeFormat("en-IN", {
  day: "numeric",
  month: "long",
  year: "numeric",
  timeZone: "UTC",
});

export default async function TopicPage({ params }: Params) {
  const { slug } = await params;
  const topic = getTopic(slug);
  if (!topic) notFound();

  const path = topicPath(topic.slug);
  const { posts } = await getPublishedPosts({ pageSize: 50 });
  const relatedPosts = topic.relatedPosts
    .map((postSlug) => posts.find((post) => post.slug === postSlug))
    .filter((post) => post !== undefined);
  const relatedServices = topic.relatedServices
    .map((serviceSlug) => services.find((service) => service.slug === serviceSlug))
    .filter((service) => service !== undefined);
  const relatedTopics = topic.relatedTopics
    .map((topicSlug) => getTopic(topicSlug))
    .filter((related) => related !== undefined);

  const toc = [
    ...topic.sections.map((section) => ({
      id: guideSectionId(section.heading),
      label: section.heading,
    })),
    { id: "when-to-reach-out", label: "When to reach out" },
    ...(topic.faqs.length ? [{ id: "faq", label: "Common questions" }] : []),
  ];

  const person = site.practitioner;
  const reviewed = Boolean(person && site.editorial.practitionerReviewsArticles);

  return (
    <>
      <JsonLd data={topicPageJsonLd(topic)} />
      <JsonLd data={faqJsonLd(topic.faqs, path)} />

      <PageHeader
        trail={[
          { name: "Counselling guides", path: TOPICS_PATH },
          { name: topic.label, path },
        ]}
        // The eyebrow sits inside the h1 as its kicker, so it mustn't repeat the
        // topic: the heading reads "Counselling guide: Anxiety counselling in…".
        eyebrow="Counselling guide"
        title={topic.h1}
        intro={topic.summary}
      />

      {/* Who stands behind the page, and how fresh it is. "Reviewed by" is only
          claimed when it's true — see `editorial` in src/lib/site.ts. */}
      <Container>
        <p className="max-w-3xl text-[0.98rem] leading-relaxed text-muted">
          {person ? (
            <>
              {reviewed ? "Clinically reviewed by " : `Published by ${site.name}, the practice of `}
              <Link
                href="/about#practitioner"
                className="font-semibold text-forest underline decoration-ember/45 decoration-[1.5px] underline-offset-[0.22em] hover:decoration-ember"
              >
                {person.displayName}
              </Link>
              , {person.jobTitle.toLowerCase()} (RCI-registered)
            </>
          ) : (
            site.name
          )}
          {" · "}
          Last updated <time dateTime={topic.reviewed}>{dateFormat.format(new Date(topic.reviewed))}</time>
          {" · "}
          General information, not a diagnosis.
        </p>
      </Container>

      {/* The guide, read like a long article: contents in a sticky margin on
          desktop (a closed <details> on phones), the text at a reading measure. */}
      <section className="relative overflow-x-clip py-12 sm:py-16">
        <Botanical
          name="sprig"
          className="absolute -right-6 top-[38%] hidden h-28 w-auto rotate-[24deg] text-sage-deep/40 xl:block"
        />
        <Container>
          <div className="grid gap-10 lg:grid-cols-[14rem_minmax(0,1fr)] lg:gap-16 xl:grid-cols-[15rem_minmax(0,1fr)] xl:gap-24">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <GuideToc items={toc} />
            </div>

            <div className="min-w-0 max-w-[44rem]">
              <GuideSections sections={topic.sections} className="space-y-16" />

              {/* When to reach out — on a pinned note, with hand-drawn checks. */}
              <Reveal motion="unfold" className="mt-20">
                <section
                  id="when-to-reach-out"
                  aria-labelledby="when-to-reach-out-heading"
                  className="paper-note scroll-mt-28 rounded-[0.35rem] px-6 pb-9 pt-11 sm:px-10"
                >
                  <h2
                    id="when-to-reach-out-heading"
                    className="font-display text-[clamp(1.7rem,3vw,2.3rem)] leading-[1.12] tracking-[-0.015em] text-forest"
                  >
                    When is it time to reach out?
                  </h2>
                  <p className="mt-4 text-[1.075rem] leading-[1.8] text-muted">
                    You don&rsquo;t need to wait until things feel unbearable. Any of these is a
                    good reason to talk to someone:
                  </p>
                  <ul className="mt-6 space-y-3.5">
                    {topic.whenToReachOut.map((item) => (
                      <li key={item} className="flex gap-3.5 text-[1.075rem] leading-[1.7] text-forest">
                        <HandIcon name="check" className="mt-[0.15em] size-5 text-ember" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </section>
              </Reveal>

              <Reveal className="mt-10">
                <CrisisHelplines />
              </Reveal>

              <GuideFaqs faqs={topic.faqs} className="mt-20" />
              <GuideSources sources={topic.sources} className="mt-14" />
            </div>
          </div>
        </Container>
      </section>

      <SessionFormats only={sessionTypesFor(topic)} />

      <section className="py-16 sm:py-24">
        <Container>
          <Reveal className="max-w-2xl">
            <h2 className="font-display text-title text-forest">Related support and reading</h2>
          </Reveal>
          <Reveal motion="fade" delay={0.06} className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-14">
            <LinkColumn
              title="Counselling services"
              links={relatedServices.map((service) => ({
                href: servicePath(service.slug),
                label: service.breadcrumb,
                note: service.audience,
              }))}
            />
            <LinkColumn
              title="Related guides"
              links={relatedTopics.map((related) => ({
                href: topicPath(related.slug),
                label: related.eyebrow,
                note: related.metaDescription,
              }))}
            />
            <LinkColumn
              title="From the journal"
              icon
              links={[
                ...relatedPosts.map((post) => ({
                  href: `/blog/${post.slug}`,
                  label: post.title,
                  note: `${post.category} · ${post.readingMinutes} min read`,
                })),
                { href: "/faq", label: "Questions about starting counselling" },
              ]}
            />
          </Reveal>
        </Container>
      </section>

      <FinalCta />
    </>
  );
}

function LinkColumn({
  title,
  links,
  icon = false,
}: {
  title: string;
  links: { href: string; label: string; note?: string }[];
  icon?: boolean;
}) {
  if (!links.length) return null;
  return (
    <div>
      <h3 className="border-b border-forest/15 pb-3 font-display text-[1.35rem] text-forest">
        {title}
      </h3>
      <ul className="mt-5 space-y-5">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group inline-flex items-start gap-2 font-semibold text-forest underline decoration-ember/45 decoration-[1.5px] underline-offset-[0.22em] transition-colors hover:decoration-ember"
            >
              {icon ? (
                <BookOpen className="mt-1 size-4 shrink-0 text-ember" aria-hidden="true" />
              ) : (
                <ArrowRight className="mt-1 size-4 shrink-0 text-ember" aria-hidden="true" />
              )}
              {link.label}
            </Link>
            {link.note && (
              <p className="mt-1.5 line-clamp-2 pl-6 text-[0.95rem] leading-relaxed text-muted">{link.note}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
