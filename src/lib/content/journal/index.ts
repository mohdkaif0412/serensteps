/**
 * The journal, in publication order (newest first). One file per article in
 * this folder; see ./types.ts for who owns which field.
 */
import { clusterLabels, clusterPillars, type Cluster, type JournalEntry } from "./types";
import { entry as whoToSee } from "./counsellor-psychologist-psychiatrist-india";
import { entry as couplesWorthIt } from "./is-couples-counselling-worth-it";
import { entry as relationshipConflict } from "./relationship-conflict-arguing-well";
import { entry as examStress } from "./exam-stress-board-exams";
import { entry as childCounsellor } from "./when-to-see-a-child-counsellor";
import { entry as counsellingCost } from "./counselling-cost-india";
import { entry as sadnessOrDepression } from "./sadness-or-depression-signs";
import { entry as anxietyInBody } from "./anxiety-symptoms-in-the-body";
import { entry as overthinkingAtNight } from "./how-to-stop-overthinking-at-night";
import { entry as choosingACounsellor } from "./choosing-a-counsellor-zirakpur-tricity";
import { entry as burnout } from "./signs-of-burnout-at-work";
import { entry as astrologyTarot } from "./psychology-astrology-tarot-self-reflection";
import { entry as firstStep } from "./the-first-step-into-therapy";
import { entry as anxiety } from "./anxiety-and-overthinking";
import { entry as boundaries } from "./boundaries-without-guilt";
import { entry as teen } from "./supporting-a-teen-who-shuts-down";

export type { Cluster, JournalEntry };
export { clusterLabels, clusterPillars };

/**
 * The /blog index's own copy date, `YYYY-MM-DD`. Bump it when you edit the
 * index's copy; the sitemap also follows the newest listed post (see
 * src/lib/content-date.ts).
 */
export const journalHub = { updated: "2026-12-12" } as const;

export const journal: JournalEntry[] = [
  couplesWorthIt,
  relationshipConflict,
  childCounsellor,
  examStress,
  counsellingCost,
  sadnessOrDepression,
  anxietyInBody,
  overthinkingAtNight,
  whoToSee,
  choosingACounsellor,
  burnout,
  astrologyTarot,
  firstStep,
  anxiety,
  boundaries,
  teen,
];

export function getJournalEntry(slug: string): JournalEntry | undefined {
  return journal.find((entry) => entry.slug === slug);
}

/** The cluster a database post belongs to: its journal entry's, or by category label. */
export function clusterOf(slug: string, category?: string | null): Cluster | undefined {
  const entry = getJournalEntry(slug);
  if (entry) return entry.cluster;
  const match = Object.entries(clusterLabels).find(([, label]) => label === category);
  return match?.[0] as Cluster | undefined;
}
