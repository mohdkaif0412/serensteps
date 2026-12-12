import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { notFound } from "next/navigation";
import {
  getPublishedPostBySlug,
  getAllPublishedSlugs,
  getPublishedPosts,
  getPublishedSlugSet,
} from "@/lib/queries";
import { AtAGlance } from "@/components/sections/AtAGlance";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { PostCard, PostMeta } from "@/components/ui/PostCard";
import { Botanical } from "@/components/ui/Botanical";
import { ArticleBody } from "@/components/sections/ArticleBody";
import { FinalCta } from "@/components/sections/FinalCta";
import { PostNextSteps } from "@/components/sections/InternalLinks";
import { Breadcrumbs } from "@/components/ui/Breadcrumbs";
import { AuthorBox } from "@/components/sections/AuthorBox";
import { CrisisHelplines } from "@/components/sections/CrisisHelplines";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogPostingJsonLd, faqJsonLd } from "@/lib/structured-data";
import { getJournalEntry } from "@/lib/content/journal";
import { postLastModified } from "@/lib/content-date";
import { Byline } from "@/components/sections/Byline";
import { GuideFaqs, GuideSources } from "@/components/sections/GuideBlocks";
import {
  glossaryMentionedIn,
  rankRelatedPosts,
  servicesForPost,
  topicsForPost,
} from "@/lib/links";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

// Safety net for a build that ran without a database: generateStaticParams
// returns [] there, so posts render on demand instead — see src/lib/db.ts.
export const revalidate = 300;

export async function generateStaticParams() {
  const slugs = await getAllPublishedSlugs();
  return slugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) return {};

  return pageMetadata({
    title: post.seoTitle || post.title,
    description: post.seoDescription || post.excerpt,
    path: `/blog/${post.slug}`,
    images: [{ url: post.coverImage, alt: post.coverAlt }],
    article: {
      publishedTime: post.publishedAt,
      modifiedTime: postLastModified(post.updatedAt, getJournalEntry(post.slug)?.reviewed),
      section: post.category,
      authors: [site.practitioner?.name ?? site.name],
    },
  });
}

export default async function PostPage({ params }: Params) {
  const { slug } = await params;
  const post = await getPublishedPostBySlug(slug);
  if (!post) notFound();

  // "Keep reading" picks the most related pieces — same category first, then
  // the same service — rather than just whatever was published last.
  const [{ posts: recent }, published] = await Promise.all([
    getPublishedPosts({ pageSize: 12 }),
    getPublishedSlugSet(),
  ]);
  const more = rankRelatedPosts(post, recent, 3);
  // Two or three places to go next: the closest service and the closest
  // topic guide first, so every article reaches both kinds of page.
  const serviceTargets = servicesForPost(post);
  const topicTargets = topicsForPost(post);
  const relatedServices = [
    serviceTargets[0],
    topicTargets[0],
    serviceTargets[1],
    topicTargets[1],
  ]
    .filter((link) => link !== undefined)
    .filter((link, i, all) => all.findIndex((other) => other.href === link.href) === i)
    .slice(0, 3);
  const journal = getJournalEntry(post.slug);
  const mentionedTerms = glossaryMentionedIn(
    `${post.title} ${post.excerpt} ${post.content}`,
  );

  return (
    <article className="pt-8 sm:pt-12">
      <JsonLd data={blogPostingJsonLd(post, journal)} />
      {journal && <JsonLd data={faqJsonLd(journal.faqs, `/blog/${post.slug}`)} />}

      {/* Article opener — set like the title page of a small magazine. Above
          the fold, so its entrance is CSS (.rise-in), never a JS reveal. */}
      <header className="relative isolate overflow-hidden">
        <div
          aria-hidden="true"
          className="light-drift pointer-events-none absolute -right-48 top-0 -z-10 h-[30rem] w-[30rem] rounded-full bg-[radial-gradient(circle,var(--color-dawn)_0%,transparent_60%)]"
        />
        <Container>
          <Breadcrumbs
            trail={[
              { name: "Journal", path: "/blog" },
              { name: post.title, path: `/blog/${post.slug}` },
            ]}
          />

          <div className="mx-auto mt-12 max-w-[52rem] text-center sm:mt-16">
            <PostMeta post={post} className="justify-center" />

            <h1 className="mt-6 font-display text-[clamp(2.4rem,5.4vw,4.1rem)] leading-[1.04] tracking-[-0.025em] text-forest [text-wrap:balance]">
              {post.title}
            </h1>
            {post.excerpt && (
              <p className="mx-auto mt-6 max-w-[46ch] font-display text-[clamp(1.2rem,1.9vw,1.45rem)] leading-[1.5] text-forest-soft [text-wrap:pretty]">
                {post.excerpt}
              </p>
            )}

            {/* A named, credentialed author is the single strongest trust signal
                on a health article. Same person as the BlogPosting author. */}
            <Byline
              updated={postLastModified(post.updatedAt, journal?.reviewed)}
              align="center"
              className="mt-8"
            />
          </div>
        </Container>

        <Container size="wide" className="mt-12 sm:mt-16">
          <Photo
            image={{ src: post.coverImage, alt: post.coverAlt }}
            mask="window"
            priority
            sizes="(max-width: 1280px) 94vw, 1216px"
            className="aspect-[16/10] w-full shadow-lift sm:aspect-[21/9]"
          />
        </Container>
      </header>

      {/* The reading experience: 18–19px, ~68ch, drop cap, serif pull quotes —
          see ArticleBody.module.css. Fern marginalia in the wide gutter. */}
      <div className="relative">
        <Botanical
          name="fern"
          className="absolute -left-6 top-24 hidden h-80 w-auto -rotate-12 text-sage-deep/35 xl:block"
        />
        <Botanical
          name="pebbles"
          className="absolute right-[6%] top-[45%] hidden h-10 w-auto text-sage-deep/45 xl:block"
        />
        <div className="mx-auto max-w-[41rem] px-5 pt-14 sm:box-content sm:pt-20">
          {/* The direct answer, first: what answer engines quote, and what a
              reader in a hurry needs. Lives in code (src/lib/content/journal),
              so it can't drift from the FAQ schema below. */}
          {journal?.answer && (
            <aside
              aria-labelledby="short-answer"
              className="mb-12 rounded-[0.5rem] border-l-4 border-ember bg-linen px-6 py-6 sm:px-8"
            >
              <h2 id="short-answer" className="text-[0.95rem] font-semibold text-mint-deep">
                The short answer
              </h2>
              <p className="mt-2 font-display text-[1.28rem] leading-[1.5] text-forest [text-wrap:pretty]">
                {journal.answer}
              </p>
            </aside>
          )}

          {/* The practical facts of the service this post belongs to, after
              the direct answer and well below the LCP (the cover photo). */}
          <AtAGlance
            subject={{ kind: "post", slug: post.slug, category: post.category }}
            className="mb-12"
          />

          {/* Links to posts that are still drafts are unwrapped to text. */}
          <ArticleBody html={post.content} publishedSlugs={published} />

          {journal && <GuideFaqs faqs={journal.faqs} className="mt-16" />}
          {journal && <GuideSources sources={journal.sources} className="mt-12" />}

          {/* End mark: three small stones, the piece is done. */}
          <Botanical name="pebbles" className="mx-auto mt-14 block h-6 w-auto text-ember/60" />

          <PostNextSteps services={relatedServices} terms={mentionedTerms} />

          <AuthorBox kind="article" />

          <CrisisHelplines className="mt-12" />
        </div>
      </div>

      {more.length > 0 && (
        <section aria-labelledby="keep-reading" className="mt-24 bg-linen py-20 sm:mt-32 sm:py-24">
          <Container size="wide">
            <div className="flex flex-wrap items-end justify-between gap-6 border-b border-forest/15 pb-6">
              <h2 id="keep-reading" className="font-display text-title text-forest">
                Keep reading
              </h2>
              <Link
                href="/blog"
                className="group inline-flex min-h-11 items-center gap-2 font-semibold text-forest"
              >
                <span className="link-underline">All articles</span>
                <ArrowRight
                  aria-hidden="true"
                  className="size-4 transition-transform duration-300 group-hover:translate-x-1"
                />
              </Link>
            </div>
            <ol className="mt-10 grid gap-10 md:grid-cols-3 md:gap-0">
              {more.map((related, i) => (
                <Reveal
                  as="li"
                  key={related.slug}
                  delay={i * 0.06}
                  className="md:border-l md:border-forest/15 md:px-8 md:first:border-l-0 md:first:pl-0 md:last:pr-0"
                >
                  <PostCard post={related} variant="row" index={i + 1} />
                </Reveal>
              ))}
            </ol>
          </Container>
        </section>
      )}

      <FinalCta />
    </article>
  );
}
