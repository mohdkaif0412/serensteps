# Serene Steps — agent notes

Warm, editorial marketing site + content admin for a mental-wellness practice.

**Naming:** the brand is **Serene Steps** (plural, matching the logo, the
domain `serenesteps.net` and the mailbox `steps@serenesteps.net`). Always read
the display name from `site.name` rather than hardcoding it.

## Stack

- Next.js 15 (App Router) + TypeScript (strict), React 19
- Tailwind CSS v4 (tokens defined in `src/app/globals.css` via `@theme`)
- Framer Motion (`motion/react`) — restrained, reduced-motion aware
- Prisma + PostgreSQL, Auth.js (NextAuth v5) Credentials, Tiptap, Cloudinary, Nodemailer (SMTP), Cal.com
- Server Actions for mutations; Route Handlers only for webhooks/endpoints

## Conventions

- **Never hardcode hex colors** in components. Use the theme tokens defined in
  `globals.css`: light surfaces `paper`, `cream`, `sand`, `sage-mist`, `sage`;
  deep surfaces `forest`, `forest-deep`, `forest-soft`; accents and text `mint`,
  `mint-deep`, `mint-pale`, `mint-soft`, `sage-deep`, `field`, `muted`, `hint`.
  `forest` (#174238) and `mint` (#4DBB94) are sampled from the client's logo.
  Warm surfaces `linen` and `dawn`. The one warm accent, the "light", comes in
  two forms: `sunlight` (#F2C27B, a fill or glow on **forest**, with forest text
  at 6.8:1) and `ember` (#9A4526, small accent text and underline on **light**
  surfaces, with paper text at 5.8:1). Don't put `sunlight` text on paper.
  `ink` / `brass` / `brass-deep` belong to Astrology & Tarot **only**, so
  the reflective offering never reads as a clinical one.
- **One CTA colour.** Every primary call to action is `<Button variant="cta">`:
  ember with paper text, on light and forest surfaces alike (on forest it gains a
  sunlight ring and glow). `ember` / `sun` / `accent` are kept only as aliases
  of it. Don't introduce a second filled-button colour.
- **The mint contrast rule.** `mint` is a *large-element* colour — headings,
  fills, chips, and any accent on a forest surface. On light surfaces it only
  reaches 2.1:1, so small text, thin rules, icons and focus rings use
  `mint-deep`. Body copy on forest uses `paper` or `mint-pale`, never `mint`.
  Form controls use `border-field` (3:1 against their fill) and
  `placeholder:text-hint` (4.6:1).
- **Focus rings** are owned by the global `:focus-visible` rule — don't set
  `focus-visible:outline-*` per component. Add `on-forest` to any deep-green
  band so rings inside it flip from `mint-deep` to `mint`.
- Fonts: Fraunces (variable serif, `SOFT` axis) for `font-display` headings,
  and Source Sans 3 for `font-sans` body text. Both are OFL and loaded by next/font.
  Use the type scale `text-hero` / `text-display` / `text-title` / `text-lede`
  (registered with tailwind-merge in `utils.ts`, so `cn` doesn't drop them).
  Italic Fraunces is a separate, non-preloaded family: write `font-display-italic
  italic`, never `font-display italic` (that would synthesise a fake italic).
  **Emphasis budget:** a hand-drawn underline (`HandUnderline`) appears at most
  twice per page (hero + closing CTA on home). Don't add italics or underlines
  elsewhere for decoration.
- Brand assets live in `public/brand/` (two inks of the same lockup — use the
  `Logo` component with `tone`), imagery in `public/images/`. `Photo` gives
  photography a warm, slightly desaturated grade plus a sunlight wash, and its
  `mask` gives the shape (`window`, `arch`, `pebble`, `postcard`…). Artwork the
  client already supplied on-brand passes `toned` to skip the grade. A missing
  photo is a `Placeholder` with an exact shot brief. In production it renders a
  quiet botanical panel. See `design-audit/PLACEHOLDERS.md`. No AI-generated faces.
- **Photography.** The site uses its original photos plus licensed Unsplash
  photos (blog covers per cluster in `public/images/covers/<cluster>.jpg`, the
  editorial-band room, the individual-counselling and assessments photos). Every licensed file is
  listed in `public/images/CREDITS.md`; add new ones there. Old picsum or empty
  DB covers fall back to the cluster cover (`isLegacyStockCover`). An audience
  with no photo falls back to a plain linen panel.
- Reusable primitives live in `src/components/ui`: `Button`, `Container`, `Section`,
  `Reveal` (scroll wrapper), `RevealText`/`RiseIn` (CSS entrance), `Logo`,
  `WaveEdge`, `WaveMark`, `Accordion`, plus the handcrafted layer: `HandUnderline`, `HandIcon`,
  `Stone` (numbered pebble), `Botanical`, `PathDivider` (scroll-drawn path),
  `BreathingSun`, `Placeholder`. `.paper-note` (tape-topped card) and
  `.link-underline` (pen-stroke underline) live in `globals.css`. Component
  classes that utilities must override go in `@layer components`.
- **Above the fold animates in CSS; below the fold animates in JS.** A Framer
  Motion reveal can't start until the bundle hydrates, which keeps the LCP
  heading invisible until then — so the hero and `PageHeader` use `RevealText` /
  `.rise-in` (zero JS, starts at first paint) and everything further down uses
  `Reveal`. Animate only transform and opacity. Never start an above-the-fold
  element at `opacity: 0` or behind a clipping mask: Chrome excludes those from
  LCP candidacy, which defers LCP to the end of the animation. The page's LCP
  paragraph (hero lede, `PageHeader` intro) uses `.lede-in`: opacity only, no
  delay, no lift. `Reveal` is an IntersectionObserver plus a CSS transition;
  keep `motion/react` out of anything the layout renders (header, footer, chat
  launcher) so it never lands in every page's bundle. The chat panel is loaded
  on demand by `BookingAssistant`.
- **Practice facts** live in `PRACTICE_FACTS` (`src/lib/site.ts`). An unknown
  fact is `PLACEHOLDER` (`""`), and every consumer omits a blank one. Never fill
  one with a guess: credentials, fees, hours, coordinates and reviews must come
  from the practice. The NAP line is `site.addressLine`; use it, never retype it.
  Never add Review or AggregateRating schema, and never write testimonial copy.
  `isRetiredSampleQuote` filters the old invented ones.
- **Journal posts are split.** The database owns the body (editable in
  /admin). `src/lib/content/journal/<slug>.ts` owns, by slug, the short answer,
  FAQs (FAQPage schema), sources, cluster, pillar link and reviewed date, and is
  the seed and sync source for the body. `npm run content:sync` pushes code
  bodies to the DB. It overwrites admin edits, so it's a dry run unless `--apply`.
- **Location pages** (`/counselling-zirakpur`, `/psychologist-chandigarh-tricity`)
  are driven by `src/lib/content/locations.ts` through `LocationPageView`. Keep
  their copy distinct from each other and from the service pages, to avoid
  cannibalisation.
- **Page dates.** Each page's content module carries its own `updated` (or
  `reviewed`) date, `YYYY-MM-DD`: **bump it whenever you edit that page's copy.**
  The sitemap `lastmod`, the visible "Last updated" line and schema
  `dateModified` all read it (never git or file mtimes); see
  `src/lib/content-date.ts`.
- Content copy lives in `src/lib/content/*` and is the single source for the
  pages, the JSON-LD, and the generated `llms.txt` / `llms-full.txt`. Edit copy
  there, never in a component — the plain-text documents are built from it, so
  they can't drift.
- Anything that reads the database from a public page goes through
  `withDbFallback` (`src/lib/db.ts`), so `next build` succeeds with no database.
  Pages that read content carry a short `revalidate` so a database-less build
  self-heals.
- Sections/blocks in `src/components/sections`; layout in `src/components/layout`.
- Zod schemas in `src/lib`; infer types from them (`z.infer`). Validate every form.
- Respect `prefers-reduced-motion` everywhere (see `Reveal` and `globals.css`).

## Booking

The practice runs its own calendar — there is no Cal.com/Calendly to configure.

- **Availability is wall clock; bookings are instants.** `AvailabilityRule` stores
  minutes from local midnight in one fixed practice timezone (`BOOKING_TIMEZONE`),
  because "Tuesdays 10–6" is what the practitioner means. `Booking.startsAt` is
  UTC. Convert only through `src/lib/booking/timezone.ts` — never `new Date()`
  arithmetic on a local date.
- `src/lib/booking/slots.ts` is pure and is the single definition of what's
  offerable. The public picker, the submit-time re-check and the admin's
  reschedule all call it, so a slot the browser sends back is always re-derived
  server-side before anything is written. Never trust the posted time.
- A booking arrives as `PENDING` and only becomes `CONFIRMED` when the
  practitioner confirms it in the admin — that's also where the meeting link or
  address is captured, because that action sends the confirmation email. Never
  word anything on the public side as "confirmed" before then.
- One state machine, two shells: `useBookingFlow` holds every question and every
  validation; `BookingFlow` (the /book page) and `BookingChat` (the floating
  assistant) only decide how it looks. Anything about *what* is asked goes in the
  hook or a step component, never in a shell.
- The assistant is scripted, not an LLM, and deliberately so — see the note in
  `BookingChat.tsx`. The crisis line in `src/lib/content/booking.ts` is
  load-bearing: keep it visible on the time step and in the assistant.
- `/booking/[token]` is the client's own page. The token is the only credential,
  so it stays out of the sitemap, carries `noindex`, and is disallowed in
  `robots.ts`. Emails and page copy live in `src/lib/booking/emails.ts` and
  `src/lib/content/booking.ts` respectively.

## Local dev

- `npm run dev` — start the site at http://localhost:3000
- `npx tsc --noEmit` — typecheck · `npx next lint` — lint · `npm run build` — full build
