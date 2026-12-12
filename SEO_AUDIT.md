> **Baseline, 12 Dec 2026, before the fixes.** This is the Phase 1 audit as written, before Phases 2–6 changed anything. For what changed since, and the numbers after, see `SEO_REPORT.md`.

# Serene Steps — Phase 1 SEO + GEO audit

**Date:** 12 Dec 2026 · **Scope:** all 29 sitemap URLs · **Mode:** report only, no code changed

**Method.** I built `main` (b8c09a0) in production mode and crawled the server HTML of every sitemap URL with JavaScript off, so every finding is what a non-rendering crawler sees. I then crawled the live site the same way and compared the two. Host, redirect and header checks ran against https://serenesteps.net. Lighthouse 12 ran in mobile mode against the live site, twice per page.

---

## Top findings, by impact

1. **Production is serving older content than the repo.** The live /faq has 800 words; the build has 2,206. Each of the five live posts has about 1,000 words and statement H2s; the repo versions have about 2,350 words and question H2s. Titles differ on all five. The code side is deployed, but the database bodies were never synced (`npm run content:sync -- --posts all --faqs --apply`). This is the single biggest quick win, and only you can run it, because it overwrites any edits made in /admin.
2. **Zirakpur is nearly absent from titles and H1s.** It appears in the title and H1 of one page only (`/counselling-zirakpur`). "Tricity" appears in 9 titles and 10 H1s. Few people search "tricity"; they search "Zirakpur", "Chandigarh", "Mohali" and "Panchkula". The child and couples pages are mapped to "child psychologist Zirakpur" and "couples counselling Zirakpur", but neither phrase is in their title or H1.
3. **The plan's homepage target collides with `/counselling-zirakpur`.** Phase 2 gives the homepage "Counsellor & Psychologist in Zirakpur". The existing `KEYWORD_MAP.md` assigns that phrase to `/counselling-zirakpur`, whose title is "Counselling & Psychologist in Zirakpur". Only one of the two can own it. **This decision is needed before Phase 2** (see §7).
4. **Text is clipped in snippets.** The homepage `<title>` renders as "…tricity — Serene…" because a safety-net clipper (`src/lib/seo.ts`) cuts over-long titles. Eleven meta descriptions are also cut with "…" because the source copy runs past 155 characters.
5. **The location pages have almost no links from body copy.** The footer links them on every page, but only 2 pages link to each one from content. No service, topic or blog page links to either. The homepage doesn't link to `/psychologist-chandigarh-tricity` at all.
6. **The practitioner is named only as "Ms. Isha".** The surname is `PLACEHOLDER`. "Ms. Isha" appears as an H2 on about 20 pages and as the Person `name` in schema. This is the E-E-A-T gap the brief identifies.
7. **The local-pack signals are mostly blank.** Geo coordinates, opening hours, price range, the map pin URL, directions, parking, the GBP URL and every directory `sameAs` are placeholders, so the schema and pages omit them. Nothing in Phases 2–4 can fill these without you (§8).
8. **Two invalid URLs:** the five post `<image:loc>` entries in the sitemap, and the `BlogPosting.image` values, are relative paths (`/images/covers/…`), not absolute URLs.
9. **Sitemap `lastmod` isn't per page.** 15 static URLs share the last commit's timestamp, so `/privacy` "changes" whenever anything is committed. Post `lastmod` (9 Aug, the DB `updatedAt`) disagrees with the page's `dateModified` (11 Dec, from code). `changefreq` and `priority` are still emitted.
10. **www → apex is a 307 (temporary) redirect**, and http://www takes two hops. Apart from HSTS, which Vercel sets by default, no security headers are set.
11. **Mobile performance passes but is borderline:** 76–97 across runs, with CLS 0 everywhere. LCP is 2.5–4.6 s. On text-LCP pages, almost all of it is render delay after a slow TTFB; the request is served from Mumbai's edge but the function runs in `iad1`, Washington. The chat assistant and Framer Motion ship on every page; there is no `next/dynamic` anywhere.

**Already in good shape (keep, don't rebuild):** every page is fully server-rendered, including FAQ answers. Canonicals are self-referencing and absolute on all 29 URLs. Breadcrumbs are visible, with BreadcrumbList, on all 28 inner pages. No image lacks `alt`. The 404 page returns a real 404 with `noindex`. Trailing slashes 308 to the slashless URL. robots.txt explicitly allows every AI search and training bot the brief lists; Bingbot and Googlebot fall under `*`. There is one sitewide `@graph` with stable `@id`s. There is no Review or AggregateRating schema. llms.txt and llms-full.txt are generated from the content modules, so they can't drift. Topic and service pages already use question H2s, FAQs and sources. Session durations are already 15/50/75/90 min, as the brief specifies. Lighthouse Accessibility, Best Practices and SEO score 100 on every page tested.

---

## 1. Page inventory

"Links in" counts the distinct pages that link here: "body" means from inside `<main>`, excluding nav, header and footer; "any" includes them. "Links out" counts distinct internal pages linked from the body. Words are counted inside `<main>` only. The primary keyword is the one each page targets **today**, read from its title and H1. Figures come from the local build (= repo); the live /faq and posts differ, per finding 1.

| URL | Title (chars) | Meta description (chars) | H1 | Primary keyword (as targeted today) | Links in (body / any) | Links out (body) | Words (main) | Img no alt | Schema types (page-specific) | Canonical | Indexable |
|---|---|---|---|---|---|---|---|---|---|---|---|
| `/` | Counselling & Therapy in the Chandigarh tricity — Serene… (57) | 150 | Counselling & therapy in the tricity and online | counselling & therapy, Chandigarh tricity | 0 / 28 | 13 | 1105 | 0 | (sitewide graph only) | self ✓ | yes |
| `/about` | About Ms. Isha, Psychologist Counsellor — Serene Steps (54) | 147 | About Serene Steps: A gentle place to heal and grow | Ms. Isha, psychologist counsellor | 21 / 28 | 8 | 621 | 0 | BreadcrumbList | self ✓ | yes |
| `/services` | Counselling & Assessment Services in the Tricity (48) | 152 ✂ clipped | Counselling & assessment services: Support for every step, whichever way you begin | counselling & assessment services (tricity) | 0 / 28 | 6 | 661 | 0 | Service, PsychologicalTreatment, ItemList, BreadcrumbList | self ✓ | yes |
| `/services/children-teens` | Child Psychologist in the Tricity & Online — Serene Steps (57) | 152 ✂ clipped | Child psychologist & teen counselling in the tricity and online | child psychologist (tricity) | 18 / 28 | 12 | 2017 | 0 | Service, PsychologicalTreatment, FAQPage, BreadcrumbList | self ✓ | yes |
| `/services/individuals` | Individual Counselling for Anxiety & Stress — Serene Steps (58) | 153 ✂ clipped | Individual counselling for adults | individual counselling (anxiety & stress) | 20 / 28 | 15 | 1859 | 0 | Service, PsychologicalTreatment, FAQPage, BreadcrumbList | self ✓ | yes |
| `/services/couples-families` | Couples Counselling in the Tricity & Online — Serene Steps (58) | 153 ✂ clipped | Couples & family counselling in the tricity and online | couples counselling (tricity) | 14 / 28 | 9 | 1858 | 0 | Service, PsychologicalTreatment, FAQPage, BreadcrumbList | self ✓ | yes |
| `/counselling-zirakpur` | Counselling & Psychologist in Zirakpur — Serene Steps (53) | 150 | Zirakpur: Counselling and a psychologist in Zirakpur | counselling / psychologist in Zirakpur | 2 / 28 | 5 | 1330 | 0 | WebPage, FAQPage, BreadcrumbList | self ✓ | yes |
| `/psychologist-chandigarh-tricity` | Psychologist in Chandigarh, Mohali, Panchkula — Serene Steps (60) | 151 ✂ clipped | Chandigarh tricity: A psychologist for Chandigarh, Mohali and Panchkula | psychologist Chandigarh, Mohali, Panchkula | 2 / 28 | 5 | 1412 | 0 | WebPage, FAQPage, BreadcrumbList | self ✓ | yes |
| `/counselling` | Counselling for Anxiety, Stress & More — Serene Steps (53) | 152 | What we help with: Counselling guides, in plain language | counselling for anxiety, stress & more (hub) | 0 / 28 | 8 | 610 | 0 | CollectionPage, BreadcrumbList | self ✓ | yes |
| `/counselling/anxiety` | Anxiety Counselling in the Tricity & Online — Serene Steps (58) | 147 ✂ clipped | Counselling guide: Anxiety counselling in the tricity and online | anxiety counselling | 12 / 28 | 11 | 1979 | 0 | MedicalWebPage, Service, PsychologicalTreatment, FAQPage, BreadcrumbList | self ✓ | yes |
| `/counselling/depression` | Depression Counselling in the Tricity & Online (46) | 153 ✂ clipped | Counselling guide: Depression counselling in the tricity and online | depression counselling | 11 / 28 | 11 | 1950 | 0 | MedicalWebPage, Service, PsychologicalTreatment, FAQPage, BreadcrumbList | self ✓ | yes |
| `/counselling/overthinking` | Overthinking Counselling in the Tricity & Online (48) | 152 | Counselling guide: Counselling for overthinking in the tricity and online | overthinking counselling | 7 / 28 | 10 | 1918 | 0 | MedicalWebPage, Service, PsychologicalTreatment, FAQPage, BreadcrumbList | self ✓ | yes |
| `/counselling/stress-burnout` | Stress & Burnout Counselling in the Tricity — Serene Steps (58) | 147 | Counselling guide: Counselling for stress and burnout in the tricity and online | stress & burnout counselling | 13 / 28 | 11 | 1932 | 0 | MedicalWebPage, Service, PsychologicalTreatment, FAQPage, BreadcrumbList | self ✓ | yes |
| `/counselling/grief` | Grief Counselling in the Tricity & Online — Serene Steps (56) | 152 ✂ clipped | Counselling guide: Grief counselling in the tricity and online | grief counselling | 5 / 28 | 10 | 1903 | 0 | MedicalWebPage, Service, PsychologicalTreatment, FAQPage, BreadcrumbList | self ✓ | yes |
| `/counselling/career-assessment` | Career Counselling & Psychometric Assessment — Serene Steps (59) | 154 ✂ clipped | Counselling guide: Career counselling & psychometric assessment in the tricity and online | career counselling & psychometric assessment | 6 / 28 | 7 | 1834 | 0 | MedicalWebPage, Service, FAQPage, BreadcrumbList | self ✓ | yes |
| `/counselling/online-counselling` | Online Counselling Across India — Serene Steps (46) | 155 | Counselling guide: Online counselling across India | online counselling India | 9 / 28 | 11 | 1986 | 0 | MedicalWebPage, Service, PsychologicalTreatment, FAQPage, BreadcrumbList | self ✓ | yes |
| `/services/astrology-tarot` | Astrology & Tarot as Reflective Guidance — Serene Steps (55) | 155 | Astrology & tarot: Reflective guidance, not prediction | astrology & tarot (reflective) | 7 / 28 | 8 | 966 | 0 | Service, BreadcrumbList | self ✓ | yes |
| `/resources` | Therapy Terms Explained in Plain Language — Serene Steps (56) | 155 | Therapy terms explained: The words for it, in plain language | therapy terms explained | 12 / 28 | 16 | 2633 | 0 | DefinedTermSet, BreadcrumbList | self ✓ | yes |
| `/blog` | Mental Wellness Articles on Anxiety & Therapy — Serene Steps (60) | 155 | Mental wellness journal: Gentle reads for the journey | mental wellness articles | 8 / 28 | 12 | 383 | 0 | Blog, BreadcrumbList | self ✓ | yes |
| `/faq` | Starting Therapy: Common Questions Answered — Serene Steps (58) | 151 ✂ clipped | Starting therapy FAQ: Questions, gently answered | starting therapy FAQ | 16 / 28 | 8 | 2206 | 0 | FAQPage, BreadcrumbList | self ✓ | yes |
| `/contact` | Contact Us by Email, Phone or WhatsApp — Serene Steps (53) | 114 | Contact & booking: Let’s take the first step together | contact | 3 / 28 | 3 | 299 | 0 | BreadcrumbList | self ✓ | yes |
| `/book` | Book a Counselling or Assessment Session — Serene Steps (55) | 154 ✂ clipped | Book a session: Find a time that suits you | book a counselling session | 25 / 28 | 1 | 294 | 0 | BreadcrumbList | self ✓ | yes |
| `/privacy` | Privacy Notice — Serene Steps (29) | 155 | Legal: Privacy notice | — | 2 / 28 | 0 | 433 | 0 | BreadcrumbList | self ✓ | yes |
| `/terms` | Terms of Use — Serene Steps (27) | 151 | Legal: Terms of use | — | 0 / 28 | 0 | 369 | 0 | BreadcrumbList | self ✓ | yes |
| `/blog/psychology-astrology-tarot-self-reflection` | Astrology, Tarot & Psychology: An Honest Look — Serene Steps (60) | 150 | Psychology, Astrology & Tarot: Can they work together for self-reflection? | astrology, tarot & psychology | 7 / 7 | 9 | 2113 | 0 | BlogPosting, FAQPage, BreadcrumbList | self ✓ | yes |
| `/blog/the-first-step-into-therapy` | Starting Therapy: Your First Session — Serene Steps (51) | 143 | The first step into therapy — and why it's the hardest | starting therapy / first session | 13 / 13 | 12 | 2354 | 0 | BlogPosting, FAQPage, BreadcrumbList | self ✓ | yes |
| `/blog/anxiety-and-overthinking` | Overthinking and Anxiety: Gentle Ways Back — Serene Steps (57) | 151 | When your mind won't stop: gentle ways back to the present | overthinking and anxiety | 9 / 9 | 10 | 2381 | 0 | BlogPosting, FAQPage, BreadcrumbList | self ✓ | yes |
| `/blog/boundaries-without-guilt` | Setting Boundaries Without Guilt in India — Serene Steps (56) | 149 | Setting boundaries without the guilt | setting boundaries without guilt | 7 / 7 | 10 | 2342 | 0 | BlogPosting, FAQPage, BreadcrumbList | self ✓ | yes |
| `/blog/supporting-a-teen-who-shuts-down` | Teenager Shutting Down? How Parents Can Help — Serene Steps (59) | 147 | Supporting a teenager who's shutting down | teenager shutting down | 3 / 3 | 11 | 2329 | 0 | BlogPosting, FAQPage, BreadcrumbList | self ✓ | yes |

Sitewide on every page: one `@graph` with Organization+MedicalBusiness (`/#organization`), WebSite (`/#website`), Person (`/about#practitioner`).

<details><summary>H2s per page</summary>

### H2s per page (content H2s only; sitewide footer/crisis/practitioner-card H2s removed)

- `/` — Who we walk alongside · Time and space that belong to you. · We walk alongside you, step by step · What your first session is like · Gentle reads
- `/about` — Ms. Isha, Psychologist Counsellor · We walk alongside you, step by step · What shapes every session · See how this looks in a session
- `/services` — Who is the support for? · Astrology & tarot, as optional reflective tools
- `/services/children-teens` — Any of this sound familiar? · Three kinds of work, one young person · Who is child and teen counselling for? · What happens in a child or teen counselling session? · How does counselling for children and teens work? · Five steps, at your pace · Frequently asked questions · Sources · Guides to specific concerns · Want to know more first? · Looking for something else?
- `/services/individuals` — What we work on together · You don’t need a reason good enough · Who is individual counselling for? · What happens in an individual counselling session? · How does individual counselling work? · Five steps, at your pace · Frequently asked questions · Sources · Guides to specific concerns · Want to know more first? · Looking for something else?
- `/services/couples-families` — The patterns underneath the argument · The relationship is the client · Who is couples and family counselling for? · What happens in a couples or family session? · How does couples and family counselling work? · Five steps, at your pace · Frequently asked questions · Sources · Guides to specific concerns · Want to know more first? · Looking for something else?
- `/counselling-zirakpur` — Visit or meet online · Where is the counselling room in Zirakpur? · What can I get counselling for in Zirakpur? · What is a first in-person session like? · Can I have sessions online instead of in person? · How do I book a session in Zirakpur? · Frequently asked questions · Sources · Related pages
- `/psychologist-chandigarh-tricity` — Visit or meet online · Is Serene Steps in Chandigarh? · Should I choose in-person or online sessions from the tricity? · How do I check that a psychologist is qualified in India? · What support is there for students, professionals and families in the tricity? · What if I need urgent or psychiatric help in the tricity? · Frequently asked questions · Sources · Related pages
- `/counselling` — Anxiety counselling in the tricity and online · Depression counselling in the tricity and online · Counselling for overthinking in the tricity and online · Counselling for stress and burnout in the tricity and online · Grief counselling in the tricity and online · Career counselling & psychometric assessment in the tricity and online · Online counselling across India
- `/counselling/anxiety` — What is anxiety? · What does anxiety feel like? · How do I know if it's everyday worry or an anxiety disorder? · What treatment works for anxiety? · How does counselling at Serene Steps help with anxiety? · When should I see a doctor or psychiatrist? · When is it time to reach out? · Frequently asked questions · Sources · Related support and reading
- `/counselling/depression` — What is depression? · Is it depression or just sadness? · How is depression treated? · How does counselling at Serene Steps help with depression? · What if I'm having thoughts of suicide or self-harm? · When is it time to reach out? · Frequently asked questions · Sources · Related support and reading
- `/counselling/overthinking` — What is overthinking? · What are the signs of overthinking? · Why do I overthink so much? · Is overthinking the same as anxiety? · How can I stop overthinking? · How does counselling at Serene Steps help with overthinking? · When is it time to reach out? · Frequently asked questions · Sources · Related support and reading
- `/counselling/stress-burnout` — What is stress? · What is burnout? · What's the difference between stress and burnout? · Could it be depression, anxiety or a physical problem? · How does counselling at Serene Steps help with stress and burnout? · What can I do about stress right now? · When is it time to reach out? · Frequently asked questions · Sources · Related support and reading
- `/counselling/grief` — What is grief? · How long does grief last? · When does grief become something more? · How does grief counselling at Serene Steps help? · How can I support someone who is grieving? · When is it time to reach out? · Frequently asked questions · Sources · Related support and reading
- `/counselling/career-assessment` — What is a psychometric career assessment? · What do aptitude, interest and personality tests tell you? · What happens during a career assessment with us? · Who is career counselling for? · What can a career test not tell you? · When is it time to reach out? · Frequently asked questions · Sources · Related support and reading
- `/counselling/online-counselling` — What is online counselling? · Is online counselling as effective as in-person? · Online, phone or in person: which should I choose? · When is online counselling not the right fit? · How does online counselling at Serene Steps work? · When is it time to reach out? · Frequently asked questions · Sources · Related support and reading
- `/services/astrology-tarot` — Please read this first · Three ways to read the map · A mirror, not a forecast · Before you book a reading · Want to know more first? · Looking for counselling instead?
- `/resources` — Starting therapy · Anxiety & overwhelm · Relationships & boundaries · Children, teens & school · Reflective guidance (astrology & tarot) · Read further
- `/blog` — Latest articles · Prefer to talk it through?
- `/faq` — Getting started · Sessions & approach · Booking & payment · Astrology & tarot · Privacy & confidentiality · About the practice · Still have a question? · Read more about how we help
- `/contact` — Type your thoughts here · Or reach us directly · What to expect · Ready to book a session?
- `/book` — What kind of support? · What happens next · Would rather just talk?
- `/privacy` — What we collect · How we use your information · How messages reach us · Your booking link · How long we keep it · Your rights · Contact us
- `/terms` — This website is not a crisis service · Astrology and tarot · Enquiries and bookings · Cancellations · Our content · Changes to these terms · Contact us
- `/blog/psychology-astrology-tarot-self-reflection` — The short answer · What does psychology offer that astrology and tarot can't? · Is there scientific evidence that astrology or tarot works? · Why can a reading feel so personally accurate? · How are astrology and tarot offered at Serene Steps? · What does a reflective prompt actually look like? · When is astrology or tarot not the right choice? · Where to go from here · Frequently asked questions · Sources · Where to go from here · Keep reading
- `/blog/the-first-step-into-therapy` — The short answer · What is therapy, really? · Do I need to be in crisis to start therapy? · Why does the first step feel so hard? · What happens in the first counselling session? · How do I know if a counsellor is the right fit? · Should I choose online, phone or in-person sessions? · How can I prepare for my first session? · Where to go from here · Frequently asked questions · Sources · Where to go from here · Keep reading
- `/blog/anxiety-and-overthinking` — The short answer · What is overthinking? · Why does overthinking feel like it's helping? · Is overthinking a sign of an anxiety disorder? · How do I notice the loop without fighting it? · How can I come back to my body when worry takes over? · What can I do with a worry I can't solve right now? · How can counselling help with anxiety and overthinking? · When should I get help for overthinking? · Where to go from here · Frequently asked questions · Sources · Where to go from here · Keep reading
- `/blog/boundaries-without-guilt` — The short answer · What is a healthy boundary? · Why does saying no make me feel so guilty? · How do I set boundaries in a joint family or with in-laws? · How do I say no to relatives without starting a fight? · How do I set boundaries at work when there's a strict hierarchy? · What if they get upset when I set a boundary? · Can counselling help me set boundaries? · Where to go from here · Frequently asked questions · Sources · Where to go from here · Keep reading
- `/blog/supporting-a-teen-who-shuts-down` — The short answer · Why do teenagers shut down? · Is it normal teenage behaviour or something more? · How do I get my teenager to talk to me? · What should I avoid when my teen goes quiet? · How do I suggest counselling to my teenager? · How do I look after myself while supporting my teen? · Where to go from here · Frequently asked questions · Sources · Where to go from here · Keep reading

</details>

**Per-page notes the table doesn't show**

- **H1 eyebrows.** `PageHeader` folds its eyebrow into the H1, so search engines read "Zirakpur: Counselling and a psychologist in Zirakpur", "Counselling guide: Anxiety counselling in the tricity and online", "Legal: Privacy notice" and so on. On the Zirakpur page this repeats the keyword awkwardly. On the topic pages, every H1 starts with the same two words.
- **Title/H1 mismatch on `/about`.** The title is about Ms. Isha; the H1 is "About Serene Steps: A gentle place to heal and grow".
- **Repeated sitewide H2s** sit in each page's outline: the footer's "Get in touch / Explore / Services / Counselling for", the crisis band, and the "Ms. Isha" card. "If you need help right now" appears twice on 16 pages, and posts repeat "Where to go from here". This is minor outline noise, cheap to fix (footer headings → `<p>` or `<h2 class>` → `<h3>`).
- **No `og:image`** on `/counselling-zirakpur` or `/psychologist-chandigarh-tricity`: link shares show no card.
- **Thin utility pages:** `/contact` 299 words, `/book` 294, `/blog` 383. That's fine for their intent, and none of them is a ranking target.
- **Outbound sources** are already reputable: WHO, NIMHANS (NMHS), Tele-MANAS, NIMH, NHS, NICE, APA, NCERT, PMC/DOI papers and the RCI site. The Indian Psychiatric Society isn't cited anywhere yet.

---

## 2. Keyword → page map and cannibalisation

### Today

| Keyword (brief) | Page that should win | What it says today | Status |
|---|---|---|---|
| counsellor / psychologist / counselling in Zirakpur | `/counselling-zirakpur` per `KEYWORD_MAP.md`; the brief now wants `/` | `/` targets "the Chandigarh tricity"; `/counselling-zirakpur` = "Counselling & Psychologist in Zirakpur" | ⚠ Owner undecided (§7, decision 1) |
| child psychologist Zirakpur | `/services/children-teens` | "Child Psychologist in the Tricity & Online" | ✗ Zirakpur missing from title and H1 |
| couples counselling Zirakpur | `/services/couples-families` | "Couples Counselling in the Tricity & Online" | ✗ Zirakpur missing from title and H1 |
| psychologist Chandigarh / Mohali / Panchkula | `/psychologist-chandigarh-tricity` | "Psychologist in Chandigarh, Mohali, Panchkula" | ✓ but only 2 body links in |
| online counselling India | `/counselling/online-counselling` | "Online Counselling Across India" | ✓ |
| anxiety / depression / overthinking / burnout / grief / career counselling | `/counselling/<topic>` | "… in the Tricity & Online" | ✓ topic, ✗ location word |

### Cannibalisation flags

| Severity | Pages competing | Shared term | Fix (Phase 2) |
|---|---|---|---|
| **High** | `/` (as the brief proposes) ↔ `/counselling-zirakpur` | counsellor / psychologist in Zirakpur | Give the head term to one page; see §7 |
| **High** | `/`, `/services`, 3 service pages, 6 topic pages ↔ `/psychologist-chandigarh-tricity` | "tricity" in 9 titles and 10 H1s | Service and topic pages say "Zirakpur & online"; only the tricity page names the tricity cities |
| Medium | `/services/individuals` ↔ `/counselling/anxiety`, `/counselling/stress-burnout` | anxiety, stress | Retitle individuals to "Individual Counselling for Adults" |
| Medium | `/counselling/overthinking` ↔ `/blog/anxiety-and-overthinking` (↔ draft `how-to-stop-overthinking-at-night`) | "what is overthinking", "is overthinking anxiety" (identical H2s) | Topic page owns "how to stop overthinking". The post narrows to grounding techniques; the draft keeps "at night" |
| Medium | `/faq` ↔ `/blog/the-first-step-into-therapy` | both titles start "Starting Therapy:" | FAQ → "Counselling FAQ: Fees, Privacy & Booking" |
| Low | `/counselling` hub ↔ topic pages | hub title "Counselling for Anxiety, Stress & More" | Hub title → "What We Help With: Counselling Guides" |
| Low | `/counselling/career-assessment` ↔ career section of `/services/children-teens` | career test | Children-teens links to the topic page with the anchor "career assessment"; no career H2 there |

### Risks in the planned new content (Phases 5–6)

| Planned piece | Already exists | Overlaps with | Recommendation |
|---|---|---|---|
| How to choose a counsellor in Zirakpur/tricity | **draft** `choosing-a-counsellor-zirakpur-tricity` (scheduled 8 Jan) | tricity page H2 "How do I check that a psychologist is qualified in India?" | Finish the draft; the tricity page links to it |
| Counsellor vs psychologist vs psychiatrist in India | no | `/resources` definitions; the anxiety topic's "When should I see a doctor or psychiatrist?" | New guide owns the comparison; the others link to it |
| Exam stress in students (Tricity) | **draft** `exam-stress-board-exams` (29 Jan) | — | Finish it; add the tricity angle |
| Signs your teenager needs counselling | **draft** `when-to-see-a-child-counsellor` (27 Jan) | `/blog/supporting-a-teen-who-shuts-down`, `/services/children-teens` | Extend the draft to cover teens rather than adding a seventh child/teen page |
| Couples counselling: what actually happens | related draft `relationship-conflict-arguing-well` | `/services/couples-families` H2 "What happens in a couples or family session?" | **Direct clash.** Deepen the service page instead, or angle the post on "is couples counselling worth it / when to go" |
| Workplace burnout in IT/corporate | **draft** `signs-of-burnout-at-work` (5 Jan) | `/counselling/stress-burnout` | Finish the draft with the IT/corporate angle; it links up to the topic page |
| Counselling cost in India | **draft** `counselling-cost-india` (22 Jan) | — | Finish it. Without the practice's own fees it can only describe the factors that drive cost |
| Online vs in-person therapy | no | `/counselling/online-counselling` ("Online, phone or in person: which should I choose?"), first-step post, tricity page | **Direct clash.** Strengthen the topic page section rather than add a post |

---

## 3. Technical checks

| Check | Result |
|---|---|
| robots.txt | ✓ Valid. Disallows `/admin`, `/api/`, `/booking/`. Explicitly allows OAI-SearchBot, ChatGPT-User, Claude-SearchBot, Claude-User, PerplexityBot, Perplexity-User, GPTBot, ClaudeBot, Google-Extended and Applebot-Extended; Googlebot and Bingbot via `*`. Sitemap declared. |
| sitemap.xml | 29 URLs, all 200, all match their canonical. ✗ `changefreq`/`priority` present. ✗ 15 static URLs share the last-commit timestamp. ✗ Service pages use the commit date even though their copy has its own reviewed date. ✗ Post `lastmod` = DB `updatedAt` (prod: 9 Aug) ≠ page `dateModified` (11 Dec). ✗ Post `<image:loc>` values are relative. Image entries exist only for 3 service pages and the posts. |
| llms.txt | ✓ 200, `text/plain`, generated from content, with sections for About, Services, Practice facts, Locations, Guides, Journal, Key pages and Contact. ✗ The lead paragraph says "Chandigarh tricity", not Zirakpur; uses "Ms. Isha" with no surname; puts no booking call-to-action or free-intro line up front; carries brand philosophy before facts. |
| llms-full.txt | ✓ 200, 134 KB, generated from the same modules, so it stays in sync for code-owned pages. ✗ It can't contain post bodies that never reached the production DB (finding 1). |
| 404 | ✓ Real 404 status, `noindex`, own title, for unknown top-level, blog, topic and service slugs. |
| Redirects | No legacy redirects configured, and none needed today: every sitemap URL resolves directly. |
| Trailing slash | ✓ `/about/` → 308 → `/about`. Canonicals carry no trailing slash. |
| www / non-www | ✗ `https://www` → **307** → apex (temporary; should be 308/301). `http://www` → 308 → `https://www` → 307 → apex (2 hops). This is set in Vercel → Domains, not in code. |
| HTTPS | ✓ http → https 308. HSTS `max-age=63072000` (Vercel default; no `includeSubDomains`, not preloaded). |
| Security headers | ✗ None beyond HSTS: no `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`/`frame-ancestors` or CSP. |
| Server rendering | ✓ Every page's content, FAQ answers (6/6 checked in HTML) and JSON-LD are in the initial HTML. Nothing depends on client JS to appear. |
| Canonicals | ✓ Self-referencing and absolute on all 29 URLs. |
| Hosting | Edge `bom1` (Mumbai), function `iad1` (Washington). ISR misses and dynamic routes pay a round trip to the US. Setting the function region to `bom1` should cut TTFB for Indian users. |

## 4. Structured data (as is)

- **One sitewide `@graph`** containing `Organization+MedicalBusiness` (`/#organization`), `WebSite` (`/#website`) and `Person` (`/about#practitioner`). Page-specific blocks are `Service+PsychologicalTreatment` (`#service`), `MedicalWebPage`, `FAQPage`, `BlogPosting` (`#article`), `CollectionPage`, `DefinedTermSet` and `BreadcrumbList`, and they reference the sitewide nodes by `@id`. ✓
- **Business:** name, url, logo, telephone, email, address, `areaServed` (Zirakpur, Dhakoli, Chandigarh, Mohali, Panchkula, India), `contactPoint`, `ReserveAction`, founder/employee → Person. ✗ No `geo`, `openingHoursSpecification` or `priceRange` (placeholders). ✗ `hasMap` is a Maps *search* URL, not the pin. ✗ `image` is the generated OG card, not a photo. ✗ `sameAs` is Instagram only.
- **Person:** `name: "Isha"` with no family name. ✓ `hasCredential` for the RCI registration (`identifier: "CRR No. B136702"`, `recognizedBy` RCI) and the three qualifications; `knowsAbout`, `knowsLanguage`, `alumniOf`, `worksFor`. ✗ The credential carries no `url` to the RCI verification page. ✗ `sameAs` is empty.
- **BlogPosting:** author → Person `@id`, publisher → org, `datePublished`, `dateModified`, `citation`, `abstract`. ✗ `image` is relative. No `reviewedBy`, which is deliberate: `practitionerReviewsArticles` is `false` until she has actually reviewed them (see §7, decision 3).
- ✓ No Review or AggregateRating anywhere.
- **Notes for Phase 4:** schema.org has **no `Psychologist` type**, so `MedicalBusiness` (a LocalBusiness subtype) is the correct choice and should stay. Google has shown **FAQ rich results only for well-known government and health sites since 2023**, so FAQPage here is worth keeping for AI engines but won't produce SERP accordions. I'll validate with the Rich Results Test and the schema.org validator in Phase 4. Today's eligible types are BreadcrumbList, Article (BlogPosting) and LocalBusiness (via MedicalBusiness). Organization contributes to the knowledge panel.

## 5. Core Web Vitals (Lighthouse 12, mobile, live site)

| Page | Perf (2 runs) | LCP | FCP | TBT | CLS | LCP element | Where LCP time goes |
|---|---|---|---|---|---|---|---|
| `/` | 76 / 93 | 4.6 / 3.3 s | 2.1 / 1.2 s | 240 / 20 ms | 0 | hero lede `<p class="rise-in">` (text) | TTFB 0.7–0.9 s + **render delay 2.6–3.7 s** |
| `/services/couples-families` | 85 / 89 | 3.9 / 3.4 s | 1.4 / 1.6 s | 20 / 0 ms | 0 | intro `<p class="rise-in">` (text) | TTFB 1.1 s + render delay 2.3–2.8 s |
| `/blog/the-first-step-into-therapy` | 87 (2nd run timed out) | 3.9 s | 1.2 s | 50 ms | 0 | cover image (21 KB, preloaded, `fetchpriority=high`) | TTFB 0.7 s + load 2.6 s (bandwidth shared with 27 JS files, 272 KB) |
| `/counselling-zirakpur` | 93 / 97 | 2.7 / 2.5 s | 1.5 / 1.3 s | 20 / 10 ms | 0 | intro `<p class="rise-in">` (text) | TTFB 0.7–1.2 s + render delay 1.6–1.8 s |

Accessibility, Best Practices and SEO: **100** on every run. INP can't be measured in the lab; TBT, its lab proxy, is low (0–50 ms, with one 240 ms outlier). The site is probably too new for CrUX field data, so Search Console's CWV report is the place to watch. Runs vary a lot (76 vs 93 on the homepage), so treat single numbers with caution.

**Likely fixes (Phase 3), largest first:**
1. **Render delay on text LCP.** The LCP paragraph is a `RiseIn` with a stagger delay, below a per-word `RevealText` headline. The paint is on time, but Chrome's LCP candidate lands late. Phase 3 will start with a performance trace to confirm the cause, then drop the delay and transform on the LCP paragraph only. The headline keeps its animation.
2. **Load `BookingChat` with `next/dynamic` after idle**, and keep Framer Motion out of the shared header chunk. Together these are a large share of the 272 KB of JS on every page.
3. **Set the Vercel function region to `bom1`.**
4. `uses-responsive-images` (77 KB on `/`): four images are served at `w=750` into smaller slots, so their `sizes` attributes need correcting.
5. `legacy-javascript` (11 KB): add a `browserslist` for modern browsers.
6. Fonts: Fraunces and Source Sans are already preloaded by next/font with `display: swap`, and the italic is correctly *not* preloaded. Nothing to do. There is no splash or loader, so there's no loader layout shift; CLS is 0 everywhere.

---

## 6. Brief items that are already done

These need no rework, only verification, in the later phases: breadcrumbs on all inner pages · alt text · AI crawler access · no-JS rendering · llms-full.txt sync · question H2s, FAQs and sources on service and topic pages · session durations (15/50/75/90) · one connected `@graph` · no self-serving reviews · per-post publish/updated dates and sitemap feed (dates need the fixes in §3) · 9 drafted posts and guides (§2).

## 7. Decisions needed before Phase 2

1. **Who owns "counsellor/psychologist in Zirakpur"?** *Recommended:* the **homepage**, as the brief says. It has the most authority, and the GBP "website" link should point there. Then `/counselling-zirakpur` becomes the in-person **visit** page: "Counselling Centre in Dhakoli, Zirakpur", with directions, parking, hours, map and "near me" intent. Same URL, so no redirect. The alternative is to keep `KEYWORD_MAP.md` as it is and give the homepage a brand-led title.
2. **Ms. Isha's full name**, as on the RCI register, and the RCI **category** for CRR B136702 (e.g. "Clinical Psychologist", "Rehabilitation Psychologist", "Counsellor"). The category decides whether "psychologist" and "child psychologist" can appear in titles as they do now. "Clinical psychologist" can't be used unless the register says so.
3. **Has she reviewed each article?** "Reviewed by [name]" and `reviewedBy` will go live only once she has. A false review claim on health content is worse than none. Until then, posts keep "Written by".
4. **Placeholder file.** The brief says `src/config/site.ts`, but the project already keeps every fact in `PRACTICE_FACTS` in `src/lib/site.ts`, and blank values are automatically omitted from the pages, the schema and llms.txt. I recommend keeping that one file.
5. **Directions from landmarks** (Dhakoli, VIP Road, the Zirakpur flyover, Chandigarh airport road). I won't write routes I can't verify. Please send two or three lines as you would give them to a cab driver, and I'll use them verbatim.

## 8. Your action list (not code)

- **Sync the production DB:** `npm run content:sync -- --posts all --faqs` (dry run first), then the same with `--apply`, against the production `DATABASE_URL`. Check /admin first for edits you want to keep.
- **Vercel → Domains:** make `www.serenesteps.net` a **permanent (308)** redirect to the apex.
- **Practice facts still blank in `src/lib/site.ts`:** surname · RCI category · professional memberships · GBP pin latitude/longitude · GBP map share URL · landmarks · parking · access (floor/steps) · opening hours · price range / per-session fees (currently "Fee on request") · GBP profile URL · GBP review link · Facebook · LinkedIn · Practo / Lybrate / Justdial profile URLs (none have fields yet) · intro video and captions. Also confirm that +91 70067 88155 matches the GBP listing exactly.
