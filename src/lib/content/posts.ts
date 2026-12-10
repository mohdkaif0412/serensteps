import { clusterLabels, journal, type JournalEntry } from "@/lib/content/journal";

/**
 * Seed copy for the journal, in the shape the seed and the sync script use.
 * The articles themselves live one per file in ./journal. The database (Post
 * model) is the live source: posts are created from here on `npm run db:seed`
 * and rewritten on purpose with `npm run content:sync`; otherwise the admin
 * owns them.
 *
 * Reading time is not stored anywhere: it's computed from the live body
 * (`readingMinutes` in src/lib/utils.ts), so it can't go stale.
 */
export type Post = JournalEntry & { category: string };

export const posts: Post[] = journal.map((entry) => ({
  ...entry,
  category: clusterLabels[entry.cluster],
}));

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);
