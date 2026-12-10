/**
 * Central image registry.
 *
 * These point at the photos in `/public/images/`. Alt text describes what is
 * actually in each picture — keep it that way when a file is swapped. (Not all
 * of these are documented stock: `service-individual.jpg` is an AI-generated
 * composite and shouldn't be used prominently.) To change a photo, drop a new file in `/public/images/` with the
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
    src: "/images/welcome-window.jpg",
    alt: "An empty wooden bench on a quiet jetty beside still water — a place to pause",
  },
  teens: {
    src: "/images/service-teens.jpg",
    alt: "A mother kneeling to hold her son's hands and listen to him",
  },
  individual: {
    src: "/images/service-individual.jpg",
    alt: "A woman juggling a laptop, phone, baby, coffee and laundry all at once",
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
  about: {
    src: "/images/about-portrait.jpg",
    alt: "A counsellor listening closely to a client in a calm, plant-filled room",
  },
} satisfies Record<string, SiteImage>;

// Calm cover images for the seeded blog posts (stable, license-clean Unsplash
// photos via Picsum's /id/ endpoint). Admin-uploaded covers override these.
const BLOG_COVERS: Record<string, string> = {
  "psychology-astrology-tarot-self-reflection": "1039",
  "the-first-step-into-therapy": "13",
  "anxiety-and-overthinking": "306",
  "boundaries-without-guilt": "29",
  "supporting-a-teen-who-shuts-down": "235",
};

export const postCover = (slug: string, w = 1200, h = 800) =>
  `https://picsum.photos/id/${BLOG_COVERS[slug] ?? "1015"}/${w}/${h}`;

/**
 * Shared blur-up placeholder: a tiny sage-to-paper gradient SVG so every photo
 * resolves softly out of the brand palette instead of popping in from blank.
 */
export const BLUR_DATA_URL =
  "data:image/svg+xml;charset=utf-8," +
  encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="8" height="8"><defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#d5e6dd"/><stop offset="1" stop-color="#efe9db"/></linearGradient></defs><rect width="8" height="8" fill="url(#g)"/></svg>`,
  );
