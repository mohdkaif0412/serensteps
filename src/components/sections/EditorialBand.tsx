import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Container } from "@/components/ui/Container";
import { Reveal } from "@/components/ui/Reveal";
import { Parallax } from "@/components/ui/Parallax";
import { Photo } from "@/components/ui/Photo";
import { img } from "@/lib/images";
import { editorialBand } from "@/lib/content/home";

/**
 * The page's one full-bleed editorial moment, on deep green: a single large
 * sentence, then a quiet room photographed edge to edge. It breaks the run of
 * light, two-column sections around it. Swap in a photo of the practice's own
 * room when it exists (shot brief in design-audit/PLACEHOLDERS.md).
 */
export function EditorialBand() {
  return (
    <section
      aria-labelledby="editorial-heading"
      className="on-forest relative overflow-hidden bg-forest-deep pt-24 text-paper sm:pt-32"
    >
      <Container size="wide">
        <Reveal className="grid gap-8 lg:grid-cols-12 lg:items-end lg:gap-10">
          <div className="lg:col-span-7">
            <p className="text-[1rem] font-semibold text-mint">{editorialBand.eyebrow}</p>
            <h2
              id="editorial-heading"
              className="mt-4 max-w-[18ch] font-display text-display font-[350] tracking-[-0.03em] text-paper [font-variation-settings:'SOFT'_100]"
            >
              {editorialBand.heading}
            </h2>
          </div>
          <div className="lg:col-span-4 lg:col-start-9">
            <p className="text-lede text-mint-pale">{editorialBand.text}</p>
            <Link
              href={editorialBand.link.href}
              className="group mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-paper"
            >
              <span className="link-underline">{editorialBand.link.label}</span>
              <ArrowRight
                aria-hidden="true"
                className="size-4 text-sunlight transition-transform duration-300 group-hover:translate-x-1"
              />
            </Link>
          </div>
        </Reveal>
      </Container>

      {/* Edge to edge: no container, no rounded corners. */}
      <div className="relative mt-16 aspect-[4/3] w-full overflow-hidden sm:mt-20 sm:aspect-[21/9]">
        <Parallax range={18} className="absolute -inset-y-[6%] inset-x-0">
          <Photo
            image={img.room}
            mask="none"
            sizes="100vw"
            className="h-full w-full"
          />
        </Parallax>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-forest-deep to-transparent"
        />
      </div>
    </section>
  );
}
