import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { Reveal } from "@/components/ui/Reveal";
import { Photo } from "@/components/ui/Photo";
import { Stone } from "@/components/ui/Stone";
import { HandIcon } from "@/components/ui/HandIcon";
import { Botanical } from "@/components/ui/Botanical";
import type { Audience } from "@/lib/content/home";
import { cn } from "@/lib/utils";

/**
 * The clinical services on /services, as four "chapters" rather than a row of
 * matching cards. Each one is composed differently — a large photo beside the
 * words, words beside a pebble-framed photo with a pinned note, a tilted
 * postcard with the note laid over it, and a pebble-framed photo for assessments —
 * so the eye moves down the page like a walk, not across a grid.
 *
 * The copy is the homepage's audience list (content/home.ts), itself derived
 * from content/services.ts, so the two pages can't disagree.
 */
export function ServiceChapters({
  audiences,
  includes,
}: {
  audiences: Audience[];
  /** Per audience key: a few concrete things the work includes. */
  includes: Record<string, string[]>;
}) {
  return (
    <ol className="mt-16 space-y-24 sm:mt-20 sm:space-y-32">
      {audiences.map((audience, i) => (
        <li key={audience.key}>
          <Chapter audience={audience} index={i} includes={includes[audience.key] ?? []} />
        </li>
      ))}
    </ol>
  );
}

function Chapter({
  audience,
  index,
  includes,
}: {
  audience: Audience;
  index: number;
  includes: string[];
}) {
  const layout = (["photo-left", "photo-right", "postcard", "drawn"] as const)[index % 4];

  const words = (
    <Words audience={audience} index={index} includes={includes} />
  );

  if (layout === "photo-left") {
    return (
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <Reveal motion="fade" className="lg:col-span-7">
          {audience.image && (
            <Photo
              image={audience.image}
              mask="window"
              position={audience.position}
              sizes="(max-width: 1024px) 92vw, 52vw"
              className="aspect-[4/3] w-full shadow-lift"
            />
          )}
        </Reveal>
        <div className="lg:col-span-5">{words}</div>
      </div>
    );
  }

  if (layout === "photo-right") {
    return (
      <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <div className="lg:col-span-5 lg:col-start-2">{words}</div>
        <Reveal motion="fade" className="relative mx-auto w-full max-w-md lg:col-span-5 lg:col-start-8 lg:max-w-none">
          {audience.image && (
            <Photo
              image={audience.image}
              mask="pebble"
              position={audience.position}
              sizes="(max-width: 1024px) 80vw, 38vw"
              className="aspect-square w-full shadow-lift"
            />
          )}
          <Botanical
            name="pebbles"
            className="absolute -bottom-8 -left-10 hidden w-40 text-sage-deep/70 lg:block"
          />
        </Reveal>
      </div>
    );
  }

  if (layout === "postcard") {
    return (
      <div className="relative grid gap-0 lg:grid-cols-12">
        <Reveal motion="fade" className="lg:col-span-8 lg:col-start-1 lg:row-start-1">
          {audience.image && (
            <Photo
              image={audience.image}
              mask="postcard"
              position={audience.position}
              sizes="(max-width: 1024px) 92vw, 62vw"
              className="aspect-[16/10] w-full rotate-[-1.2deg] shadow-lift"
            />
          )}
        </Reveal>
        <div className="relative z-10 -mt-10 sm:mx-8 lg:col-span-5 lg:col-start-8 lg:row-start-1 lg:mx-0 lg:mt-40">
          <Reveal motion="unfold">
            <div className="paper-note rotate-[0.8deg] rounded-[0.35rem] px-7 pb-8 pt-9 sm:px-9">
              {words}
            </div>
          </Reveal>
        </div>
      </div>
    );
  }

  // assessments: a softer, linen-backed chapter with a pebble-framed photo
  // (the hand-drawn notebook remains the fallback if the photo is removed)
  return (
    <div className="relative overflow-hidden rounded-[0.75rem] rounded-tl-[6rem] bg-linen px-6 py-12 sm:rounded-tl-[10rem] sm:px-12 sm:py-16 lg:px-16">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[radial-gradient(70%_60%_at_90%_0%,rgb(242_194_123/0.4),transparent_60%)]"
      />
      <div className="relative grid items-center gap-10 lg:grid-cols-12 lg:gap-10">
        <Reveal motion="fade" className="mx-auto w-full max-w-[16rem] lg:col-span-4 lg:max-w-none">
          {audience.image ? (
            <Photo
              image={audience.image}
              mask="pebble"
              position={audience.position}
              sizes="(max-width: 1024px) 16rem, 30vw"
              className="aspect-square w-full shadow-lift"
            />
          ) : (
            <NotebookDrawing className="h-auto w-full" />
          )}
        </Reveal>
        <div className="lg:col-span-7 lg:col-start-6">{words}</div>
      </div>
    </div>
  );
}

function Words({
  audience,
  index,
  includes,
}: {
  audience: Audience;
  index: number;
  includes: string[];
}) {
  return (
    <Reveal>
      <div className="flex items-center gap-4">
        <Stone shape={index} tone={index === 0 ? "ember" : "paper"} className="size-12">
          {String(index + 1).padStart(2, "0")}
        </Stone>
        <h3 className="font-display text-[clamp(2rem,3.4vw,2.9rem)] leading-[1.05] tracking-[-0.02em] text-forest">
          {audience.label}
        </h3>
      </div>
      <p className="mt-5 max-w-[46ch] text-lg leading-[1.7] text-muted">{audience.summary}</p>

      <ul className="mt-6 space-y-2">
        {audience.glimpses.map((g) => (
          <li key={g} className="flex items-start gap-3 text-[1.02rem] text-forest">
            <HandIcon name="check" className="mt-0.5 size-5 text-ember" />
            {g}
          </li>
        ))}
      </ul>

      {includes.length > 0 && (
        <p className="mt-6 max-w-[50ch] border-t border-forest/10 pt-4 text-[1rem] leading-[1.7] text-muted">
          <span className="font-semibold text-forest">Includes: </span>
          {includes.join(" · ")}
        </p>
      )}

      <Link
        href={audience.href}
        className="group mt-6 inline-flex min-h-11 items-center gap-2 font-semibold text-ember"
      >
        <span className="link-underline">{audience.linkLabel}</span>
        <ArrowRight
          aria-hidden="true"
          className="size-4 transition-transform duration-300 group-hover:translate-x-1"
        />
      </Link>
    </Reveal>
  );
}

/** A notebook, a small chart being drawn, a pencil, three stones. Decorative. */
function NotebookDrawing({ className }: { className?: string }) {
  return (
    <svg
      viewBox="40 40 330 420"
      className={cn("pointer-events-none", className)}
      fill="none"
      stroke="var(--color-forest)"
      strokeWidth="2"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M92 132c58-6 128-6 196 2 6 82 6 166-2 250-66 6-132 6-196-2-6-84-6-168 2-250Z" fill="var(--color-cream)" />
      <path d="M118 128v258" stroke="var(--color-ember)" strokeOpacity="0.6" />
      {[178, 214, 250, 286, 322].map((y) => (
        <path key={y} d={`M140 ${y}c40-2 86 2 124-1`} strokeOpacity="0.35" />
      ))}
      <path d="M146 300c20-18 34-8 50-26s30-6 44-28 26-10 34-22" stroke="var(--color-mint-deep)" strokeWidth="2.6" />
      <path d="M262 96l70-46 12 16-70 48-16 4 4-22Z" fill="var(--color-sunlight)" />
      <path d="M262 96l12 16" />
      <path d="M70 420c-2-12 10-20 26-20s26 8 24 18-12 14-26 14-22-4-24-12Z" fill="var(--color-sage)" />
      <path d="M150 432c0-9 9-14 20-14 10 0 17 6 16 13-1 8-9 10-18 10s-18-2-18-9Z" fill="var(--color-dawn)" />
      <path d="M216 428c0-6 6-10 13-10s12 4 12 9-6 8-13 8-12-2-12-7Z" fill="var(--color-mint-pale)" />
    </svg>
  );
}
