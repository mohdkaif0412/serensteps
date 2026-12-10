import type { ReactNode } from "react";
import { cn } from "@/lib/utils";

/**
 * Illustrated scenes, standing in for photography until the real photos of
 * the practice arrive (see design-audit/PLACEHOLDERS.md for the shot list).
 *
 * One hand, one palette: flat paper-cut layers in the theme tokens, a morning
 * sun, the Shivalik foothills you see from the tricity, and the path with its
 * stepping stones. No people, so nothing here can be mistaken for a client or
 * for Ms. Isha. Every scene is decorative (aria-hidden): the text beside it
 * carries the meaning.
 *
 * Inline SVG, no network request: safe above the fold and for LCP.
 */

type SceneProps = { className?: string };

function Frame({
  viewBox,
  className,
  children,
}: {
  viewBox: string;
  className?: string;
  children: ReactNode;
}) {
  return (
    <svg
      viewBox={viewBox}
      aria-hidden="true"
      focusable="false"
      preserveAspectRatio="xMidYMid slice"
      className={cn("block h-full w-full", className)}
    >
      {children}
    </svg>
  );
}

/** Morning sky and sun, shared by the outdoor scenes. */
function Sky({ id, w, h, sun }: { id: string; w: number; h: number; sun: [number, number, number] }) {
  const [cx, cy, r] = sun;
  return (
    <>
      <defs>
        <linearGradient id={`${id}-sky`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="var(--color-dawn)" />
          <stop offset="0.65" stopColor="var(--color-paper)" />
        </linearGradient>
        <radialGradient id={`${id}-glow`} cx={cx / w} cy={cy / h} r="0.55">
          <stop offset="0" stopColor="var(--color-sunlight)" stopOpacity="0.75" />
          <stop offset="0.45" stopColor="var(--color-sunlight)" stopOpacity="0.18" />
          <stop offset="1" stopColor="var(--color-sunlight)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <rect width={w} height={h} fill={`url(#${id}-sky)`} />
      <rect width={w} height={h} fill={`url(#${id}-glow)`} />
      <circle cx={cx} cy={cy} r={r} fill="var(--color-sunlight)" />
    </>
  );
}

/** Three ranges of foothills, back to front, with a path winding to the light. */
function Hills({ w, h, horizon }: { w: number; h: number; horizon: number }) {
  const y = horizon;
  return (
    <>
      <path
        d={`M0 ${y + 10} C ${w * 0.18} ${y - 60}, ${w * 0.32} ${y - 40}, ${w * 0.48} ${y - 10} S ${w * 0.78} ${y - 70}, ${w} ${y - 20} V ${h} H 0 Z`}
        fill="var(--color-sage)"
      />
      <path
        d={`M0 ${y + 70} C ${w * 0.22} ${y + 10}, ${w * 0.42} ${y + 40}, ${w * 0.6} ${y + 30} S ${w * 0.86} ${y + 0}, ${w} ${y + 40} V ${h} H 0 Z`}
        fill="var(--color-sage-deep)"
        fillOpacity="0.75"
      />
      <path
        d={`M0 ${y + 150} C ${w * 0.25} ${y + 100}, ${w * 0.5} ${y + 140}, ${w * 0.72} ${y + 110} S ${w * 0.92} ${y + 100}, ${w} ${y + 120} V ${h} H 0 Z`}
        fill="var(--color-forest-soft)"
      />
      <path
        d={`M0 ${y + 230} C ${w * 0.3} ${y + 190}, ${w * 0.55} ${y + 230}, ${w} ${y + 200} V ${h} H 0 Z`}
        fill="var(--color-forest)"
      />
    </>
  );
}

function Path({ d, stones }: { d: string; stones: [number, number, number][] }) {
  return (
    <>
      <path d={d} fill="none" stroke="var(--color-dawn)" strokeOpacity="0.85" strokeWidth="10" strokeLinecap="round" />
      <path d={d} fill="none" stroke="var(--color-sunlight)" strokeWidth="2.5" strokeLinecap="round" />
      {stones.map(([x, y, r], i) => (
        <ellipse key={i} cx={x} cy={y} rx={r} ry={r * 0.62} fill="var(--color-linen)" stroke="var(--color-forest)" strokeOpacity="0.25" />
      ))}
    </>
  );
}

function Steam({ x, y }: { x: number; y: number }) {
  return (
    <g fill="none" stroke="var(--color-forest)" strokeOpacity="0.35" strokeWidth="3" strokeLinecap="round">
      <path d={`M${x} ${y}c-10-14 10-22 0-38`} />
      <path d={`M${x + 18} ${y + 4}c-10-14 10-22 0-38`} />
    </g>
  );
}

function Cup({ x, y, s = 1, tone = "var(--color-cream)" }: { x: number; y: number; s?: number; tone?: string }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <ellipse cx="34" cy="62" rx="46" ry="9" fill="var(--color-forest)" fillOpacity="0.12" />
      <path d="M0 6h68c0 30-8 52-34 52S0 36 0 6Z" fill={tone} stroke="var(--color-forest)" strokeWidth="2.5" />
      <path d="M66 16c16-2 22 8 18 18s-14 12-24 10" fill="none" stroke="var(--color-forest)" strokeWidth="2.5" />
      <ellipse cx="34" cy="6" rx="34" ry="6" fill="var(--color-ember)" fillOpacity="0.55" stroke="var(--color-forest)" strokeWidth="2.5" />
    </g>
  );
}

function Plant({ x, y, s = 1 }: { x: number; y: number; s?: number }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${s})`}>
      <path d="M8 120h84l-10 70H18Z" fill="var(--color-ember)" fillOpacity="0.85" />
      <path d="M8 120h84" stroke="var(--color-forest)" strokeWidth="2.5" />
      <g fill="var(--color-mint-deep)">
        <path d="M50 122C44 80 20 60 2 58c8 26 26 50 48 64Z" />
        <path d="M50 122C56 70 80 40 100 34c-4 34-22 66-50 88Z" />
        <path d="M50 122c-4-46 4-84 18-110 10 30 4 74-18 110Z" fill="var(--color-mint)" />
      </g>
    </g>
  );
}

function Notebook({ x, y, s = 1, r = 0 }: { x: number; y: number; s?: number; r?: number }) {
  return (
    <g transform={`translate(${x} ${y}) rotate(${r}) scale(${s})`}>
      <path d="M0 0h150l6 96H4Z" fill="var(--color-cream)" stroke="var(--color-forest)" strokeWidth="2.5" />
      <path d="M18 0v96" stroke="var(--color-ember)" strokeOpacity="0.6" strokeWidth="2" />
      {[24, 44, 64].map((ly) => (
        <path key={ly} d={`M34 ${ly}h96`} stroke="var(--color-forest)" strokeOpacity="0.25" strokeWidth="2" />
      ))}
      <path d="M120 -18l40 96" stroke="var(--color-forest)" strokeWidth="6" strokeLinecap="round" />
      <path d="M120 -18l6 14" stroke="var(--color-sunlight)" strokeWidth="6" strokeLinecap="round" />
    </g>
  );
}

/* ── The scenes ─────────────────────────────────────────────────────── */

/**
 * Hero: an arched window at first light, looking out over the foothills, with
 * tea, a plant and a notebook on the sill. 4:5.
 */
export function WindowScene({ className }: SceneProps) {
  return (
    <Frame viewBox="0 0 800 1000" className={className}>
      <rect width="800" height="1000" fill="var(--color-linen)" />
      {/* the view, clipped to the arch */}
      <clipPath id="ws-arch">
        <path d="M110 860V380C110 220 240 110 400 110s290 110 290 270v480Z" />
      </clipPath>
      <g clipPath="url(#ws-arch)">
        <Sky id="ws" w={800} h={1000} sun={[520, 360, 62]} />
        <Hills w={800} h={1000} horizon={520} />
        <Path
          d="M180 900C300 860 330 800 380 760s110-60 150-120"
          stones={[[300, 852, 20], [372, 786, 15], [440, 722, 11], [500, 672, 8]]}
        />
      </g>
      {/* frame and mullions */}
      <path
        d="M110 860V380C110 220 240 110 400 110s290 110 290 270v480Z"
        fill="none"
        stroke="var(--color-forest-deep)"
        strokeWidth="22"
      />
      <path d="M400 112v748M112 520h576" stroke="var(--color-forest-deep)" strokeWidth="10" />
      {/* the sill */}
      <path d="M60 860h680v34H60Z" fill="var(--color-cream)" stroke="var(--color-forest-deep)" strokeWidth="3" />
      <path d="M80 894h640v106H80Z" fill="var(--color-sand)" />
      <Plant x={130} y={670} s={1} />
      <Notebook x={430} y={766} s={1} r={-4} />
      <Cup x={300} y={800} s={0.95} />
      <Steam x={326} y={790} />
    </Frame>
  );
}

/**
 * The counselling room, as a wide editorial panel: two armchairs turned
 * towards each other, a low table with two cups, a lamp, a plant, and the
 * window with morning light. 16:9.
 */
export function RoomScene({ className }: SceneProps) {
  return (
    <Frame viewBox="0 0 1600 900" className={className}>
      <rect width="1600" height="900" fill="var(--color-linen)" />
      {/* light falling through the window */}
      <path d="M1040 120h300v440h-300Z" fill="var(--color-dawn)" />
      <clipPath id="rs-window">
        <path d="M1040 120h300v440h-300Z" />
      </clipPath>
      <g clipPath="url(#rs-window)">
        <g transform="translate(1040 120) scale(0.375 0.44)">
          <Sky id="rs" w={800} h={1000} sun={[560, 380, 70]} />
          <Hills w={800} h={1000} horizon={560} />
        </g>
      </g>
      <path d="M1040 120h300v440h-300Z M1190 120v440 M1040 340h300" fill="none" stroke="var(--color-forest-deep)" strokeWidth="10" />
      <path d="M1020 560h340v22h-340Z" fill="var(--color-cream)" />
      <path d="M1040 582 760 900h860l-280-318Z" fill="var(--color-sunlight)" fillOpacity="0.16" />
      {/* floor and rug */}
      <path d="M0 700h1600v200H0Z" fill="var(--color-sand)" />
      <ellipse cx="760" cy="780" rx="560" ry="70" fill="var(--color-sage)" />
      <ellipse cx="760" cy="780" rx="500" ry="56" fill="none" stroke="var(--color-mint-deep)" strokeOpacity="0.35" strokeWidth="3" strokeDasharray="2 14" strokeLinecap="round" />
      {/* lamp */}
      <path d="M220 330h120l-26-90h-68Z" fill="var(--color-sunlight)" />
      <path d="M280 330v380" stroke="var(--color-forest-deep)" strokeWidth="6" />
      <path d="M230 712h100" stroke="var(--color-forest-deep)" strokeWidth="8" strokeLinecap="round" />
      <ellipse cx="280" cy="300" rx="150" ry="90" fill="var(--color-sunlight)" fillOpacity="0.08" />
      {/* armchair, left */}
      <g>
        <path d="M380 470c0-60 40-90 120-90s120 30 120 90v120H380Z" fill="var(--color-forest)" />
        <path d="M350 560c0-30 20-44 50-44h200c30 0 50 14 50 44v90H350Z" fill="var(--color-forest-soft)" />
        <path d="M370 650v64M630 650v64" stroke="var(--color-forest-deep)" strokeWidth="10" strokeLinecap="round" />
        <path d="M410 520h180" stroke="var(--color-mint-pale)" strokeOpacity="0.4" strokeWidth="4" strokeLinecap="round" />
      </g>
      {/* armchair, right, turned in */}
      <g>
        <path d="M900 470c0-60 40-90 120-90s120 30 120 90v120H900Z" fill="var(--color-ember)" fillOpacity="0.9" />
        <path d="M870 560c0-30 20-44 50-44h200c30 0 50 14 50 44v90H870Z" fill="var(--color-ember)" />
        <path d="M890 650v64M1150 650v64" stroke="var(--color-forest-deep)" strokeWidth="10" strokeLinecap="round" />
        <rect x="960" y="500" width="70" height="56" rx="14" fill="var(--color-dawn)" transform="rotate(-8 995 528)" />
      </g>
      {/* low table between them */}
      <path d="M660 640h180" stroke="var(--color-forest-deep)" strokeWidth="12" strokeLinecap="round" />
      <path d="M680 646v70M820 646v70" stroke="var(--color-forest-deep)" strokeWidth="8" strokeLinecap="round" />
      <Cup x={688} y={586} s={0.7} />
      <Cup x={762} y={590} s={0.64} tone="var(--color-mint-soft)" />
      <Plant x={1390} y={470} s={1.9} />
    </Frame>
  );
}

/** Children & teens: a large and a small stone walking the path together, a kite above. */
export function TeensScene({ className }: SceneProps) {
  return (
    <Frame viewBox="0 0 800 960" className={className}>
      <Sky id="ts" w={800} h={960} sun={[600, 250, 58]} />
      <Hills w={800} h={960} horizon={500} />
      <Path d="M120 960C260 900 300 820 360 760s150-90 230-170" stones={[[380, 742, 12], [470, 676, 9]]} />
      <ellipse cx="250" cy="836" rx="78" ry="48" fill="var(--color-ember)" />
      <ellipse cx="352" cy="852" rx="44" ry="28" fill="var(--color-sunlight)" />
      {/* the kite */}
      <path d="M250 180l60 70-60 90-60-90Z" fill="var(--color-mint)" stroke="var(--color-forest)" strokeWidth="3" />
      <path d="M250 180v160M190 250h120" stroke="var(--color-forest)" strokeWidth="2" strokeOpacity="0.6" />
      <path d="M250 340c-20 60 40 110 20 180s30 150 70 290" fill="none" stroke="var(--color-forest)" strokeWidth="2" strokeOpacity="0.5" />
    </Frame>
  );
}

/** Individuals: one chair by the window, a notebook left open on it. */
export function IndividualScene({ className }: SceneProps) {
  return (
    <Frame viewBox="0 0 800 960" className={className}>
      <rect width="800" height="960" fill="var(--color-linen)" />
      <clipPath id="is-window">
        <path d="M380 90h330v460H380Z" />
      </clipPath>
      <g clipPath="url(#is-window)">
        <g transform="translate(380 90) scale(0.42 0.46)">
          <Sky id="is" w={800} h={1000} sun={[520, 400, 70]} />
          <Hills w={800} h={1000} horizon={560} />
        </g>
      </g>
      <path d="M380 90h330v460H380Z M545 90v460 M380 320h330" fill="none" stroke="var(--color-forest-deep)" strokeWidth="12" />
      <path d="M360 550h370v22H360Z" fill="var(--color-cream)" />
      <path d="M380 572 120 960h760L710 572Z" fill="var(--color-sunlight)" fillOpacity="0.18" />
      <path d="M0 760h800v200H0Z" fill="var(--color-sand)" />
      <g>
        <path d="M150 560c0-70 50-100 140-100s140 30 140 100v140H150Z" fill="var(--color-forest)" />
        <path d="M120 660c0-34 24-50 58-50h224c34 0 58 16 58 50v100H120Z" fill="var(--color-forest-soft)" />
        <path d="M140 760v70M440 760v70" stroke="var(--color-forest-deep)" strokeWidth="12" strokeLinecap="round" />
      </g>
      <Notebook x={210} y={612} s={0.9} r={-6} />
      <Plant x={600} y={560} s={1.5} />
    </Frame>
  );
}

/** Couples & families: two cups on a small table, and two stones resting together. */
export function CouplesScene({ className }: SceneProps) {
  return (
    <Frame viewBox="0 0 800 960" className={className}>
      <Sky id="cs" w={800} h={960} sun={[400, 300, 70]} />
      <Hills w={800} h={960} horizon={480} />
      <path d="M0 780h800v180H0Z" fill="var(--color-sand)" />
      <path d="M150 760h500" stroke="var(--color-forest-deep)" strokeWidth="16" strokeLinecap="round" />
      <path d="M200 768v170M600 768v170" stroke="var(--color-forest-deep)" strokeWidth="12" strokeLinecap="round" />
      <Cup x={250} y={672} s={1.15} />
      <Cup x={430} y={680} s={1.05} tone="var(--color-mint-soft)" />
      <Steam x={282} y={660} />
      <Steam x={458} y={668} />
      <ellipse cx="610" cy="740" rx="36" ry="22" fill="var(--color-ember)" />
      <ellipse cx="560" cy="746" rx="26" ry="16" fill="var(--color-sunlight)" />
    </Frame>
  );
}

/* ── Audiences ──────────────────────────────────────────────────────── */

/**
 * One illustrated scene per audience, until the real photographs arrive (the
 * shot list is in design-audit/PLACEHOLDERS.md). Same palette as the hero, so
 * the section reads as one series rather than four stock photos.
 */
export function AudienceScene({
  audienceKey,
  className = "h-full w-full rounded-[0.75rem] rounded-tr-[9rem] shadow-lift sm:rounded-tr-[14rem]",
}: {
  audienceKey: string;
  /** The frame's size and shape; defaults to the arched window. */
  className?: string;
}) {
  const Scene =
    audienceKey === "children-teens"
      ? TeensScene
      : audienceKey === "individuals"
        ? IndividualScene
        : audienceKey === "couples-families"
          ? CouplesScene
          : null;
  if (!Scene) return <AssessmentArt />;
  return (
    <div className={cn("overflow-hidden", className)}>
      <Scene />
    </div>
  );
}

/** Assessments have no photograph: a notebook, a pencil and three stones. */
function AssessmentArt() {
  return (
    <div className="relative h-full w-full overflow-hidden rounded-[0.75rem] rounded-tr-[9rem] bg-linen shadow-lift sm:rounded-tr-[14rem]">
      <div className="absolute inset-0 bg-[radial-gradient(80%_60%_at_85%_5%,rgb(242_194_123/0.45),transparent_60%)]" />
      <svg
        viewBox="0 0 400 480"
        className="absolute inset-0 h-full w-full"
        fill="none"
        stroke="var(--color-forest)"
        strokeWidth="2"
        strokeLinecap="round"
        strokeLinejoin="round"
      >
        {/* notebook */}
        <path d="M92 132c58-6 128-6 196 2 6 82 6 166-2 250-66 6-132 6-196-2-6-84-6-168 2-250Z" fill="var(--color-cream)" />
        <path d="M118 128v258" stroke="var(--color-ember)" strokeOpacity="0.6" />
        {[178, 214, 250, 286, 322].map((y) => (
          <path key={y} d={`M140 ${y}c40-2 86 2 124-1`} strokeOpacity="0.35" />
        ))}
        {/* a small chart being drawn */}
        <path d="M146 300c20-18 34-8 50-26s30-6 44-28 26-10 34-22" stroke="var(--color-mint-deep)" strokeWidth="2.6" />
        {/* pencil */}
        <path d="M262 96l70-46 12 16-70 48-16 4 4-22Z" fill="var(--color-sunlight)" />
        <path d="M262 96l12 16" />
        {/* stones */}
        <path d="M70 420c-2-12 10-20 26-20s26 8 24 18-12 14-26 14-22-4-24-12Z" fill="var(--color-sage)" />
        <path d="M150 432c0-9 9-14 20-14 10 0 17 6 16 13-1 8-9 10-18 10s-18-2-18-9Z" fill="var(--color-dawn)" />
        <path d="M216 428c0-6 6-10 13-10s12 4 12 9-6 8-13 8-12-2-12-7Z" fill="var(--color-mint-pale)" />
      </svg>
    </div>
  );
}

/* ── Journal covers ─────────────────────────────────────────────────── */

export type CoverMotif =
  | "anxiety"
  | "relationships"
  | "parenting-teens"
  | "students-exams"
  | "career"
  | "grief"
  | "workplace-burnout"
  | "getting-started"
  | "reflection";

/**
 * A journal cover, 3:2: the same landscape each time, with the light and one
 * small object changing by topic, so the journal reads as one series.
 */
export function CoverScene({ motif, className }: SceneProps & { motif: CoverMotif }) {
  const sun: Record<CoverMotif, [number, number, number]> = {
    anxiety: [1150, 230, 60],
    relationships: [600, 250, 70],
    "parenting-teens": [1000, 200, 60],
    "students-exams": [300, 220, 56],
    career: [900, 180, 54],
    grief: [1180, 300, 46],
    "workplace-burnout": [240, 300, 52],
    "getting-started": [760, 240, 66],
    reflection: [600, 180, 44],
  };
  return (
    <Frame viewBox="0 0 1200 800" className={className}>
      <Sky id={`cv-${motif}`} w={1200} h={800} sun={sun[motif]} />
      {motif === "reflection" && (
        <g fill="var(--color-brass)">
          {[[180, 120], [320, 80], [860, 110], [1010, 70], [420, 170], [760, 60]].map(([x, y]) => (
            <circle key={`${x}-${y}`} cx={x} cy={y} r="4" />
          ))}
        </g>
      )}
      <Hills w={1200} h={800} horizon={400} />
      <CoverMotifArt motif={motif} />
    </Frame>
  );
}

function CoverMotifArt({ motif }: { motif: CoverMotif }) {
  switch (motif) {
    case "anxiety":
      // wind lines easing into stillness
      return (
        <g fill="none" stroke="var(--color-forest)" strokeWidth="4" strokeLinecap="round" strokeOpacity="0.55">
          <path d="M140 210c80-30 140 30 220 0s140-30 220 0" />
          <path d="M220 270c60-20 110 20 170 0s110-20 170 0" />
          <path d="M300 320c50-10 90 10 140 0" />
          <Path d="M200 800C400 740 520 700 700 640s280-120 420-180" stones={[[560, 690, 20], [760, 620, 15], [930, 548, 11]]} />
        </g>
      );
    case "relationships":
      return (
        <>
          <Path d="M100 800C300 760 420 720 600 660s300-120 480-200" stones={[]} />
          <ellipse cx="560" cy="690" rx="70" ry="44" fill="var(--color-ember)" />
          <ellipse cx="660" cy="700" rx="58" ry="36" fill="var(--color-sunlight)" />
        </>
      );
    case "parenting-teens":
      return (
        <>
          <Path d="M100 800C300 760 420 720 600 660s300-120 480-200" stones={[[820, 576, 14]]} />
          <ellipse cx="520" cy="700" rx="80" ry="50" fill="var(--color-ember)" />
          <ellipse cx="630" cy="690" rx="40" ry="26" fill="var(--color-sunlight)" />
        </>
      );
    case "students-exams":
      return (
        <>
          <Path d="M1100 800C900 760 800 720 640 660S360 540 200 460" stones={[[700, 684, 18], [520, 610, 13]]} />
          <g transform="translate(780 560) rotate(-6)">
            <path d="M0 0h220v18H0Z" fill="var(--color-ember)" />
            <path d="M10 -20h200v20H10Z" fill="var(--color-mint)" />
            <path d="M-4 -44h212v24H-4Z" fill="var(--color-cream)" stroke="var(--color-forest)" strokeWidth="2" />
          </g>
        </>
      );
    case "career":
      // the path forks; one branch runs towards the light
      return (
        <>
          <Path d="M300 800C420 740 520 690 600 620" stones={[[440, 744, 18]]} />
          <Path d="M600 620C700 560 800 520 900 420" stones={[[760, 530, 13]]} />
          <path d="M600 620C520 560 420 540 300 500" fill="none" stroke="var(--color-dawn)" strokeOpacity="0.6" strokeWidth="6" strokeLinecap="round" strokeDasharray="2 16" />
        </>
      );
    case "grief":
      // a single leaf, falling slowly; a stone set apart
      return (
        <>
          <path d="M560 300c40-30 90-20 110 10-30 40-80 40-110-10Z" fill="var(--color-ember)" fillOpacity="0.85" />
          <path d="M560 300c40 0 80 6 110 10" stroke="var(--color-forest)" strokeWidth="2" fill="none" />
          <path d="M600 340c-20 40 30 70 0 120" fill="none" stroke="var(--color-forest)" strokeOpacity="0.3" strokeWidth="3" strokeDasharray="2 12" strokeLinecap="round" />
          <ellipse cx="640" cy="690" rx="60" ry="36" fill="var(--color-linen)" />
        </>
      );
    case "workplace-burnout":
      // a lamp left on, and a path out into the morning
      return (
        <>
          <Path d="M200 800C400 760 520 720 700 650s280-110 420-170" stones={[[600, 690, 18], [820, 610, 13]]} />
          <g transform="translate(160 480)">
            <path d="M0 0h90l-20-70H20Z" fill="var(--color-sunlight)" />
            <path d="M45 0v170" stroke="var(--color-forest-deep)" strokeWidth="6" />
            <path d="M10 172h70" stroke="var(--color-forest-deep)" strokeWidth="8" strokeLinecap="round" />
          </g>
        </>
      );
    case "getting-started":
      // the first stone, close and large
      return (
        <Path
          d="M500 800C560 740 600 700 640 640s60-120 90-180"
          stones={[[520, 770, 70], [600, 680, 34], [660, 600, 20], [706, 520, 12]]}
        />
      );
    case "reflection":
      return (
        <Path d="M200 800C400 760 520 720 700 650s280-110 420-170" stones={[[620, 680, 16], [860, 590, 11]]} />
      );
  }
}
