/**
 * The journal (blog), one file per article in this folder.
 *
 * Who owns what:
 *   - The **body** (`content`), title, excerpt and category are seed
 *     copy. They go into the database on `npm run db:seed` (new posts) or
 *     `npm run content:sync` (rewrites), and from then on the admin owns them.
 *   - The **answer-first furniture** (`answer`, `faqs`, `sources`, `pillar`,
 *     `reviewed`) is read from here at render time, keyed by slug. It is what
 *     answer engines quote and what the FAQPage schema is built from, so it
 *     ships with the code and can't drift from the markup.
 *
 * Rules for the copy (see CONTENT_CALENDAR.md for the full brief):
 *   - Never state fees, session lengths, years of experience, degrees or the
 *     therapy methods Ms. Isha uses: those render from site.ts once confirmed.
 *   - No crisis numbers in the body: the template adds the helpline block.
 *   - A booking is a request until Ms. Isha confirms it. Never say "confirmed".
 *   - Every statistic is attributed to a source whose URL was checked.
 */

import type { QA, Source } from "@/lib/content/guides/types";

/** Topic clusters. Each maps to one pillar page (see `clusterPillars`). */
export type Cluster =
  | "anxiety"
  | "relationships"
  | "parenting-teens"
  | "students-exams"
  | "career"
  | "grief"
  | "workplace-burnout"
  | "getting-started"
  | "reflection";

export type JournalEntry = {
  slug: string;
  /** The H1. Natural, specific, ≤ 70 characters. */
  title: string;
  /** <title> before " — Serene Steps": keyword first, ≤ 45 characters. */
  seoTitle: string;
  /** Meta description and card teaser, 120–155 characters. */
  excerpt: string;
  cluster: Cluster;
  /** ISO date (YYYY-MM-DD). */
  publishedAt: string;
  /**
   * New posts start as DRAFT: Ms. Isha reads and approves each one, then
   * publishes it from /admin/posts. Only already-live posts are PUBLISHED.
   */
  status: "PUBLISHED" | "DRAFT";
  /**
   * The direct answer to the title's question, 40–60 words, complete on its
   * own. Rendered above the body as "The short answer". The body must not
   * repeat it.
   */
  answer: string;
  /**
   * HTML body, 1,200–1,800 words. Question-shaped <h2>s, each followed first
   * by a <p> that answers it directly in 40–60 words, then detail: short
   * paragraphs, <ul>/<ol>, an optional <table>, at most one <blockquote> pull
   * quote. Inline <a href> citations to the sources. Link to `pillar` and to
   * the `related` pages naturally in the text. End with an <h2>Where to go
   * from here</h2>.
   */
  content: string;
  /** 4–6 questions people actually search, with 40–80 word answers. */
  faqs: QA[];
  /** 3–6 sources, every URL opened and checked. */
  sources: Source[];
  /** The cluster's pillar page path, linked from the body. */
  pillar: string;
  /** Two more internal paths linked from the body. */
  related: string[];
  /** ISO date the copy was last reviewed. */
  reviewed: string;
};

/** Display label for each cluster — the post's category and the blog filter. */
export const clusterLabels: Record<Cluster, string> = {
  anxiety: "Anxiety",
  relationships: "Relationships",
  "parenting-teens": "Parenting & teens",
  "students-exams": "Students & exams",
  career: "Career",
  grief: "Grief",
  "workplace-burnout": "Work & burnout",
  "getting-started": "Getting started",
  reflection: "Reflection",
};

/** One pillar page per cluster: every post in the cluster links up to it. */
export const clusterPillars: Record<Cluster, string> = {
  anxiety: "/counselling/anxiety",
  relationships: "/services/couples-families",
  "parenting-teens": "/services/children-teens",
  "students-exams": "/services/children-teens",
  career: "/counselling/career-assessment",
  grief: "/counselling/grief",
  "workplace-burnout": "/counselling/stress-burnout",
  "getting-started": "/services/individuals",
  reflection: "/services/astrology-tarot",
};
