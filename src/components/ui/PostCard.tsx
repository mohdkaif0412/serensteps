import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { PublicPost } from "@/lib/queries";
import { formatDate, cn } from "@/lib/utils";
import { Photo } from "@/components/ui/Photo";

type Variant = "card" | "feature" | "row" | "wide";

/** Category in ember, then the date and reading time — the journal's one meta line. */
export function PostMeta({ post, className }: { post: PublicPost; className?: string }) {
  return (
    <p
      className={cn(
        "flex flex-wrap items-center gap-x-3 gap-y-1 text-[0.95rem] text-muted",
        className,
      )}
    >
      <span className="rounded-full border border-ember/40 px-2.5 py-0.5 text-[0.85rem] font-semibold text-ember">
        {post.category}
      </span>
      <time dateTime={post.publishedAt}>{formatDate(post.publishedAt)}</time>
      <span aria-hidden="true">·</span>
      <span>{post.readingMinutes} min read</span>
    </p>
  );
}

/** The whole entry is the link, via a stretched ::after on the title link. */
const stretched = "link-underline after:absolute after:inset-0 after:content-['']";

/**
 * One post, four editorial shapes — deliberately different sizes so a page of
 * them reads like a magazine, not a grid of identical tiles:
 * - `feature` — the lead story: big cover in the window frame, display title
 * - `wide`    — a long horizontal entry: cover beside text, alternating sides
 * - `row`     — a numbered reading-list entry, no image
 * - `card`    — a compact cover-over-text entry for small grids
 */
export function PostCard({
  post,
  variant = "card",
  priority = false,
  index,
  flip = false,
  headingLevel = "h3",
}: {
  post: PublicPost;
  variant?: Variant;
  /** The card's image is the page's LCP — set on the lead card of an index. */
  priority?: boolean;
  /** Reading-list number for `row` (1-based). */
  index?: number;
  /** `wide`: put the cover on the right. */
  flip?: boolean;
  headingLevel?: "h2" | "h3";
}) {
  const cover = { src: post.coverImage, alt: post.coverAlt };
  const H = headingLevel;
  const href = `/blog/${post.slug}`;

  if (variant === "feature") {
    return (
      <article className="group relative">
        <Photo
          image={cover}
          mask="window"
          priority={priority}
          sizes="(max-width: 1024px) 92vw, 58vw"
          className="aspect-[16/11] w-full shadow-lift"
        />
        <PostMeta post={post} className="mt-7" />
        <H className="mt-4 max-w-[20ch] font-display text-[clamp(2rem,3.6vw,3.1rem)] leading-[1.06] tracking-[-0.025em] text-forest">
          <Link href={href} className={stretched}>
            {post.title}
          </Link>
        </H>
        <p className="mt-5 max-w-[56ch] text-lede text-muted">{post.excerpt}</p>
        <span className="mt-6 inline-flex items-center gap-2 font-semibold text-ember">
          Read the article
          <ArrowRight
            aria-hidden="true"
            className="size-4 transition-transform duration-300 group-hover:translate-x-1"
          />
        </span>
      </article>
    );
  }

  if (variant === "wide") {
    return (
      <article className="group relative grid items-center gap-7 md:grid-cols-12 md:gap-10">
        <div className={cn("overflow-hidden rounded-[0.5rem] md:col-span-5", flip && "md:order-2")}>
          <Photo
            image={cover}
            mask="none"
            sizes="(max-width: 768px) 92vw, 40vw"
            className="aspect-[4/3] w-full transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.03]"
          />
        </div>
        <div className={cn("md:col-span-7", flip && "md:order-1")}>
          <PostMeta post={post} />
          <H className="mt-4 max-w-[24ch] font-display text-[clamp(1.6rem,2.6vw,2.2rem)] leading-[1.12] tracking-[-0.015em] text-forest">
            <Link href={href} className={stretched}>
              {post.title}
            </Link>
          </H>
          <p className="mt-4 line-clamp-3 max-w-[54ch] text-[1.06rem] leading-[1.7] text-muted">
            {post.excerpt}
          </p>
        </div>
      </article>
    );
  }

  if (variant === "row") {
    return (
      <article className="group relative grid grid-cols-[auto_1fr] gap-5 sm:gap-7">
        {index !== undefined ? (
          <span
            aria-hidden="true"
            className="font-display text-[2.6rem] leading-none text-ember [font-variation-settings:'SOFT'_100]"
          >
            {String(index).padStart(2, "0")}
          </span>
        ) : (
          <span aria-hidden="true" />
        )}
        <div>
          <PostMeta post={post} />
          <H className="mt-3 font-display text-[1.45rem] leading-[1.2] text-forest">
            <Link href={href} className={stretched}>
              {post.title}
            </Link>
          </H>
          <p className="mt-2 line-clamp-2 text-[1.02rem] leading-[1.65] text-muted">
            {post.excerpt}
          </p>
        </div>
      </article>
    );
  }

  return (
    <article className="group relative flex h-full flex-col">
      <div className="overflow-hidden rounded-[0.5rem]">
        <Photo
          image={cover}
          mask="none"
          sizes="(max-width: 768px) 92vw, 30vw"
          className="aspect-[3/2] w-full transition-transform duration-[1.2s] ease-soft group-hover:scale-[1.03]"
        />
      </div>
      <PostMeta post={post} className="mt-5" />
      <H className="mt-3 font-display text-[1.4rem] leading-[1.2] text-forest">
        <Link href={href} className={stretched}>
          {post.title}
        </Link>
      </H>
      <p className="mt-2 line-clamp-3 text-[1.02rem] leading-[1.65] text-muted">{post.excerpt}</p>
    </article>
  );
}
