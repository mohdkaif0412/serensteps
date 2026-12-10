# Serene Steps — Design audit & proposed direction (Step 0)

Captured 10 Dec 2026 from the local dev server (Postgres seeded), Playwright/Chromium,
full-page, normal motion, after scrolling each page so reveals and lazy images settle.

- `before/<page>--desktop.png` — 1440 × 900 viewport, 1×
- `before/<page>--mobile.png` — 390 × 844 viewport, 2×, touch
- 28 routes: every URL in the sitemap (22 pages + 5 blog posts) plus the 404 template.
  `/booking/[token]` and `/admin` are excluded (private).

---

## 1. What's there today (the honest summary)

The foundations are good: accessible palette with documented contrast rules, the crisis
notice in the footer, real practitioner credentials, careful LCP/motion engineering, a
working booking system, and strong SEO copy. **The problem is the visual layer.** Every
page is built from the same four moves (eyebrow, heading with an italic phrase, paragraph,
grid of rounded cards), every photo goes through the same green duotone, and the result
reads as a competent template, not a particular person's practice.

## 2. AI-template patterns found

| # | Pattern | Where | Evidence |
|---|---|---|---|
| 1 | **"Plain text + *italic phrase*" headings** | Almost every H1/H2 sitewide | 62 italic emphases across 30 files: "Step into *your light*", "*You are in the right place*", "Support for *every step*", "We walk *alongside* you", "Gentle reads *for the journey*", "*single step*", "*it's a journey*", "Questions, *gently answered*", "Find a time that *suits you*"… |
| 2 | **Letter-spaced eyebrow + dash above every heading** | 17 components, every section | "— A WARM WELCOME", "— HOW WE HELP", "— OUR APPROACH", "— FROM THE JOURNAL", "— OUR VALUES"… |
| 3 | **Identical rounded cards in 3-col grids** | Home services, /services ×2, service detail ("Three kinds of work"), /counselling (7 cards + orphan), blog grid, fees grid (5 cards + empty slot), 404 | Same radius, same cream fill, same soft shadow, same "Learn more ⟶" pill |
| 4 | **Line icons in mint circles** | Approach list, contact "What to expect", booking steps, service cards, 404 tiles | Lucide icons in `mint-soft` discs, repeated as bullets |
| 5 | **Same section rhythm everywhere** | All pages | eyebrow → heading → 2-line intro → grid, then a tinted band, then repeat. No page has a moment that couldn't be swapped into any other |
| 6 | **Uniform green duotone on every photo** | `Photo` component, sitewide | Hero, services, approach, about, blog covers and astrology all end up the same muddy teal; faces lose warmth; nothing reads as a *place* |
| 7 | **Stock / AI imagery** | `/images/service-individual.jpg` | Clearly AI-generated: extra arms and a visible split-face seam down the centre (the registry in `src/lib/images.ts` calls these "real Unsplash photography", which isn't true for this one). Hero woman (eyes closed) and the family group read as generic stock |
| 8 | **Arched-window image frame + floating quote card** | Home hero, approach, service detail, about, astrology | The arch plus a pastel offset block behind it is a very common template device; used five times |
| 9 | **"Fade-up on scroll" for everything** | 95 `<Reveal>` wrappers | Every block makes the same entrance, so the motion carries no meaning |
| 10 | **Generic numbered process** | Service detail "Five steps, *at your pace*" (1–5 circles on a squiggle), booking "What happens next" (1-2-3) | Classic "Step 1/2/3" strip |
| 11 | **Decorative timeline rail** | Left edge of most pages (`StepsPath`) | A thin line with bullseye dots, which is the brand idea, but it sits outside the content, never interacts with it, and stops at every tinted band |
| 12 | **Blurry wash blobs** | Top-right of every `PageHeader`, 404 | Low-opacity radial gradients ("wash-drift") |
| 13 | **Two consecutive CTAs** | Every page end | "Your journey can begin with a *single step*" band, immediately followed by the footer's "Mental wellness isn't a destination — *it's a journey*" + another Book button |
| 14 | **Uniform spacing, no tension** | Sitewide | Every section ~ the same padding and max-width; no full-bleed moments, no tight-vs-airy contrast, no overlaps |

## 3. Other issues found (not just aesthetics)

- **No face on the practice.** /about shows a dark circle with the letter "I" where Ms. Isha's
  portrait should be. The homepage has no counsellor section at all. This is the biggest trust gap.
- **Misprinted wordmark in artwork.** `here-for-you.png` (the client's illustration, shown in
  the home welcome) has "SERENE **STEP**" lettered on the wall, without the final S.
- **Misattributed quote.** The home "gentle reminder" credits F. Scott Fitzgerald; that passage
  comes from the 2008 *Benjamin Button* screenplay (Eric Roth), not Fitzgerald. On a site built on
  trust, I'd drop it or replace it with Ms. Isha's own words.
- **Reduced-motion bug in `WaveEdge`.** It server-renders at `scaleY .55 / opacity .55`; with
  `prefers-reduced-motion` the client removes `whileInView`, so the edge **stays** half-height
  at 55% opacity: a grey band with a paper seam above every forest section. (Visible in my
  first capture pass, which used reduced motion.)
- **Mobile length.** Home is ~10,900 CSS px tall at 390 px. The hero's photo starts below the
  fold after ~1,150 px of text, and each service card is ~700 px tall.
- **Testimonials render nothing.** That's deliberate and correct (invented quotes were removed;
  see `src/lib/content/testimonials.ts`). The redesign must look complete with **zero**
  testimonials and better with real ones.
- **Blog covers are unrelated landscapes** (waterfall, mountains, lily) and duotoned to sameness.
  The blog grid staggers its middle card down for no reason.
- **Astrology & tarot looks exactly like the clinical services** apart from a disclaimer box.
  The copy separates them, but the visual language doesn't.
- Dev overlay shows "1 Issue" on most pages (Next dev indicator). There are no console errors
  on load; I'll trace it at the start of Phase 1.

---

## 4. Proposed direction: "Steps into light"

### Moodboard (in words)
Early morning in a quiet room. Low sun on a linen curtain, a cup of chai on a wooden sill, a
fern's shadow on a lime-washed wall. A notebook with a hand-drawn map. Pebbles laid across a
stream. The palette of a botanical field guide printed on warm, uncoated paper. Editorial,
like a small independent magazine, but never glossy. Nothing glows neon, nothing floats in glass.

### Typography
| Role | Face | Why |
|---|---|---|
| Display & headings | **Fraunces** (variable: `opsz` 9–144, `SOFT` axis, weights 300–600) | Real optical sizes: chunky and warm at 120 px, refined at 24 px. The SOFT axis rounds the serifs, so it feels gentle rather than literary-stiff. OFL licence, on Google Fonts, works with `next/font`. |
| Body & UI | **Source Sans 3** (variable 300–700) | A true humanist sans: very legible at 16–18 px, calm, wide language support. OFL. |
| Signature | Ms. Isha's **real signature**, scanned to SVG | A handwriting *font* would read as fake; a real signature is the anti-AI move. |

**Alternative pairing** (quieter, more literary): Newsreader + Instrument Sans.

Rules:
- **Emphasis budget: two italic moments on the whole site** (hero and final CTA). Everywhere else
  hierarchy comes from size, optical size, weight and colour. No italic font file needs loading
  unless we use those two, which keeps the font cost to roughly two variable files.
- Fluid scale: hero display `clamp(3.25rem, 8vw, 7.5rem)` / page H1 `clamp(2.5rem, 5.5vw, 5rem)` /
  H2 `clamp(2rem, 3.6vw, 3.25rem)` / H3 1.5 rem / body **18 px, line-height 1.7** / nothing
  reading-length below 16 px; 14 px only for meta labels.
- Varied heading styles from one system: (a) giant display set tight, (b) small sans label
  set *beside* a heading rather than as an eyebrow above it, (c) pull-quote scale, (d) a
  numbered "stone" marker that belongs to the path.
- Retire the letter-spaced eyebrow almost everywhere.

### Colour
Keep the logo colours exactly. Warm the paper and add one family of "light".

| Token | Hex | Use | Contrast (verified) |
|---|---|---|---|
| `forest-night` *(new)* | `#0F2C25` (= current forest-deep) | Hero & footer, the darkest point of the path | — |
| `forest` | `#174238` (logo) | Deep bands, headings on light | 10.1:1 on paper |
| `mint` | `#4DBB94` (logo) | Large accents, path stroke on dark | 4.7:1 on forest |
| `mint-deep` | `#136C50` | Small accents on light | 5.7:1 on paper |
| `paper` *(warmed)* | `#F7F2E8` | Page | — |
| `linen` *(new)* | `#EFE7D8` | Alternate light band, paper cards | — |
| `dawn` *(new)* | `#F8E3C4` | Final CTA, the light end of the path | forest 9.0:1 |
| `sunlight` *(new accent)* | `#F2C27B` | **Primary CTA on dark** (forest text), glows, highlights | forest on it 6.8:1 |
| `ember` *(new accent)* | `#9A4526` | **Primary CTA on light** (paper text), hand-drawn underlines, key links | 5.8:1 both ways |
| `ember-hover` | `#843B20` | Hover/pressed | 7.2:1 |
| Astrology `ink` *(new)* | `#1F2C37` | Tarot sub-style surface (blue-slate, not purple) | paper 12.8:1 |
| Astrology `brass` *(new)* | `#C2A06A` / deep `#7A6034` | Constellation motif, labels | 5.8:1 on ink / 5.3:1 on paper |

The CTA always reads as "the light": amber on dark surfaces, ember on light ones. The mint rules
in AGENTS.md stay as they are.

### Three signature ideas

**A. The Path (one continuous line through the site).**
A single hand-drawn, slightly uneven SVG stroke enters in the hero, winds *through* the
content (not in a side rail), and ties sections together. Each section is anchored by a
"stepping stone" (a soft pebble shape that carries the section number and, at key moments,
one of the logo's little faces). The stroke draws as you scroll (scroll-linked `pathLength`,
transform-only). It replaces both `StepsPath`'s side rail and the wave dividers. On mobile it
simplifies to a gentle centre meander between sections.

**B. Light that warms.**
The page gets warmer as you go down. Forest-night hero with a slow amber light wash (CSS only,
starts at first paint), then paper, linen, and a dawn surface, ending in a sunrise final CTA.
The light is a single conceptual source: the hero's sunlight wash, the desktop cursor glow (a
soft amber halo replacing the current ring), and the breathing sun in the final CTA.

**C. Paper & hand.**
Keep the existing grain, and add: deckled paper edges on a few bands, pinned-note cards with real
contact shadows (Ms. Isha's note, a "first session" card), one hand-drawn brush underline (SVG, three
variants) for the two emphasis moments and link hovers, and botanical line drawings (fern,
eucalyptus sprig, pebbles, a cup) as marginalia that break out of the content column.
The illustration set is drawn as SVG in the brand palette, so it's light and needs no image requests.

### Imagery
**Illustration-led now, photography where it's real.** Replace every stock/AI people photo
with the SVG illustration system (path, stones, light, botanical). Reserve photography
for things that exist: Ms. Isha, the Zirakpur room, details shot there (hands around a cup,
window light, the sofa, a notebook). Those slots ship as **clearly marked placeholders** with exact
shot specs until you supply them. Photos get a **warm, unified grade**
(slightly lifted blacks, warm highlights, a little desaturation) instead of the green duotone,
so people look like people. Blog covers get per-category illustrated covers (pattern and
colour by category), with an optional photo override.

### Page-by-page (homepage first)

New home order (the end of the path is the light):

1. **Hero**: asymmetric on forest-night. Huge Fraunces headline on the left (7 of 12 cols, set
   low), the path-into-light illustration bleeding off the right edge and drawing itself on load
   (CSS `stroke-dashoffset`, decorative, never the LCP element). Primary CTA "Book a free 15-min
   intro call" in sunlight amber, secondary WhatsApp link. A trust row in small hand-drawn marks:
   *Online & in person · Confidential · RCI-registered psychologist*.
2. **Who we help**: four audiences (Children & Teens / Individuals / Couples & Families /
   Assessments) as a large typographic list on the left. Hover, focus or tap swaps an illustration
   and a three-line description on the right (an accessible tablist, works without JS as a list).
   Not a card grid.
3. **Approach**: "In its own time → With real care → Toward growth" as three stones on the
   scroll-drawn path, each revealed as the line reaches it. Sticky illustration on desktop,
   stacked on mobile.
4. **Meet Ms. Isha** *(new; the biggest anti-template fix)*: large portrait (placeholder),
   a pinned handwritten-style note with her signature, credentials (RCI, CRR No. B136702), and
   "Meet me" leading to /about. The current welcome letter's copy folds in here.
5. **Testimonials**: editorial big-type quote with a context line ("Parent of a 15-year-old ·
   3 months"), stacked-paper effect for more than one. **Renders only when real, consented
   testimonials exist.** Otherwise the section is replaced by a "What your first session is
   like" stacked-note piece, so the page never looks empty.
6. **Gentle reads**: magazine layout: one large featured post plus a two-item list, real
   category tags, reading time, illustrated covers.
7. **Final CTA**: sunrise on dawn. A breathing sun (4 in / 4 hold / 6 out, play/pause, off
   under reduced motion) plus Book and WhatsApp. The footer's duplicate CTA goes.
8. **Footer**: forest-night, crisis notice kept prominent and unchanged in substance.

Other pages (phases 2–3): service pages get an editorial "is this you?" pull-out instead of the
chip cloud, horizontal-scroll session formats, and the path running through "how the work unfolds";
About is built around the portrait, the six values on the path, and the signature;
FAQ becomes a two-column accordion with category stones; Resources keeps its glossary with the breathing
widget added; Contact and Book become a calmer two-column with a pinned "what happens next" note;
blog posts get 68ch measure, Fraunces pull quotes, an author box with portrait and drop cap;
astrology & tarot gets the **ink + brass constellation** sub-style, clearly fenced off as
non-clinical, with no path motif (the path belongs to the clinical journey).

### Motion
- Ease `cubic-bezier(.22,1,.36,1)`, 400–900 ms; no springs or bounce. (The current `Reveal`
  uses a spring, which I'd replace.)
- Above the fold stays CSS-only (existing LCP rule). Below the fold uses a small vocabulary,
  each with a job: **draw** (path, underlines), **unfold** (stacked paper), **settle**
  (staggered lists), **parallax** (≤ 6% on imagery, desktop only), **cross-fade** (who-we-help
  swaps). Fewer than half of today's 95 `Reveal`s survive.
- Scroll-linked path and parallax are lazy-loaded client islands; with reduced motion the path
  renders fully drawn and static, and parallax, cursor glow and breathing animation are off.
- Fix the `WaveEdge` reduced-motion bug in passing (or retire the component).

### Accessibility & SEO guardrails
URLs, metadata, JSON-LD, heading outline (one H1 per page), server rendering and `llms.txt`
generation stay untouched; copy keeps living in `src/lib/content`. Targets: AA contrast
(table above), 44 px tap targets, visible focus (global rule kept), keyboard tablist for
who-we-help, alt text for every image, crisis notice visible on the same pages as today.
Lighthouse baseline will be taken on a **production build** (dev-server scores aren't meaningful)
before Phase 1 changes land, then compared after each phase.

---

## 5. Decisions needed before coding

1. **Direction**: approve "Steps into light" (path + warming light + paper & hand)?
2. **Fonts**: Fraunces + Source Sans 3 replaces Plus Jakarta Sans. This overturns the
   "one typeface sitewide" rule in AGENTS.md, which I'd update.
3. **Imagery**: remove the stock/AI people photos now and go illustration-led until real
   photos arrive? (The AI multitasking image should go regardless.)
4. **Homepage content**: drop the misattributed Fitzgerald quote; fold the welcome letter
   into the new "Meet Ms. Isha" section; remove the footer's duplicate CTA. The handwritten
   note would be a **draft** in Ms. Isha's voice, marked for her to rewrite or approve.
5. **Testimonial context line**: add an optional `context` field to `Testimonial` (Prisma
   change plus admin form), or put it in the existing `role` field?
6. **"Assessments" audience**: there's no dedicated page. Link to
   `/counselling/career-assessment`, or to the assessment section of `/services/children-teens`?
7. **Screenshots in git**: `design-audit/before` is 143 MB of PNGs. Gitignore the PNGs
   (keep this file), or commit compressed JPEGs?
