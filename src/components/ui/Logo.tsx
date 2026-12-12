import Image from "next/image";
import { site } from "@/lib/site";
import { cn } from "@/lib/utils";

/**
 * The brand lockup — the client's artwork, not a re-typeset copy.
 *
 * Two inks ship for the same drawing, so the logo always has contrast: the
 * dark-green lockup on paper and other light surfaces, the mint lockup on the
 * deep forest bands. Pick with `tone`, which names the *surface*, not the ink.
 *
 * Height is set by the caller (`className="h-10 w-auto"`); width follows the
 * intrinsic 795×305 ratio.
 */
export function Logo({
  tone = "light",
  className,
  priority = false,
  sizes = "168px",
}: {
  /** The surface it sits on — `light` for paper, `dark` for forest. */
  tone?: "light" | "dark";
  className?: string;
  /**
   * Above the fold: load eagerly. Deliberately *not* next/image `priority` —
   * that preloads the logo, which then competes with the page's real LCP
   * photo for the first round trips on a slow connection.
   */
  priority?: boolean;
  /** The drawn width, when the caller knows it's smaller than the 168px cap. */
  sizes?: string;
}) {
  return (
    <Image
      src={tone === "dark" ? site.logo.onDark : site.logo.onLight}
      alt={`${site.name} — ${site.tagline}`}
      width={site.logo.width}
      height={site.logo.height}
      loading={priority ? "eager" : undefined}
      // React 19 auto-preloads every non-lazy image in the initial HTML unless
      // it's marked low priority — which would put the logo back in contention
      // with the LCP photo.
      fetchPriority="low"
      // Never drawn wider than ~167px (h-16 × 795/305). Without `sizes`,
      // next/image picked from 828w/1920w candidates for a 104px-wide slot.
      sizes={sizes}
      className={cn("w-auto object-contain", className)}
    />
  );
}

/**
 * The mark on its own — the wave of faces, without the wordmark. For places
 * that already say the name in words.
 */
export function LogoMark({
  tone = "light",
  className,
}: {
  tone?: "light" | "dark";
  className?: string;
}) {
  return (
    <Image
      src={tone === "dark" ? site.logo.markOnDark : site.logo.markOnLight}
      alt=""
      aria-hidden="true"
      width={426}
      height={103}
      className={cn("w-auto object-contain", className)}
    />
  );
}
