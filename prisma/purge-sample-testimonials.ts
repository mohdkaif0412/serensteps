import { prisma } from "@/lib/db";
import { isRetiredSampleQuote } from "@/lib/content/testimonials";

/**
 * Delete the four invented "sample" testimonials an old seed published.
 *
 *   npm run testimonials:purge            # dry run: lists what would go
 *   npm run testimonials:purge -- --apply # deletes them
 *
 * Only rows whose quote starts with one of RETIRED_SAMPLE_QUOTES are touched.
 * Real testimonials entered in /admin/testimonials are left alone. The site
 * already hides these rows (see getPublishedTestimonials), so this is clean-up,
 * not an emergency.
 */
async function main() {
  const apply = process.argv.includes("--apply");
  const rows = await prisma.testimonial.findMany({ select: { id: true, name: true, quote: true } });
  const invented = rows.filter((row) => isRetiredSampleQuote(row.quote));
  if (!invented.length) {
    console.log("No sample testimonials found. Nothing to do.");
    return;
  }
  for (const row of invented) console.log(`• ${row.name}: “${row.quote.slice(0, 60)}…”`);
  if (!apply) {
    console.log(`Dry run: ${invented.length} would be deleted. Add --apply to delete them.`);
    return;
  }
  await prisma.testimonial.deleteMany({ where: { id: { in: invented.map((row) => row.id) } } });
  console.log(`✓ Deleted ${invented.length} sample testimonials.`);
}

main()
  .catch((error) => {
    console.error(error);
    process.exitCode = 1;
  })
  .finally(() => prisma.$disconnect());
