import { prisma } from "@/lib/db";
import { posts } from "@/lib/content/posts";
import { faqs } from "@/lib/content/faqs";

/**
 * Push revised copy from src/lib/content into an existing database, on purpose.
 *
 * `npm run db:seed` never overwrites a post (the admin owns them once they
 * exist) and it also resets the admin password, so it's the wrong tool for
 * "the source copy was rewritten — publish the new version". This script does
 * only that, and only for what you name:
 *
 *   npm run content:sync -- --posts the-first-step-into-therapy,anxiety-and-overthinking
 *   npm run content:sync -- --faqs
 *   npm run content:sync -- --posts <slugs> --faqs --apply
 *
 * Without `--apply` it's a dry run that prints what would change.
 *
 * --posts  Overwrites title, excerpt, content, category, SEO title and SEO
 *          description of the named posts with the version in
 *          src/lib/content/journal/. Any edits made in /admin to those posts
 *          are replaced — check them first. Cover, status and publish date are
 *          left alone. `--posts all` means every post already in the database.
 * --faqs   Adds FAQs whose question isn't in the database yet (same rule as the
 *          seed). Never edits or removes existing ones.
 */

const args = process.argv.slice(2);
const apply = args.includes("--apply");
const postsIndex = args.indexOf("--posts");
const postsArg = postsIndex >= 0 ? (args[postsIndex + 1] ?? "") : "";
const postSlugs =
  postsArg === "all"
    ? posts.map((post) => post.slug)
    : postsArg.split(",").map((s) => s.trim()).filter(Boolean);
const syncFaqs = args.includes("--faqs");

const words = (html: string) =>
  html.replace(/<[^>]*>/g, " ").split(/\s+/).filter(Boolean).length;

async function main() {
  if (!postSlugs.length && !syncFaqs) {
    console.log("Nothing to do. Pass --posts <slug,slug> and/or --faqs (add --apply to write).");
    return;
  }
  console.log(apply ? "Applying changes." : "Dry run — add --apply to write.");

  for (const slug of postSlugs) {
    const source = posts.find((post) => post.slug === slug);
    if (!source) {
      console.log(`✗ ${slug}: not in src/lib/content/posts.ts`);
      continue;
    }
    const current = await prisma.post.findUnique({ where: { slug } });
    if (!current) {
      console.log(`✗ ${slug}: not in the database (run db:seed to create it)`);
      continue;
    }
    console.log(
      `• ${slug}: ${words(current.content)} → ${words(source.content)} words` +
        (current.updatedAt.getTime() - current.createdAt.getTime() > 60_000 ? " (was edited in admin — those edits will be replaced)" : ""),
    );
    if (apply) {
      await prisma.post.update({
        where: { slug },
        data: {
          title: source.title,
          excerpt: source.excerpt,
          content: source.content,
          category: source.category,
          seoTitle: source.seoTitle,
          seoDescription: source.excerpt,
        },
      });
    }
  }

  if (syncFaqs) {
    const existing = await prisma.faq.findMany({ select: { question: true } });
    const known = new Set(existing.map((faq) => faq.question));
    const missing = faqs.filter((faq) => !known.has(faq.question));
    console.log(`• FAQs: ${missing.length} to add, ${known.size} already present`);
    if (apply && missing.length) {
      await prisma.faq.createMany({
        data: missing.map((faq, i) => ({
          question: faq.question,
          answer: faq.answer,
          category: faq.category,
          order: known.size + i,
          published: true,
        })),
      });
    }
  }
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
