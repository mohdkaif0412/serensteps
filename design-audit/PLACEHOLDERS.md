# Placeholders, photos & assets still needed

Nothing on the site invents a fact. Every missing detail is a blank
`PLACEHOLDER` in `PRACTICE_FACTS` (`src/lib/site.ts`). While it's blank, the
pages, schema and llms.txt leave that item out. They don't show "TBC" or a
guess. Fill a value in, redeploy, and it appears everywhere at once.

## 1. Practice facts to fill in (`src/lib/site.ts → PRACTICE_FACTS`)

| Field | What to send | Where it shows once set |
| --- | --- | --- |
| `practitioner.familyName` | Ms. Isha's surname, if she wants it shown | Person schema (`familyName`, full name), llms.txt |
| `practitioner.credentials` | Degrees, comma-separated, e.g. "M.A. Psychology, M.Phil. …" | Credentials strip on the home page, bylines, author box, About, Person schema |
| `practitioner.registrationCategory` | The RCI category on her certificate | About page bio, Person schema |
| `practitioner.yearsOfExperience` | A number, e.g. "8" | Credentials strip, About page bio, llms.txt |
| `practitioner.alumniOf` | Institutions, comma-separated | Person schema `alumniOf`, About page bio |
| `practitioner.modalities` | Approaches she actually uses (CBT, person-centred…) | About page bio, Person schema, llms.txt |
| `practitioner.memberships` | Professional bodies she belongs to | Person schema `memberOf` |
| `address.latitude` / `address.longitude` | The exact Google Maps pin | `geo` in the MedicalBusiness schema |
| `address.mapUrl` | The GBP "Share" link | `hasMap` in the schema, "View map" links |
| `directions.landmarks` | e.g. "Near …, opposite …" | Location pages, "Visit" card |
| `directions.parking` | Where to park | Location pages |
| `directions.access` | Floor, lift or stairs, step-free or not | Location pages |
| `openingHours` | e.g. `Mo-Fr 10:00-19:00, Sa 10:00-14:00` (must match GBP) | Schema `openingHours`, location pages, footer, llms.txt |
| `priceRange` | e.g. "₹₹", or a range, only if the fees are public | Schema `priceRange`, llms.txt |
| `languages` | e.g. "English, Hindi, Punjabi" | Credentials strip, location pages, Person `knowsLanguage` |
| `socials.googleBusinessProfile` | The GBP profile URL | Schema `sameAs`; turns on the Google reviews section on the home page |
| `socials.googleReviewUrl` (or env `NEXT_PUBLIC_GBP_REVIEW_URL`) | GBP "Ask for reviews" link | "Leave a review" button in the Google reviews section |
| `socials.facebook` / `linkedin` | Profile URLs (Instagram is done: @serene_5tep) | Schema `sameAs`; Instagram and Facebook also get footer icons |
| `introVideo.src` / `introVideo.captions` | MP4 file path and a `.vtt` captions file (see brief below) | "Meet Ms. Isha" video under the portrait on the home page |
| `editorial.practitionerReviewsArticles` | Set to `true` **only** once Ms. Isha personally reads every article before it goes live | Changes bylines from "By Serene Steps" to "Reviewed by Ms. Isha" |

**Also confirm:**

- **Phone.** +91 70067 88155 is confirmed. Use exactly this on the GBP listing and every directory.
- **Session prices.** These are set in /admin/session-types. Blank means fees stay "on request".
- **Counsellor note.** The note on the home page (`src/lib/content/home.ts → counsellorNote`) is a draft. Ms. Isha should rewrite it in her own words.

## 2. Photo shot list

Real photographs only, and no AI-generated faces. For now the site uses its
original photos plus licensed Unsplash photos, all listed in
`public/images/CREDITS.md`. Photos of the practice itself will always build
more trust than stock, so each shot below should replace or join one of them.

Shoot in natural morning light if you can: soft, warm, no flash. Landscape
shots should be at least 2400 px wide.

| # | Shot | Use | Spec |
| --- | --- | --- | --- |
| 1 | **Ms. Isha in the session room.** Seated and relaxed, looking slightly off camera, mid-conversation. | Home "Meet Ms. Isha", About hero | 4:5 portrait, at least 1600 × 2000 px. The current portrait is 758 × 998 px and looks soft on high-resolution screens. |
| 2 | **Ms. Isha, head and shoulders**, plain warm background | Author box, bylines, GBP, Practo, Lybrate | 1:1, at least 1200 × 1200 px |
| 3 | **The counselling room**, empty, in daylight: the two chairs, the plant, the window | About, location pages, GBP | 3:2 landscape |
| 4 | **Details**: tea on a side table, a notebook and pen, a plant in window light, tissues within reach | Section accents, social posts | 1:1 and 4:5, several frames |
| 5 | **The entrance and door**, with the house number readable, so first-time visitors recognise it | Contact, /counselling-zirakpur, GBP | 3:2 landscape |
| 6 | **Street view** of Platinum Homes from the road, ideally with a landmark | /counselling-zirakpur "How to find us", GBP | 3:2 landscape |
| 7 | **Morning light over Zirakpur or the tricity**: rooftops or a road, no identifiable people | Location page hero (optional) | 16:9 landscape |
| 8 | **Signature** (optional): her real signature in dark ink on white paper, scanned at 600 dpi | Counsellor note on the home page | We'll trace it to SVG |

### Intro video brief: "Meet Ms. Isha" (60–90 s)

- **Setting.** Shoot in the session room (shot 3), with Ms. Isha seated and speaking to camera at eye level.
- **Light and sound.** Use window light. Use a lapel mic. Don't add music under her voice.
- **What she covers,** in her own words, unscripted:
  - who she works with;
  - what a first session is like;
  - that the 15-minute call is free and there's no obligation;
  - how to book.
- **What to avoid.** No outcome promises and no client stories.
- **Delivery.** Send an MP4 (H.264, 1080p, under 15 MB) and a `.vtt` captions file. We can make the captions from the transcript. The poster frame defaults to her portrait.

## 3. Licensed stock in use

The blog covers (one per topic cluster), the assessments photo, the room on the homepage's editorial
band and `individual-journaling.jpg` all come from Unsplash under the Unsplash
License, which allows free commercial use with no attribution required. The
list is in `public/images/CREDITS.md`. To swap one, drop a new file in with the
same name and update its alt text in `src/lib/images.ts`.

`individual-journaling.jpg` was an AI-generated composite and has been replaced.

## 4. Files you can delete

- `public/videos/*.mp4`: no longer used on `/services`.
- `src/components/sections/ServicesPreview.tsx`: unused since before this round.
