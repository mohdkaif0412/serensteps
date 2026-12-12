# Serene Steps — blog content calendar (Jan–Mar 2027)

24 topics over 12 weeks, two a week (Tuesday and Friday), starting the week of
5 January 2027. Posts are grouped into topic clusters. Every post links up to
its cluster's **pillar page** (a `/counselling/*` topic page, a `/services/*`
page or one of the two location pages) and across to related pages, so search
engines and AI answer engines can see how the site's topics fit together.

## How to write each post

**Format (GEO: so search engines and AI tools can quote it)**

- The `answer` field ("The short answer", shown above the body): 40–60 words
  that directly answer the title's question. The body must not repeat it.
- Use questions as headings (H2), and open each section with a 1–2 sentence
  paragraph that answers that question directly. Then add detail.
- Keep paragraphs short. Use bullet lists, plain definitions and, where a
  comparison helps, a table.
- 1,200–1,800 words of body, an FAQ of 5–8 questions (it renders as a visible
  FAQ and as FAQPage schema), and India-specific context.
- End with a short "Where to go from here" section. The site already adds the
  related-services block, the author box and the crisis helplines under every
  article, so don't repeat them.

**Author and review**

- Every post is published under **Ms. Isha** (founder, RCI-registered, CRR No.
  B136702). In code, always write her name with `practitionerName()` from
  `src/lib/site.ts`, never by hand. Her surname is unknown: leave it out.
- The site states that Ms. Isha clinically reviews every published article, so
  **every new or changed post stays `status: "DRAFT"`** until she has read and
  approved it. See the publishing checklist below.

**Location wording**

- Say "the Chandigarh tricity" (Chandigarh, Mohali, Panchkula and Zirakpur
  together) plus online across India.
- "Zirakpur" and "Dhakoli" appear only in the address, or as the anchor text
  of a link to `/counselling-zirakpur`. The one exception is
  `choosing-a-counsellor-zirakpur-tricity`, whose slug and topic are local; it
  names Zirakpur alongside the other tricity cities.

**Sources**

- 3–6 reputable sources per post, cited as inline links: WHO, NIMHANS,
  MoHFW / Tele-MANAS / PIB, RCI, NMC, the Indian Psychiatric Society, NIMH,
  NHS, NICE, APA, or peer-reviewed research on PMC / DOI.
- Run `curl -sIL -o /dev/null -w '%{http_code}' <url>` on every URL and open
  the page to check it says what you cite. Some government sites refuse
  `HEAD` requests (PIB returns 401, the NHSRC PDF 403) but load normally in a
  browser; check those with a plain `GET`. If you quote a figure, note its date
  ("as of August 2025"). If you can't source a number, write without it.
- APA, NICE and Wiley DOI pages often block automated checks; prefer the
  other sources or check them by hand.

**Links**

- Link to the cluster's pillar page, 2–3 service or topic pages in total, and
  2 related posts, worked naturally into sentences. Use descriptive anchors
  ("stress and burnout counselling"), never "click here".
- **Only link to a post that is already live, or goes live the same day.** The
  article body is rendered as-is, so a link to a draft is a 404 for readers.
  When a newer post goes live, add the link back from the older post (see
  "After each post goes live").

**Never**

- Promise results, guarantee outcomes or say how many sessions someone will
  need.
- State fees (say "fees are shown when you book or shared before your first
  session"), session lengths, or rupee figures that don't come from a cited
  source. Don't claim which therapy methods Ms. Isha uses or a registration
  category she hasn't confirmed. You may explain an approach such as CBT if
  you attribute it to a source.
- Diagnose the reader, offer a self-diagnosis quiz, or suggest that
  counsellors prescribe medicine (only medical doctors, such as
  psychiatrists, do).
- Use testimonials or invented client stories.
- Put crisis phone numbers in the body. Instead write "If you're in crisis,
  use the helplines below." (One exception, at the owner's request: the
  counsellor-vs-psychiatrist guide gives Tele-MANAS 14416 and 112 in one FAQ
  answer, so the FAQPage schema carries them.)
- Describe a booking as "confirmed". Bookings are requests until Ms. Isha
  confirms them. The free 15-minute intro call can always be mentioned.
- Mention astrology or tarot in these clinical posts.

## Clusters and pillar pages

The clusters match `Cluster` in `src/lib/content/journal/types.ts`. Each
cluster's pillar is `clusterPillars` there, and the article page links up to it
automatically. A post may set a more specific `pillar` (shown in brackets).

| Cluster (code key) | Pillar page | Topics this quarter |
| --- | --- | --- |
| Anxiety (`anxiety`) | `/counselling/anxiety` (also `/counselling/overthinking`, `/counselling/depression`) | 7 |
| Getting started (`getting-started`) | `/services/individuals` (also `/psychologist-chandigarh-tricity`) | 3 |
| Relationships (`relationships`) | `/services/couples-families` (also `/counselling/depression`) | 4 |
| Parenting & teens (`parenting-teens`) | `/services/children-teens` | 3 |
| Work & burnout (`workplace-burnout`) | `/counselling/stress-burnout` | 2 |
| Career (`career`) | `/counselling/career-assessment` | 2 |
| Grief (`grief`) | `/counselling/grief` | 2 |
| Students & exams (`students-exams`) | `/services/children-teens` | 1 |

The `/counselling-zirakpur` location page is linked from the choosing guide
rather than given its own post, to keep it from competing with the tricity
page. Students & exams has one post this quarter, timed for board exams; add
results-season and entrance-exam posts in Q2.

Live posts to link to where they fit: `/blog/the-first-step-into-therapy`,
`/blog/anxiety-and-overthinking`, `/blog/supporting-a-teen-who-shuts-down`,
`/blog/boundaries-without-guilt`.

## Schedule at a glance

**Written** means the full article is in `src/lib/content/journal/<slug>.ts`
as a DRAFT with its publish date. It goes live only after Ms. Isha has read it
and it has been published from /admin (see the checklist).

| # | Date | Working title | Cluster → pillar | Status |
| --- | --- | --- | --- | --- |
| 1 | Tue 5 Jan | Burnout in IT and corporate jobs: the signs, and what helps | Work & burnout → `/counselling/stress-burnout` | **Written** (`signs-of-burnout-at-work`) |
| 2 | Fri 8 Jan | How to choose a counsellor or psychologist in the Chandigarh tricity | Getting started → `/psychologist-chandigarh-tricity` | **Written** (`choosing-a-counsellor-zirakpur-tricity`) |
| 3 | Fri 8 Jan | Counsellor, psychologist or psychiatrist: who should I see in India? | Getting started → `/services/individuals` | **Written** (`counsellor-psychologist-psychiatrist-india`). Publish with #2: they link to each other. |
| 4 | Tue 12 Jan | How to stop overthinking at night | Anxiety → `/counselling/overthinking` | **Written** (`how-to-stop-overthinking-at-night`) |
| 5 | Fri 15 Jan | Anxiety symptoms in the body: what they feel like and what to do | Anxiety → `/counselling/anxiety` | **Written** (`anxiety-symptoms-in-the-body`) |
| 6 | Tue 19 Jan | Is it sadness or depression? Signs that low mood needs attention | Anxiety → `/counselling/depression` | **Written** (`sadness-or-depression-signs`) |
| 7 | Fri 22 Jan | How much does counselling cost in India? What to ask before you book | Getting started → `/services/individuals` | **Written** (`counselling-cost-india`) |
| 8 | Wed 27 Jan* | Exam stress: a guide for students and parents during board exams | Students & exams → `/services/children-teens` | **Written** (`exam-stress-board-exams`). Swap in CBSE's 2027 counselling press release before publishing. |
| 9 | Fri 29 Jan | When to see a child or teen counsellor: a guide for parents | Parenting & teens → `/services/children-teens` | **Written** (`when-to-see-a-child-counsellor`, now also the teen-signs post) |
| 10 | Tue 2 Feb | Relationship conflict: how to argue without hurting each other | Relationships → `/services/couples-families` | **Written** (`relationship-conflict-arguing-well`) |
| 11 | Fri 5 Feb | What to do during a panic attack, and afterwards | Anxiety → `/counselling/anxiety` | To write |
| 12 | Tue 9 Feb | Is couples counselling worth it? When to go, and what it can't do | Relationships → `/services/couples-families` | **Written** (`is-couples-counselling-worth-it`) |
| 13 | Fri 12 Feb | Overthinking in relationships: replaying texts and reading into silences | Anxiety → `/counselling/overthinking` | To write |
| 14 | Tue 16 Feb | Grief doesn't follow a timeline: what to expect after losing someone | Grief → `/counselling/grief` | To write |
| 15 | Fri 19 Feb | Teenagers and social media: what parents can actually do | Parenting & teens → `/services/children-teens` | To write |
| 16 | Tue 23 Feb | How to support someone with depression without burning out | Relationships → `/services/couples-families` | To write |
| 17 | Fri 26 Feb | Living with in-laws: handling joint-family conflict as a couple | Relationships → `/services/couples-families` | To write |
| 18 | Tue 2 Mar | What is a psychometric career test, and what does the report tell you? | Career → `/counselling/career-assessment` | To write |
| 19 | Fri 5 Mar | Social anxiety at college and work: when fear of judgement holds you back | Anxiety → `/counselling/anxiety` | To write |
| — | Tue 9 Mar | No new post: link-maintenance slot (see "After each post goes live") | — | — |
| 20 | Fri 12 Mar | Caregiver stress: looking after ageing parents without losing yourself | Work & burnout → `/counselling/stress-burnout` | To write |
| 21 | Tue 16 Mar | Career counselling after Class 10: choosing a stream with less guesswork | Career → `/counselling/career-assessment` | To write |
| 22 | Fri 19 Mar | Helping a child cope with the death of a grandparent | Grief → `/counselling/grief` | To write |
| 23 | Tue 23 Mar | Overthinking decisions: how to choose when every option feels risky | Anxiety → `/counselling/overthinking` | To write |
| 24 | Fri 26 Mar | Developmental screening: when to check on your child's milestones | Parenting & teens → `/services/children-teens` | To write |

\* Tue 26 Jan is Republic Day, so post 8 moves to Wednesday.

Posts 1–10 and 12 are written (11 drafts). The order is set so that every
draft links only to posts that are already live or go live the same day.

### Removed or replaced (cannibalisation)

| Was | Why | Now |
| --- | --- | --- |
| Online counselling in India: how it works and how to keep it private (Tue 2 Feb) | Competes with `/counselling/online-counselling`, which owns "online counselling India" and "online, phone or in person: which should I choose?", plus the first-step post and the tricity page. | Dropped. Strengthen the topic page instead. Its slot goes to the relationship-conflict post. |
| Online vs in-person therapy | Same clash as above. | Not written. |
| Couples counselling: what it is and when to try it (Tue 9 Feb) | `/services/couples-families` already answers "What happens in a couples or family session?" | Replaced by the decision post "Is couples counselling worth it?" (#12), which links up to the service page. The conflict post's counselling section was cut back to match. |
| Your first counselling session: what to say, what to ask (Tue 9 Mar) | Repeats `/blog/the-first-step-into-therapy` ("What happens in the first counselling session?", "How can I prepare?") and `/services/individuals`. | Dropped. Deepen the first-step post instead if needed. The slot becomes link maintenance. |
| Signs your teenager needs counselling (planned as a new page) | `when-to-see-a-child-counsellor` already covered teens; a third child/teen page would overlap it and `/blog/supporting-a-teen-who-shuts-down`. | The child-counsellor draft was extended with a teen-signs section and FAQ, and retitled "child or teen". |

Who owns which question, so new posts don't drift into each other:

- **Counsellor vs psychologist vs psychiatrist:** the guide (#3) owns the
  comparison table. The choosing guide (#2) keeps a short answer and links to it.
- **How to check RCI or NMC registration:** the choosing guide (#2).
- **Stress vs burnout, "is burnout a diagnosis?":** `/counselling/stress-burnout`.
  The burnout post (#1) is the IT/corporate angle and links up.
- **When couples should get help:** the couples post (#12). The conflict post
  (#10) is about arguing well.

---

## Briefs for the topics still to write

**11. What to do during a panic attack, and afterwards** (Fri 5 Feb)
- Primary query: "how to calm a panic attack"
- Pillar: `/counselling/anxiety`. Related: `/counselling/stress-burnout`, `/blog/anxiety-and-overthinking`
- Angle: steadying steps in the moment and gentle steps after. Say clearly that chest pain or breathlessness should be checked by a doctor, and point to the helplines below for crisis.

**13. Overthinking in relationships: replaying texts and reading into silences** (Fri 12 Feb)
- Primary query: "overthinking in relationship"
- Pillar: `/counselling/overthinking`. Related: `/services/couples-families`, `/blog/is-couples-counselling-worth-it`
- Angle: "seen, no reply" spirals, needing reassurance, and how to talk about it with a partner without making it a fight.

**14. Grief doesn't follow a timeline** (Tue 16 Feb)
- Primary query: "how to cope with death of a loved one"
- Pillar: `/counselling/grief`. Related: `/services/individuals`, `/counselling/depression`
- Angle: grief after the rituals end and visitors leave, "grief waves", and when grief becomes stuck enough to need support.

**15. Teenagers and social media: what parents can actually do** (Fri 19 Feb)
- Primary query: "social media effects on teenagers" (also "how to limit teenager phone use")
- Pillar: `/services/children-teens`. Related: `/blog/supporting-a-teen-who-shuts-down`, `/blog/when-to-see-a-child-counsellor`
- Angle: comparison, sleep and online pressure; agreeing phone rules together rather than imposing them; when screen use is a sign of something else. Cite WHO/UNICEF; no scare statistics.

**16. How to support someone with depression without burning out** (Tue 23 Feb)
- Primary query: "how to help someone with depression"
- Pillar: `/counselling/depression` (cluster: Relationships). Related: `/services/couples-families`, `/counselling/stress-burnout`
- Angle: what to say, what not to say, encouraging professional help, and looking after yourself. Include a clear line on what to do if they talk about suicide (helplines below).

**17. Living with in-laws: handling joint-family conflict as a couple** (Fri 26 Feb)
- Primary query: "how to deal with in-laws problems"
- Pillar: `/services/couples-families`. Related: `/services/individuals`, `/blog/boundaries-without-guilt`
- Angle: loyalty, boundaries and being a team, written with respect for joint families rather than against them.

**18. What is a psychometric career test, and what does the report tell you?** (Tue 2 Mar)
- Primary query: "psychometric test for career"
- Pillar: `/counselling/career-assessment`. Related: `/services/children-teens`, `/faq`
- Angle: what aptitude, interest and personality measures do and don't show; a test informs the choice, it doesn't decide it.

**19. Social anxiety at college and work** (Fri 5 Mar)
- Primary query: "social anxiety treatment India" (also "fear of talking to people")
- Pillar: `/counselling/anxiety`. Related: `/counselling/overthinking`, `/services/children-teens`
- Angle: shyness vs social anxiety, everyday examples (presentations, group chats, family functions), and how counselling helps.

**20. Caregiver stress: looking after ageing parents without losing yourself** (Fri 12 Mar)
- Primary query: "caregiver stress"
- Pillar: `/counselling/stress-burnout`. Related: `/services/couples-families`, `/counselling/grief`
- Angle: guilt, duty and exhaustion in joint and nuclear families, and sharing the load with siblings and partners.

**21. Career counselling after Class 10: choosing a stream** (Tue 16 Mar)
- Primary query: "career counselling after 10th" (also "which stream to choose after 10th")
- Pillar: `/counselling/career-assessment`. Related: `/services/children-teens`, `/blog/exam-stress-board-exams`
- Angle: science, commerce or humanities: balancing interest, aptitude and family expectations, and how an assessment plus a counselling conversation helps.

**22. Helping a child cope with the death of a grandparent** (Fri 19 Mar)
- Primary query: "how to explain death to a child"
- Pillar: `/counselling/grief`. Related: `/services/children-teens`, `/blog/when-to-see-a-child-counsellor`
- Angle: honest, age-appropriate words, including children in family rituals, and signs a child may need extra support.

**23. Overthinking decisions: how to choose when every option feels risky** (Tue 23 Mar)
- Primary query: "how to stop overthinking decisions"
- Pillar: `/counselling/overthinking`. Related: `/counselling/career-assessment`, `/services/individuals`
- Angle: decision paralysis about jobs, courses, marriage or moving, and simple ways to decide "well enough".

**24. Developmental screening: when to check on your child's milestones** (Fri 26 Mar)
- Primary query: "child development assessment near me"
- Pillar: `/services/children-teens`. Related: `/book`, `/faq`
- Angle: what screening is (and that it is not a diagnosis), when parents might ask for one, and what happens next. Keep claims general and gentle.

---

## Publishing checklist

Do these in order for each post. Never run a database command against
production from a shell whose `.env` you haven't checked.

1. **Ms. Isha reviews the draft.** She reads the whole post, including the
   short answer, FAQs and sources, and approves it or asks for changes. Make
   changes in the code file (`src/lib/content/journal/<slug>.ts`), not only in
   /admin, because the code is the source for the sync in step 2 and for the
   FAQs, sources and short answer, which only live in code. Bump `reviewed`.
2. **Get the post into the production database**, still as a draft:
   - First, a dry run to see whether the post is already there:
     `npm run content:sync -- --posts <slug>`
   - **The slug is already in the database** (the dry run prints a word count):
     check the dry run's warning about admin edits, then
     `npm run content:sync -- --posts <slug> --apply`. This overwrites the
     title, excerpt, body, category and SEO fields; status, cover and publish
     date are left alone.
   - **The slug is new** (the dry run says "not in the database"): run the
     seed with the admin variables blanked, so it can't reset the admin
     password:
     `ADMIN_EMAIL= ADMIN_PASSWORD= npm run db:seed`
     The seed reads `ADMIN_EMAIL`/`ADMIN_PASSWORD` and, when both are set,
     resets the admin password to that value. Blank shell values win over
     `.env`, so it logs "leaving the existing admin alone" instead. Know what
     else it does: it creates **every** journal post missing from the
     database (each as a DRAFT with its planned date, so nothing goes live),
     re-adds any FAQ whose question isn't in the database (including ones
     deleted in /admin on purpose), and adds missing session types. It never
     overwrites an existing post, FAQ or session type, and only seeds working
     hours into an empty table.
3. **Check the links.** Open every `/blog/...` link in the post. Each must
   point to a post that is already live or that you're publishing today.
4. **Publish in /admin.** In /admin/posts, open the post, check the cover and
   the publish date, and set the status to Published.
5. **Request indexing.** The sitemap picks the post up automatically within
   about 10 minutes. Then in Google Search Console, use URL Inspection on
   `https://serenesteps.net/blog/<slug>` and choose "Request indexing". Do
   the same in Bing Webmaster Tools if it's set up.

## After each post goes live

- Add it to the pillar topic page's `relatedPosts` (in
  `src/lib/content/topics/<topic>.ts`) if it isn't picked up automatically.
- Link to it from one older post in the same cluster (code file, then
  `content:sync` with `--apply`). Links to add once their targets are live:
  - `counselling-cost-india` (22 Jan) → from `choosing-a-counsellor-zirakpur-tricity` and `counsellor-psychologist-psychiatrist-india`
  - `when-to-see-a-child-counsellor` (29 Jan) → from `exam-stress-board-exams`
  - `is-couples-counselling-worth-it` (9 Feb) → from `relationship-conflict-arguing-well`
  - `counsellor-psychologist-psychiatrist-india` (8 Jan) → from the "A few words you'll come across" list in `the-first-step-into-therapy` (a live post: Ms. Isha reviews the change before you sync it)
- After three months, check Search Console for the queries each post actually
  ranks for, and adjust titles and opening paragraphs to match.
