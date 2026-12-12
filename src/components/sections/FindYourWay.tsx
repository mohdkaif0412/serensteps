import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { findYourWay } from "@/lib/content/home";
import { cn } from "@/lib/utils";

/**
 * The homepage's plain index: every counselling guide, every service and both
 * location pages, each by a descriptive name. It's what lets search engines
 * (and a reader who knows what they're looking for) reach the depth of the
 * site from the front page, in body copy rather than only the footer.
 *
 * Set as three ruled columns on linen, between the paper audiences and the
 * forest-deep room band, so it reads as a quiet table of contents.
 */
export function FindYourWay() {
  const { concerns, services, places } = findYourWay;

  return (
    <section aria-labelledby="find-your-way-heading" className="relative bg-linen py-20 sm:py-24">
      <Container size="wide">
        <Reveal className="max-w-2xl">
          <Eyebrow>{findYourWay.eyebrow}</Eyebrow>
          <h2 id="find-your-way-heading" className="font-display text-title text-forest">
            {findYourWay.heading}
          </h2>
          <p className="mt-4 text-lg leading-[1.75] text-muted">{findYourWay.intro}</p>
        </Reveal>

        <Reveal motion="fade" delay={0.06} className="mt-12 grid gap-12 md:grid-cols-3 md:gap-10 lg:gap-14">
          <Column title={concerns.heading}>
            <LinkList links={[...concerns.links, concerns.all]} />
          </Column>
          <Column title={services.heading}>
            <LinkList links={services.links} />
          </Column>
          <Column title={places.heading}>
            <p className="text-[1.02rem] leading-[1.7] text-muted">{places.lead}</p>
            <LinkList links={places.links} className="mt-4" />
          </Column>
        </Reveal>
      </Container>
    </section>
  );
}

function Column({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <div>
      <h3 className="border-b border-forest/15 pb-3 font-display text-[1.35rem] text-forest">
        {title}
      </h3>
      <div className="mt-5">{children}</div>
    </div>
  );
}

function LinkList({
  links,
  className,
}: {
  links: readonly { href: string; label: string }[];
  className?: string;
}) {
  return (
    // 44px rows on a phone (tap targets), the tighter reading rhythm from md.
    <ul className={cn("md:space-y-3", className)}>
      {links.map((link) => (
        <li key={link.href}>
          <Link
            href={link.href}
            className="group inline-flex min-h-11 items-start gap-2 py-2.5 font-semibold md:min-h-0 md:py-0 text-forest underline decoration-ember/45 decoration-[1.5px] underline-offset-[0.22em] transition-colors hover:decoration-ember"
          >
            <ArrowRight className="mt-1 size-4 shrink-0 text-ember" aria-hidden="true" />
            {link.label}
          </Link>
        </li>
      ))}
    </ul>
  );
}
