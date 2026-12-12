# Off-site checklist: local search, reviews and listings

*12 December 2026.*

The website work is done. What's left happens **off the site**: on Google, on
directories and in the community. Only you can do these, because they need
your logins, your phone or your relationships.

Work through it in the order given. Section 1 (Google Business Profile)
matters most for "psychologist near me" searches and for the map results. The
90-day plan at the end puts all of it on a calendar.

None of this can guarantee a ranking. Each step gives Google and AI answer
engines more reasons to trust that Serene Steps is real, local and
well-regarded, and that improves your chances.

---

## The one rule: identical details everywhere

Your name, address and phone number (together called **NAP**) must match
**character for character** on Google, every directory and the website. Small
differences, like "Platinum Homes" against "Platinum Home", or a missing
postcode, make Google less sure that the listings are all the same practice.

Copy these exactly. They are what the website prints, taken from
`site.addressLine` and the phone in `src/lib/site.ts`:

```
Serene Steps
68 C, Platinum Homes, Dhakoli, Zirakpur, Punjab 140603
+91 70067 88155
https://serenesteps.net/
```

- Where a form has separate fields, split it like this:
  - Street: `68 C, Platinum Homes, Dhakoli`
  - City: `Zirakpur`
  - State: `Punjab`
  - PIN: `140603`
  - Country: India
- **The business name is just "Serene Steps".** Don't add keywords such as
  "Serene Steps – Best Psychologist Zirakpur". Google treats that as spam and
  can suspend the profile.
- **Check the phone.** The site uses +91 70067 88155. If your Google profile
  already shows a different number, tell your developer before you change
  anything, so the site and Google end up the same.
- If any detail changes, change it in `PRACTICE_FACTS` (`src/lib/site.ts`)
  first, then on every listing. Keep a simple spreadsheet of every listing
  with its URL, login and the date you last checked it.

---

## 1. Google Business Profile

This is the listing that shows in Google Maps and in the map box on Google
Search.

### Set it up

- [ ] Claim or create the profile at **business.google.com**, then verify it.
  Google chooses the method: a phone call, a video of the premises or a
  postcard. A postcard can take up to two weeks, so start this first.
- [ ] **Categories.**
  - Primary: **Psychologist**.
  - Secondary: **Counselor** and **Family counselor**. If you also want them,
    add **Marriage counselor** and **Mental health service**.
  - Google's list uses American spelling in some languages ("Counselor").
    Type the word and pick whatever the list offers. If a name above isn't in
    the list exactly, **pick the closest available** one.
  - Don't add an astrology category. It would weaken the clinical listing.
- [ ] **Address.** Enter it exactly as in the box above, and choose to show it,
  since clients visit.
- [ ] **Service areas.** Add Zirakpur, Chandigarh, Mohali and Panchkula.
- [ ] **Hours.** Enter your real hours.
  - Send the same hours to your developer for `openingHours` in
    `PRACTICE_FACTS`, written like `Mo-Fr 10:00-18:00, Sa 10:00-14:00`.
  - The site then shows them and adds them to its schema, so Google and the
    site agree.
- [ ] **Phone:** +91 70067 88155.
- [ ] **Website link:** `https://serenesteps.net/`
- [ ] **Booking (appointment) link:** `https://serenesteps.net/book`
- [ ] **Description** (up to 750 characters). Cover:
  - who you help
  - how sessions work (in person, online, phone)
  - Ms. Isha's RCI registration (CRR No. B136702)
  - the free 15-minute intro call

  Don't promise outcomes, and don't name an RCI category until it's confirmed.
- [ ] **Services.** Add each service:
  - Individual counselling
  - Couples & family counselling
  - Child & teen counselling
  - Psychological assessment
  - Career counselling & psychometric assessment
  - Online counselling
  - Free 15-minute intro call

  Add prices only if you're happy for them to be public.
- [ ] **Photos: at least 10, all real.**
  - Ms. Isha's portrait
  - the counselling room from two or three angles
  - the entrance
  - the building from the street
  - the society gate or signage, so people can find you
  - the waiting area, if there is one

  No stock photos, and no clients. Add a new photo every few weeks.

### Keep it active

- [ ] **A post every week.** Share each new blog article with its first
  paragraph and a "Learn more" link to the article. If there's no new article
  that week, post a tip from a counselling guide, with a link to it.
- [ ] **Questions and answers.** If your profile still shows a Q&A section
  (Google has been retiring it in some places), add three honest questions and
  answer them from the practice account:
  - "Do you offer online sessions?"
  - "Is there a free first call?"
  - "Where exactly are you?"

  Take the answers from the FAQs on `/counselling-zirakpur`.
- [ ] Check the profile once a week for new reviews, questions, and edits
  suggested by the public. Anyone can suggest an edit, and Google sometimes
  accepts them, so check your details are still right.

### Send these back to your developer

Each one goes into `PRACTICE_FACTS` in `src/lib/site.ts`, and the site starts
using it on the next deploy.

| What | Where to find it | Field in `PRACTICE_FACTS` | What it switches on |
|---|---|---|---|
| Profile URL | Search for "Serene Steps Zirakpur" on Google Maps → Share → Copy link | `socials.googleBusinessProfile` | The "Read our Google reviews" link on the homepage, and the strongest `sameAs` link in the schema |
| Map pin link | The same share link, or the "Share" link on the pin | `address.mapUrl` | "Open in Google Maps" and the map on the contact and location pages |
| Latitude and longitude | On Google Maps, right-click the pin. The first line is the coordinates, in the form `30.xxxxx, 76.xxxxx` | `address.latitude`, `address.longitude` | The schema's `geo`, and an exact map pin |
| Review link | In the profile: **Ask for reviews** (or **Get more reviews**) → copy the link (it looks like `https://g.page/r/…/review`) | `socials.googleReviewUrl` | The "Leave a review" button on the homepage |

---

## 2. Reviews: a gentle, ethical system

Reviews help people choose a counsellor. But therapy isn't a restaurant, so
the usual "ask every customer" approach is wrong here.

### Why we're careful

- **Professional ethics.** The American Psychological Association's Ethics
  Code (standard 5.05) says psychologists don't ask current therapy clients for
  testimonials. The same applies to anyone else who might feel unable to say
  no. Other professional bodies give similar guidance. The reasons:
  - **Undue influence.** A client may feel they owe you a good review, or
    worry about the relationship if they say no.
  - **Confidentiality.** A public review can reveal that someone was in
    therapy.
- **Google's rules.** Google forbids:
  - **incentives**, such as discounts or gifts for a review;
  - **review gating**, which means asking only the people you expect to be
    happy;
  - reviews written by you, your family or your staff.

  Breaking these can get reviews removed or the profile suspended.

### The rules for Serene Steps

- [ ] **Ask only former clients**, or clients whose work with you has clearly
  ended. Never ask during active therapy, and never in a session.
- [ ] **Keep it optional and low-pressure.** Send one message and no reminder.
  Make it clear there's no obligation.
- [ ] **No incentives of any kind.**
- [ ] **Remind them of their privacy.** They don't have to mention that they
  were in therapy, can leave a star rating with no text, and can use a
  nickname on their Google account.
- [ ] **Don't choose people by the rating you expect.** You may decide not to
  contact someone because being asked could upset or harm them. That's a
  clinical judgement. It must never be a way of keeping out people you think
  would rate you lower.
- [ ] **Never reply in a way that confirms someone was a client.** Not even to
  a kind review, and especially not to a critical one. Use a general reply,
  for example:
  > Thank you for taking the time to write this. We're glad to have
  > Serene Steps be a place people feel heard. — Serene Steps

  For a critical review:
  > Thank you for your feedback. We take every comment seriously. To protect
  > privacy we never discuss anyone's care here, but you're welcome to contact
  > us directly at steps@serenesteps.net. — Serene Steps
- [ ] **No review text ever goes on the website.** No quotes, no star
  figures, no screenshots. The site links to Google instead.
  (`AGENTS.md` forbids review text on the site.)
- **Goal:** a steady trickle every month, not a burst. Two or three genuine
  reviews a month, month after month, look far more natural to Google than
  twenty in one week.

### WhatsApp template (for former clients only)

> Hi [first name], I hope you're keeping well. Now that our sessions have
> come to an end, I wanted to say thank you for the work you put in.
>
> If you ever felt like sharing a few words about Serene Steps on Google, it
> would help other people in the tricity find support. It's completely
> optional, and there's no need to reply either way.
>
> You don't have to mention that you were in counselling, or share anything
> personal. A star rating on its own is fine too.
>
> [GOOGLE REVIEW LINK]
>
> Warmly,
> Isha, Serene Steps

### Email template (for former clients only)

> **Subject:** A small, optional request from Serene Steps
>
> Dear [first name],
>
> I hope you're doing well. Thank you again for the trust you placed in me
> during our work together.
>
> Many people find it hard to take the first step towards counselling, and
> reading about other people's experience can make that a little easier. If
> you'd like to, you could leave a short Google review here:
>
> [GOOGLE REVIEW LINK]
>
> This is entirely optional. Please don't feel you need to reply. If you do
> write something, you don't need to say that you were in counselling or share
> any details at all. A rating alone is perfectly fine, and you can always
> edit or delete it later.
>
> With warm wishes,
> Isha
> Serene Steps · steps@serenesteps.net · +91 70067 88155

---

## 3. Google Search Console and Bing Webmaster Tools

These free tools show how Google and Bing see the site, and which searches it
appears for.

### Google Search Console (search.google.com/search-console)

- [ ] **Verify** the site, by either method:
  - **Recommended:** a **Domain** property for `serenesteps.net`, verified with
    a DNS TXT record at your domain registrar.
  - Or a URL-prefix property for `https://serenesteps.net/`, verified with
    the HTML tag. Put the code in the Vercel environment variable
    `GOOGLE_SITE_VERIFICATION` and redeploy.
- [ ] **Submit the sitemap:** in Sitemaps, enter `sitemap.xml`. It should read
  "Success" with 29 pages discovered, more as posts go live.
- [ ] **Request indexing.** Use URL Inspection, paste each address, then choose
  "Request indexing". Google allows only about 10 a day, so do it over two
  days, in this order:
  - **Day 1:**
    - `https://serenesteps.net/`
    - `/counselling-zirakpur`
    - `/psychologist-chandigarh-tricity`
    - `/services`
    - `/services/individuals`
    - `/services/children-teens`
    - `/services/couples-families`
    - `/about`
  - **Day 2:**
    - `/counselling`
    - `/counselling/anxiety`
    - `/counselling/depression`
    - `/counselling/overthinking`
    - `/counselling/stress-burnout`
    - `/counselling/grief`
    - `/counselling/career-assessment`
    - `/counselling/online-counselling`
    - `/faq`
  - **Later:** each blog post on the day it's published.

### Bing Webmaster Tools (bing.com/webmasters)

Bing's index also powers Microsoft Copilot, and is one of the sources behind
ChatGPT's search.

- [ ] Sign in and choose **Import from Google Search Console**. Once the
  Google step is done, this takes one click and brings the sitemap across too.
- [ ] If the import isn't offered, verify with the HTML tag through the
  Vercel environment variable `BING_SITE_VERIFICATION`, then submit
  `https://serenesteps.net/sitemap.xml`.
- [ ] Use **URL Submission** for the same Day 1 list as above.

### What to check, and when

| When | Where | What to look for |
|---|---|---|
| 2–3 days after setup | Search Console → Sitemaps | Status "Success" and no errors |
| Weekly, 10 minutes | Search Console → **Performance → Search results → Queries** | Which searches you appear for. Compare them with `KEYWORD_MAP.md`. Watch "Average position" and "Clicks", not just "Impressions". |
| Weekly | Performance → **Pages** | If two pages show up for the same search, see the rules in `KEYWORD_MAP.md` |
| Every 2 weeks | **Pages** (indexing report) | Pages "Crawled – currently not indexed" or "Discovered – not indexed". Request indexing again for any page that should be in. |
| Monthly | **Enhancements** (Breadcrumbs and the rest) and **Core Web Vitals** | No errors. Core Web Vitals needs a few weeks of real visitors before it shows anything. |
| Monthly | **Links** | New sites linking to you, from section 5 below |
| After 6 weeks | Performance, filtered by page | Pages with many impressions but few clicks: ask your developer to improve their titles and descriptions |
| Monthly | Bing Webmaster → Search Performance | The same checks. Bing is smaller, but it feeds AI answers. |

---

## 4. Directory listings

Each listing with the same name, address and phone confirms the practice to
Google. Use the exact NAP box above, the same photo of Ms. Isha, and the same
short description. Link each one to `https://serenesteps.net/`.

When a listing is live, send its URL to your developer. Where there's a
`PRACTICE_FACTS` field, the URL becomes a `sameAs` link in the site's schema,
which tells Google the listing and the site are the same practice. Where
there's no field yet, adding one is a one-line change.

| Directory | Note | Paste the URL into |
|---|---|---|
| **Google Maps** | Same as the Google Business Profile in section 1. Nothing extra to create. | `address.mapUrl` and `socials.googleBusinessProfile` |
| **Practo** | India's biggest health directory. Create a practitioner profile for Ms. Isha with her RCI registration and the address. | `socials.practo` for a practice listing; `practitionerLinks.practo` for her own profile |
| **Lybrate** | A practitioner profile. Lybrate also offers online consultations, so add online counselling. | `socials.lybrate` |
| **Justdial** | A free business listing. Pick the "Counsellors" and "Psychologists" categories. Expect sales calls; you can decline the paid plans. | `socials.justdial` |
| **Sulekha** | A listing in the counsellors / psychologists category. | `socials.sulekha` |
| **TherapyRoute** | An international therapist directory with an India section. Add online counselling. | No field yet. Ask your developer to add one. |
| **Apollo 24/7** | Mostly lists Apollo's own doctors. Check whether it accepts independent counsellors; skip it if not. | No field yet |
| **Bajaj Finserv Health** | A practitioner listing, if it accepts counselling psychologists. | No field yet |
| **Bing Places** (bingplaces.com) | Choose to import from Google Business Profile. That takes about five minutes once section 1 is done. | No field yet |
| **Apple Business Connect** (businessconnect.apple.com) | Puts the practice on Apple Maps, which iPhones use by default. Claim the place and enter the same NAP. | No field yet |

Also send:

- The practice's LinkedIn page, for `socials.linkedin`.
- Ms. Isha's own LinkedIn profile, for `practitionerLinks.linkedin`.
- Facebook, for `socials.facebook`.
- YouTube, for `socials.youtube`.

**Before you call a listing done,** check the name, address and phone against
the box at the top once more. Most NAP mismatches come from directories
"helpfully" reformatting the address.

---

## 5. Local links and mentions

A link from a respected local website counts for far more than a directory
listing. These links take time and relationships to earn. Below is a short
pitch outline for each kind. Keep every pitch about **education and support**,
never about a client.

### Schools and colleges in the tricity: exam-stress talks

- **Who:** principals and school counsellors in Chandigarh, Mohali, Panchkula
  and Zirakpur; college student-welfare offices.
- **When:** early January, before board exams. Again in April and May, around
  results and stream choice.
- **Pitch outline:**
  1. Who you are: Ms. Isha, Psychologist Counsellor, RCI-registered (CRR No.
     B136702), Serene Steps.
  2. The offer: a free 45-minute talk for parents or for students, on "Exam
     stress: what helps and what doesn't" or "Choosing a stream with less
     guesswork".
  3. What they get: practical takeaways, a Q&A, and a one-page handout.
  4. The ask, gently: if they have a "student support" or "resources" page,
     would they link to the exam-stress article or the career assessment
     guide?
- **Link to:** `/blog/exam-stress-board-exams` once it's live (27 Jan), or
  `/counselling/career-assessment`.

### Corporate wellness sessions

- **Who:** HR and people teams at companies in the tricity IT parks
  (Chandigarh IT Park, Mohali), banks, hospitals and larger employers.
- **Pitch outline:**
  1. The problem: burnout, long hours, and staff who don't know where to turn.
  2. The offer: a 60-minute session on "Burnout: the signs, and what actually
     helps", plus an optional anonymous Q&A.
  3. Confidentiality: no individual information is ever shared with the
     employer.
  4. The ask: a mention on their wellness or benefits page, linking to the
     stress and burnout guide.
- **Link to:** `/counselling/stress-burnout`, or the burnout post once it's
  live (5 Jan).

### Local news: Tribune Chandigarh, Hindustan Times Chandigarh

- **Who:** city-desk reporters and health or education writers. Look for
  bylines on mental-health stories, and email them directly.
- **When:** pitch a week ahead of:
  - board exams (February–March)
  - results (May)
  - World Suicide Prevention Day (10 September)
  - World Mental Health Day (10 October)
- **Pitch outline:**
  1. A one-line news hook, e.g. "As board exams start, what parents in the
     tricity can watch for".
  2. Three short, quotable points Ms. Isha can speak to.
  3. Her credentials and phone number, and that she can talk at short notice.
  4. Always include **Tele-MANAS 14416** for any story touching on suicide.
     Ask that the story follow responsible reporting guidance: no methods, and
     helplines included.
- **Never** discuss a client, even anonymously.

### Podcasts

- **Who:** Indian podcasts on parenting, careers, relationships and wellbeing,
  including Punjabi and Hindi shows with a tricity audience.
- **Pitch outline:**
  1. Three episode ideas, for example:
     - "Overthinking at night"
     - "Counsellor, psychologist or psychiatrist: who do I see?"
     - "When a teenager goes quiet"
  2. Why Ms. Isha: 8+ years in practice, RCI-registered, works in Hindi and
     English.
  3. The ask: a link in the show notes to the matching article or guide.

### Instagram and LinkedIn

- **Instagram** (`@serene_5tep`, already linked from the site):
  - Post 2–3 times a week. Turn each new blog article into a 5–7 slide
    carousel that ends with "Full article: link in bio".
  - Keep the link in your bio pointing to `https://serenesteps.net/`, or to
    the newest article.
  - Never post client stories.
- **LinkedIn** (Ms. Isha's profile, plus a Serene Steps page):
  - Post once a week on workplace stress, burnout, careers or choosing a
    counsellor, linking to the matching article.
  - Headline: "Psychologist Counsellor · RCI-registered (CRR No. B136702) ·
    Chandigarh tricity & online". Don't add an RCI category until it's
    confirmed.
- **Pitch outline for each post:**
  1. One relatable line ("Do you replay conversations at 2 a.m.?").
  2. One useful idea from the article.
  3. A link to the article.
  4. A soft invitation: "If this feels familiar, the free 15-minute intro call
     is a gentle first step."

---

## 6. Your 90-day plan

Starting week of 14 December 2026. About 2–3 hours a week.

### Weeks 1–2 (14–27 Dec): foundations

- [ ] Claim and verify the Google Business Profile. Start now, because a
  postcard can take two weeks.
- [ ] Set the categories, NAP, hours, services, description, booking link and
  website link (section 1).
- [ ] Upload the first 10 real photos.
- [ ] Set up Search Console and Bing Webmaster Tools, submit the sitemap and
  request indexing for the Day 1 list (section 3).
- [ ] Send your developer:
  - the profile URL, map link, coordinates and review link
  - your hours
  - the other placeholders in `SEO_REPORT.md`, section 2
- [ ] Make your NAP spreadsheet.

### Weeks 3–6 (28 Dec – 24 Jan): listings, reviews and outreach

- [ ] Create 2–3 directory listings a week, in this order:
  1. Practo
  2. Justdial
  3. Lybrate
  4. Sulekha
  5. Bing Places
  6. Apple Business Connect
  7. TherapyRoute
  8. Bajaj Finserv Health or Apollo 24/7, if they accept you

  Send each URL to your developer.
- [ ] Request indexing for the Day 2 list.
- [ ] Send the first review messages to **former clients only** (section 2),
  a few at a time.
- [ ] Start weekly Google Business Profile posts. Blog posts begin on 5 Jan
  (`CONTENT_CALENDAR.md`). Share each one on the profile, on Instagram and on
  LinkedIn.
- [ ] Email 5–10 schools and colleges about exam-stress talks, before board
  exams start.
- [ ] Each week: a 10-minute check of Search Console → Performance.

### Weeks 7–12 (25 Jan – 7 Mar): authority and fine-tuning

- [ ] Pitch the Tribune and Hindustan Times (Chandigarh) on exam stress, a
  week before board exams.
- [ ] Pitch 2–3 companies on a burnout session, and 2–3 podcasts.
- [ ] Keep up the review messages to former clients. Aim for a steady few each
  month.
- [ ] Recheck every listing's NAP against the box at the top.
- [ ] After 6 weeks of data, review Search Console:
  - Which pages get impressions but few clicks?
  - Which searches appear that aren't in `KEYWORD_MAP.md`?

  Send the list to your developer, who can adjust titles and descriptions.
- [ ] Add 3–5 new Google Business Profile photos.
