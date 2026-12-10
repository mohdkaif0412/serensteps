import { Hero } from "@/components/sections/Hero";
import { WhoWeHelp } from "@/components/sections/WhoWeHelp";
import { ApproachPath } from "@/components/sections/ApproachPath";
import { MeetCounsellor } from "@/components/sections/MeetCounsellor";
import { TestimonialsShowcase } from "@/components/sections/Testimonials";
import { FirstSessionNote } from "@/components/sections/FirstSessionNote";
import { LatestPosts } from "@/components/sections/LatestPosts";
import { FinalCta } from "@/components/sections/FinalCta";
import { PathDivider } from "@/components/ui/PathDivider";
import { CredentialsStrip } from "@/components/sections/CredentialsStrip";
import { EditorialBand } from "@/components/sections/EditorialBand";
import { SessionFormats } from "@/components/sections/SessionFormats";
// import { GoogleReviews } from "@/components/sections/GoogleReviews";
import { approach, audiences, whoWeHelp } from "@/lib/content/home";
import { servicesIndexCopy, REFLECTIVE_PATH } from "@/lib/content/services";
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

  // The page is one walk toward the light, and no two neighbouring sections
  // share a surface or a layout:
  //   forest hero (window scene)          → paper credentials strip
  //   paper "who we walk alongside" tabs  → forest-deep full-bleed room
  //   linen approach path (sticky steps)  → paper counsellor + video
  //   linen fees menu                     → forest first-session question
  //   (linen Google reviews, once live)   → paper journal → dawn CTA
  return (
    <>
      <Hero />
      <CredentialsStrip />
      <WhoWeHelp
        audiences={audiences}
        heading={whoWeHelp.heading}
        intro={whoWeHelp.intro}
        reflective={{
          line: servicesIndexCopy.homeLine,
          label: servicesIndexCopy.homeLinkLabel,
          href: REFLECTIVE_PATH,
        }}
      />
      <EditorialBand />
      <ApproachPath
        heading={approach.heading}
        intro={approach.intro}
        steps={approach.steps}
        link={approach.link}
      />
      <PathDivider side="right" />
      <MeetCounsellor />
      <SessionFormats surface="linen" />
      {testimonials.length > 0 ? (
        <TestimonialsShowcase items={testimonials} />
      ) : (
        <FirstSessionNote />
      )}
      {/* Reviews band is switched off until the Google profile has reviews.
          To restore: uncomment this and the GoogleReviews import above. */}
      {/* <GoogleReviews /> */}
      <LatestPosts posts={latest} />
      <FinalCta />
    </>
  );
}
