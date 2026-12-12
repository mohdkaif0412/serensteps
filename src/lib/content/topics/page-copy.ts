/**
 * The fixed lines every topic guide (/counselling/<slug>) shares: the lead-in
 * to the "who it's for" list. The per-topic copy lives in this folder.
 */
export const topicPageCopy = {
  whoFor: {
    lead: "Counselling may help if any of these sound familiar. You don’t need to wait until things feel unbearable:",
  },
  /** For a topic whose sections already ask who it's for (career assessment). */
  whenToReachOut: {
    heading: "When is it time to reach out?",
    lead: "You don’t need to wait until things feel unbearable. Any of these is a good reason to talk to someone:",
  },
} as const;
