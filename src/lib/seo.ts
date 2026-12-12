import type { Metadata } from "next";
import { site } from "@/lib/site";

/**
 * Per-page metadata, built in one place.
 *
 * Next merges metadata *shallowly*: a page that sets `title` but not
 * `openGraph` silently inherits the parent's whole `openGraph` object — so it
 * used to share the homepage's og:title and og:url, and a page that forgot
 * `alternates` inherited the root's `canonical: "/"` and told Google it was a
 * duplicate of the homepage. This helper always sets canonical, Open Graph and
 * Twitter together from the same three inputs, so they can't disagree.
 *
 * Open Graph images: a route's own `opengraph-image.tsx` supplies its image —
 * but only when this helper is *not* given `images`, which would win. Routes
 * without their own file must pass `images: SITE_SHARE_IMAGES`: they don't
 * inherit the root file's image, because the `openGraph` object returned here
 * replaces the root's (shallow merge). That once left the homepage, /book,
 * /privacy and /terms with no share image at all.
 *
 * Keep `description` within 140–155 characters: long enough to use the
 * snippet, short enough not to be cut. Longer titles and descriptions are
 * fitted automatically (see `fitTitle`), but write them to fit.
 */

type Image = { url: string; alt?: string; width?: number; height?: number };

/**
 * A site path ("/images/covers/grief.jpg") as an absolute URL on the canonical
 * host. Already-absolute URLs (an admin-uploaded Cloudinary cover) pass
 * through. For anything read outside the page's own `<head>`: sitemap
 * `<image:loc>` and schema `image` must be absolute to be valid.
 */
export function absoluteUrl(pathOrUrl: string): string {
  return new URL(pathOrUrl, site.url).toString();
}

/** The sitewide share card rendered by src/app/opengraph-image.tsx. */
export const SITE_SHARE_IMAGES: Image[] = [
  {
    url: "/opengraph-image",
    width: 1200,
    height: 630,
    alt: `${site.name} — ${site.tagline}`,
  },
];

export type PageSeo = {
  /** The page's own title; the root template appends " — <brand>". */
  title: string;
  description: string;
  /** Path from the site root, e.g. "/about". Becomes canonical and og:url. */
  path: string;
  /** Use `title` verbatim, without the brand template (the homepage). */
  absoluteTitle?: boolean;
  images?: Image[];
  /** Makes the page an og:type=article with these fields. */
  article?: {
    publishedTime?: string;
    modifiedTime?: string;
    section?: string;
    authors?: string[];
  };
  /** Extra <link rel="alternate"> types, e.g. the RSS feed. */
  alternateTypes?: Record<string, string>;
  robots?: Metadata["robots"];
};

/** Search results show ~60 characters of a title and ~155 of a description. */
export const TITLE_MAX = 60;
export const DESCRIPTION_MAX = 155;

/** What the root layout's title template appends: " — Serene Steps". */
const BRAND_SUFFIX = ` — ${site.name}`;

/** Cut at the last word boundary that fits, with an ellipsis. */
function clip(text: string, max: number): string {
  const clean = text.replace(/\s+/g, " ").trim();
  if (clean.length <= max) return clean;
  const cut = clean.slice(0, max - 1);
  const atWord = cut.slice(0, cut.lastIndexOf(" ")) || cut;
  return `${atWord.replace(/[\s,;:—–-]+$/, "")}…`;
}

/**
 * Fit a title to TITLE_MAX. The brand suffix is the first thing to go — a
 * keyword-bearing title beats a truncated one — and only a title that's too
 * long on its own is clipped. This is a safety net for editor-written titles
 * (blog posts); hand-written page titles should already fit.
 */
function fitTitle(title: string, absolute: boolean) {
  if (absolute) return { text: clip(title, TITLE_MAX), absolute: true };
  if (title.length + BRAND_SUFFIX.length <= TITLE_MAX) {
    return { text: title, absolute: false };
  }
  return { text: clip(title, TITLE_MAX), absolute: true };
}

export function pageMetadata({
  title: rawTitle,
  description: rawDescription,
  path,
  absoluteTitle = false,
  images,
  article,
  alternateTypes,
  robots,
}: PageSeo): Metadata {
  const fitted = fitTitle(rawTitle, absoluteTitle);
  const title = fitted.text;
  const description = clip(rawDescription, DESCRIPTION_MAX);
  const shared = {
    title,
    description,
    url: path,
    siteName: site.name,
    ...(images ? { images } : {}),
  };

  return {
    title: fitted.absolute ? { absolute: title } : title,
    description,
    alternates: {
      canonical: path,
      ...(alternateTypes ? { types: alternateTypes } : {}),
    },
    openGraph: article
      ? { type: "article", ...shared, ...article }
      : { type: "website", ...shared },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(images ? { images: images.map((image) => image.url) } : {}),
    },
    ...(robots ? { robots } : {}),
  };
}
