import type { MetadataRoute } from "next";
import { site } from "@/lib/site";

// /booking/ holds someone's personal appointment behind a token — never crawl
// it, even if a link leaks into a referrer header.
const PRIVATE = ["/admin", "/admin/", "/api/", "/booking/"];

/**
 * AI crawlers fall into two groups, named separately so either can be changed
 * without touching the other:
 *
 *  - Search & retrieval bots fetch pages to cite them in answers (ChatGPT
 *    search, Claude, Perplexity). Blocking these removes the practice from AI
 *    answers, so keep them allowed.
 *  - Training crawlers collect text for model training. Allowed today; to opt
 *    out of training while staying citable, change `allow` to `disallow: "/"`
 *    for this group only.
 *
 * Googlebot and Bingbot fall under `*`. (Google-Extended only controls Gemini
 * training and grounding; it has no effect on Google Search ranking.)
 */
const SEARCH_AND_RETRIEVAL_BOTS = [
  "OAI-SearchBot",
  "ChatGPT-User",
  "Claude-SearchBot",
  "Claude-User",
  "PerplexityBot",
  "Perplexity-User",
];

const TRAINING_BOTS = ["GPTBot", "ClaudeBot", "Google-Extended", "Applebot-Extended"];

export default function robots(): MetadataRoute.Robots {
  return {
    rules: [
      { userAgent: "*", allow: "/", disallow: PRIVATE },
      { userAgent: SEARCH_AND_RETRIEVAL_BOTS, allow: "/", disallow: PRIVATE },
      { userAgent: TRAINING_BOTS, allow: "/", disallow: PRIVATE },
    ],
    // No `host`: only Yandex ever read it, and it isn't part of the standard.
    sitemap: `${site.url}/sitemap.xml`,
  };
}
