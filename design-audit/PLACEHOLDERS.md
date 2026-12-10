# Photos & assets still needed

Every missing image renders as a `Placeholder`. In development it shows a dashed
"PHOTO NEEDED" card with the brief below. In production it shows a quiet
botanical panel, so nothing looks broken while the photos are pending.

Please use real photographs of the practice and its people. No AI-generated faces.

| # | Where | Asset | Spec |
|---|-------|-------|------|
| 1 | Home, About, blog author box | ~~Portrait of Ms. Isha~~ | **Done:** `public/images/isha-portrait.jpg` (plus `isha-avatar.jpg`, a head-and-shoulders crop for the author box). The supplied file is 758 × 998 px, so it looks slightly soft on high-resolution screens. A version of at least 1600 × 2000 px from the same shoot would make it sharp everywhere. |
| 2 | Home → counsellor note | **Signature** (optional) | Her real signature in dark ink on white paper, scanned at 600 dpi or photographed flat. We'll trace it to SVG. Until then a typeset "Isha" is used. |
| 3 | Astrology & Tarot | ~~Replacement for `service-astrology-tarot.jpg`~~ | **Resolved:** the deleted photo is replaced by a hand-drawn ink and brass illustration (`TarotIllustration`). No photo needed. |
| 4 | About (optional) | **Counselling room** | Landscape 3:2, at least 2400 × 1600 px. The real room in daylight: chairs, plant, window. No people. |
| 5 | Contact (optional) | **Entrance / street view** | Landscape 3:2, at least 2000 × 1333 px, so first-time visitors recognise the door. |

## Notes on existing images

- `service-individual.jpg` looks AI-generated (composite figure). It's no longer
  featured on the homepage. Replace it when you can with a real photo:
  4:5, a person journaling or walking outdoors, face turned away or out of frame.
- The counsellor note on the homepage (`src/lib/content/home.ts → counsellorNote`)
  is a **draft** built from the old welcome letter. Ms. Isha should read it and
  rewrite it in her own words.

## Other content to fill in
- `credentials` in `src/lib/site.ts`: the blog author box and the About page show them automatically once they're set (the photo is already done).
- Blog covers are currently `picsum.photos` placeholders from seed data. Upload real covers in the admin (Cloudinary).
- Service video clips in `public/videos/` are no longer used on `/services`. You can delete them.
