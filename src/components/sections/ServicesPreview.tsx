import Link from "next/link";
import { ArrowRight, Sparkles } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import {
  services,
  servicePath,
  servicesIndexCopy,
  REFLECTIVE_PATH,
} from "@/lib/content/services";
import type { SiteImage } from "@/lib/images";

type Row = {
  key: string;
  href: string;
  title: string;
  blurb: string;
  image: SiteImage;
};

/**
 * The three counselling audiences. The reflective offering is deliberately not
 * a fourth card — it's non-clinical, so it gets one plain line underneath
 * rather than sitting beside the therapy services as if it were one.
 */
const rows: Row[] = services.map((service) => ({
  key: service.slug,
  href: servicePath(service.slug),
  title: service.title,
  blurb: service.intro,
  image: service.image,
}));

export function ServicesPreview() {
  return (
    <Section spacing="lg">
      <Container>
        <SectionHeading
          eyebrow="How we help"
          title={
            <>
              Support for <em>every step</em> of the journey
            </>
          }
          intro="Whoever you are and whatever you're facing, there's a gentle place to begin. We offer counselling and psychological testing across three areas of life, online or in person."
        />

        <ul className="mt-10 grid gap-6 md:grid-cols-3">
          {rows.map((row, i) => (
            <Reveal as="li" key={row.key} delay={i * 0.05} className="h-full">
              <Link
                href={row.href}
                className="group flex h-full flex-col rounded-[1.75rem] border border-sage-deep/25 bg-cream p-3 shadow-soft transition-all duration-500 ease-soft hover:-translate-y-1 hover:border-mint-deep/40 hover:shadow-lift"
              >
                <Photo
                  image={row.image}
                  mask="soft"
                  sizes="(max-width: 768px) 90vw, 30vw"
                  className=" h-120 sm:h-96 w-full rounded-[1.25rem] transition-transform duration-500 ease-soft group-hover:-translate-y-1 "
                />

                <div className="mt-6 min-w-0 flex-1">
                  <h3 className="font-display text-xl leading-snug text-forest transition-colors duration-300 sm:text-2xl">
                    <span className="link-underline group-hover:bg-[length:100%_1px]">
                      {row.title}
                    </span>
                  </h3>
                  <p className="mt-3 line-clamp-3 leading-relaxed text-muted">{row.blurb}</p>
                </div>

                {/* Same pill as the cards on /services, so the two pages agree
                    on what "there's more behind this" looks like. */}
                <span className="mt-6 flex justify-center">
                  <span className="inline-flex items-center gap-3 rounded-full border border-mint-deep/40 bg-paper py-1.5 pl-5 pr-1.5 text-sm font-semibold text-forest shadow-soft transition-all duration-500 ease-soft group-hover:border-forest group-hover:bg-forest group-hover:text-paper group-hover:shadow-lift">
                    Learn more
                    <span className="grid size-8 shrink-0 place-items-center rounded-full bg-mint text-forest transition-transform duration-500 ease-soft group-hover:translate-x-0.5">
                      <ArrowRight className="size-4" strokeWidth={2.2} aria-hidden="true" />
                    </span>
                  </span>
                </span>
              </Link>
            </Reveal>
          ))}
        </ul>

        <Reveal className="mt-8">
          <p className="flex flex-wrap items-center justify-center gap-x-2 gap-y-1 text-center text-sm text-muted">
            <Sparkles className="size-4 text-mint-deep" aria-hidden="true" />
            {servicesIndexCopy.homeLine}{" "}
            <Link href={REFLECTIVE_PATH} className="link-underline font-medium text-forest">
              {servicesIndexCopy.homeLinkLabel}
            </Link>
          </p>
        </Reveal>
      </Container>
    </Section>
  );
}
