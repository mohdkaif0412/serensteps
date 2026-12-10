import { StepsPath } from "@/components/ui/StepsPath";
import { Hero } from "@/components/sections/Hero";
import { WelcomeLetter } from "@/components/sections/WelcomeLetter";
import { ServicesPreview } from "@/components/sections/ServicesPreview";
import { ApproachBand } from "@/components/sections/ApproachBand";
import { ReflectionQuote } from "@/components/sections/ReflectionQuote";
import { TestimonialsShowcase } from "@/components/sections/Testimonials";
import { LatestPosts } from "@/components/sections/LatestPosts";
import { FinalCta } from "@/components/sections/FinalCta";
import { getLatestPosts, getPublishedTestimonials } from "@/lib/queries";
import { pageMetadata, SITE_SHARE_IMAGES } from "@/lib/seo";
import { site } from "@/lib/site";

export const metadata = pageMetadata({
  // Keyword first, brand last. With a service area configured it leads with
  // the local search intent instead.
  title: site.serviceArea
    ? `Counselling & Therapy in ${site.serviceArea} — ${site.name}`
    : `Counselling & Psychological Testing — ${site.name}`,
  absoluteTitle: true,
  description: site.location
    ? `${site.name} offers counselling and psychological testing for children, teens, adults, couples and families in ${site.location.locality} and online. Book a session.`
    : `${site.name} offers counselling and psychological testing for children, teens, adults, couples and families, online and in person. Book your first session.`,
  path: "/",
  // No route-level opengraph-image file here, so name the sitewide card.
  images: SITE_SHARE_IMAGES,
});

// Static-fast, but self-healing: admin edits already push through instantly via
// revalidatePath, and this is the safety net for a build that ran without a
// database (Docker/CI) — the DB-backed strips fill in on their own.
export const revalidate = 300;

export default async function Home() {
  const [latest, testimonials] = await Promise.all([
    getLatestPosts(3),
    getPublishedTestimonials(),
  ]);

  return (
    <StepsPath steps={7}>
      <Hero />
      <WelcomeLetter />
      <ServicesPreview />
      <ApproachBand />
      <ReflectionQuote />
      <TestimonialsShowcase items={testimonials} />
      <LatestPosts posts={latest} />
      <FinalCta />
    </StepsPath>
  );
}
