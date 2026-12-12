/**
 * Shapes for answer-first ("GEO") content: the topic landing pages under
 * /counselling/<slug> and the extra sections on each service page.
 *
 * The format is what search and answer engines quote from: a question-shaped
 * H2, then a direct 40–60 word answer that stands on its own, then detail.
 * Facts about the practice that can change (session lengths, fees, the
 * practitioner, helplines) are NOT written into this copy — the page template
 * renders them from site.ts and the booking data, so they can't drift.
 */

/** A reputable source cited on the page (WHO, NIMHANS, MoHFW, NIMH, APA, NICE…). */
export type Source = {
  /** The document's own title. */
  title: string;
  /** e.g. "World Health Organization". */
  publisher: string;
  /** Verified to resolve (HTTP 200). */
  url: string;
};

export type QA = { question: string; answer: string };

export type GuideSection = {
  /** Question-shaped H2, phrased the way people search ("What is…?", "How do I know…?"). */
  heading: string;
  /** The direct answer, 40–60 words, complete on its own. Rendered first, emphasised. */
  answer: string;
  /** Further short paragraphs (2–4 sentences each). */
  body?: string[];
  bullets?: string[];
  /** Optional comparison table. */
  table?: { caption: string; columns: string[]; rows: string[][] };
  /**
   * An internal link set in the closing line of the section, e.g. "See
   * <how to find the Dhakoli room>." Kept as data rather than markup inside
   * the copy, so the plain-text documents built from it stay clean.
   */
  link?: InlineLink;
};

/** A sentence with one internal link in it: `before` + linked `label` + `after`. */
export type InlineLink = {
  before?: string;
  label: string;
  href: string;
  after?: string;
};

/** A topic landing page, e.g. /counselling/anxiety. */
export type Topic = {
  slug:
    | "anxiety"
    | "depression"
    | "overthinking"
    | "stress-burnout"
    | "grief"
    | "career-assessment"
    | "online-counselling";
  /** <title> before " — Serene Steps"; ≤ 45 characters, keyword first. */
  metaTitle: string;
  /** 140–155 characters. */
  metaDescription: string;
  /** Small label above the H1, e.g. "Anxiety counselling". */
  eyebrow: string;
  /** The H1: keyword-focused, natural, e.g. "Anxiety counselling in the Chandigarh tricity and online". */
  h1: string;
  /** 40–60 word summary directly under the H1: what it is and how we help. */
  summary: string;
  /** Short label for links and breadcrumbs, e.g. "Anxiety". */
  label: string;
  /**
   * One plain line, "Who it's for" in the At a glance box and llms-full.txt:
   * the people this guide is written for, e.g. "Adults and teens whose …".
   */
  forWhom: string;
  /** 4–6 question-shaped sections. */
  sections: GuideSection[];
  /** Signs it's time to reach out — non-urgent. The template adds the crisis block itself. */
  whenToReachOut: string[];
  /**
   * The question the `whenToReachOut` list answers, as its H2 — "Who is
   * anxiety counselling for?". Leave it out where a section already asks
   * that (career assessment); the list is then "When is it time to reach out?".
   */
  whoForHeading?: string;
  /** 5–8 questions people actually search. */
  faqs: QA[];
  /** 3–6 sources, every URL checked. */
  sources: Source[];
  /** Service pages this topic belongs to (pillar), most relevant first. */
  relatedServices: ("children-teens" | "individuals" | "couples-families")[];
  /** Existing journal post slugs that genuinely relate. */
  relatedPosts: string[];
  /** Other topic slugs that genuinely relate. */
  relatedTopics: Topic["slug"][];
  /** ISO date the copy was last reviewed. */
  reviewed: string;
};

/** The answer-first additions to a service page. */
export type ServiceGuide = {
  /**
   * The direct answer to the page's main question, 40–60 words, set right
   * under the H1. The client's own intro follows it in the body.
   */
  answer: string;
  /** "Who is … counselling for?" */
  whoFor: GuideSection;
  /** "What happens in a session?" */
  sessions: GuideSection;
  /** "How does … work?" — the approach, without claiming specific modalities. */
  approach: GuideSection;
  /** 5–8 questions. */
  faqs: QA[];
  sources: Source[];
  /** Topic pages this service is the pillar for. */
  relatedTopics: Topic["slug"][];
  reviewed: string;
};
