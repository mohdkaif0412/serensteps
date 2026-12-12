import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Button } from "@/components/ui/Button";
import { FinalCta } from "@/components/sections/FinalCta";
import { TestimonialDuo } from "@/components/sections/Testimonials";
import { KeepReading } from "@/components/sections/InternalLinks";
import { Byline } from "@/components/sections/Byline";
import { AuthorBox } from "@/components/sections/AuthorBox";
import { SessionFormats } from "@/components/sections/SessionFormats";
import {
  GuideFaqs,
  GuideSectionBlock,
  GuideSources,
} from "@/components/sections/GuideBlocks";
import {
  ServiceHero,
  ConcernsBand,
  HelpsBand,
  JourneySection,
  ClosingQuote,
  RelatedServices,
  type ConcernsStyle,
} from "@/components/sections/ServiceBlocks";
import { JsonLd } from "@/components/seo/JsonLd";
import { faqJsonLd, serviceJsonLd } from "@/lib/structured-data";
import { serviceGuides } from "@/lib/content/service-guides";
import { getTopic, topicPath } from "@/lib/content/topics";
import type { ServiceGuide } from "@/lib/content/guides/types";
import {
  getService,
  serviceSlugs,
  servicePath,
  serviceDetailCopy,
  type Service,
} from "@/lib/content/services";
import {
  getPublishedPosts,
  getPublishedSlugSet,
  getPublishedTestimonials,
  getSessionTypesOrSeed,
} from "@/lib/queries";
import { glossaryForService, postsForService, withLiveLinks } from "@/lib/links";
import { AtAGlance } from "@/components/sections/AtAGlance";
import { pageMetadata } from "@/lib/seo";
import { sessionTypesForService } from "@/lib/content/fees";
import { homeHero } from "@/lib/content/home";
import { img, type SiteImage } from "@/lib/images";
import { bookingCta } from "@/lib/site";

type Params = { params: Promise<{ slug: string }> };

// Copy is static, but the testimonials underneath come from the database — the
// same short revalidate every content page carries, so a database-less build
// self-heals. See src/lib/db.ts.
export const revalidate = 300;
export const dynamicParams = false;

export function generateStaticParams() {
  return serviceSlugs.map((slug) => ({ slug }));
}

export async function generateMetadata({ params }: Params): Promise<Metadata> {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) return {};

  // Written per service in src/lib/content/services.ts rather than cut from
  // the intro, which ended every description mid-sentence with "…".
  return pageMetadata({
    title: service.metaTitle,
    description: service.metaDescription,
    path: servicePath(service.slug),
  });
}

/* ── Per-audience composition ─────────────────────────────────────── */

/**
 * Each audience gets its own arrangement, so the three pages don't read as one
 * template with the words swapped: the photograph changes side, the concerns
 * are paper slips on one page, a ruled list on another and chips on a forest
 * band on the third, and Individuals leads with the work rather than with
 * what's wrong.
 */
type Variant = {
  hero: {
    imageSide: "left" | "right";
    /** Overrides the registry photo for the hero. */
    image?: SiteImage;
    position?: string;
  };
  concerns: {
    style: ConcernsStyle;
    label: string;
    heading: string;
    lede: string;
  };
  helps: {
    surface: "paper" | "linen";
    label: string;
    heading: string;
    lede: string;
  };
  /** Which comes first under the hero. */
  order: ("concerns" | "helps")[];
};

const variants: Record<Service["slug"], Variant> = {
  "children-teens": {
    // Crops the photo's bottom-right corner, which carries a stamp (as on home).
    hero: { imageSide: "right", position: "18% 40%" },
    concerns: {
      style: "scraps",
      label: "What they might be carrying",
      heading: "Any of this sound familiar?",
      lede: "Young people rarely arrive with the words for it. These are the things that tend to be underneath — and none of them needs to be a crisis to be worth talking about.",
    },
    helps: {
      surface: "paper",
      label: "How we help",
      heading: "What does child and teen support include?",
      lede: "Assessment, career direction, and counselling — used together or on their own, always at a pace that suits the age and the moment.",
    },
    order: ["concerns", "helps"],
  },
  individuals: {
    // The registry's individual photo is an AI composite (see lib/images.ts);
    // the counselling-room photo the homepage uses for adults stands in.
    hero: { imageSide: "left", image: img.about, position: "40% 50%" },
    // Adults mostly know what's wrong; what they want to know is what the work
    // actually is. So this page opens with the work and follows with the list.
    helps: {
      surface: "paper",
      label: "How we help",
      heading: "What can individual counselling help with?",
      lede: "Sessions are shaped around you rather than a protocol, drawing on evidence-based psychological approaches.",
    },
    concerns: {
      style: "list",
      label: "What you might be carrying",
      heading: "Is my reason good enough to start?",
      lede: "People arrive with all of these, and often with several at once. Recognising yourself in one of them is reason enough to start.",
    },
    order: ["helps", "concerns"],
  },
  "couples-families": {
    hero: { imageSide: "right", position: "50% 40%" },
    // The heaviest list on the site (twelve items) — set on the forest band, it
    // reads as one held moment instead of a wall.
    concerns: {
      style: "forest",
      label: "What brings people in",
      heading: "What brings couples and families to counselling?",
      lede: "Almost every couple and family arrives with some version of these. Naming the pattern is usually what lowers the temperature — more than winning any single conversation does.",
    },
    helps: {
      surface: "paper",
      label: "How we help",
      heading: "What does couples and family counselling cover?",
      lede: "The aim isn't to establish who was right. It's to make the pattern visible to everyone in the room, and to build a way back to each other after a rupture.",
    },
    order: ["concerns", "helps"],
  },
};

/* ── The page ─────────────────────────────────────────────────────── */

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const variant = variants[service.slug];
  const path = servicePath(service.slug);
  const [testimonials, { posts }, sessionTypes, published] = await Promise.all([
    getPublishedTestimonials(),
    // A dozen is plenty to pick the three most relevant from.
    getPublishedPosts({ pageSize: 12 }),
    getSessionTypesOrSeed(),
    getPublishedSlugSet(),
  ]);
  // A closing link to a post that's still a draft is left out until it's live.
  const baseGuide = serviceGuides[service.slug];
  const [whoFor, sessions, approach] = withLiveLinks(
    [baseGuide.whoFor, baseGuide.sessions, baseGuide.approach],
    published,
  );
  const guide = { ...baseGuide, whoFor, sessions, approach };
  const voices =
    testimonials.length > 2 ? testimonials.slice(1, 3) : testimonials.slice(0, 2);

  // Which surface each band sits on, so a band that follows the same surface
  // (the paper intro block, or a paper band) doesn't double the gap above it.
  const surfaceOf = {
    concerns: { forest: "forest", scraps: "linen", list: "paper" }[variant.concerns.style],
    helps: variant.helps.surface,
  };
  const continues = (key: "concerns" | "helps") => {
    const i = variant.order.indexOf(key);
    const above = i === 0 ? "paper" : surfaceOf[variant.order[i - 1]];
    return above === surfaceOf[key];
  };
  const blocks: Record<"concerns" | "helps", ReactNode> = {
    concerns: (
      <ConcernsBand
        key="concerns"
        concerns={service.concerns}
        continues={continues("concerns")}
        {...variant.concerns}
      />
    ),
    helps: (
      <HelpsBand
        key="helps"
        service={service}
        continues={continues("helps")}
        {...variant.helps}
      />
    ),
  };

  return (
    <>
      <JsonLd
        data={serviceJsonLd(service, sessionTypes, {
          name: `${service.heading.lead} ${service.heading.accent}`,
          description: service.metaDescription,
          dateModified: guide.reviewed,
        })}
      />
      <JsonLd data={faqJsonLd(guide.faqs, path)} />

      <ServiceHero service={service} answer={guide.answer} {...variant.hero} />
      {/* Same wide measure as the hero, so the byline, intro and facts share
          its left edge instead of stepping in from it. */}
      <Container size="wide" className="pt-8">
        <Byline updated={guide.reviewed} role="publisher" />
        <div className="mb-16 mt-10 grid gap-10 sm:mb-24 lg:grid-cols-12 lg:items-start lg:gap-10">
          {/* The client's own introduction, in their voice, after the direct
              answer. Set at lede scale beside the facts rather than as a
              display paragraph of its own: it restates the answer above, so it
              shouldn't be the heaviest block on the page. */}
          <p className="max-w-[60ch] text-lede text-forest-soft lg:col-span-5">
            {service.intro}
          </p>
          {/* The practical facts, after the direct answer and the intro: below
              the fold on a phone, so it never competes with the LCP. */}
          <AtAGlance
            subject={{ kind: "service", service }}
            className="lg:col-span-7 lg:col-start-6"
          />
        </div>
      </Container>

      {variant.order.map((key) => blocks[key])}

      <GuideBand guide={guide} />

      <JourneySection />

      <ClosingQuote text={service.closing} />

      <SessionFormats only={sessionTypesForService[service.slug]} surface="linen" showLocations />

      <FaqBand guide={guide} />
      <Container size="prose" className="pb-8">
        <AuthorBox className="mt-0" />
      </Container>

      <TestimonialDuo items={voices} />
      <KeepReading
        posts={postsForService(service, posts)}
        terms={glossaryForService(path)}
      />
      <RelatedServices currentSlug={service.slug} />
      <FinalCta />
    </>
  );
}

/* ── Bands ────────────────────────────────────────────────────────── */

/* ── The answer-first guide: who it's for, what sessions are, how it works ── */

function GuideBand({ guide }: { guide: ServiceGuide }) {
  // Always follows another paper band (the help list, or the ruled concerns
  // list), so it takes only a short top padding: two full paddings stacked
  // read as an empty screen between them rather than one section break.
  return (
    <section className="relative bg-paper pb-20 pt-4 sm:pb-28 sm:pt-8">
      <Container size="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="space-y-16 lg:col-span-7">
            {[guide.whoFor, guide.sessions, guide.approach].map((section) => (
              <Reveal key={section.heading}>
                <GuideSectionBlock section={section} headingClassName="text-[clamp(1.75rem,3vw,2.4rem)] leading-[1.12]" />
              </Reveal>
            ))}
          </div>

          {/* A quiet way in, kept beside the reading rather than after it. */}
          <div className="lg:col-span-4 lg:col-start-9">
            <Reveal motion="unfold" className="lg:sticky lg:top-28">
              <aside
                aria-label="Book an intro call"
                className="paper-note rotate-[1.2deg] rounded-[0.35rem] px-7 pb-7 pt-9"
              >
                <p className="text-[1.05rem] leading-[1.7] text-forest">{serviceDetailCopy.aside}</p>
                <Button href={bookingCta.href} variant="cta" className="mt-6">
                  {homeHero.cta}
                </Button>
              </aside>
            </Reveal>
          </div>
        </div>
      </Container>
    </section>
  );
}

function FaqBand({ guide }: { guide: ServiceGuide }) {
  const topics = guide.relatedTopics
    .map((slug) => getTopic(slug))
    .filter((topic) => topic !== undefined);

  return (
    <section className="relative bg-paper py-20 sm:py-28">
      <Container size="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-7">
            <GuideFaqs faqs={guide.faqs} />
            <GuideSources sources={guide.sources} className="mt-12" />
          </div>
          {topics.length > 0 && (
            <Reveal className="lg:col-span-4 lg:col-start-9">
              <aside className="rounded-[0.5rem] bg-linen p-7 lg:sticky lg:top-28">
                <h2 className="font-display text-[1.5rem] leading-tight text-forest">
                  Guides to specific concerns
                </h2>
                <ul className="mt-5 border-t border-forest/15">
                  {topics.map((topic) => (
                    <li key={topic.slug} className="border-b border-forest/15">
                      <Link
                        href={topicPath(topic.slug)}
                        className="group flex min-h-12 items-center justify-between gap-3 py-2.5 font-semibold text-forest"
                      >
                        <span className="link-underline">{topic.eyebrow}</span>
                        <ArrowRight
                          className="size-4 shrink-0 text-ember transition-transform duration-300 group-hover:translate-x-1"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            </Reveal>
          )}
        </div>
      </Container>
    </section>
  );
}
