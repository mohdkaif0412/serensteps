# Serene Steps: Phase 1 audit (re-run)

**Date:** 11 Dec 2026 · **Scope:** https://serenesteps.net (production) and `main` @ `6608455` · **Status:** audit only, no code changed

The 10 Dec audit is in git history at `6608455:SEO_AUDIT.md`. Since then, the SEO/GEO pass in `SEO_REPORT.md` and the redesign have been deployed. The live sitemap now has 27 URLs. This audit measures the site as it is now.

## How this was measured

| Source | What it gives |
|---|---|
| Server HTML of all 27 sitemap URLs, fetched with a Googlebot UA and parsed with no JavaScript | Words inside `<main>` (nav and footer excluded), headings, links, images, JSON-LD |
| Internal links, counted two ways | **body** = links inside `<main>`; **all** = also nav and footer. Inbound counts are from the other 26 pages. |
| Lighthouse 13.8, mobile preset (simulated throttling), one run per URL; the homepage run 4× | Lab Core Web Vitals. Field data (CrUX) is not available for a site this new; check Search Console. |
| Playwright, 1440 px and 390 px, reduced motion | Screenshots in `design-audit/2026-12-11/before/`, rendered-DOM checks, overflow, floating widget |

## 1. Per-page report

| Page | Words | H1 | H2s | Int. out (body / all) | Int. in (body / all) | Img | alt="" | Schema beyond Org+MedBiz+WebSite+Person | Perf | A11y | SEO | LCP | TBT |
|---|---|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | 682 | 1 | 5 | 11 / 24 | 26 / 26 | 10 | 3 |  | 53 | 100 | 100 | 5.1 s | 1,890 ms |
| `/about` | 528 | 1 | 5 | 9 / 21 | 19 / 26 | 5 | 0 | Breadcrumb | 92 | 100 | 100 | 3.4 s | 10 ms |
| `/services` | 617 | 1 | 5 | 7 / 21 | 4 / 26 | 5 | 3 | Service, PsychTreatment, ItemList, Breadcrumb | 99 | 100 | 100 | 1.1 s | 80 ms |
| `/services/children-teens` | 1796 | 1 | 14 | 14 / 22 | 17 / 26 | 3 | 0 | Service, PsychTreatment, FAQPage, Breadcrumb | 100 | 100 | 100 | 1.1 s | 20 ms |
| `/services/individuals` | 1656 | 1 | 14 | 17 / 24 | 19 / 26 | 3 | 0 | Service, PsychTreatment, FAQPage, Breadcrumb | 100 | 100 | 100 | 1.1 s | 20 ms |
| `/services/couples-families` | 1677 | 1 | 14 | 12 / 23 | 13 / 26 | 3 | 0 | Service, PsychTreatment, FAQPage, Breadcrumb | 100 | 100 | 100 | 1.1 s | 40 ms |
| `/counselling` | 547 | 1 | 9 | 9 / 21 | 7 / 26 | 2 | 0 | CollectionPage, Breadcrumb | 100 | 100 | 100 | 1.1 s | 20 ms |
| `/counselling/anxiety` | 1712 | 1 | 13 | 13 / 23 | 11 / 26 | 2 | 0 | MedicalWebPage, Service, PsychTreatment, FAQPage, Breadcrumb | 93 | 100 | 100 | 3.2 s | 20 ms |
| `/counselling/depression` | 1684 | 1 | 12 | 13 / 23 | 11 / 26 | 2 | 0 | MedicalWebPage, Service, PsychTreatment, FAQPage, Breadcrumb | 100 | 100 | 100 | 1.1 s | 40 ms |
| `/counselling/overthinking` | 1648 | 1 | 13 | 12 / 23 | 7 / 26 | 2 | 0 | MedicalWebPage, Service, PsychTreatment, FAQPage, Breadcrumb | 100 | 100 | 100 | 1.1 s | 20 ms |
| `/counselling/stress-burnout` | 1661 | 1 | 13 | 13 / 23 | 13 / 26 | 2 | 0 | MedicalWebPage, Service, PsychTreatment, FAQPage, Breadcrumb | 100 | 100 | 100 | 1.1 s | 10 ms |
| `/counselling/grief` | 1649 | 1 | 12 | 12 / 22 | 5 / 26 | 2 | 0 | MedicalWebPage, Service, PsychTreatment, FAQPage, Breadcrumb | 100 | 100 | 100 | 1.1 s | 10 ms |
| `/counselling/career-assessment` | 1595 | 1 | 12 | 9 / 21 | 6 / 26 | 2 | 0 | MedicalWebPage, Service, FAQPage, Breadcrumb | 100 | 100 | 100 | 1.1 s | 40 ms |
| `/counselling/online-counselling` | 1716 | 1 | 12 | 13 / 22 | 7 / 26 | 2 | 0 | MedicalWebPage, Service, PsychTreatment, FAQPage, Breadcrumb | 100 | 100 | 100 | 1.1 s | 20 ms |
| `/services/astrology-tarot` | 842 | 1 | 7 | 10 / 22 | 7 / 26 | 2 | 0 | Service, Breadcrumb | 100 | 100 | 100 | 1.1 s | 10 ms |
| `/resources` | 2391 | 1 | 8 | 17 / 21 | 11 / 26 | 2 | 0 | DefinedTermSet, Breadcrumb | 93 | 100 | 100 | 3.2 s | 10 ms |
| `/blog` | 304 | 1 | 3 | 13 / 26 | 8 / 26 | 5 | 0 | Blog, Breadcrumb | 98 | 100 | 100 | 1.9 s | 40 ms |
| `/faq` | 724 | 1 | 7 | 9 / 21 | 14 / 26 | 2 | 0 | FAQPage, Breadcrumb | 93 | 100 | 100 | 3.2 s | 30 ms |
| `/contact` | 214 | 1 | 4 | 3 / 21 | 3 / 26 | 2 | 0 | Breadcrumb | 100 | 100 | 100 | 1.1 s | 80 ms |
| `/book` | 253 | 1 | 3 | 2 / 21 | 23 / 26 | 2 | 0 | Breadcrumb | 100 | 100 | 100 | 1.1 s | 50 ms |
| `/privacy` | 420 | 1 | 7 | 1 / 21 | 2 / 26 | 2 | 0 | Breadcrumb | 100 | 100 | 100 | 1.1 s | 80 ms |
| `/terms` | 355 | 1 | 7 | 1 / 21 | 0 / 26 | 2 | 0 | Breadcrumb | 92 | 100 | 100 | 3.2 s | 80 ms |
| `/blog/psychology-astrology-tarot-self-reflection` | 759 | 1 | 10 | 10 / 25 | 6 / 6 | 4 | 0 | BlogPosting, Breadcrumb | 100 | 100 | 100 | 1.1 s | 40 ms |
| `/blog/the-first-step-into-therapy` | 544 | 1 | 7 | 11 / 25 | 13 / 13 | 4 | 0 | BlogPosting, Breadcrumb | 97 | 100 | 100 | 2.5 s | 40 ms |
| `/blog/anxiety-and-overthinking` | 518 | 1 | 7 | 11 / 25 | 8 / 8 | 4 | 0 | BlogPosting, Breadcrumb | 99 | 100 | 100 | 1.7 s | 10 ms |
| `/blog/boundaries-without-guilt` | 487 | 1 | 7 | 11 / 25 | 8 / 8 | 4 | 0 | BlogPosting, Breadcrumb | 96 | 100 | 100 | 2.7 s | 30 ms |
| `/blog/supporting-a-teen-who-shuts-down` | 462 | 1 | 7 | 10 / 25 | 5 / 5 | 4 | 0 | BlogPosting, Breadcrumb | 98 | 100 | 100 | 2.3 s | 20 ms |

- **H1.** Every page has exactly one H1. It is keyword-led on pages from the 10 Dec pass, e.g. "Counselling & therapy in Zirakpur and online" on `/`. Guide H2s are question-shaped ("What treatment works for anxiety?"). Homepage, About and Services H2s are still emotive ("We walk alongside you, step by step").
- **Accessibility, SEO and best practices** score 100 on every page.
- **No horizontal overflow** at 390 px on any page checked.
- **Inbound links.** Every page gets 26 inbound links through nav and footer. In body copy, `/terms` (0), `/privacy` (2), `/contact` (3) and `/services` (4) get almost none. Posts get 5–13.

## 2. Images and alt text

The homepage's "3 images without alt" are `alt=""`, not missing attributes. They are the three photos in the **Who we walk alongside** chapters (`service-teens.jpg`, `about-portrait.jpg`, `service-couples.jpg`). `ServiceChapters.tsx` blanks their alt on purpose (`image={{ ...audience.image, alt: "" }}`), treating them as decorative. The same three appear on `/services`. Real alt text already exists in `src/lib/images.ts` and is being thrown away.

Stock imagery is still on the homepage: the jetty/bench hero (`welcome-window.jpg`), the eyes-closed woman (`hero-conversation.jpg`), the stacked hands (`approach-hands.jpg`) and the "counsellor listening" photo (`about-portrait.jpg`). The last one is a stock counsellor, which visitors may take for Ms. Isha. All five blog covers are `picsum.photos` placeholders with auto-generated alt text ("Cover image for …"). The waterfall cover is picsum id 1039.

## 3. Blog: reading time and thin content

**The calculation is correct; the posts really are short.** `readingMinutes()` in `src/lib/utils.ts` is words ÷ 200, rounded, with a minimum of 1. The live posts come from the production database:

| Post | Live body (DB) | Live label | Body in `src/lib/content/posts.ts` |
|---|---|---|---|
| psychology-astrology-tarot-self-reflection | 428 words | 2 min | 428 |
| the-first-step-into-therapy | 211 | 1 min | **1,452** |
| anxiety-and-overthinking | 183 | 1 min | **1,484** |
| boundaries-without-guilt | 166 | 1 min | 166 |
| supporting-a-teen-who-shuts-down | 147 | 1 min | **1,322** |

Three posts were expanded in the repo during the 10 Dec pass but never pushed to the database (`npm run content:sync -- --posts … --apply` was not run against production). The other two were never expanded. The `readingMinutes` field hard-coded in `posts.ts` (6, 7, 7, 4, 7) is stale and contradicts the computed value; it should go. Small fix: round up (`Math.ceil`) so a 290-word post isn't "1 min".

The "1 min read" seen on counselling and service pages comes from the related-post cards, which show the same DB values.

Live posts also lack the trust layer the guides have: posts say "Written by Ms. Isha" with no "Reviewed by", because `editorial.practitionerReviewsArticles` is `false` and should stay false until she has actually reviewed them. Posts have no FAQ block, no sources and no outbound citations.

## 4. Structured data

All 27 pages parse without errors. No `@id` reference dangles, and no page has two FAQPage nodes. There is no Review or AggregateRating markup anywhere, which is correct. Every page carries `Organization+MedicalBusiness`, `WebSite` and `Person` (Ms. Isha, with her RCI CRR No. B136702 as `hasCredential`). Inner pages add `BreadcrumbList` and page-type nodes (see the table). One minor gap: the BlogPosting summaries on `/blog` have no `publisher`; the full nodes on post pages do.

**MedicalBusiness checklist:**

| Property | Live | Note |
|---|---|---|
| `address` | ✓ | 68 C, Platinum Homes, Dhakoli, Zirakpur, Punjab 140603, IN |
| `telephone` | ✓ | +917006788155, identical on every page and in the footer |
| `geo` | ✗ | lat/long are placeholders in `site.ts` (need the GBP pin) |
| `areaServed` | **partial** | Only Zirakpur and India. **Dhakoli, Chandigarh, Mohali and Panchkula are missing.** |
| `openingHours(Specification)` | ✗ | placeholder |
| `priceRange` | ✗ | placeholder |
| `hasMap` | ✗ | `mapUrl` placeholder; `/contact` links out to Google Maps but no map is embedded |
| `sameAs` | ✗ | GBP, Instagram, Facebook and LinkedIn are all placeholders |
| `image` | ✓ | generated OG image, not a photo of the practice |

## 5. Trust, local and GEO signals already live

Already live, so it won't be rebuilt:

- The RCI number with a link to the register.
- The 15-min intro call (on every key page).
- Fees blocks on service and guide pages.
- "Last updated" dates on guides.
- Cited sources on guides: WHO, NIMH, NHS, NICE, NIMHANS, PMC.
- The crisis box with Tele-MANAS 14416 and 112.
- `llms.txt` (7 KB) and `llms-full.txt` (109 KB).

**Missing:**

- **Tricity coverage.** "Chandigarh", "Mohali" and "Panchkula" appear **nowhere** in body copy, on any page sampled, or in the schema. Each is a primary target search.
- **Location pages.** There is no location page and no embedded map.
- **Credentials strip data.** Qualifications, years of experience, languages and modalities are placeholders, so there's nothing yet to show in a credentials strip.
- **Google Business Profile.** There is no GBP link.

## 6. Design observations (from the screenshots)

- **Two competing primary CTAs.** The hero and header use a `sunlight` pill. The closing band uses an `ember` pill ("Book a free 15-min intro call").
- **Two consecutive cream sections.** "Who we walk alongside" and "We walk alongside you" are both split text/image layouts, and the two headings nearly repeat each other.
- **Blog presentation.** The "Gentle reads" band and `/blog` show stock covers. There is no category filter.
- **Floating booking button (mobile).** It's a 60 px circle at bottom-right. At the page bottom it clears the crisis box. While scrolling it passes over the box's right edge (about 30 px of overlap with the box border, not its numbers). Low priority, but easy to solve by pausing the button while the footer is in view.
- **Homepage performance varies run to run.** Four mobile runs scored 53, 85, 100 and 100 (LCP 1.1–5.1 s, TBT 30–1,890 ms). The cold first run is the worst. Every other page is 92–100. This needs a controlled re-measure on a local production build in Phase 6 before anything is changed.

## 7. Top 10 issues by impact

1. **Invented testimonials are live on five pages** (`/`, `/services` and the three counselling service pages). The four "sample" quotes ("R., Individual client", "M. & J., Couple", "A parent, Parent of a teen") were removed from the code in `25bbda2`. The seed is additive, so they still sit in the production database, and those pages render them as if they came from real clients. On a mental-health site this is the most serious trust and compliance problem. **Fix:** delete them in `/admin/testimonials` (a production data change, owner's call), unless any are genuine and consented.
2. **Posts are thin in production.** Four of five posts are 147–211 words. Three 1,300–1,500-word rewrites already exist in the repo but were never synced. **Fix:** expand the other two, then run `content:sync` against the production database (owner's call: it overwrites admin edits to those posts).
3. **No Chandigarh, Mohali or Panchkula relevance.** There is no copy, no `areaServed` entry and no location page for them. This blocks the main local target.
4. **MedicalBusiness is missing `geo`, `openingHours`, `priceRange`, `hasMap` and `sameAs`.** It also has no GBP link. All of these are blocked on real data; the code paths already exist.
5. **Practitioner facts are placeholders.** Credentials, years, languages, modalities and surname are all blank, so the E-E-A-T layer (Person schema, credentials strip, author box) can't show them. Only the RCI number is live.
6. **Stock and placeholder imagery.** The jetty hero, meditating woman, stacked hands, the stock "counsellor" and five picsum blog covers undercut a practice whose trust rests on being real people.
7. **Content images have empty alt.** Three real photos in the "Who we walk alongside" chapters are forced to `alt=""` on `/` and `/services`.
8. **Two primary CTA styles.** Sunlight in the hero and header, ember in the closing band.
9. **No map, and a thin `/contact`.** It has 214 words and no embedded map. It's the NAP page and gets only 3 body inlinks.
10. **The homepage mobile LCP and TBT are unstable** (53–100) on cold loads.

## 8. Decisions needed before Phase 2

- **D1 Placeholder file location.** The brief says `src/config/site.ts`. The repo already keeps every real-world fact, with `PLACEHOLDER` markers, in `PRACTICE_FACTS` in `src/lib/site.ts`, imported by 50 files. Recommendation: keep it there.
- **D2 Keyword cannibalisation.** `/services/couples-families` and `/services/children-teens` already rank-target couples and child/teen counselling. Recommendation: map "couples counselling Zirakpur" and "child psychologist Zirakpur" to those existing pages, sharpening their titles, H1s and local copy, rather than creating competing new pages.
- **D3 Production data.** Removing the invented testimonials and syncing expanded posts both write to the production database. They are done in `/admin` or via `content:sync` with your database credentials. I can prepare everything, but you run it.

---

## Phases 2–6: what changed, and the results (11 Dec 2026, local production build)

**Fixes for the top issues.**

- **Testimonials.**
  - The four invented quotes are filtered out in code (`isRetiredSampleQuote`), so they disappear on the next deploy.
  - `npm run testimonials:purge -- --apply` deletes them from the database.
  - There is no Review or AggregateRating schema anywhere.
- **Thin posts.**
  - Five live posts are rewritten at 1,250–1,550 words. Each has a short answer, question-style H2s, an FAQ (FAQPage schema) and cited sources.
  - Four new drafts are ready.
  - The new bodies reach production only after `npm run content:sync -- --posts all --apply`.
- **Local reach.**
  - `/counselling-zirakpur` and `/psychologist-chandigarh-tricity` are added, with the map, NAP, FAQs and WebPage, FAQPage and BreadcrumbList schema.
  - `areaServed` now lists Zirakpur, Dhakoli, Chandigarh, Mohali and Panchkula.
- **MedicalBusiness.**
  - `hasMap` and `areaServed` are set.
  - `geo`, `openingHours`, `priceRange` and the GBP entry in `sameAs` appear automatically once their placeholders are filled (`design-audit/PLACEHOLDERS.md`).
- **Reading time.** It is now counted on text with the HTML stripped, at 210 words a minute.
- **Images.** The original photos are kept. Picsum blog covers are replaced by licensed Unsplash photos, one per cluster (`public/images/CREDITS.md`). The AI-generated individual photo is replaced. No image is missing alt text.
- **CTA colour.** There is one: `variant="cta"`.

**Checks run.**

- `tsc`, `next lint` and `next build` are all clean.
- The sitemap has 29 URLs, including both location pages. All return 200 and render on the server.
- The JSON-LD check passes on all 29 pages:
  - one H1 each;
  - no dangling `@id`;
  - no review markup.

**Lighthouse, mobile, local production build.**

| Page | Perf (simulated) | Perf (applied throttling) | A11y | BP | SEO |
| --- | --- | --- | --- | --- | --- |
| `/` | 81–100 (3 runs) | 96–97, LCP 1.8–2.0 s | 100 | 100 | 100 |
| `/counselling-zirakpur` | 100 | — | 100 | 100 | 100 |
| `/psychologist-chandigarh-tricity` | 100 | — | 100 | 100 | 100 |
| `/blog` | 96 | — | 100 | 100 | 100 |
| `/blog/anxiety-and-overthinking` | 100 | — | 100 | 100 | 100 |
| `/services`, `/services/individuals`, `/about`, `/counselling/anxiety` | 100 | — | 100 | 100 | 100 |
| `/contact` | 85 | 97, LCP 1.8 s | 100 | 100 | 100 |

**Why the simulated score swings.**

- The simulated runs that scored below 90 give the CSS-animated lede paragraph as the LCP element. Lantern sometimes models it as waiting on the JS chunks.
- The observed render delay in those same runs was 80–600 ms.
- Under applied throttling, every run of `/` and `/contact` scored 96–97.

This is the same simulated-versus-applied gap recorded on 26 Nov. CLS is 0 and
TBT is ≤ 40 ms everywhere. Confirm with field data (CrUX or Search Console Core
Web Vitals) once there's traffic.
