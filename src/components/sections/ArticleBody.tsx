import { cn } from "@/lib/utils";
import styles from "./ArticleBody.module.css";

/**
 * The body of a journal article — Tiptap HTML from the admin, server-rendered
 * and set for long reading: 18–19px, ~68ch measure, a drop cap, serif pull
 * quotes. Styling lives in ArticleBody.module.css.
 */
export function ArticleBody({ html, className }: { html: string; className?: string }) {
  return (
    <div className={cn(styles.body, className)} dangerouslySetInnerHTML={{ __html: html }} />
  );
}
