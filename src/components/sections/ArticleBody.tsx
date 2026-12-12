import { unwrapUnpublishedPostLinks } from "@/lib/links";
import { cn } from "@/lib/utils";
import styles from "./ArticleBody.module.css";

/**
 * The body of a journal article — Tiptap HTML from the admin, server-rendered
 * and set for long reading: 18–19px, ~68ch measure, a drop cap, serif pull
 * quotes. Styling lives in ArticleBody.module.css.
 *
 * A link to another post that isn't published yet (a draft the body already
 * mentions) is unwrapped to plain text, and comes back on its own once that
 * post goes live. Pass the set from `getPublishedSlugSet()`.
 */
export function ArticleBody({
  html,
  publishedSlugs,
  className,
}: {
  html: string;
  publishedSlugs: ReadonlySet<string>;
  className?: string;
}) {
  return (
    <div
      className={cn(styles.body, className)}
      dangerouslySetInnerHTML={{ __html: unwrapUnpublishedPostLinks(html, publishedSlugs) }}
    />
  );
}
