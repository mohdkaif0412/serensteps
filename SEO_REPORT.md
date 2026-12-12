# Serene Steps: SEO and AI-search work, final report

*12 December 2026. Covers Phases 1–7.*

This is the summary of everything done to help Serene Steps show up in Google
and in AI answer engines (ChatGPT, Perplexity, Google's AI Overviews, Copilot).
It also covers what's left for you to do.

- **The starting point** is in `SEO_AUDIT.md`, the Phase 1 audit, written
  before any changes.
- **Which page targets which search** is in `KEYWORD_MAP.md`.
- **Your off-site to-do list** (Google Business Profile, reviews, directories,
  a 90-day plan) is in `LOCAL_SEO_CHECKLIST.md`.
- **The blog plan** is in `CONTENT_CALENDAR.md`.

> **Nothing here is live yet.** All the changes are in the code, but they
> haven't been committed or deployed. The live site will look like the "live
> today" columns below until you follow the deploy checklist in section 4.
> Several improvements also need the database steps in section 3.

A note on promises: nobody can guarantee a ranking. What this work does is
remove the things that were holding the site back, and make it very clear to
Google and to AI tools who you are, where you are, what you help with and why
you can be trusted. Those are the things that improve the odds.

---

## 1. What changed, and why it matters

Numbers come from crawling all 29 pages the way a search engine does, without
running JavaScript. "Before" is the Phase 1 build (12 Dec, the code as it
was). "After" is the build checked in Phase 7. "Live today" is
serenesteps.net right now, which still runs the old code and the old database
text.

### At a glance

| Measure | Before | After | Live today |
|---|---|---|---|
| Pages in the sitemap, all loading, all indexable | 29 | 29 | 29 |
| Titles cut off with "…" | 1 | **0** | 2 |
| Meta descriptions cut off with "…" | 11 | **0** | 13 |
| H1 headings with a label glued on ("Legal: Privacy notice") | 21 | **0**\* | 21 |
| Pages linking to `/counselling-zirakpur` from their main text | 2 | **13** | 2 |
| Pages linking to `/psychologist-chandigarh-tricity` from their main text | 2 | **14** | 2 |
| Links from the homepage's main text to inner pages | 13 | **21** | 13 |
| Location pages with a share image | 0 of 2 | **2 of 2** | 0 of 2 |
| Words of main content, all 29 pages | 44,077 | **47,143** | 36,494 |
| FAQ questions on /faq | 13 live (32 in code) | **32** | 13 |
| Structured-data errors | not checked | **0** | — |
| Security headers beyond HTTPS | 0 | **5** | 0 |
| JavaScript loaded on every page | 267–271 KB in 26–28 files | **251–260 KB in 20–23 files** | 271–274 KB |

\* One H1 still contains a colon: it's a post title ("Psychology, Astrology & Tarot: Can they work
together…"), where the colon is part of the title.

### Phase 1: the audit

We checked all 29 pages, the live site, the structured data, the speed and the
plan, and wrote down what to fix (`SEO_AUDIT.md`). The biggest findings:

- The live posts and FAQ were older, shorter versions than the ones in the code.
- "Zirakpur" and "tricity" were used inconsistently.
- Titles and descriptions were cut off in Google's results.
- The location pages had almost no links pointing to them.

### Phase 2: technical and on-page fixes

- **Titles and descriptions.**
  - Every title is now 60 characters or fewer, and every description is
    143–155 characters, so Google shows them whole instead of cutting them
    off.
  - Four pages were renamed so they stop competing with each other:
    - `/services/individuals` → "Individual Counselling for Adults"
    - `/faq` → "Counselling FAQ: Fees, Privacy & Booking"
    - the guides hub → "What We Help With: Counselling Guides"
    - the anxiety-and-overthinking post → "Grounding Techniques for Anxiety"

  *Why it matters:* the title is the strongest on-page signal, and a title that
  isn't cut off gets more clicks.
- **Headings.**
  - Each page has exactly one H1. The small label above it (for example
    "Counselling guide") is no longer read as part of the heading.
  - Service and guide H1s now say "in the Chandigarh tricity and online".
  - `/about` now has the H1 "About Ms. Isha and Serene Steps", matching its
    title.

  *Why it matters:* the H1 tells Google and AI tools what the page is about, in
  one line.
- **Your location rule, applied everywhere.** Visible copy says "the
  Chandigarh tricity" plus online across India. "Zirakpur" and "Dhakoli" now
  appear only in the address, on `/counselling-zirakpur`, and in links to it.
  - `/counselling-zirakpur` owns the Zirakpur searches.
  - `/psychologist-chandigarh-tricity` owns Chandigarh, Mohali and Panchkula.
  - The homepage owns the brand and the tricity.

  *Why it matters:* one clear owner per search stops your own pages from
  splitting Google's attention.
- **Internal links.**
  - The two location pages went from 2 to 13–14 pages linking to them from
    their main text.
  - The homepage gained a plain "find your way" index of every guide, service
    and location page.

  *Why it matters:* links tell Google which pages are important and how they
  relate.
- **Share images.** Both location pages now have their own image for when
  they're shared on WhatsApp, LinkedIn and elsewhere.
- **The sitemap.**
  - Each page now reports its own real "last changed" date, instead of every
    page changing whenever any code changed.
  - Image addresses are complete web addresses, which the format requires.
  - The fields Google ignores were removed.

  *Why it matters:* accurate dates make Google trust the sitemap and recrawl
  pages that actually changed.
- **Security headers.** Five standard protections are now sent with every
  page: against content-type tricks, against other sites framing yours,
  limits on browser features, a referrer policy, and HTTPS enforcement.
  `www.serenesteps.net` now also redirects permanently (308) to
  `serenesteps.net`. You've already set the same thing in Vercel, and it's
  live.
- **A safety net for drafts.** A link to a post that isn't published yet is
  hidden automatically, and appears by itself on the day the post goes live.
  No reader lands on a "page not found".

### Phase 3: speed

- **The main text appears immediately.** The first paragraph on each page used
  to fade in after a short delay. That delay counted against the "largest
  paint" score (LCP), Google's measure of how quickly the main content
  appears. It now appears at once, and the headline keeps its gentle
  animation.
- **The booking assistant loads only when needed.** The chat window used to
  load on every page. Now it loads after the page has settled, or when someone
  opens it. That's 5–6 fewer script files on every page.
- **Modern browsers only get modern code.** Code built for very old browsers
  is no longer sent. Phase 1 measured this at about 11 KB.

*Why it matters:* speed is part of Google's page-experience signals, and a
faster first view keeps visitors on a phone from leaving.

| Lighthouse (mobile, median of 3 runs) | Home | Service page | Blog post | `/counselling-zirakpur` |
|---|---|---|---|---|
| **After, on our test build** (Perf / A11y / Best practices / SEO) | 81 / 100 / 100 / 100 | 87 / 100 / 100 / 100 | 86 / 100 / 100 / 100 | 89 / 100 / 100 / 100 |
| After: LCP · TBT · CLS | 5.1 s · 0 ms · 0 | 4.0 s · 2 ms · 0 | 4.1 s · 3 ms · 0 | 3.7 s · 1 ms · 0 |
| Before, same test build method: Perf · LCP | 79 · 5.6 s | 83 · 4.7 s | 85 · 4.3 s | 84 · 4.4 s |
| **Live site today, old code** (1 run): Perf / A11y / BP / SEO | 89 / 100 / 100 / 100 | 89 / 100 / 100 / 100 | 89 / 100 / 100 / 100 | 94 / 100 / 100 / 100 |
| Live today: LCP · TBT · CLS | 3.7 s · 30 ms · 0 | 3.6 s · 15 ms · 0 | 3.6 s · 22 ms · 0 | 3.0 s · 7 ms · 0 |
| Phase 1, live (2 runs): Perf | 76 / 93 | 85 / 89 | 87 | 93 / 97 |

The service page is `/services/couples-families`. The blog post is
`/blog/the-first-step-into-therapy`.

**How to read these numbers.**

- **A test build on a laptop overstates LCP.** Lighthouse's standard mode
  *simulates* a slow phone instead of really slowing the page down. On a
  laptop test server that simulation gets the timing badly wrong, which is why
  the test-build column looks slower than the live site even though the code
  is faster.
- **Measured with real slowdown, the picture is different.** We re-ran the
  same build with real (not simulated) slowdown, 3 runs per page. Performance
  scored **98 on all four pages**, with LCP between **1.8 and 2.1 s**, which
  is inside Google's "good" limit of 2.5 s.
- **What counts is the live site after deploy.** Check it with PageSpeed
  Insights (see section 4). After about 28 days of visits, check the Core Web
  Vitals report in Search Console, which uses real visitors' phones.
- **Unchanged and still perfect:** Accessibility, Best Practices and SEO score
  100 everywhere, and layout shift (CLS) is 0.

### Phase 4: structured data, trust and local signals

Structured data is the hidden description of the practice that Google and AI
tools read. It now forms one connected picture:

- **The practice** is a single `MedicalBusiness` with your exact name,
  address and phone, the areas you serve, how to book and how to reach you.
- **Ms. Isha** is a `Person` with:
  - her qualifications;
  - her RCI registration (CRR No. B136702), linked to the public RCI register
    search so anyone can verify it;
  - the approaches she uses and her languages.

  `/about` is now marked as her profile page.
- **The seven counselling guides and the five posts** are now marked as
  reviewed by Ms. Isha, because she has reviewed them. Readers see "Reviewed
  by Ms. Isha" with a date.
- **Only real photos** are offered as the practice's image. Stock photos never
  are.
- **"At a glance" boxes.** Each service page, guide, post, location page and
  the About page has a box listing the practical facts: who it's for, where, the format,
  session length, fees and how to book. AI tools quote this kind of plain
  fact block readily.
- **No review or star-rating markup anywhere.** Google ignores self-published
  ratings, and on a therapy site they would also mislead.

*Why it matters:*

- **E-E-A-T** (experience, expertise, authoritativeness and trust) carries
  extra weight for health topics. A named, verifiable, registered
  practitioner who reviews the content is exactly what Google looks for.
- AI answer engines prefer sources whose facts are clear and consistent.

**Checked:** 29 pages, **0 errors**. The 126 warnings are all "recommended
field missing", and every one is a placeholder waiting for you:

| Warning | Pages | Goes away when you fill in |
|---|---|---|
| Person: no `sameAs` (links to her other profiles) | 29 (+10 on blog pages) | `practitionerLinks.linkedin` / `practitionerLinks.practo` |
| Business: no `geo` (map coordinates) | 29 | `address.latitude` / `address.longitude` |
| Business: no opening hours | 29 | `openingHours` |
| Business: no `priceRange` | 29 | `priceRange` |

### Phase 5: content

- **The five published posts** were rewritten to about 1,250–1,570 words each.
  Each has:
  - question-style headings, each answered directly in its first sentence;
  - a short answer at the top;
  - an FAQ;
  - cited sources (WHO, NIMHANS, NIMH, NHS and others).

  On the live site they're still the old versions of about 1,000 words. They
  update when you run the database step in section 3.
- **The FAQ** grew from 13 to 32 questions in six groups, covering:
  - fees
  - the free intro call
  - confidentiality and its limits
  - what parents are told about a teen's sessions
  - prescriptions
  - RCI registration

  The live site still shows 13 (section 3).
- **The service pages, guides and location pages** each gained 130–280 words
  of practical, question-led content.
- **Ms. Isha's details** now appear on the About page: qualifications, 8+ years
  of experience, Panjab University, the approaches she uses, and her languages
  (Hindi and English).

*Why it matters:* AI answer engines lift short, direct answers that sit
under a question heading and come with a source. That's now the shape of every
guide and post. Longer, more useful pages also give Google more reasons to
rank them.

### Phase 6: the content plan

- **`CONTENT_CALENDAR.md`** plans 24 posts for January–March 2027, two a week.
  Each post links up to a guide or service page.
- **11 posts are already written as drafts**, from 5 January to 9 February.
  Two are new this round:
  - "Counsellor, psychologist or psychiatrist: who should I see in India?"
  - "Is couples counselling worth it?"
- Ideas that would have competed with existing pages were dropped or merged
  (see `KEYWORD_MAP.md`).
- None of the drafts is live. Each needs Ms. Isha's review first (section 3).

### Design polish

A visual polish pass, covering layout, the booking assistant panel and the
loading screen, came after Phase 5. Re-checking after it found every SEO and
accessibility result unchanged.

### Phase 7: final checks

| Check | Result |
|---|---|
| Typecheck, lint and production build | **Pass**: no errors, no warnings |
| 29 sitemap pages | **Pass**: all load (200), one H1 each, canonical points to itself, all indexable |
| Titles ≤ 60 characters, none cut off | **Pass**: 27–60 characters |
| Descriptions 143–155 characters, none cut off | **Pass** |
| Images without alt text | **Pass**: none |
| Breadcrumbs on all 28 inner pages (visible and in the schema) | **Pass** |
| Structured data | **Pass**: 0 errors; 126 warnings, all placeholders (above) |
| Sitemap | **Pass**: no changefreq or priority, every image address complete, page dates match what each page shows (7 checked) |
| robots.txt | **Pass**: AI search and AI training bots allowed; admin, API and personal booking pages blocked |
| llms.txt and llms-full.txt | **Pass**: both load; only published posts listed; "Last updated" shows the newest content date (**fixed in Phase 7**: it showed the last code-commit date, 2026-12-11, instead of the content date, 2026-12-12) |
| Location wording | **Pass in the code.** The only leftovers are in **database text** (three FAQ answers and two posts in the development database), which section 3 fixes. |
| Security headers, redirects, 404 page | **Pass**: 5 headers on every page; `/about/` → `/about` (308); www → apex (308); unknown pages return 404 and aren't indexed |

---

## 2. What we still need from you

Every fact the site states about the practice lives in one place:
`PRACTICE_FACTS` in `src/lib/site.ts`. A blank value (`PLACEHOLDER`) is simply
left off the site and out of the structured data. **Nothing is ever guessed.**

Send these to your developer as you get them. Each one switches on
automatically wherever it belongs.

### About Ms. Isha

| Field | What it is | Where it shows once filled | Example format |
|---|---|---|---|
| `practitioner.familyName` | Her surname, exactly as on the RCI register | Every byline, author box, practitioner card, the About page, the Person schema and llms.txt. "Ms. Isha" becomes "Ms. Isha Surname" everywhere at once. | `"Surname"` |
| `practitioner.registrationCategory` | The category the RCI register lists for CRR No. B136702 | Every registration badge (homepage, author box, credentials strip, location pages) changes from "RCI-registered (CRR No. B136702)" to "RCI-registered *category*". Also the credential in the schema. | Exactly as on the register, e.g. `"Clinical Psychologist"` or `"Rehabilitation Psychologist"` |
| `practitioner.memberships` | Professional bodies she belongs to (only real memberships) | Person schema (`memberOf`) | `"Body One, Body Two"` |
| `practitionerLinks.linkedin` | Her own LinkedIn profile | Person schema `sameAs`. This clears 39 warnings. | `"https://www.linkedin.com/in/…"` |
| `practitionerLinks.practo` | Her own Practo profile | Person schema `sameAs` | `"https://www.practo.com/…"` |
| `introVideo.src` | A 60–90-second "Meet Ms. Isha" video, filmed by you (no AI) | The video slot in the homepage's "meet your counsellor" section. It shows her photo until this is set. | `"/videos/meet-isha.mp4"` (H.264, under 8 MB) |
| `introVideo.captions` | Captions for that video. Required with the video. | The same video | `"/videos/meet-isha.en.vtt"` |

### Where you are and when you're open

| Field | What it is | Where it shows once filled | Example format |
|---|---|---|---|
| `address.latitude`, `address.longitude` | The exact pin from your Google Business Profile | Schema `geo` (clears 29 warnings), and an exact map on /contact and both location pages | `"30.xxxxx"`, `"76.xxxxx"` |
| `address.mapUrl` | The "Share" link of your Google Maps pin | "Open in Google Maps" in the footer, on /contact, the location pages and the reviews section, plus schema `hasMap`. Today these use an address search instead. | `"https://maps.app.goo.gl/…"` |
| `directions.landmarks` | 2–3 landmarks a cab driver would know | "How to find us" on `/counselling-zirakpur` | `"Landmark one, Landmark two"` |
| `directions.fromLandmarks` | Directions from those landmarks, as you'd tell a driver. Only a route you've checked yourself. | The same section, shown word for word | `"From …, turn … | Continue … | 68 C is …"` (lines separated by `|`) |
| `directions.parking` | Parking | The same section | `"Free parking inside the society gate."` |
| `directions.access` | Floor, lift, steps | The same section | `"Ground floor, step-free entrance."` |
| `openingHours` | Your hours, the same as on Google | Footer, /contact, location pages, the session-formats block, schema (clears 29 warnings), llms.txt | `"Mo-Fr 10:00-18:00, Sa 10:00-14:00"` |
| `priceRange` | Your lowest to highest fee | Schema (clears 29 warnings), llms.txt | `"₹1000-₹2500"` |

### Profiles and listings (`socials`)

Each one becomes a `sameAs` link in the schema, which tells Google these are
all the same practice. Most also appear in llms.txt.

| Field | What it is | Also shows |
|---|---|---|
| `socials.googleBusinessProfile` | Your Google Business Profile URL | The homepage "Read our Google reviews" link |
| `socials.googleReviewUrl` | The "Ask for reviews" short link (`https://g.page/r/…/review`) | The homepage "Leave a review" button. Not a `sameAs`. |
| `socials.facebook` | The practice's Facebook page | Footer icon |
| `socials.linkedin` | The practice's LinkedIn page | — |
| `socials.youtube` | The practice's YouTube channel | — |
| `socials.practo` | The practice's Practo listing | — |
| `socials.lybrate` | Lybrate listing | — |
| `socials.justdial` | Justdial listing | — |
| `socials.sulekha` | Sulekha listing | — |

Instagram (`@serene_5tep`) is already filled in. TherapyRoute, Apollo 24/7,
Bajaj Finserv Health, Bing Places and Apple Business Connect have no field
yet. Adding one is a one-line change once you have the URL
(`LOCAL_SEO_CHECKLIST.md`, section 4).

### Outside `PRACTICE_FACTS`

| Item | Where | Today |
|---|---|---|
| Session fees | /admin → Session types, one price per type | The fee block, "At a glance" boxes and llms.txt say "Fee on request" |

### Facts that are filled in but not yet confirmed

| Item | What to check | Why it matters |
|---|---|---|
| **RCI category** for CRR No. B136702 | Look up the number on the public register: `https://rciregistration.nic.in/rehabcouncil/Select_Search.jsp` | It decides which professional title the site may use. Until it's confirmed, the badges name the number only, and no page says "clinical psychologist". |
| **Phone number** +91 70067 88155 | That it's exactly the number on your Google Business Profile | Name, address and phone must match everywhere (`LOCAL_SEO_CHECKLIST.md`). |
| **Legal pages' "Last updated" date** | /privacy and /terms show **18 July 2026**, but their wording changed on **25 July** and **10 August**. Decide which date the current wording took effect, and have it set in `src/lib/content/legal.ts`. The sitemap follows it automatically. | A legal page's date should match its text. This is your decision, not a technical one. |

---

## 3. Your steps that need the database or the hosting dashboard

Do these **after** deploying (section 4), in this order. The new code handles
the new content correctly. The old code doesn't hide links to drafts.

**Before you start: which database?**

- Every command below must run against the **production** database. Get its
  connection string from Neon (Dashboard → your project → Connect), or from
  Vercel (Project → Settings → Environment Variables → `DATABASE_URL`).
- Put it at the front of each command, as shown, so it overrides whatever is
  in your local `.env`.
- A comment in `prisma/schema.prisma` says development and production share
  one database. The evidence says they don't: the live site and the local copy
  show different posts and FAQs. So never assume your `.env` points at
  production.

```
DATABASE_URL="postgresql://…production…" npm run content:sync -- …
```

**A safe rehearsal (strongly recommended).**

1. In Neon, create a **branch** of the production database. This is an
   instant copy.
2. Run each step against the branch's connection string first, and check the
   output.
3. Then repeat against production, and delete the branch afterwards.

### Step 1: fix the FAQ rows that the sync can't change

`content:sync --faqs` only **adds** questions it can't find by their exact
wording. It never edits an existing answer. If an old row has the old
wording, the sync adds the new version as well, and you end up with a
duplicate.

- **Live today:** the 13 questions on the live /faq already match the code
  word for word.
- **The development database** has three rows with the old wording, mentioning
  "Dhakoli, Zirakpur" or "outside Zirakpur".
- Production may have them too, as unpublished rows.

So, in **/admin → FAQs**, look for these three questions. For any you find,
replace the text exactly as below (copied from `src/lib/content/faqs.ts`). If
none of them exists, skip to step 2.

1. **Question:** *Can I choose between online, phone and in-person sessions?*
   (group: Sessions & approach). Replace the answer with:
   > Yes, depending on the type of session. In-person sessions take place at the counselling room in the Chandigarh tricity. Online sessions are held by private video call, with the link sent to you before your session, and some sessions, including individual counselling and the intro call, can also be held by phone or WhatsApp call. Choose whichever helps you speak most freely, and you can switch later if your needs change.
2. **Question:** *Where is Serene Steps located?* (group: About the practice).
   The answer needs the postcode, to match the address everywhere else.
   Replace it with:
   > Serene Steps is at 68 C, Platinum Homes, Dhakoli, Zirakpur, Punjab 140603, within easy reach of Chandigarh, Mohali and Panchkula. Directions are shared once your in-person session is confirmed. If travelling isn't easy, you can also meet by online video call, and some sessions, including individual counselling, can be held by phone or WhatsApp call.
3. **Question:** *Do you work with people outside Zirakpur?* (group: About the
   practice). Change the **question** to *Do you work with people outside the
   tricity?*, and the answer to:
   > Yes. Online video sessions mean you can work with Serene Steps from elsewhere in India, as long as you have a private space and a reliable connection, and some sessions can also be held by phone or WhatsApp call. People from across the Chandigarh tricity are welcome in person at the practice. If you live outside India, please get in touch first to check what's possible.

### Step 2: publish the longer versions of the five live posts

This replaces each post's title, summary, body, category and search title
with the version in the code. The cover image, status and publish date are
left alone.

- **What it fixes.** The live posts become the reviewed ~1,250–1,570-word
  versions. The development database's copies of two posts also still say "in
  person at the practice in Dhakoli, Zirakpur". The code versions say it only
  in a link to `/counselling-zirakpur`, as the location rule allows.
- **The changed slugs:**
  - `the-first-step-into-therapy`
  - `anxiety-and-overthinking`
  - `boundaries-without-guilt`
  - `supporting-a-teen-who-shuts-down`
  - `psychology-astrology-tarot-self-reflection`

```
# 1. Dry run: changes nothing, prints old → new word counts
DATABASE_URL="…production…" npm run content:sync -- --posts the-first-step-into-therapy,anxiety-and-overthinking,boundaries-without-guilt,supporting-a-teen-who-shuts-down,psychology-astrology-tarot-self-reflection

# 2. If it looks right, the same command with --apply
DATABASE_URL="…production…" npm run content:sync -- --posts the-first-step-into-therapy,anxiety-and-overthinking,boundaries-without-guilt,supporting-a-teen-who-shuts-down,psychology-astrology-tarot-self-reflection --apply
```

- ⚠️ **Any edits made to these posts in /admin will be overwritten.** If the
  dry run says *"was edited in admin — those edits will be replaced"*, open
  that post in /admin first and copy anything you want to keep.
- The post "When your mind won't stop…" will be retitled "Grounding techniques
  for anxiety: gentle ways back to the present". Its web address doesn't
  change.

### Step 3: add the 19 new FAQ questions

```
DATABASE_URL="…production…" npm run content:sync -- --faqs            # dry run
DATABASE_URL="…production…" npm run content:sync -- --faqs --apply    # then for real
```

- The live site shows 13 questions, so expect roughly **"19 to add, 13 already
  present"**.
- Run this only **after** step 1. Otherwise an old "outside Zirakpur?" row
  stays, and its replacement is added beside it as a duplicate.

### Step 4: put the 11 draft posts into the database (as drafts)

The sync script can't create posts, only update them. The seed script creates
any post that's missing, **as a draft**, so nothing goes live.

```
ADMIN_EMAIL= ADMIN_PASSWORD= DATABASE_URL="…" npm run db:seed
```

- ⚠️ **The two blank `ADMIN_…=` values are essential.** When both are set, the
  seed **resets the admin password** to the value in `.env`. Blanked like this,
  it prints *"ADMIN_EMAIL/ADMIN_PASSWORD unset — leaving the existing admin
  alone."* If you see *"Admin user ready"* instead, the password was reset.
  Log in to /admin straight away and set it again.
- **What else it does:**
  - adds any FAQ that's missing (after step 3 there are none);
  - adds missing session types;
  - adds no testimonials (the list is empty on purpose);
  - leaves your working hours alone if any are set.

  It never overwrites an existing post, FAQ or session type.
- **Try it on a Neon branch first** (see "A safe rehearsal" above). Then check
  /admin → Posts on the branch: you should see 11 new drafts, dated 5 January
  to 9 February 2027.

### Step 5: publish each draft only after Ms. Isha has reviewed it

She has reviewed the five published posts and the seven counselling guides.
**She hasn't yet reviewed the 11 drafts.** The site says every published
article is reviewed by her, so that has to stay true.

For each post, on its date in `CONTENT_CALENDAR.md`:

1. She reads the whole post, including the short answer, FAQs and sources.
2. Any change is made in the code file (`src/lib/content/journal/<slug>.ts`),
   followed by `content:sync --posts <slug> --apply`.
3. Publish in /admin → Posts.
4. Request indexing in Search Console.

The full checklist is in `CONTENT_CALENDAR.md`.

- **Before 8 January,** decide on the "choosing a counsellor" draft. It names
  Zirakpur three times in plain text (`KEYWORD_MAP.md`, "One decision before
  8 January").
- **Before 27 January,** the exam-stress post needs CBSE's 2027 counselling
  press release swapped in.

### Step 6: decide where the site's server code runs (Vercel function region)

- **Where things run today.** Visitors in India are served from Vercel's
  Mumbai edge (`bom1`). When a page has to be rebuilt, though, the work runs in
  Washington DC (`iad1`). Every live response header shows
  `x-vercel-id: bom1::iad1::…`.
- **Why it matters.** Most public pages are cached at the Mumbai edge, so
  most visitors never wait for Washington. But the first view after a change,
  /book, the booking pages and the admin all do.
- **Find out where the database is first.** The server should sit next to the
  database, because each page makes several database queries.
  - Neon → your project → Settings shows the **region**.
  - Or read it from the connection string: `…​.REGION.aws.neon.tech`.

| Database region | Set the Vercel function region to |
|---|---|
| US East (`us-east-1`, `us-east-2`) | Keep **`iad1`**. Moving the server to Mumbai would make every database query cross the world, which is slower. The real speed-up would be moving the database to Asia, which is a bigger job for a developer. |
| Singapore (`ap-southeast-1`) | **`sin1`** (Singapore) |
| An Indian region | **`bom1`** (Mumbai) |
| Anywhere else | The Vercel region closest to the database |

To change it: Vercel → Project → **Settings → Functions → Function Region**,
then redeploy.

### Step 7 (optional): give FAQs an "edited" date

- **The problem.** The database doesn't record when an FAQ was last edited, so
  the sitemap date for /faq follows the code's date, not your /admin edits.
- **The fix.** Your developer can add an `updatedAt` field to the `Faq` model,
  apply it with `prisma db push` (on a Neon branch first), and have the sitemap
  use the newest FAQ edit.
- **How much it matters.** It's a small gain: it only helps Google notice FAQ
  edits made in /admin sooner.

### Step 8 (optional): clean out the old sample testimonials

The code already hides the four invented sample testimonials an old seed
created. To delete them from the database for good:

```
DATABASE_URL="…production…" npm run testimonials:purge             # dry run
DATABASE_URL="…production…" npm run testimonials:purge -- --apply
```

---

## 4. Deploy checklist

### A. Commit and deploy (your developer)

- [ ] Confirm it still passes: `npx tsc --noEmit`, `npx next lint` and
  `npm run build`. All three passed in Phase 7.
- [ ] Commit the working tree on a branch, open a pull request, review it and
  merge it to `main`.
- [ ] Wait for Vercel to show the deployment as **Ready**.
- [ ] Do the database steps in section 3 (steps 1–4).

### B. Re-check the live site (about 30 minutes, the day of the deploy)

- [ ] **Sitemap:** `https://serenesteps.net/sitemap.xml`
  - 29 addresses.
  - No `changefreq` or `priority`.
  - Every `<image:loc>` starts with `https://serenesteps.net/`.
  - Most pages dated 2026-12-12; /privacy and /terms dated 2026-07-18 until
    you decide on their date.
  - After step 2, the posts show the sync date. That's correct, because their
    text changed then.
- [ ] **llms.txt:** `https://serenesteps.net/llms.txt`
  - "Last updated" shows the newest content date (2026-12-12, or the sync date
    after step 2).
  - Five posts listed, no drafts.
  - `/llms-full.txt` loads.
- [ ] **Headers:** run `curl -sI https://serenesteps.net/`, or check at
  securityheaders.com. You should see:
  - `x-content-type-options`
  - `referrer-policy`
  - `permissions-policy`
  - `x-frame-options`
  - `content-security-policy: frame-ancestors 'self'`
  - `strict-transport-security`
- [ ] **Redirect:** `https://www.serenesteps.net/about` goes straight to
  `https://serenesteps.net/about` with a 308.
- [ ] **Content:**
  - /faq shows 32 questions, and none of its answers mentions Dhakoli.
  - Each post is about 2,200–2,500 words including its FAQ.
  - The homepage title reads "Counselling & Therapy, Chandigarh Tricity —
    Serene Steps".
- [ ] **Rich Results Test** (search.google.com/test/rich-results), one page of
  each type:

  | Page | Expect |
  |---|---|
  | `https://serenesteps.net/` | Local business / organisation, valid |
  | `https://serenesteps.net/services/couples-families` | Breadcrumbs and FAQ, valid |
  | `https://serenesteps.net/counselling/anxiety` | Breadcrumbs and FAQ, valid |
  | `https://serenesteps.net/blog/the-first-step-into-therapy` | Article, breadcrumbs and FAQ, valid |

  - Warnings about missing hours, price range or coordinates are expected
    until you fill them in (section 2).
  - Google now shows FAQ dropdowns in search mainly for government and major
    health sites. So "FAQ valid" is still worth having for AI answers, but
    expect no dropdowns on Google.
- [ ] **Search Console:**
  - Submit `sitemap.xml`.
  - Use URL Inspection → "Test live URL" on the homepage.
  - Request indexing for the pages in `LOCAL_SEO_CHECKLIST.md`, section 3.
- [ ] **PageSpeed Insights** (pagespeed.web.dev), on the same four pages. Note
  the mobile scores, and compare them with the "live today" row in section 1.

### C. Then

- [ ] Follow the 90-day plan in `LOCAL_SEO_CHECKLIST.md`.
- [ ] Publish posts on their dates, each after Ms. Isha's review
  (`CONTENT_CALENDAR.md`).
- [ ] After 4–6 weeks, compare Search Console's queries with
  `KEYWORD_MAP.md`.
