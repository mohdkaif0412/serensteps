import Image from "next/image";
import { BLUR_DATA_URL, type SiteImage } from "@/lib/images";
import { cn } from "@/lib/utils";

/**
 * Frames. Deliberately not all soft rectangles:
 *  - `window`   — one big sweeping corner, like light through an old doorway
 *  - `pebble`   — an organic stone outline (portraits, small accents)
 *  - `postcard` — a crisp print with a thin paper border (pinned/tilted photos)
 *  - `soft`/`arch`/`arch-wide` — kept for pages not yet redesigned
 */
type Mask = "soft" | "arch" | "arch-wide" | "window" | "window-left" | "pebble" | "postcard" | "none";
const masks: Record<Mask, string> = {
  soft: "rounded-[2rem]",
  arch: "rounded-t-full rounded-b-[2rem]",
  "arch-wide": "rounded-t-[45%]",
  window: "rounded-[0.75rem] rounded-tr-[9rem] sm:rounded-tr-[14rem]",
  "window-left": "rounded-[0.75rem] rounded-tl-[9rem] sm:rounded-tl-[14rem]",
  pebble: "rounded-[46%_54%_48%_52%/55%_45%_55%_45%]",
  postcard: "rounded-[0.35rem] border-[6px] border-cream sm:border-8",
  none: "",
};

type PhotoProps = {
  image: SiteImage;
  mask?: Mask;
  priority?: boolean;
  sizes?: string;
  className?: string;
  /** Apply the sitewide warm grade (default). */
  grade?: boolean;
  /** Artwork already drawn on-brand — skip the grade. */
  toned?: boolean;
  /** CSS object-position, e.g. "30% 40%" to crop away an edge. */
  position?: string;
};

/**
 * Every photograph on the site goes through here so they share one light: a
 * gentle warm grade (see `.photo-grade` in globals.css) — not the old green
 * duotone, which flattened faces and made every image the same teal.
 */
export function Photo({
  image,
  mask = "soft",
  priority = false,
  sizes,
  className,
  grade = true,
  toned = false,
  position,
}: PhotoProps) {
  const graded = grade && !toned;
  return (
    <div className={cn("relative overflow-hidden bg-linen", masks[mask], className)}>
      <Image
        src={image.src}
        alt={image.alt}
        fill
        priority={priority}
        // `priority` alone preloads but leaves the <img> at default fetch
        // priority; the LCP image should say so explicitly.
        fetchPriority={priority ? "high" : undefined}
        sizes={sizes}
        placeholder="blur"
        blurDataURL={BLUR_DATA_URL}
        style={position ? { objectPosition: position } : undefined}
        className={cn("object-cover", graded && "photo-grade")}
      />
      {graded && (
        // A whisper of warm light from the top corner — the same direction as
        // the hero's sun, so photos across the page agree where the light is.
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(120%_80%_at_85%_0%,rgb(242_194_123/0.16),transparent_60%)]"
        />
      )}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 rounded-[inherit] ring-1 ring-inset ring-forest/10"
      />
    </div>
  );
}
