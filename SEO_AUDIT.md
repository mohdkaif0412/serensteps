# Serene Steps: SEO & GEO Re-audit (Phase 1)

**Date:** 10 Dec 2026 · **Scope:** https://serenesteps.net (production) and `main` @ `a1edbe6` · **Status:** audit only, no code changed

The previous audit (26 Nov 2026) is in git history at `a1edbe6:SEO_AUDIT.md`. This audit re-measures everything from scratch. §7 lists what has been fixed since then.

## How this was measured

| Source | What it tells us |
| --- | --- |
| `curl` of every URL in the live sitemap (19 URLs plus a 404), with Googlebot, GPTBot, ClaudeBot, PerplexityBot and mobile-Chrome user agents | What crawlers actually receive. All user agents get identical HTML. |
| Raw server HTML parsed per page, with no JavaScript executed | What non-rendering AI crawlers see |
| Lighthouse 12.8.2, **mobile** preset, against **production** (10 pages; the homepage run 3×) | Lab performance |
| Local `next dev`, in IST and in UTC | Reproduction attempts for the homepage hydration error |

Field data (CrUX: real-user LCP, INP and CLS) could **not** be fetched: the keyless PageSpeed API quota was exhausted. Check pagespeed.web.dev or Search Console → Core Web Vitals. A site this new may not have CrUX data yet.

Production runs the current code: keyword-first titles, breadcrumbs and "Keep reading" blocks are all live.

---

## 1. "The live homepage doesn't output JSON-LD": the finding

**The JSON-LD is there.** `https://serenesteps.net/` returns one `<script type="application/ld+json">` holding an `@graph` with `Organization`+`MedicalBusiness` and `WebSite`. Every user agent tested receives it, AI bots included. It is server-rendered and sits at the very top of `<body>`, immediately after `</head>`. Every other page adds `BreadcrumbList` and its own page-type nodes.

Why it can look missing:

1. **It is in `<body>`, not `<head>`.** Searching only the `<head>` in view-source or DevTools finds nothing. Google and schema.org parse JSON-LD anywhere in the document, so this is valid.
2. **Google's Rich Results Test reports the business node as invalid.** `MedicalBusiness` is a subtype of `LocalBusiness`, and Google **requires `address`** for LocalBusiness. No address is configured (`NEXT_PUBLIC_ADDRESS_*` is unset), so the test shows the Local Business item with an error, and that can read as "no structured data". The fix is the address placeholder in Phase 3/4, or a non-LocalBusiness type if the practice is online-only (decision D2).
3. **The homepage has the fewest nodes of any page.** There is no BreadcrumbList on the homepage (correct), so it looks thin beside inner pages.

---

## 2. Per-page report (live production)

T = title length, D = description length (targets: title ≤ 60, description ≤ 155). Words = text inside `<main>`. "Int" = distinct internal link targets. Every page has a self-referencing canonical, is indexable (no `noindex`) and is in the sitemap. Every `<img>` has an `alt` attribute; the one `alt=""` per page is a decorative 16%-opacity background, which is correct.

| Page | T | D | H1 | Words | Int | og:image | JSON-LD types (beyond Org + WebSite) |
| --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 50 | 155 | Counselling & therapy: Step into your light. | 862 | 18 | **missing** | none |
| `/about` | 54 | 152 | About Serene Steps: A gentle place to heal and grow | 431 | 15 | ✓ | Breadcrumb |
| `/services` | 60 | 151 | Counselling & assessment services: Support for every step… | 548 | 15 | ✓ | Breadcrumb, ItemList, Service |
| `/services/children-teens` | 54 | 154 | Counselling & assessment for children and teens | 701 | 16 | ✓ | Breadcrumb, Service, OfferCatalog |
| `/services/individuals` | 58 | 159 | Individual counselling for adults | 656 | 18 | ✓ | Breadcrumb, Service, OfferCatalog |
| `/services/couples-families` | 56 | 156 | Couples & family counselling | 674 | 17 | ✓ | Breadcrumb, Service, OfferCatalog |
| `/services/astrology-tarot` | 55 | 155 | Astrology & tarot: Reflective guidance, not prediction | 911 | 16 | ✓ | Breadcrumb, Service, OfferCatalog |
| `/resources` | 56 | 155 | Therapy terms explained: The words for it, in plain language | 2,435 | 15 | ✓ | Breadcrumb, DefinedTermSet (25 terms) |
| `/blog` | 60 | 155 | Mental wellness journal: Gentle reads for the journey | 314 | 20 | ✓ | Breadcrumb, Blog, BlogPosting ×5 |
| `/faq` | 58 | 160 | Starting therapy FAQ: Questions, gently answered | 747 | 15 | ✓ | Breadcrumb, FAQPage (13 Q, all answers in HTML) |
| `/contact` | 53 | 155 | Contact & booking: Let's take the first step together | 200 | 15 | ✓ | Breadcrumb |
| `/book` | 55 | 160 | Book a session: Find a time that suits you | 285 | 15 | **missing** | Breadcrumb |
| `/privacy` | 29 | 155 | Legal: Privacy notice | 406 | 15 | **missing** | Breadcrumb |
| `/terms` | 27 | 151 | Legal: Terms of use | 344 | 15 | **missing** | Breadcrumb |
| `/blog/the-first-step-into-therapy` | **69** | **162** | (same as title) | 461 | 18 | ✓ picsum | Breadcrumb, BlogPosting, WebPage |
| `/blog/anxiety-and-overthinking` | **73** | 149 | (same as title) | 436 | 18 | ✓ picsum | same |
| `/blog/boundaries-without-guilt` | 51 | 135 | (same as title) | 405 | 18 | ✓ picsum | same |
| `/blog/supporting-a-teen-who-shuts-down` | 56 | 123 | (same as title) | 379 | 18 | ✓ picsum | same |
| `/blog/psychology-astrology-tarot-self-reflection` | **89** | **167** | (same as title) | 678 | 18 | ✓ picsum | same |
| 404 (`/this-does-not-exist`) | 29 | 274 (default) | **none in server HTML** | 0 | 0 | n/a | none |

**Headings.** There is exactly one H1 on every page. H2s are mostly emotive rather than descriptive or question-shaped. Examples: "Any of this sound familiar?", "Small steps, real change", "Hello, and welcome. You are in the right place." The footer adds "Explore" and "Get in touch" as H2s on every page; that is harmless.

**Outbound links.** The only external link on any page is WhatsApp. There are **zero** citations to WHO, NIMHANS, APA or research anywhere.

**Blog.** There are **5** published posts, not 3. All were dated May–July 2026 and last modified 9 Aug. All covers are `picsum.photos` placeholders, and the alt text is auto-generated (`Cover image for "<title>"`).

---

## 3. Crawlability & AI access

| Check | Result |
| --- | --- |
| robots.txt | ✓ **None of GPTBot, OAI-SearchBot, PerplexityBot, ClaudeBot, Google-Extended or Bingbot is blocked.** Four are named and allowed explicitly; OAI-SearchBot and Bingbot fall under `User-Agent: *` → `Allow: /`. `/admin`, `/api/` and `/booking/` are disallowed, which is correct. Minor issues: a non-standard `Host:` line, and retrieval bots (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Perplexity-User) are not named. |
| sitemap.xml | ✓ 19 URLs: 14 static and service pages plus 5 posts, with image entries. Static `lastmod` is pinned to the build (26 Nov); posts use the real `updatedAt`. |
| llms.txt / llms-full.txt | ✓ Both are served (7 KB and 32 KB) and generated from the content modules. Gaps: no people, place, fees, FAQs or helplines; the phone number has no `+91`; and they describe the practice as **"non-clinical"** (see D1). |
| RSS / manifest | ✓ `/blog/feed.xml` and `/manifest.webmanifest` return 200. |
| 404 handling | ✓ Real 404 status for unknown pages, services and posts, plus `noindex`. ✗ The 404 page's visible content exists only in the React payload: its server HTML is an unresolved Suspense placeholder with no `<main>` or H1. It emits **two** conflicting `robots` metas and the 274-character default description. |
| Soft 404 | ✗ `/blog?page=99` returns **200** with an empty list. |
| Redirects | ✓ `http://` → 308. ✗ `https://www.` → apex is a **307 (temporary)**, and `http://www.` takes two hops. This is a Vercel domain setting. |
| Headers | `x-powered-by: Next.js` is exposed (cosmetic). |

### The "Loading Serene Steps" splash

It **does not hide content from crawlers**. The page renders fully in the DOM underneath, and the curtain is a fixed overlay.

- It leaves by itself through CSS at about 1.65 s, with no JS needed. JS clears it sooner, and it shows once per session.
- It is an inline SVG with a short caption, so it can't become the LCP element. Lighthouse measured LCP on the real hero image.
- The one residual cost: the first words a text-only AI crawler reads are "Serene Steps Loading Serene Steps", followed by the nav twice (desktop and mobile menus) before the H1. Hiding the curtain from extraction is a small change.

### Content invisible without JavaScript

44 elements on the homepage are server-rendered at `opacity:0` or `0.001`. These come from `Reveal` and the face-wake motif. The **text is in the HTML**, so crawlers that read the DOM are fine. But no-JS visitors, and any preview renderer that doesn't run JS, see blank sections. There is no `<noscript>` fallback.

---

## 4. Core Web Vitals (Lighthouse mobile, production)

| Page | Perf | A11y | BP | SEO | FCP | LCP | TBT | CLS | Weight | LCP element |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` (3 runs) | 91–96 | 100 | **96** | 100* | 1.2 s | 2.7–3.1 s | 150 ms | 0 | 501 KB | hero photo |
| `/about` | 96 | 100 | 100 | 100 | 1.1 s | 2.6 s | 20 ms | 0 | 460 KB | intro text |
| `/services` | 96 | 100 | 100 | 100 | 1.1 s | 2.8 s | 10 ms | 0 | 581 KB | intro text |
| `/services/individuals` | 93 | 100 | 100 | 100 | 1.1 s | 3.1 s | 20 ms | 0 | 509 KB | intro text |
| `/resources` | 95 | 100 | 100 | 100 | 1.1 s | 2.8 s | 20 ms | 0 | 420 KB | intro text |
| `/faq` | 93 | 100 | 100 | 100 | 1.1 s | 2.7 s | 20 ms | 0 | 429 KB | intro text |
| `/blog` | **87** | 100 | 100 | 100 | 0.9 s | **3.9 s** | 40 ms | 0 | 822 KB | picsum cover |
| `/blog/the-first-step-into-therapy` | 96 | 100 | 100 | 100 | 1.0 s | 2.7 s | 10 ms | 0 | 595 KB | picsum cover |
| `/contact` | 98 | 100 | 100 | 100 | 1.0 s | 2.4 s | 20 ms | 0 | 440 KB | intro text |
| `/book` | 99 | 100 | 100 | 100 | 0.9 s | 2.1 s | 0 ms | 0 | 425 KB | intro text |

\* The first homepage run scored SEO 92 because Lighthouse couldn't download robots.txt (transient). The two re-runs scored 100.

**Reading the numbers:**
- **CLS** is 0 everywhere, and TBT is low, so **INP** risk is low. INP itself needs field data.
- **LCP** is 2.1–3.1 s on simulated slow 4G. The target is < 2.5 s. The 26 Nov audit found applied throttling gives 1.6–1.8 s on the same pages, so the simulated figure is pessimistic.
- Real fixes remain:
  - **The homepage hydration error** (below).
  - **The LCP image lacks `fetchpriority=high`** on the home hero and the blog covers.
  - **`/blog` LCP is a third-party picsum image** proxied through `/_next/image`; Lighthouse estimates ~324 KB of savings.
  - The header logo is fetched at `w=1920` for a 104×40 slot (24 KB wasted).
  - ~28 KB of unused JS and 11 KB of legacy polyfills.
- **`/services` is fixed.** It was 76 / 7.3 s / 7.35 MB on 26 Nov; it is now 96 / 2.8 s / 581 KB.

**Homepage hydration error.** React error #418 ("server rendered HTML didn't match the client") fires on **every** homepage load in production (3 of 3 runs) and on no other page.

- **Effect:** React throws away the server HTML for the mismatched subtree and re-renders it on the client. That costs LCP and TBT, and it costs Best Practices 96.
- **Ruled out:**
  - It does **not** reproduce in local dev, in either IST or UTC, so it isn't timezone.
  - The production HTML has no invalid nesting.
- **Likely cause:** production-only data or production-mode rendering.
- **Next step (Phase 2):** a local production build with production-like data.

---

## 5. Structured data: what Google will and won't do with it

| Type | Where | Status |
| --- | --- | --- |
| Organization | all pages | ✓ Valid. Eligible for logo/knowledge-panel signals. `sameAs` is empty (no social profiles configured). |
| MedicalBusiness (LocalBusiness) | all pages | ✗ **Invalid for Google:** `address` is required and missing. `openingHours`, `geo` and `priceRange` are missing too. `areaServed` is the string "Online and in person", which isn't a place. `availableLanguage` claims English, Hindi and Urdu, which is hard-coded and unverified. |
| MedicalTherapy + Service | service pages | Valid schema.org. `MedicalTherapy` asserts clinical treatment (see D1). There is no `offers.price`, duration or provider `Person`. |
| Astrology & tarot in the business node | all pages | ✗ Mixed into the clinical entity: `makesOffer` includes it, and `knowsAbout` lists "Astrology and tarot as reflective tools". Your brief asks for these to be separated. |
| BlogPosting | posts | Valid and eligible for Article enhancements. But `author` is the **Organization** (no Person), the `image` is picsum, and there's no `reviewedBy`. That's weak for YMYL. |
| FAQPage | `/faq` | Valid; all 13 answers are visible. **Google shows FAQ rich results only for authoritative government and health sites**, so expect none. The value is for AI answer engines. |
| BreadcrumbList | inner pages | ✓ Valid and eligible for breadcrumb display. It matches the visible breadcrumbs. |
| WebSite | all pages | ✓ Valid (site name). |
| DefinedTermSet | `/resources` | Valid schema.org; no Google rich result. Useful for GEO. |
| Person | none | Code exists and is gated on `NEXT_PUBLIC_PRACTITIONER_NAME`, which is unset. |

---

## 6. E-E-A-T & content gaps (YMYL)

- **No named practitioner anywhere:** no name, qualifications, RCI or registration number, years of experience or photo. The About page has no bio, and posts have no byline or "reviewed by". **This is the single biggest ranking limiter for a mental-health site.**
- **No location signal:**
  - All `NEXT_PUBLIC_ADDRESS_*`, `SERVICE_AREA` and `OPENING_HOURS` are unset.
  - No page mentions a city, a region or "India".
  - The phone number is shown without `+91`.
- **No fees or session formats on any service page.** Lengths exist in `session-types.ts`; prices are blank.
- **No named modality** (CBT, etc.). The copy says "evidence-based" without naming a method.
- **Crisis notice is generic.** It says "local emergency number or a crisis helpline" and names **no Indian helpline**; Tele-MANAS 14416 appears nowhere.
- **Content depth vs your targets:**

  | Content | Now | Target |
  | --- | --- | --- |
  | Service pages | 650–700 words | 800–1,200 |
  | Blog posts | 380–680 words | 1,200+ |
  | FAQ | 13 questions | 20+ |
  | High-intent landing pages | none | anxiety, depression, overthinking, stress & burnout, grief, couples counselling, teen counselling, career/psychometric assessment, online counselling |
  | Psychometric/career assessment | no page of its own (a tab inside Children & Teens) | — |

- **Astrology & tarot** has its own page and a clear disclaimer (good). It is, however, presented as one of "two ways in" on `/services`, and one of the 5 posts is about it.

---

## 7. Fixed since 26 Nov (verified live)

Fixed and verified:

- Sample testimonials removed (C1).
- FAQ answers server-rendered: 13 of 13 (H1).
- Per-page canonical, og:title and og:url on every page (H2, H3).
- Keyword-first titles and descriptive H1s (M1).
- Descriptions within 155 characters on all static pages (M2).
- Breadcrumb UI and related content (M5).
- Sitemap `lastmod` pinned to the build (M7).
- No empty FAQPage (M8).
- Boot curtain self-clears in CSS (H7).
- `/services` weight cut by 92% (H6).
- `alternateName: "Serene Step"` kept for the rename (C2).

Still open from 26 Nov:

- www 307 (M3)
- robots retrieval bots (M4)
- `/blog` soft 404 (M10)
- No helpline named (M13)
- picsum covers (H9)
- Practitioner, location, MedicalBusiness type (H4, H5, H8)
- Reveal no-JS opacity (M9)

---

## 8. Prioritised issues

### Critical

| # | Issue | Phase |
| --- | --- | --- |
| C1 | **No named, credentialed practitioner**: no bio, byline, reviewer or Person schema. This is the core YMYL trust signal for Google and AI engines. | 3–4 (needs your data) |
| C2 | **Business schema is invalid for Google** (MedicalBusiness without `address`) and contradicts llms.txt ("non-clinical"). It also mixes astrology into the clinical entity. | 3 (needs D1, D2) |
| C3 | **Homepage hydration error (#418)** in production: React discards the server-rendered DOM for part of the page on every load. | 2 |

### High

| # | Issue | Phase |
| --- | --- | --- |
| H1 | No location or service-area signal anywhere (titles, copy, footer NAP, schema, llms.txt); phone shown without `+91` | 2/4 |
| H2 | Homepage, `/book`, `/privacy` and `/terms` have **no `og:image` or `twitter:image`**. Cause: `pageMetadata` returns an `openGraph` object, which replaces the root's file-based image under Next's shallow merge, and only routes with their own `opengraph-image.tsx` get one back. | 2 |
| H3 | Blog covers are third-party picsum placeholders: in `og:image`, in BlogPosting `image`, as the `/blog` LCP (3.9 s), and with generic alt text | 2 (needs real images) |
| H4 | No Indian crisis helpline named (Tele-MANAS 14416) | 4 |
| H5 | Thin content against target: service pages < 800 words, posts < 1,200, 13 FAQs, no topic landing pages, no outbound citations | 5 |
| H6 | No fees or session-format information on service pages | 4 (needs prices) |

### Medium

| # | Issue | Phase |
| --- | --- | --- |
| M1 | `<meta name="keywords">` on every page (ignored by Google; you asked for it removed) | 2 |
| M2 | Blog post titles 69–89 characters; descriptions 123–167 characters | 2 |
| M3 | `https://www` → apex is a 307; should be a 308 (Vercel → Domains) | 2 (your action) |
| M4 | `/blog?page=99` returns 200 (soft 404); `/blog` is dynamic, with no ISR | 2 |
| M5 | 404 page content is client-only; two conflicting robots metas; default description | 2 |
| M6 | 44 `Reveal` elements at opacity 0 with no `<noscript>` fallback | 2 |
| M7 | LCP image lacks `fetchpriority=high`; logo over-fetched at 1920w; ~40 KB of unused or legacy JS | 2 |
| M8 | H2s are emotive, not descriptive or question-shaped (GEO) | 2/5 |
| M9 | robots.txt doesn't name retrieval bots (OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Perplexity-User) or separate them from training bots | 2 |
| M10 | Boot-curtain caption and duplicated nav are the first text a non-JS crawler reads | 2 |
| M11 | `availableLanguage` (English, Hindi, Urdu) is hard-coded and unverified | 3 |
| M12 | Astrology & tarot is presented as "one of two ways in" on `/services` | 4 |

**Low:** `x-powered-by` header; the `Host:` line in robots.txt; stale Cal.com and Calendly env notes in the `site.ts` header and the README.

---

## 9. Decisions needed before Phase 2–3

| # | Decision |
| --- | --- |
| **D1** | **Clinical or non-clinical?** Is the practitioner an RCI-registered clinical or rehabilitation psychologist, or a counsellor or counselling psychologist without RCI registration? This decides `MedicalBusiness`/`MedicalTherapy` vs `ProfessionalService`, the wording of "psychological testing", and what the llms.txt framing says. |
| **D2** | **Location model:** in-person address (which city?) plus online across India, or online-only? |
| **D3** | **Placeholders:** placeholders will be added to the existing central config, `src/lib/site.ts`. It already exists, is env-overridable, and omits any fact that is unset. Unset placeholders are left out of public output, not shown as "[TBD]". |

### Brief vs codebase

- **Booking:** there is **no Cal.com**. Booking is the practice's own `/book` flow, so Cal.com steps don't apply.
- **Blog:** there are **5** posts, not 3.
- **Splash screen:** already capped in CSS; only the small crawler-text fix (M10) remains.
