import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { ReactNode } from "react";
import { notFound } from "next/navigation";
import { StepsPath } from "@/components/ui/StepsPath";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { WaveEdge } from "@/components/ui/WaveEdge";
import { FinalCta } from "@/components/sections/FinalCta";
import { TestimonialDuo } from "@/components/sections/Testimonials";
import { KeepReading } from "@/components/sections/InternalLinks";
import { SessionFormats } from "@/components/sections/SessionFormats";
import {
  GuideFaqs,
  GuideSectionBlock,
  GuideSources,
} from "@/components/sections/GuideBlocks";
import {
  ServiceHero,
  ConcernChips,
  ConcernCards,
  HelpsShowcase,
  JourneySection,
  ClosingQuote,
  RelatedServices,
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
  type Service,
} from "@/lib/content/services";
import { getPublishedPosts, getPublishedTestimonials } from "@/lib/queries";
import { glossaryForService, postsForService } from "@/lib/links";
import { pageMetadata } from "@/lib/seo";
import { sessionTypesForService } from "@/lib/content/fees";
import { cn } from "@/lib/utils";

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
 * are chips on one page and cards on another, the surfaces alternate, and
 * Individuals leads with the work rather than with what's wrong.
 */
type Variant = {
  hero: {
    imageSide: "left" | "right";
    panel: "sand" | "sage" | "mint";
    mask: "arch" | "arch-wide";
  };
  concerns: {
    style: "chips" | "cards";
    surface: "paper" | "mist" | "sand" | "forest";
    eyebrow: string;
    heading: ReactNode;
    lede: string;
  };
  helps: {
    surface: "paper" | "mist" | "sand" | "sage";
    columns: 2 | 3;
    eyebrow: string;
    heading: ReactNode;
    lede: string;
  };
  /** Which comes first under the hero. */
  order: ("concerns" | "helps")[];
  journeySurface: "mist" | "sand" | "sage";
};

const variants: Record<Service["slug"], Variant> = {
  "children-teens": {
    hero: { imageSide: "right", panel: "sand", mask: "arch" },
    concerns: {
      style: "chips",
      surface: "paper",
      eyebrow: "What they might be carrying",
      heading: (
        <>
          Any of this <em>sound familiar</em>?
        </>
      ),
      lede: "Young people rarely arrive with the words for it. These are the things that tend to be underneath — and none of them needs to be a crisis to be worth talking about.",
    },
    helps: {
      surface: "mist",
      columns: 3,
      eyebrow: "How we help",
      heading: (
        <>
          Three kinds of work, <em>one young person</em>
        </>
      ),
      lede: "Assessment, career direction, and counselling — used together or on their own, always at a pace that suits the age and the moment.",
    },
    order: ["concerns", "helps"],
    journeySurface: "sand",
  },
  individuals: {
    hero: { imageSide: "left", panel: "mint", mask: "arch-wide" },
    // Adults mostly know what's wrong; what they want to know is what the work
    // actually is. So this page opens with the work and follows with the list.
    helps: {
      surface: "paper",
      columns: 3,
      eyebrow: "How we help",
      heading: (
        <>
          What we <em>work on together</em>
        </>
      ),
      lede: "Sessions are shaped around you rather than a protocol, drawing on evidence-based psychological approaches.",
    },
    concerns: {
      style: "cards",
      surface: "mist",
      eyebrow: "What you might be carrying",
      heading: (
        <>
          You don&rsquo;t need a reason <em>good enough</em>
        </>
      ),
      lede: "People arrive with all of these, and often with several at once. Recognising yourself in one of them is reason enough to start.",
    },
    order: ["helps", "concerns"],
    journeySurface: "sand",
  },
  "couples-families": {
    hero: { imageSide: "right", panel: "sage", mask: "arch" },
    // The heaviest list on the site (twelve items) — set on the forest band, it
    // reads as one held moment instead of a wall.
    concerns: {
      style: "chips",
      surface: "forest",
      eyebrow: "What brings people in",
      heading: (
        <>
          The patterns <em>underneath the argument</em>
        </>
      ),
      lede: "Almost every couple and family arrives with some version of these. Naming the pattern is usually what lowers the temperature — more than winning any single conversation does.",
    },
    helps: {
      surface: "mist",
      columns: 3,
      eyebrow: "How we help",
      heading: (
        <>
          The relationship <em>is the client</em>
        </>
      ),
      lede: "The aim isn't to establish who was right. It's to make the pattern visible to everyone in the room, and to build a way back to each other after a rupture.",
    },
    order: ["concerns", "helps"],
    journeySurface: "sand",
  },
};

/* ── The page ─────────────────────────────────────────────────────── */

export default async function ServiceDetailPage({ params }: Params) {
  const { slug } = await params;
  const service = getService(slug);
  if (!service) notFound();

  const variant = variants[service.slug];
  const guide = serviceGuides[service.slug];
  const path = servicePath(service.slug);
  const [testimonials, { posts }] = await Promise.all([
    getPublishedTestimonials(),
    // A dozen is plenty to pick the three most relevant from.
    getPublishedPosts({ pageSize: 12 }),
  ]);
  const voices =
    testimonials.length > 2 ? testimonials.slice(1, 3) : testimonials.slice(0, 2);

  const blocks: Record<"concerns" | "helps", ReactNode> = {
    concerns: <ConcernsBand key="concerns" service={service} variant={variant} />,
    helps: <HelpsBand key="helps" service={service} variant={variant} />,
  };

  return (
    <StepsPath steps={5}>
      <JsonLd data={serviceJsonLd(service)} />
      <JsonLd data={faqJsonLd(guide.faqs, path)} />

      <ServiceHero service={service} {...variant.hero} />

      {variant.order.map((key) => blocks[key])}

      <GuideBand guide={guide} />

      <JourneySection surface={variant.journeySurface} />

      <ClosingQuote text={service.closing} />

      <SessionFormats only={sessionTypesForService[service.slug]} surface="mist" />

      <FaqBand guide={guide} />

      <TestimonialDuo items={voices} />
      <KeepReading
        posts={postsForService(service, posts)}
        terms={glossaryForService(path)}
      />
      <RelatedServices currentSlug={service.slug} />
      <FinalCta />
    </StepsPath>
  );
}

/* ── Bands ────────────────────────────────────────────────────────── */

function ConcernsBand({ service, variant }: { service: Service; variant: Variant }) {
  const { style, surface, eyebrow, heading, lede } = variant.concerns;
  const onForest = surface === "forest";

  return (
    <>
      {onForest && <WaveEdge className="-mb-px text-forest" />}
      <Section
        surface={onForest ? "forest" : surface}
        spacing="lg"
        className={cn(onForest && "on-forest")}
      >
        <Container>
          <Reveal className="max-w-2xl">
            <Eyebrow tone={onForest ? "light" : "dark"}>{eyebrow}</Eyebrow>
            <h2
              className={cn(
                "font-display text-[clamp(1.8rem,3.6vw,2.5rem)] leading-[1.15]",
                onForest ? "text-paper" : "text-forest",
              )}
            >
              {heading}
            </h2>
            <p
              className={cn(
                "mt-4 text-lg leading-[1.8]",
                onForest ? "text-sage/85" : "text-muted",
              )}
            >
              {lede}
            </p>
          </Reveal>

          {style === "chips" ? (
            <ConcernChips
              concerns={service.concerns}
              tone={onForest ? "light" : "dark"}
            />
          ) : (
            <ConcernCards concerns={service.concerns} />
          )}
        </Container>
      </Section>
      {onForest && <WaveEdge className="-mt-px text-forest" flip />}
    </>
  );
}

function HelpsBand({ service, variant }: { service: Service; variant: Variant }) {
  const { surface, columns, eyebrow, heading, lede } = variant.helps;
  return (
    <Section surface={surface} spacing="lg">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="font-display text-[clamp(1.8rem,3.6vw,2.5rem)] leading-[1.15] text-forest">
            {heading}
          </h2>
          <p className="mt-4 text-lg leading-[1.8] text-muted">{lede}</p>
        </Reveal>
        <HelpsShowcase service={service} columns={columns} />
      </Container>
    </Section>
  );
}

/* ── The answer-first guide: who it's for, what sessions are, how it works ── */

function GuideBand({ guide }: { guide: ServiceGuide }) {
  return (
    <Section surface="paper" spacing="lg">
      <Container>
        <div className="max-w-3xl space-y-14">
          {[guide.whoFor, guide.sessions, guide.approach].map((section) => (
            <Reveal key={section.heading}>
              <GuideSectionBlock section={section} />
            </Reveal>
          ))}
        </div>
      </Container>
    </Section>
  );
}

function FaqBand({ guide }: { guide: ServiceGuide }) {
  const topics = guide.relatedTopics
    .map((slug) => getTopic(slug))
    .filter((topic) => topic !== undefined);

  return (
    <Section surface="paper" spacing="lg">
      <Container>
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <GuideFaqs faqs={guide.faqs} />
            <GuideSources sources={guide.sources} className="mt-12" />
          </div>
          {topics.length > 0 && (
            <Reveal className="lg:col-span-4">
              <aside className="rounded-[1.5rem] border border-sage-deep/25 bg-cream p-6 lg:sticky lg:top-28">
                <h2 className="font-display text-xl text-forest">Guides to specific concerns</h2>
                <ul className="mt-4 space-y-3 border-t border-sage-deep/25 pt-4">
                  {topics.map((topic) => (
                    <li key={topic.slug}>
                      <Link
                        href={topicPath(topic.slug)}
                        className="group inline-flex items-start gap-2 font-medium text-forest underline decoration-mint-deep/50 underline-offset-4 hover:decoration-forest"
                      >
                        <ArrowRight className="mt-1 size-4 shrink-0 text-mint-deep" aria-hidden="true" />
                        {topic.eyebrow}
                      </Link>
                    </li>
                  ))}
                </ul>
              </aside>
            </Reveal>
          )}
        </div>
      </Container>
    </Section>
  );
}
