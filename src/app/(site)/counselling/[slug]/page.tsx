import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowRight, BookOpen, Check } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { CrisisHelplines } from "@/components/sections/CrisisHelplines";
import { SessionFormats } from "@/components/sections/SessionFormats";
import { GuideSections, GuideFaqs, GuideSources } from "@/components/sections/GuideBlocks";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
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
        <p className="max-w-3xl text-sm leading-relaxed text-muted">
          {person ? (
            <>
              {reviewed ? "Clinically reviewed by " : `Published by ${site.name}, the practice of `}
              <Link href="/about#practitioner" className="font-medium text-forest underline decoration-mint-deep/50 underline-offset-4 hover:decoration-forest">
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

      <Section spacing="lg">
        <Container>
          <div className="max-w-3xl">
            <GuideSections sections={topic.sections} />

            <Reveal className="mt-14">
              <h2 className="font-display text-[clamp(1.6rem,3vw,2.1rem)] leading-[1.15] text-forest">
                When is it time to <em>reach out?</em>
              </h2>
              <p className="mt-4 leading-[1.8] text-muted">
                You don&rsquo;t need to wait until things feel unbearable. Any of these is a
                good reason to talk to someone:
              </p>
              <ul className="mt-5 space-y-3">
                {topic.whenToReachOut.map((item) => (
                  <li key={item} className="flex gap-3 leading-[1.7] text-forest">
                    <Check className="mt-1 size-4.5 shrink-0 text-mint-deep" aria-hidden="true" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </Reveal>

            <Reveal className="mt-10">
              <CrisisHelplines />
            </Reveal>
          </div>
        </Container>
      </Section>

      <SessionFormats only={sessionTypesFor(topic)} />

      <Section spacing="lg">
        <Container>
          <div className="max-w-3xl">
            <GuideFaqs faqs={topic.faqs} />
            <GuideSources sources={topic.sources} className="mt-14" />
          </div>
        </Container>
      </Section>

      <Section surface="mist" spacing="lg">
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow>Keep exploring</Eyebrow>
            <h2 className="font-display text-[clamp(1.7rem,3.4vw,2.3rem)] leading-[1.15] text-forest">
              Related <em>support and reading</em>
            </h2>
          </Reveal>
          <Reveal delay={0.06} className="mt-10 grid gap-10 lg:grid-cols-3">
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
      </Section>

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
      <h3 className="font-display text-xl text-forest">{title}</h3>
      <ul className="mt-4 space-y-4 border-t border-sage-deep/25 pt-4">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="group inline-flex items-start gap-2 font-medium text-forest underline decoration-mint-deep/50 underline-offset-4 transition-colors hover:decoration-forest"
            >
              {icon ? (
                <BookOpen className="mt-1 size-4 shrink-0 text-mint-deep" aria-hidden="true" />
              ) : (
                <ArrowRight className="mt-1 size-4 shrink-0 text-mint-deep" aria-hidden="true" />
              )}
              {link.label}
            </Link>
            {link.note && (
              <p className="mt-1 line-clamp-2 pl-6 text-sm leading-relaxed text-muted">{link.note}</p>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}
