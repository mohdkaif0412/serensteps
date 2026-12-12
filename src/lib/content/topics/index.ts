/**
 * The topic landing pages under /counselling/<slug> — one answer-first guide per
 * concern people search for. Each lives in its own file in this folder; this
 * index fixes their order (used by the hub, the footer and llms.txt).
 *
 * Couples and teen counselling deliberately have no topic page: the existing
 * /services/couples-families and /services/children-teens pages already target
 * those searches, and a second page for the same query would compete with them.
 */

import type { Topic } from "@/lib/content/guides/types";
import { topic as anxiety } from "./anxiety";
import { topic as overthinking } from "./overthinking";
import { topic as stressBurnout } from "./stress-burnout";
import { topic as depression } from "./depression";
import { topic as grief } from "./grief";
import { topic as careerAssessment } from "./career-assessment";
import { topic as onlineCounselling } from "./online-counselling";

export type { Topic };

export const TOPICS_PATH = "/counselling";

export const topics: Topic[] = [
  anxiety,
  depression,
  overthinking,
  stressBurnout,
  grief,
  careerAssessment,
  onlineCounselling,
];

export const topicSlugs = topics.map((topic) => topic.slug);

export const topicPath = (slug: Topic["slug"]) => `${TOPICS_PATH}/${slug}`;

export function getTopic(slug: string): Topic | undefined {
  return topics.find((topic) => topic.slug === slug);
}

/** Copy for the /counselling hub. */
export const topicsHub = {
  /** Last change to this page's copy, `YYYY-MM-DD`. Bump it when you edit the copy (see src/lib/content-date.ts). */
  updated: "2026-12-12",
  // Names the hub, not a concern: each topic page owns its own concern.
  metaTitle: "What We Help With: Counselling Guides",
  metaDescription:
    "Plain-language guides to anxiety, depression, overthinking, stress and burnout, grief, career assessment and online counselling, with when to reach out.",
  eyebrow: "What we help with",
  /** The h1. */
  title: "Counselling guides, in plain language",
  intro:
    "Each guide answers the questions people search for most: what it is, how it feels, what helps, and when it's time to talk to someone. They're general information, not a diagnosis.",
} as const;
