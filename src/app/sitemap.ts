import type { MetadataRoute } from "next";
import { site } from "@/lib/site";
import { absoluteUrl } from "@/lib/seo";
import { img } from "@/lib/images";
import { BLOG_PAGE_SIZE, getPostSitemapEntries, getSessionTypesLastUpdated } from "@/lib/queries";
import { latestDate, postLastModified } from "@/lib/content-date";
import { homeSeo } from "@/lib/content/home";
import { aboutPage } from "@/lib/content/about";
import { faqPage } from "@/lib/content/faqs";
import { contactPage } from "@/lib/content/contact";
import { bookingPage } from "@/lib/content/booking";
import { resourcesUpdated } from "@/lib/content/resources";
import { legalPages } from "@/lib/content/legal";
import { getJournalEntry, journalHub } from "@/lib/content/journal";
import { serviceGuides } from "@/lib/content/service-guides";
import {
  services,
  servicePath,
  servicesIndexCopy,
  reflectiveIntro,
  REFLECTIVE_PATH,
} from "@/lib/content/services";
import { topics, topicPath, topicsHub, TOPICS_PATH } from "@/lib/content/topics";
import { locationPages, locationPath, locationSlugs } from "@/lib/content/locations";

// Regenerated every 10 minutes so a newly published post appears without a
// redeploy — and so a build that ran without a database (Docker/CI) doesn't
// serve a post-less sitemap for long. Two cheap projection queries.
export const revalidate = 600;

/**
 * `lastmod` is each page's own content date, never the deploy date: the
 * `updated` / `reviewed` field kept beside its copy in src/lib/content, and for
 * a page that also lists database content, the later of that and the newest
 * row it shows. The convention is documented in src/lib/content-date.ts.
 *
 * No `changefreq` or `priority`: Google ignores both, and an accurate
 * `lastmod` is the signal it does use.
 *
 * Images are absolute URLs (relative `<image:loc>` values are invalid), and
 * list the photographs that matter on each page.
 */
export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const url = (path: string) => absoluteUrl(path);
  const images = (...srcs: (string | null | undefined)[]) =>
    srcs.filter((src): src is string => Boolean(src)).map(absoluteUrl);

  const [posts, sessionTypesUpdated] = await Promise.all([
    getPostSitemapEntries(),
    getSessionTypesLastUpdated(),
  ]);
  // Newest first by publication, the order the home page and /blog list them.
  const newestEdit = (count: number) => posts.slice(0, count).map((post) => post.updatedAt);
  const portrait = site.practitioner?.photo;
  // The crop the author box and byline show on guide and location pages.
  const avatar = portrait ? "/images/isha-avatar.jpg" : undefined;

  const pages: MetadataRoute.Sitemap = [
    {
      url: url("/"),
      // The home page shows the three newest posts.
      lastModified: latestDate(homeSeo.updated, ...newestEdit(3)),
      images: images(img.welcome.src, img.hero.src, portrait),
    },
    {
      url: url("/about"),
      lastModified: new Date(aboutPage.updated),
      images: images(portrait, img.about.src),
    },
    {
      url: url("/services"),
      lastModified: new Date(servicesIndexCopy.updated),
      images: images(...services.map((service) => service.image.src)),
    },
    // Same date as the page's visible "Last updated" line and its schema.
    ...services.map((service) => ({
      url: url(servicePath(service.slug)),
      lastModified: new Date(serviceGuides[service.slug].reviewed),
      images: images(service.image.src),
    })),
    ...locationSlugs.map((slug) => ({
      url: url(locationPath(slug)),
      lastModified: new Date(locationPages[slug].reviewed),
      images: images(avatar),
    })),
    {
      url: url(TOPICS_PATH),
      lastModified: new Date(topicsHub.updated),
    },
    ...topics.map((topic) => ({
      url: url(topicPath(topic.slug)),
      lastModified: new Date(topic.reviewed),
      images: images(avatar),
    })),
    {
      url: url(REFLECTIVE_PATH),
      lastModified: new Date(reflectiveIntro.updated),
    },
    { url: url("/resources"), lastModified: new Date(resourcesUpdated) },
    {
      url: url("/blog"),
      // Page one lists the newest BLOG_PAGE_SIZE posts.
      lastModified: latestDate(journalHub.updated, ...newestEdit(BLOG_PAGE_SIZE)),
    },
    // The questions are database rows, but the Faq model keeps no edit time,
    // so this follows the page's own copy date.
    { url: url("/faq"), lastModified: new Date(faqPage.updated) },
    { url: url("/contact"), lastModified: new Date(contactPage.updated) },
    // The conversion page, which lists the session types. /booking/[token] is
    // deliberately absent: those pages are personal and reachable only with
    // the token from someone's email.
    {
      url: url(site.booking.path),
      lastModified: latestDate(bookingPage.updated, sessionTypesUpdated),
    },
    { url: url("/privacy"), lastModified: new Date(legalPages.privacy.updated) },
    { url: url("/terms"), lastModified: new Date(legalPages.terms.updated) },
  ];

  // Posts: the same "last modified" the page prints and puts in its schema.
  const postPages: MetadataRoute.Sitemap = posts.map((post) => ({
    url: url(`/blog/${post.slug}`),
    lastModified: postLastModified(post.updatedAt, getJournalEntry(post.slug)?.reviewed),
    images: images(post.coverImage),
  }));

  return [...pages, ...postPages];
}
