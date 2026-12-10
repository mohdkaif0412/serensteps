# Local SEO & trust — off-site checklist

Things only the practice can do, because they need its logins, documents or
phone. Work top to bottom: sections 1–3 matter far more than the rest.

## The one rule: identical NAP everywhere

Every listing must use exactly the same name, address and phone as the website
footer, the contact page and the two location pages. Copy them from here,
character for character:

```
Serene Steps
68 C, Platinum Homes, Dhakoli, Zirakpur, Punjab 140603
+91 70067 88155
https://serenesteps.net
```

Where a form has a separate country field, choose India; don't add it to the
address line.

The phone number is confirmed. If anything here is wrong, fix it in `PRACTICE_FACTS`
(`src/lib/site.ts`) first, then use the corrected version on every listing.

## 1. Google Business Profile (most important for "psychologist near me")

- [ ] Claim or create the profile at business.google.com. Verify it by postcard, phone or video.
- [ ] Categories.
  - Primary: **Psychologist**.
  - Secondary: **Counselor**, **Mental health service**, **Family counselor**, **Marriage counselor**, **Career counselor**.
  - Don't add an astrology category. Mixing it in weakens the clinical listing.
- [ ] Address and service area.
  - Add the NAP exactly as above.
  - If clients visit, show the address.
  - Add service areas either way: Zirakpur, Chandigarh, Mohali, Panchkula. These match `areasServed` on the site.
- [ ] Hours. Send them to us as well, so we can set `openingHours` in site.ts and the site and GBP match.
- [ ] Description (up to 750 characters).
  - Cover who you help, how sessions work (online, phone, in person), and Ms. Isha's RCI registration (CRR No. B136702).
  - Mention the free 15-minute intro call.
  - Don't promise outcomes.
- [ ] Services. List each one: Individual counselling, Couples & family counselling, Child & teen counselling, Psychological assessments, Career assessment, Online counselling, and the free 15-minute intro call. Add a price only if you're happy for it to be public.
- [ ] Links.
  - Booking link: `https://serenesteps.net/book`.
  - Website: `https://serenesteps.net/counselling-zirakpur`. The location page converts better than the homepage for map searches.
- [ ] Photos (see the shot list in `design-audit/PLACEHOLDERS.md`). Upload:
  - Ms. Isha's portrait.
  - The room.
  - The entrance and signage.
  - A street view that shows the building.

  Real photos only. Add new ones every few weeks.
- [ ] Posts. One a week: share each new blog article with its first paragraph and a "Learn more" link.
- [ ] Q&A. Seed three honest questions and answer them yourself from the practice account. Copy the answers from the FAQs on /counselling-zirakpur:
  - "Do you offer online sessions?"
  - "Is there a free first call?"
  - "Where exactly are you?"
- [ ] Reviews: send the neutral review link **after care has ended**.
  - Never offer incentives.
  - Never ask during active treatment.
  - Never write or edit reviews for clients.
  - When you reply, don't confirm the reviewer was a client. That would be a confidentiality breach.
- [ ] Send us three links, which go into site.ts and the site's schema:
  - The profile URL, for `socials.googleBusinessProfile`. This also switches on the "Read our Google reviews" section on the homepage.
  - The "Ask for reviews" link, for `NEXT_PUBLIC_GBP_REVIEW_URL`.
  - The map "share" link, for `address.mapUrl`.
- [ ] Send us the exact pin coordinates, for `address.latitude` / `address.longitude`.

### WhatsApp review request (send only after care has ended)

> Hi [name], thank you for trusting me with our work together. If you felt it
> helped, would you consider leaving a short Google review? It helps other people
> in the tricity find support. There's no obligation at all, and please share only
> what you're comfortable with. You don't have to mention anything personal.
> [review link]
> — Isha, Serene Steps

## 2. Google Search Console

- [ ] Add a **Domain** property for `serenesteps.net`. Verify it with the DNS TXT record at your domain registrar.
- [ ] Submit `https://serenesteps.net/sitemap.xml`.
- [ ] Use URL Inspection → "Request indexing" on these pages first:
  - `/counselling-zirakpur`
  - `/psychologist-chandigarh-tricity`
  - `/about`
  - `/services`
  - each service page
  - each blog post that was expanded this round
- [ ] After two weeks, check:
  - **Pages**, for indexing errors.
  - **Enhancements**, for breadcrumbs, FAQ and structured data.
  - **Performance → Queries**, for the keywords in the keyword map.

## 3. Vercel domain setting

- [ ] Change the `www.serenesteps.net` redirect from **307 (temporary)** to **308 (permanent)**. In Vercel this is under Project → Settings → Domains → www → Edit → redirect to serenesteps.net, "Permanent".

## 4. Bing Webmaster Tools (also feeds ChatGPT search and Copilot)

- [ ] At bing.com/webmasters, choose **Import from Google Search Console**. It takes one click once step 2 is done.
- [ ] Submit the sitemap, and turn on **IndexNow** if it's offered.

## 5. Directory listings (citations)

Use the same NAP on each one, the same photo of Ms. Isha, and a link back to
`https://serenesteps.net/counselling-zirakpur`.

- [ ] **Practo**: practitioner profile for Ms. Isha, with the RCI registration and the clinic address.
- [ ] **Lybrate**: practitioner profile.
- [ ] **TherapyRoute**: therapist listing (India). Add online counselling.
- [ ] **Justdial**: free business listing, in the Counsellors and Psychologists categories.
- [ ] **Sulekha**: counsellors category.
- [ ] **Bajaj Finserv Health**: doctor/practitioner listing, if the platform accepts counselling psychologists.
- [ ] **Apple Business Connect** (Apple Maps) and **Bing Places**. Both can import from Google Business Profile.
- [ ] Keep a simple spreadsheet with each listing's URL, its login and the date you checked it. Re-check twice a year, and any time the address or phone changes.

## 6. Local links and mentions (backlink ideas)

These are earned and slow, but they count far more than directories.

- [ ] **Schools in Zirakpur, Mohali and Panchkula.** Offer a free talk for parents or students on exam stress or screen time. Ask to be listed on the school's counsellor and resources page.
- [ ] **Colleges and coaching centres** (Chandigarh, Mohali). Run a wellbeing session before exams, and ask for a link from their student-support page.
- [ ] **Residents' welfare associations and society newsletters** in Zirakpur (VIP Road, Dhakoli, Peer Muchalla). A short column or a talk.
- [ ] **Local paediatricians, GPs and gynaecologists.** Set up a referral relationship. Some list trusted referrals on their websites.
- [ ] **Corporate HR teams in the tricity IT parks** (Mohali, Chandigarh IT Park). Burnout workshops, with a mention on their wellness page.
- [ ] **Local media.** Offer Ms. Isha as a quotable expert to Chandigarh-edition newspapers and city news sites around exam season, World Mental Health Day (10 Oct) and Suicide Prevention Day (10 Sep).
- [ ] **Professional bodies.** If Ms. Isha is a member of any, ask for her profile to link to the site, and send us the names for `practitioner.memberships`.

## 7. Social plan (Instagram + LinkedIn)

**Instagram.**
- Profile: https://www.instagram.com/serene_5tep (already linked from the website footer and schema).
- Put the website link in the bio, plus the area ("Zirakpur · Tricity · Online").
- Post 2–3 times a week:
  - one carousel turning a blog article into 5–7 slides;
  - one short reel of Ms. Isha speaking to camera (30–45 s, captioned) answering one FAQ;
  - one quieter post (the room, a reflection prompt).
- Pin three posts: "Meet Ms. Isha", "How the free 15-minute call works" and "Where we are".
- Never post client stories.

**LinkedIn** (Ms. Isha's personal profile, plus a page for Serene Steps).
- Once a week: a short post on workplace stress, burnout or careers, linking to the matching article.
- Make the headline "RCI-registered Psychologist & Counsellor · Zirakpur / Tricity · Online".

Send us the LinkedIn (and Facebook, if any) URL. It goes into `socials` in site.ts, which feeds the
`sameAs` field in the site's schema and the footer links.

## 8. Trust details to send us (blank placeholders on the site today)

Each one goes in `PRACTICE_FACTS` in `src/lib/site.ts`. The full list, with the
exact field names, is in `design-audit/PLACEHOLDERS.md`.

## 9. Within the site admin and database

- [ ] Run `npm run testimonials:purge -- --apply` against production to remove the four invented sample testimonials.
  - The site already hides them in code.
  - Add real testimonials only with written client consent.
- [ ] Set session prices at /admin/session-types if you want fees shown, or leave them blank and fees stay "on request".
- [ ] Read the four new draft articles in /admin/posts and publish each one on its date.
