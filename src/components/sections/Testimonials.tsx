import { Container } from "@/components/ui/Container";
import { Section } from "@/components/ui/Section";
import { Reveal } from "@/components/ui/Reveal";
import { Eyebrow } from "@/components/ui/Eyebrow";
import type { PublicTestimonial } from "@/lib/queries";
import { cn } from "@/lib/utils";

/**
 * The testimonial system — quiet social proof for a field built on trust.
 *
 * Four compositions share one visual language (oversized quote glyph, italic
 * display voice, initial-disc + mint-dash attribution):
 *
 *   TestimonialsShowcase  home — one featured voice set large, two layered
 *                         cards beside it
 *   FeaturedTestimonial   about — a single set-piece quote band
 *   TestimonialDuo        services — two relevant voices on layered paper
 *   TestimonialWhisper    contact — one small reassuring card by the form
 *
 * All render nothing when there are no published testimonials.
 */

/* Shared attribution: a soft initial disc instead of a photo — warm,
   and deliberately anonymous. */
function Attribution({
  item,
  tone = "dark",
}: {
  item: PublicTestimonial;
  tone?: "dark" | "light";
}) {
  return (
    <figcaption className="flex items-center gap-3">
      <span
        aria-hidden="true"
        className={cn(
          "grid size-9 shrink-0 place-items-center rounded-full font-display-italic text-base italic",
          tone === "light"
            ? "bg-paper/15 text-mint"
            : "border border-mint/50 bg-mint-soft/60 text-mint-deep",
        )}
      >
        {item.name.charAt(0)}
      </span>
      <span className="text-sm leading-tight">
        <span
          className={cn(
            "block font-semibold",
            tone === "light" ? "text-paper" : "text-forest",
          )}
        >
          {item.name}
        </span>
        {item.role && (
          <span className={tone === "light" ? "text-sage/80" : "text-muted"}>
            {item.role}
          </span>
        )}
      </span>
    </figcaption>
  );
}

/* The recurring motif: an oversized serif open-quote, mint, sitting behind
   or beside the words. */
function QuoteGlyph({ className }: { className?: string }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "pointer-events-none select-none font-display leading-none text-mint",
        className,
      )}
    >
      &ldquo;
    </span>
  );
}

/* ── Home: the prominent moment ─────────────────────────────────── */

/**
 * One voice set very large — upright, not italic — with any others laid
 * beside it as a small stack of paper notes. The `role` line carries the
 * context ("Parent of a 15-year-old · 3 months of sessions"), so enter it
 * that way in the admin. Renders nothing with no published testimonials (the
 * homepage shows FirstSessionNote instead).
 */
export function TestimonialsShowcase({ items }: { items: PublicTestimonial[] }) {
  if (!items.length) return null;

  const [featured, ...rest] = items;
  const side = rest.slice(0, 2);

  return (
    <section className="relative overflow-hidden bg-linen py-24 sm:py-32">
      <Container size="wide">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-10">
          <Reveal className={cn(side.length ? "lg:col-span-8" : "lg:col-span-10")}>
            <figure className="relative">
              <span
                aria-hidden="true"
                className="pointer-events-none absolute -left-2 -top-14 select-none font-display text-[9rem] leading-none text-ember/80 sm:-left-16 sm:-top-16"
              >
                &ldquo;
              </span>
              <blockquote className="relative font-display text-[clamp(1.8rem,3.4vw,3rem)] leading-[1.22] tracking-[-0.02em] text-forest">
                {featured.quote}
              </blockquote>
              <figcaption className="mt-8 flex items-center gap-4 text-[1.02rem]">
                <span aria-hidden="true" className="h-px w-12 bg-ember" />
                <span>
                  <span className="font-semibold text-forest">{featured.name}</span>
                  {featured.role && <span className="text-muted"> · {featured.role}</span>}
                </span>
              </figcaption>
            </figure>
          </Reveal>

          {side.length > 0 && (
            <div className="relative space-y-8 lg:col-span-4 lg:self-center">
              {side.map((item, i) => (
                <Reveal key={item.name + i} motion="unfold" delay={0.08 + i * 0.08}>
                  <figure
                    className={cn(
                      "paper-note rounded-[0.35rem] p-6 pt-8",
                      i % 2 === 0 ? "-rotate-[1.5deg]" : "rotate-[1.2deg] lg:translate-x-6",
                    )}
                  >
                    <blockquote className="text-[1.05rem] leading-[1.7] text-forest">
                      {item.quote}
                    </blockquote>
                    <div className="mt-4">
                      <Attribution item={item} />
                    </div>
                  </figure>
                </Reveal>
              ))}
            </div>
          )}
        </div>
      </Container>
    </section>
  );
}

/* ── About: one well-set voice reinforcing trust ────────────────── */

export function FeaturedTestimonial({ item }: { item?: PublicTestimonial }) {
  if (!item) return null;

  return (
    <Section surface="sand" spacing="md" className="overflow-hidden">
      <Container size="prose" className="relative">
        <QuoteGlyph className="absolute -top-8 left-0 z-0 text-[7rem] opacity-30 sm:-left-10" />
        <Reveal className="relative z-10">
          <Eyebrow>In their words</Eyebrow>
          <blockquote className="mt-2 font-display-italic text-[clamp(1.35rem,2.6vw,1.8rem)] italic leading-[1.6] text-forest">
            {item.quote}
          </blockquote>
          <div className="mt-6 flex items-center gap-4">
            <span aria-hidden="true" className="h-px w-10 bg-mint-deep" />
            <Attribution item={item} />
          </div>
        </Reveal>
      </Container>
    </Section>
  );
}

/* ── Services: a voice or two from people who've been here ──────── */

export function TestimonialDuo({ items }: { items: PublicTestimonial[] }) {
  if (!items.length) return null;
  const pair = items.slice(0, 2);

  // Two voices pinned on a linen board: the first larger and askew, the second
  // smaller and lower — never a matched pair of cards.
  return (
    <section className="relative overflow-hidden bg-linen py-20 sm:py-28">
      <Container size="wide">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-10">
          <Reveal className="lg:col-span-4">
            <h2 className="font-display text-title text-forest">Small steps, real change</h2>
          </Reveal>
          <div className="grid gap-10 sm:grid-cols-2 sm:gap-8 lg:col-span-8">
            {pair.map((item, i) => (
              <Reveal key={item.name + i} motion="unfold" delay={i * 0.08}>
                <figure
                  className={cn(
                    "paper-note rounded-[0.35rem] px-7 pb-7 pt-9",
                    i % 2 === 0 ? "-rotate-[1.2deg]" : "rotate-[1deg] sm:mt-14",
                  )}
                >
                  <blockquote className="text-[1.08rem] leading-[1.75] text-forest">
                    {item.quote}
                  </blockquote>
                  <div className="mt-5">
                    <Attribution item={item} />
                  </div>
                </figure>
              </Reveal>
            ))}
          </div>
        </div>
      </Container>
    </section>
  );
}

/* ── Contact: one gentle reassurance beside the form ────────────── */

export function TestimonialWhisper({ item }: { item?: PublicTestimonial }) {
  if (!item) return null;

  return (
    <figure className="relative mt-8 rounded-[1.5rem] border border-mint/30 bg-mint-soft/40 p-6 pt-7">
      <QuoteGlyph className="absolute -top-4 left-5 text-5xl" />
      <blockquote className="font-display-italic text-[1.02rem] italic leading-[1.65] text-forest">
        {item.quote}
      </blockquote>
      <div className="mt-4">
        <Attribution item={item} />
      </div>
    </figure>
  );
}
