import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Photo } from "@/components/ui/Photo";
import { Reveal } from "@/components/ui/Reveal";
import type { PublicPost } from "@/lib/queries";
import { cn, formatDate } from "@/lib/utils";

function Meta({ post, className }: { post: PublicPost; className?: string }) {
  return (
    <p className={cn("flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.95rem] text-muted", className)}>
      <span className="rounded-full border border-ember/40 px-2.5 py-0.5 text-[0.85rem] font-semibold text-ember">
        {post.category}
      </span>
      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
      <span aria-hidden="true">·</span>
      <span>{post.readingMinutes} min read</span>
    </p>
  );
}

/**
 * The journal as a magazine spread: one lead story with a big cover, then a
 * numbered reading list beside it, separated by a hairline rather than
 * boxed in cards.
 */
export function LatestPosts({ posts }: { posts: PublicPost[] }) {
  if (!posts.length) return null;

  const [lead, ...rest] = posts.slice(0, 3);

  return (
    <section className="relative bg-paper pb-12 pt-24 sm:pb-16 sm:pt-32">
      <Container size="wide">
        <Reveal className="flex flex-wrap items-end justify-between gap-6 border-b border-forest/15 pb-6">
          <h2 className="font-display text-title text-forest">Gentle reads</h2>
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
        </Reveal>

        <div className="mt-12 grid gap-14 lg:grid-cols-12 lg:gap-0">
          {/* The lead story */}
          <Reveal motion="fade" className="lg:col-span-7 lg:pr-12">
            <article className="group relative">
              <div className="overflow-hidden rounded-[0.5rem]">
                <Photo
                  image={{ src: lead.coverImage, alt: lead.coverAlt }}
                  mask="none"
                  sizes="(max-width: 1024px) 92vw, 55vw"
                  className="aspect-[16/10] w-full transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.03]"
                />
              </div>
              <Meta post={lead} className="mt-6" />
              <h3 className="mt-4 max-w-[22ch] font-display text-[clamp(1.8rem,3vw,2.6rem)] leading-[1.1] tracking-[-0.02em] text-forest">
                {/* The whole card is the link, via the stretched ::after. */}
                <Link
                  href={`/blog/${lead.slug}`}
                  className="link-underline after:absolute after:inset-0 after:content-['']"
                >
                  {lead.title}
                </Link>
              </h3>
              <p className="mt-4 max-w-[58ch] text-lg leading-[1.7] text-muted">{lead.excerpt}</p>
            </article>
          </Reveal>

          {/* The reading list */}
          {rest.length > 0 && (
            <ol className="lg:col-span-5 lg:border-l lg:border-forest/15 lg:pl-12">
              {rest.map((post, i) => (
                <Reveal
                  as="li"
                  key={post.slug}
                  delay={0.06 * (i + 1)}
                  className="border-b border-forest/10 py-8 first:pt-0 last:border-b-0"
                >
                  <article className="group relative grid grid-cols-[auto_1fr] gap-6">
                    <span
                      aria-hidden="true"
                      className="font-display text-[2.6rem] leading-none text-ember/80 [font-variation-settings:'SOFT'_100]"
                    >
                      {String(i + 2).padStart(2, "0")}
                    </span>
                    <div>
                      <Meta post={post} />
                      <h3 className="mt-3 font-display text-[1.5rem] leading-[1.2] text-forest">
                        <Link
                          href={`/blog/${post.slug}`}
                          className="link-underline after:absolute after:inset-0 after:content-['']"
                        >
                          {post.title}
                        </Link>
                      </h3>
                      <p className="mt-2 line-clamp-2 text-[1.02rem] leading-[1.65] text-muted">
                        {post.excerpt}
                      </p>
                    </div>
                  </article>
                </Reveal>
              ))}
            </ol>
          )}
        </div>
      </Container>
    </section>
  );
}
