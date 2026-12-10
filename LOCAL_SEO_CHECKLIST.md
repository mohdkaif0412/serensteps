# Local SEO & trust — off-site checklist

Things only the practice can do (they need its logins, documents or phone).
Work top to bottom: the first three matter far more than the rest.

## The one rule: identical NAP everywhere

Every listing must use exactly the same name, address and phone as the website
footer. Copy them from here, character for character:

```
Serene Steps
68 C, Platinum Homes, Dhakoli, Zirakpur, Punjab 140603, India
+91 70067 88155
https://serenesteps.net
```

If any of these is wrong, fix it in `PRACTICE_FACTS` (src/lib/site.ts) first,
then use the corrected version on every listing.

## 1. Google Business Profile (most important for "counsellor near me")

- [ ] Claim or create the profile at business.google.com. Verify it by postcard, phone or video.
- [ ] Primary category: **Counselor**. Secondary categories: **Psychologist**, **Mental health service**, **Family counselor**, **Marriage counselor**, **Career counselor**.
  - Don't add an astrology category to this profile. Mixing it in weakens the clinical listing.
- [ ] Add the NAP exactly as above. If clients visit the address, show it. If they come by appointment only, keep the address and set the service area: Zirakpur, Mohali, Chandigarh, Panchkula.
- [ ] Hours: these must match `openingHours` in site.ts (currently blank). Send them to us and we'll add them to the site.
- [ ] Description (750 characters): who you help, how sessions work (online / phone / in person), and Ms. Isha's RCI registration. Don't promise outcomes.
- [ ] Services: list each counselling service. Add the free 15-minute intro call.
- [ ] Booking link: `https://serenesteps.net/book`. Website: `https://serenesteps.net`.
- [ ] Photos: the room, the building entrance, signage and a professional photo of Ms. Isha. Real photos only, no stock images.
- [ ] Reviews: ask clients **after** care has ended, through a neutral link.
  - Never offer incentives, and never ask during active treatment.
  - Reply to reviews without confirming that the reviewer is a client. That would be a confidentiality breach.
- [ ] Send us the profile URL and the map "share" link. They go into `socials.googleBusinessProfile` and `address.mapUrl` in site.ts, and from there into the site's schema.
- [ ] Send us the exact pin coordinates (latitude/longitude) for `address.latitude` / `address.longitude`.

## 2. Google Search Console

- [ ] Add a **Domain** property for `serenesteps.net`. Verify it with the DNS TXT record at your domain registrar.
- [ ] Submit `https://serenesteps.net/sitemap.xml`.
- [ ] Use URL Inspection → "Request indexing" on the homepage, /about, /services, each service page and the new /counselling pages.
- [ ] After two weeks, check **Pages** (indexing errors) and **Enhancements** (breadcrumbs, structured data).

## 3. Vercel domain setting

- [ ] Change the `www.serenesteps.net` redirect from **307 (temporary)** to **308 (permanent)**. In Vercel this is under Project → Settings → Domains → www → Edit → redirect to serenesteps.net, "Permanent".

## 4. Bing Webmaster Tools (also feeds ChatGPT search and Copilot)

- [ ] At bing.com/webmasters, choose **Import from Google Search Console**. It takes one click once step 2 is done.
- [ ] Submit the sitemap and turn on **IndexNow** if it's offered.

## 5. Directory listings (citations)

Use the same NAP on each one, and link back to the website.

- [ ] **Practo**: create a practitioner profile for Ms. Isha. Add the RCI registration and the clinic address.
- [ ] **Justdial**: free business listing. Add the categories Counsellors and Psychologists.
- [ ] **Sulekha**: counsellors category.
- [ ] **Lybrate**: practitioner profile.
- [ ] **Apple Business Connect** (Apple Maps) and **Bing Places**. Both can import from Google Business Profile.
- [ ] **Instagram bio**: add the website link and the same address. Then send us the profile URL so we can add it to the site.
- [ ] Facebook page and LinkedIn: same NAP. Send us the URLs.

## 6. Trust signals to send us (they're blank placeholders on the site today)

Each one goes in `PRACTICE_FACTS` in src/lib/site.ts:

- [ ] Ms. Isha's surname, if she'd like it shown
- [ ] Qualifications (degrees, with the institution and year)
- [ ] RCI registration category (e.g. Clinical Psychologist / Rehabilitation Psychologist / Counsellor)
- [ ] Years of experience
- [ ] Approaches used (e.g. CBT, person-centred)
- [ ] A professional photo
- [ ] Languages sessions are offered in
- [ ] Session fees (or confirm "on request")
- [ ] Whether Ms. Isha personally reviews every article. If she does, we switch on the "clinically reviewed by" line.

## 7. Within the site admin

- [ ] Unpublish the sample testimonials at /admin/testimonials. They are placeholders, not real client words, and they currently show on 5 pages. Add real testimonials only with written client consent.
- [ ] Replace the placeholder blog cover images with real or licensed images.
