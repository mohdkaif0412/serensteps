/**
 * Central image registry.
 *
 * These point at the photos in `/public/images/`. Alt text describes what is
 * actually in each picture — keep it that way when a file is swapped. Licensed
 * stock is listed in public/images/CREDITS.md. To change a photo, drop a new file in `/public/images/` with the
 * same name — no code change needed.
 */

export type SiteImage = {
  src: string;
  alt: string;
};

export const img = {
  hero: {
    src: "/images/hero-conversation.jpg",
    alt: "A young woman sitting cross-legged with her eyes closed, breathing slowly in warm lamplight",
  },
  /** The client's line illustration — on-brand as drawn, so never re-graded. */
  hereForYou: {
    src: "/images/here-for-you.png",
    alt: "An illustration of two people talking on a sofa",
  },
  welcome: {
    src: "/images/hero-morning-path.jpg",
    alt: "A narrow footpath through autumn trees leading toward the low morning sun",
  },
  teens: {
    src: "/images/service-teens.jpg",
    alt: "A mother kneeling to hold her son's hands and listen to him",
  },
  individual: {
    src: "/images/individual-journaling.jpg",
    alt: "A woman in a knitted jumper writing in a notebook in an armchair by the window, a cup of coffee beside her",
  },
  couples: {
    src: "/images/service-couples.jpg",
    alt: "Three generations of a family sitting close together on a sofa, smiling",
  },
  // The reflective offering (astrology & tarot) has no photograph: it is drawn
  // in brass on ink by components/ui/TarotIllustration.tsx, so it never shares
  // the clinical pages' photography.
  approach: {
    src: "/images/approach-hands.jpg",
    alt: "Many hands stacked gently on top of one another",
  },
  /** Assessments (Unsplash, see CREDITS). */
  assessments: {
    src: "/images/service-assessments.jpg",
    alt: "A hand filling in the answer bubbles of a printed test sheet with a pencil",
  },
  /** Full-bleed room on the homepage's editorial band (Unsplash, see CREDITS). */
  room: {
    src: "/images/editorial-room.jpg",
    alt: "Two armchairs and a low table beside a large window, soft daylight on a quiet morning",
  },
  about: {
    src: "/images/about-portrait.jpg",
    alt: "A counsellor listening closely to a client in a calm, plant-filled room",
  },
} satisfies Record<string, SiteImage>;

/**
 * Journal covers: one photograph per topic cluster at
 * /public/images/covers/<cluster>.jpg (Unsplash License, see
 * public/images/CREDITS.md). A cover uploaded in the admin always wins.
 */
export const postCover = (cluster: string | undefined) =>
  `/images/covers/${cluster ?? "getting-started"}.jpg`;

/** What each cover photograph shows, for its alt text. */
const COVER_ALT: Record<string, string> = {
  anxiety: "Someone wrapped in a blanket holding a warm mug beside a rain-streaked window",
  relationships: "Two hands holding each other in warm evening light, green leaves behind",
  "parenting-teens": "A mother sitting on the sofa listening as her daughter talks to her",
  "students-exams": "A student bent over her notes at a desk, studying",
  career: "A wooden walkway through the trees that branches off in two directions",
  grief: "An empty bench under an autumn tree beside a misty lake at dawn",
  "workplace-burnout": "A man resting his head on his arms on a laptop at his desk, exhausted",
  "getting-started": "Morning sun pouring through a window onto a houseplant",
  reflection: "Tarot cards spread on a wooden table beside a lit candle",
};

export const postCoverAlt = (cluster: string | undefined) =>
  COVER_ALT[cluster ?? ""] ?? COVER_ALT["getting-started"];

/**
 * The old seed stored Picsum stock photos as covers. Those rows are treated as
 * "no cover chosen", so they get the cluster's cover photo instead, without a
 * database write.
 */
export const isLegacyStockCover = (url: string | null | undefined) =>
  !url || url.includes("picsum.photos");

/**
 * Shared blur-up placeholder: a tiny sage-to-paper gradient SVG so every photo
 * resolves softly out of the brand palette instead of popping in from blank.
 */
export const BLUR_DATA_URL =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d5e6dd"/><stop offset="1" stop-color="#efe9db"/></linearGradient></defs><rect width="8" height="8" fill="url(#g)"/></svg>`,
  );
