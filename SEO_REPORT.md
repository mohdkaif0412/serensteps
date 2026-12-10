# Serene Steps — SEO & GEO work: final report

10 December 2026. Covers Phases 1–6 of the SEO/GEO brief. The starting audit
is in `SEO_AUDIT.md`. The off-site steps are in detail in
`LOCAL_SEO_CHECKLIST.md`. The posting plan is in `CONTENT_CALENDAR.md`.

None of this is deployed yet. All changes are uncommitted on `main`: 43
modified files and 15 new ones.

## 1. Verification (Phase 6)

| Check | Result |
|---|---|
| `npx tsc --noEmit` | Pass |
| `npx next lint` | Pass, no warnings |
| `npm run build` | Pass. All 7 guides, the hub and their share images build as static pages. Building without a database works, via the existing fallback. |
| JSON-LD against the schema.org vocabulary (22 pages) | 0 problems |
| Google LocalBusiness required fields | Pass. Missing recommended fields: `geo`, `openingHoursSpecification`, `priceRange` (placeholders). |
| Content without JavaScript | Every guide, answer, FAQ, source list and fee block is in the HTML sent by the server |
| Headings | Exactly one H1 per page; question-style H2s on the guides |
| Canonical tags and share images | Correct on all new pages; images return 200 |

**Lighthouse, mobile, on a local production build:**

| Page | Perf | A11y | Best practice | SEO | LCP (applied throttling) |
|---|---|---|---|---|---|
| Home | 98 | 100 | 100 | 100 | 1.7 s |
| /services | 93 | 100 | 100 | 100 | — |
| /services/individuals | 98\* | 100 | 100 | 100 | 1.7 s |
| /services/children-teens | 91 | 100 | 100 | 100 | — |
| /counselling (hub) | 92 | 100 | 100 | 100 | — |
| /counselling/anxiety | 98\* | 100 | 100 | 100 | 1.6 s |
| /counselling/online-counselling | 100 | 100 | 100 | 100 | — |
| /about, /contact, /resources, /book | 92–94 | 100 | 100 | 100 | — |

\* With applied throttling.

- **Why the "Perf" column differs.** Lighthouse's default simulated throttling puts LCP at about 3.2 s on inner pages (performance 91–94). With real (applied) throttling the same pages measure 1.6–1.7 s LCP and score 98. The 26 November audit found the same gap.
- **Why it's a simulation effect.** The LCP element is the intro paragraph, which paints about 20 ms after the first paint. Lighthouse's simulator then counts the JavaScript downloads in that window. It isn't a delay users experience.
- **Before and after.** On the homepage, simulated LCP went from 3.1 s (live, Phase 1) to 2.3 s.
- **Still needed.** Real-user Core Web Vitals (CrUX) come from Search Console once the site is deployed. Our PageSpeed Insights API quota ran out during Phase 1.

## 2. What changed

### Phase 2: technical SEO
- **Hydration fix.** Fixed a production-only error on the homepage (React #418). It happened because ISR rendered the page as `/index`.
- **Titles and descriptions.** Titles are capped at 60 characters and descriptions at 155. Every page's title leads with its keyword.
- **Share images.** Each page now uses its own share image rather than the site-wide default.
- **Old blog pages.** Out-of-range blog pages now return 404.
- **No-JavaScript fallback.** Scroll animations now have a fallback for visitors without JavaScript.
- **Page speed.** Removed the logo preload, which competed with the main image. The hero image now loads at high priority.
- **robots.txt.** It now treats AI search and retrieval bots separately from AI training bots.
- **Header.** Removed the `X-Powered-By` header.

### Phase 3: structured data
- **The practice.** The practice is one MedicalBusiness entity with its real address, Zirakpur and Punjab as the area served, and contact channels (video, phone, in person).
- **Services.** Each service has its own page entity, marked as `PsychologicalTreatment`. Astrology and tarot are marked as a plain, non-clinical `Service`.
- **Ms. Isha.** She is marked as a Person with her RCI registration as a credential (CRR No. B136702, linked to the RCI site).
- **Blog posts.** Each post has a proper author and an `isPartOf` that points to the blog, so it resolves.
- **FAQs and guides.** FAQ markup appears only where the questions are visible on the page. Each topic guide is marked as a `MedicalWebPage` with its cited sources.
- **Security.** JSON-LD output is now escaped.

### Phase 4: local SEO and trust
- **One source for name, address and phone.** They're defined once, in `PRACTICE_FACTS` in `src/lib/site.ts`, and shown the same way in the footer, the contact page, the schema and llms.txt.
- **About page.** A new section on Ms. Isha: role, RCI registration with a link to verify it, and her qualifications, experience, approaches and photo once you supply them.
- **Blog posts.**
  - The byline links to her profile, and posts show "last updated" when they've been edited.
  - Each post ends with an author box and the helplines.
  - "Clinically reviewed by" stays switched off until it's true.
- **Fees and session formats.** A new block on the service pages, /services and every guide. It reads the live session types and shows the free 15-minute intro call. It says "Fee on request" until you enter fees.
- **Helplines.** Tele-MANAS (14416 / 1-800-891-4416) and 112, both verified against government sources. They appear in the footer, on posts, Resources, the guides, the booking flow and llms.txt.
- **Astrology and tarot are separated from the clinical work.**
  - /services shows counselling, then fees, then a separate section labelled "non-clinical".
  - The homepage shows three counselling cards plus a single line linking to astrology.
  - Clinical pages no longer suggest astrology as a next step.

### Phase 5: content
- **Homepage H1.** It now reads "Counselling & therapy in Zirakpur and online". "Step into your light." stays as the large line underneath it.
- **Seven topic guides** under `/counselling/…`: anxiety, depression, overthinking, stress & burnout, grief, career & psychometric assessment, and online counselling. There's also a hub page at `/counselling`.
  - Each guide runs about 1,600–1,750 words.
  - Each H2 is a question followed by a direct 40–60 word answer.
  - Each guide has comparison tables, FAQs, cited sources (WHO, NIMH, NHS, NICE, NIMHANS, peer-reviewed reviews), "when to reach out", the helplines and the fee block.
- **Couples and teen counselling.** These deliberately have no separate guide, because a second page for the same search would compete with the existing service pages. Instead, each service page gained "who it's for", "what happens in a session", "how it works", 7 FAQs and sources.
- **FAQs.** Grew from 13 to 32.
- **Blog posts.** Three posts were expanded to 1,300–1,480 words each.
- **Content calendar.** `CONTENT_CALENDAR.md` plans 24 posts for January–March 2027.
- **Internal links.**
  - Guides link to services, posts and each other.
  - Posts link to the matching guides.
  - Service pages link to their guides.
  - The footer lists every guide.
- **Sitemap and llms files.** The sitemap includes the guides. llms.txt and llms-full.txt now include the guides, fees and formats, the FAQs and the helplines.
- **Sync script.** `npm run content:sync` publishes revised posts and new FAQs to the database. The seed script won't overwrite posts, and it also resets the admin password, so it isn't suitable for this.

## 3. Every placeholder

All of these are in `PRACTICE_FACTS` in `src/lib/site.ts` unless noted. A blank
value is hidden on the site and left out of the schema, never guessed.

| Item | Where it shows | Status |
|---|---|---|
| Ms. Isha's surname | Everywhere she's named | Blank (optional) |
| Qualifications (degree, institution, year) | About, Person schema | Blank |
| RCI registration category | About, credential schema | Blank |
| Years of experience | About | Blank |
| Where she studied (`alumniOf`) | About, Person schema | Blank |
| Approaches used (e.g. CBT) | About, schema `knowsAbout` | Blank |
| Professional photo | About, author box | Blank (monogram shown) |
| Map pin: latitude and longitude | LocalBusiness `geo` | Blank |
| Google Maps link | Footer, contact page | Blank (contact page links to an address search) |
| Opening hours | LocalBusiness schema | Blank |
| Price range | LocalBusiness schema | Blank |
| Session fees | Fee block; set per session type in /admin/session-types | "Fee on request" |
| Languages offered | Schema | Blank |
| Instagram URL | Footer, contact page, `sameAs` | **Still needed: the link didn't come through in your message** |
| Facebook, LinkedIn URLs | Footer, `sameAs` | Blank |
| Google Business Profile URL | `sameAs` | Blank |
| Phone | Site-wide | +91 70067 88155. Confirm it matches Google Business Profile. |
| "Clinically reviewed by" switch | Blog posts, guides | Off (`editorial.practitionerReviewsArticles`) |
| Blog cover images | Blog | Placeholder pictures; replace them in the admin |

## 4. Off-site action list (in priority order)

1. **Deploy**, then run
   `npm run content:sync -- --posts the-first-step-into-therapy,anxiety-and-overthinking,supporting-a-teen-who-shuts-down --faqs --apply`
   against production. Run it once without `--apply` first to preview the changes.
2. **Unpublish the sample testimonials** in /admin/testimonials. They are not real client words, and they currently appear on 5 live pages.
3. **Ms. Isha reviews all new copy**, especially these statements about practice policy:
   - consent for under-18s
   - what parents are told about a teen's sessions
   - "we don't prescribe medication"
   - online sessions "anywhere in India", and contact first for people outside India
   - whether a client can bring a friend
   - "Class 9–12" for career assessment

   Once she has reviewed them, switch on "clinically reviewed by".
4. **Google Business Profile.** Set the primary category to Counselor and enter the name, address and phone exactly as on the site. Add hours, real photos and the booking link. Then send us the profile URL, map link and coordinates.
5. **Google Search Console.** Verify the domain property, submit the sitemap and request indexing for the new /counselling pages.
6. **Vercel.** Change the www → apex redirect from 307 to 308 (permanent).
7. **Bing Webmaster Tools.** Import the site from Search Console. Bing also feeds ChatGPT search and Copilot.
8. **Directory listings.** Create listings on Practo, Justdial, Sulekha, Lybrate, Apple Business Connect and Bing Places, all with the same name, address and phone.
9. **Send the placeholder facts** in section 3.
10. **Reviews.** Collect Google reviews ethically: only after care has ended, with no incentives, and never confirming in a reply that the reviewer is a client.
11. **Blog.** Start the content calendar on 5 January 2027.

## 5. Fifteen target keywords, mapped to pages

We had no access to a keyword-volume tool, so the priority below comes from
search intent and local relevance, not measured volume. Once Search Console
has 4–6 weeks of data, check these against the queries that actually show
impressions.

| # | Target keyword | Page | Intent |
|---|---|---|---|
| 1 | counsellor in Zirakpur | `/` (home) | Local, ready to book |
| 2 | psychologist in Zirakpur | `/about` | Local, checking credentials |
| 3 | counselling near me / therapist near me | Google Business Profile → `/contact` | Local map results (depends on the GBP listing) |
| 4 | online counselling India | `/counselling/online-counselling` | Ready to book |
| 5 | anxiety counselling (Zirakpur / online) | `/counselling/anxiety` | Ready to book |
| 6 | depression counselling | `/counselling/depression` | Ready to book |
| 7 | how to stop overthinking / overthinking counselling | `/counselling/overthinking` (+ blog: anxiety-and-overthinking) | Information → booking |
| 8 | stress and burnout counselling | `/counselling/stress-burnout` | Ready to book |
| 9 | grief counselling | `/counselling/grief` | Ready to book |
| 10 | career counselling and psychometric test (Zirakpur / Chandigarh) | `/counselling/career-assessment` | Ready to book |
| 11 | child counsellor / teen counselling Zirakpur | `/services/children-teens` | Ready to book |
| 12 | couples / marriage counselling Chandigarh tricity | `/services/couples-families` | Ready to book |
| 13 | individual therapy for adults | `/services/individuals` | Ready to book |
| 14 | RCI registered psychologist | `/about` | Trust / checking credentials |
| 15 | what to expect in first therapy session | blog: the-first-step-into-therapy (+ `/faq`) | Information |

**About Chandigarh, Mohali and Panchkula.** The practice is in Zirakpur, so
the site doesn't claim a presence in those cities. To rank there, set them as
service areas in Google Business Profile and publish the local posts in the
content calendar.
