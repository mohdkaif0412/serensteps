import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Section } from "@/components/ui/Section";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import { serviceLinks, type ServiceLink } from "@/lib/links";
import type { GlossaryEntry } from "@/lib/content/resources";
import type { PublicPost } from "@/lib/queries";

/**
 * Contextual internal links: the ones that sit in a page's content and carry
 * meaning ("Individual counselling for adults"), as opposed to the header and
 * footer menus every page shares. Each one is derived — see `src/lib/links.ts`.
 */

const linkClass =
  "font-medium text-forest underline decoration-ember/45 decoration-[1.5px] underline-offset-[0.22em] transition-colors hover:decoration-ember";
/** A one-line link list on a phone: each row a full 44px tap target. */
const rowLinkClass = `${linkClass} inline-flex min-h-11 items-center sm:min-h-0`;

/* ── Service pages: where to read more before deciding ────────────── */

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

/**
 * Articles, glossary terms and the FAQ, for a reader who isn't ready to book.
 * The FAQ column is always there, so the section can never render empty — on a
 * build with no database there are no posts, and that's fine.
 */
export function KeepReading({
  posts,
  terms,
}: {
  posts: PublicPost[];
  terms: GlossaryEntry[];
}) {
  return (
    <Section surface="mist" spacing="lg">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>Keep reading</Eyebrow>
          <h2 className="font-display text-title text-forest">
            Want to know more first?
          </h2>
          <p className="mt-4 text-lg leading-[1.8] text-muted">
            Plain-language answers and gentle reads, so you can take your time
            before deciding anything.
          </p>
        </Reveal>

        <Reveal motion="fade" delay={0.06} className="mt-12 grid gap-12 lg:grid-cols-3 lg:gap-14">
          {posts.length > 0 && (
            <Column title="From the journal">
              <ul className="space-y-4">
                {posts.map((post) => (
                  <li key={post.slug}>
                    <Link href={`/blog/${post.slug}`} className={linkClass}>
                      {post.title}
                    </Link>
                    <p className="mt-1 text-sm text-muted">
                      {post.category} · {post.readingMinutes} min read
                    </p>
                  </li>
                ))}
              </ul>
            </Column>
          )}

          {terms.length > 0 && (
            <Column title="Terms, explained">
              <ul className="space-y-4">
                {terms.map((entry) => (
                  <li key={entry.slug}>
                    <Link href={`/resources#${entry.slug}`} className={linkClass}>
                      {entry.term}
                    </Link>
                    <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-muted">
                      {entry.short}
                    </p>
                  </li>
                ))}
              </ul>
            </Column>
          )}

          <Column title="Common questions">
            <p className="leading-relaxed text-muted">
              What a first session is like, how long therapy takes, and how your
              information is kept private.
            </p>
            <ul className="mt-4 space-y-2">
              <li>
                <Link href="/faq" className={linkClass}>
                  Counselling FAQ: booking, fees and privacy
                </Link>
              </li>
              <li>
                <Link href="/resources" className={linkClass}>
                  All therapy terms in plain language
                </Link>
              </li>
              <li>
                <Link href="/about" className={linkClass}>
                  Our approach and values
                </Link>
              </li>
            </ul>
          </Column>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ── Any page: the four services, plus a few supporting pages ─────── */

export function ExploreServices({
  eyebrow = "Our services",
  heading,
  intro,
  extra = [],
  surface = "paper",
}: {
  eyebrow?: string;
  heading: React.ReactNode;
  intro?: string;
  /** Plain text links under the cards — the FAQ, the glossary, the journal. */
  extra?: ServiceLink[];
  surface?: "paper" | "mist" | "sand";
}) {
  return (
    <Section surface={surface} spacing="md">
      <Container>
        <Reveal className="max-w-2xl">
          <Eyebrow>{eyebrow}</Eyebrow>
          <h2 className="font-display text-title text-forest">
            {heading}
          </h2>
          {intro && <p className="mt-4 text-lg leading-[1.8] text-muted">{intro}</p>}
        </Reveal>

        {/* An index of the services, ruled like a contents page — not a grid
            of identical boxes. */}
        <ul className="mt-10 grid border-t border-forest/15 sm:grid-cols-2 sm:gap-x-12">
          {serviceLinks.map((service, i) => (
            <Reveal
              as="li"
              key={service.href}
              delay={i * 0.04}
              className="border-b border-forest/15"
            >
              <Link
                href={service.href}
                className="group flex min-h-16 items-center justify-between gap-4 py-4 text-forest"
              >
                <span className="flex items-baseline gap-4">
                  <span
                    aria-hidden="true"
                    className="w-7 shrink-0 font-display text-[1.05rem] text-ember [font-variation-settings:'SOFT'_100]"
                  >
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="link-underline font-display text-[1.25rem] leading-snug">
                    {service.label}
                  </span>
                </span>
                <ArrowRight
                  className="size-4 shrink-0 text-ember transition-transform duration-300 group-hover:translate-x-1"
                  aria-hidden="true"
                />
              </Link>
            </Reveal>
          ))}
        </ul>

        {extra.length > 0 && (
          <p className="mt-8 flex flex-wrap gap-x-8 gap-y-3 text-[1rem]">
            {extra.map((link) => (
              <Link key={link.href} href={link.href} className={linkClass}>
                {link.label}
              </Link>
            ))}
          </p>
        )}
      </Container>
    </Section>
  );
}

/* ── Blog posts: what this article leads to ───────────────────────── */

/**
 * Placed after an article's body: the service pages it relates to and the
 * glossary terms it actually uses. Renders nothing when there is nothing to say.
 */
export function PostNextSteps({
  services,
  terms,
}: {
  services: ServiceLink[];
  terms: GlossaryEntry[];
}) {
  if (!services.length && !terms.length) return null;

  return (
    <aside
      aria-labelledby="post-next-steps"
      className="mt-16 border-t border-forest/15 pt-8"
    >
      {/* Not "Where to go from here": every article body already ends on an
          h2 of that name, and two in one outline read as a duplicate. */}
      <h2 id="post-next-steps" className="font-display text-[1.6rem] text-forest">
        Related counselling and guides
      </h2>

      <div className="mt-6 grid gap-8 sm:grid-cols-2">
        {services.length > 0 && (
          <div>
            <h3 className="text-[0.95rem] font-semibold text-mint-deep">Related support</h3>
            <ul className="mt-1 text-[1.05rem] sm:mt-3 sm:space-y-2.5">
              {services.map((service) => (
                <li key={service.href}>
                  <Link href={service.href} className={rowLinkClass}>
                    {service.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}

        {terms.length > 0 && (
          <div>
            <h3 className="text-[0.95rem] font-semibold text-mint-deep">Terms in this article</h3>
            <ul className="mt-1 text-[1.05rem] sm:mt-3 sm:space-y-2.5">
              {terms.map((entry) => (
                <li key={entry.slug}>
                  <Link href={`/resources#${entry.slug}`} className={rowLinkClass}>
                    {entry.term}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </aside>
  );
}
