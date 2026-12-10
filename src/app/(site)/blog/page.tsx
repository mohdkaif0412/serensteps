import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ChevronLeft, ChevronRight } from "lucide-react";
import { PageHeader } from "@/components/sections/PageHeader";
import { FinalCta } from "@/components/sections/FinalCta";
import { ExploreServices } from "@/components/sections/InternalLinks";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Botanical } from "@/components/ui/Botanical";
import { PostCard } from "@/components/ui/PostCard";
import { JsonLd } from "@/components/seo/JsonLd";
import { blogJsonLd } from "@/lib/structured-data";
import { getPublishedPosts } from "@/lib/queries";
import { pageMetadata } from "@/lib/seo";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

const DESCRIPTION = `Gentle, practical writing on anxiety, relationships, parenting, starting therapy and reflective practice, from the ${site.name} journal on mental wellness.`;

/**
 * Self-referencing canonicals on paginated pages (page 2 shouldn't claim to be
 * page 1), plus the RSS feed advertised as an alternate so readers and content
 * ingesters can find it.
 */
export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);
  return pageMetadata({
    title:
      page > 1
        ? `Mental Wellness Articles — page ${page}`
        : "Mental Wellness Articles on Anxiety & Therapy",
    description: DESCRIPTION,
    path: page > 1 ? `/blog?page=${page}` : "/blog",
    alternateTypes: { "application/rss+xml": `${site.url}/blog/feed.xml` },
  });
}

export default async function BlogPage({
  searchParams,
}: {
  searchParams: Promise<{ page?: string }>;
}) {
  const { page: pageParam } = await searchParams;
  const page = Math.max(1, Number(pageParam) || 1);
  const { posts, totalPages } = await getPublishedPosts({ page });
  // /blog?page=99 used to answer 200 with an empty list — a soft 404 that
  // Google reports and may index. Past the last page there is nothing here.
  if (page > totalPages) notFound();

  // Magazine front: on page one the newest piece leads with a big cover and
  // the next two sit beside it as a numbered reading list; everything after
  // settles into long alternating entries — three sizes, not one card shape.
  const front = page === 1 && posts.length > 1;
  const lead = front ? posts[0] : undefined;
  const beside = front ? posts.slice(1, 3) : [];
  const later = front ? posts.slice(3) : posts;

  return (
    <>
      <JsonLd data={blogJsonLd(posts)} />
      <PageHeader
        trail={[{ name: "Journal", path: "/blog" }]}
        eyebrow="Mental wellness journal"
        title="Gentle reads for the journey"
        intro="Honest, practical reflections on the things we carry — and small, kind ways to feel a little lighter."
      />

      <section className="relative pb-20 pt-4 sm:pb-28">
        <Container>
          {posts.length ? (
            <>
              {/* The entries are h3s, so the list needs an h2 above them. */}
              <h2 className="sr-only">Latest articles</h2>

              {lead && (
                <div className="grid gap-14 lg:grid-cols-12 lg:gap-0">
                  {/* Not wrapped in <Reveal>, and `priority`: the lead cover is
                      the LCP element, and a Reveal holds it at near-zero opacity
                      until the bundle hydrates — which put LCP at ~4.7s on a phone. */}
                  <div className="lg:col-span-7 lg:pr-14">
                    <PostCard post={lead} variant="feature" priority />
                  </div>

                  {beside.length > 0 && (
                    <div className="lg:col-span-5 lg:border-l lg:border-forest/15 lg:pl-12">
                      <p className="border-b border-forest/15 pb-4 font-display text-[1.35rem] text-forest">
                        Also in the journal
                      </p>
                      <ol>
                        {beside.map((post, i) => (
                          <Reveal
                            as="li"
                            key={post.slug}
                            delay={0.06 * (i + 1)}
                            className="border-b border-forest/10 py-8 last:border-b-0"
                          >
                            <PostCard post={post} variant="row" index={i + 2} />
                          </Reveal>
                        ))}
                      </ol>
                      <Botanical
                        name="sprig"
                        className="ml-auto mt-6 hidden h-24 w-auto -rotate-6 text-sage-deep/50 lg:block"
                      />
                    </div>
                  )}
                </div>
              )}

              {later.length > 0 && (
                <div className={cn(lead && "mt-20 sm:mt-28")}>
                  {lead && (
                    <div className="flex items-end justify-between gap-6 border-b border-forest/15 pb-5">
                      <p className="font-display text-title text-forest">More to read</p>
                      <p className="hidden text-[0.95rem] text-muted sm:block">
                        {later.length} more {later.length === 1 ? "piece" : "pieces"}
                      </p>
                    </div>
                  )}
                  <ul>
                    {later.map((post, i) => (
                      <Reveal
                        as="li"
                        key={post.slug}
                        motion={i % 2 ? "fade" : "settle"}
                        className="border-b border-forest/10 py-10 last:border-b-0 sm:py-14"
                      >
                        <PostCard post={post} variant="wide" flip={i % 2 === 1} priority={!lead && i === 0} />
                      </Reveal>
                    ))}
                  </ul>
                </div>
              )}

              {totalPages > 1 && (
                <nav
                  className="mt-16 flex items-center justify-center gap-2"
                  aria-label="Blog pagination"
                >
                  <PageLink
                    href={`/blog?page=${page - 1}`}
                    disabled={page <= 1}
                    aria-label="Previous page"
                  >
                    <ChevronLeft className="size-4" />
                  </PageLink>
                  {Array.from({ length: totalPages }, (_, i) => i + 1).map((n) => (
                    <PageLink
                      key={n}
                      href={`/blog?page=${n}`}
                      active={n === page}
                      aria-label={`Page ${n}`}
                      aria-current={n === page ? "page" : undefined}
                    >
                      {n}
                    </PageLink>
                  ))}
                  <PageLink
                    href={`/blog?page=${page + 1}`}
                    disabled={page >= totalPages}
                    aria-label="Next page"
                  >
                    <ChevronRight className="size-4" />
                  </PageLink>
                </nav>
              )}
            </>
          ) : (
            <div className="paper-note mx-auto max-w-xl rounded-[0.35rem] px-8 pb-10 pt-12 text-center">
              <h2 className="font-display text-title text-forest">New writing is on its way</h2>
              <p className="mx-auto mt-4 max-w-md text-lg leading-relaxed text-muted">
                We&rsquo;re working on some gentle reads for you. Check back soon.
              </p>
            </div>
          )}
        </Container>
      </section>

      <ExploreServices
        surface="mist"
        heading="Prefer to talk it through?"
        intro="If something here sounds familiar, these are the ways we can help."
        extra={[
          { href: "/faq", label: "Questions about starting therapy" },
          { href: "/resources", label: "Therapy terms in plain language" },
        ]}
      />

      <FinalCta />
    </>
  );
}

function PageLink({
  href,
  active,
  disabled,
  children,
  ...rest
}: {
  href: string;
  active?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
} & Omit<React.ComponentProps<typeof Link>, "href" | "children">) {
  const classes = cn(
    "inline-flex size-11 items-center justify-center rounded-full font-display text-lg transition-all duration-300 ease-soft",
    active
      ? "bg-forest text-paper"
      : "border border-field/60 text-forest hover:-translate-y-0.5 hover:border-forest hover:bg-linen",
    disabled && "pointer-events-none opacity-40",
  );
  if (disabled) {
    return (
      <span className={classes} aria-disabled="true">
        {children}
      </span>
    );
  }
  return (
    <Link href={href} className={classes} {...rest}>
      {children}
    </Link>
  );
}
