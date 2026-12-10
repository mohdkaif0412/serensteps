# Serene Steps — blog content calendar (Jan–Mar 2027)

24 posts over 12 weeks, two a week (Tuesday and Friday), starting the week of
5 January 2027. Posts are grouped into topic clusters. Every post links up to
its cluster's **pillar page** and across to two related pages, so search
engines (and AI answer engines) can see how the site's topics fit together.

## How to write each post

**Format (so search engines and AI tools can quote it)**

- Open with a 40–60 word paragraph that answers the post's main question
  directly.
- Use questions as headings (H2), and start each section with a 40–60 word
  paragraph that answers that question directly. Then add detail.
- Keep paragraphs short. Use bullet lists and plain definitions.
- Aim for 1,200–1,800 words. Add a table where a comparison helps, an FAQ block (3–5 questions, which becomes FAQPage schema), and India-specific context.
- End with a short "Where to go from here" paragraph. The site already adds the
  related-services block, the author box and the crisis helplines under every
  article, so don't repeat them.

**Author and review**

- Every post is published under **Ms. Isha** (founder, RCI-registered
  psychologist & counsellor, CRR No. B136702), and she reads and approves it
  before it goes live. This is a mental-health site: accuracy matters more
  than length.

**Sources**

- Cite 2–4 reputable sources as inline links: WHO, NIMHANS, MoHFW / Tele-MANAS
  / PIB, NIMH, NHS, NICE, or research on PubMed / PMC.
- Open every link before publishing and check that it loads (not a "page not
  found" or a redirect to a different page). If you quote a figure, check that
  the page actually says it, and note the date (e.g. "in 2023").
- APA pages often block automated checks; prefer the other sources.

**Links**

- Link to the cluster's pillar page plus the two related pages listed,
  worked naturally into the sentences.
- The `/counselling/<topic>` pages are new; confirm each one is live before
  linking to it.

**Never**

- Promise results, guarantee outcomes or say how many sessions someone will
  need.
- State fees (say "fees are shown when you book or shared before your first
  session"), session lengths, years of experience, other qualifications, or
  which therapy methods Ms. Isha uses. You may explain an approach such as CBT
  if you attribute it to a source.
- Diagnose the reader, or suggest that counsellors prescribe medicine
  (only medical doctors, such as psychiatrists, do).
- Use testimonials or invented client stories.
- Put crisis phone numbers in the body. Instead write "If you're in crisis,
  use the helplines below."
- Describe a booking as "confirmed". Bookings are requests until Ms. Isha
  confirms them. The free 15-minute intro call can always be mentioned.
- Mention astrology or tarot in these clinical posts.

## Clusters and pillar pages

The clusters match `Cluster` in `src/lib/content/journal/types.ts`. Each
cluster's pillar is `clusterPillars` there, and the article page links up to it
automatically, so the pillar link can't be forgotten.

| Cluster (code key) | Pillar page | Posts |
| --- | --- | --- |
| Anxiety (`anxiety`) | `/counselling/anxiety` | 6 |
| Getting started (`getting-started`) | `/services/individuals` | 5 |
| Relationships (`relationships`) | `/services/couples-families` | 4 |
| Work & burnout (`workplace-burnout`) | `/counselling/stress-burnout` | 2 |
| Parenting & teens (`parenting-teens`) | `/services/children-teens` | 2 |
| Career (`career`) | `/counselling/career-assessment` | 2 |
| Grief (`grief`) | `/counselling/grief` | 2 |
| Students & exams (`students-exams`) | `/services/children-teens` | 1 |

Students & exams has one post in this quarter, timed for board exams. Add
results-season and entrance-exam posts in Q2.

Existing posts to link to where they fit:
`/blog/the-first-step-into-therapy`, `/blog/anxiety-and-overthinking`,
`/blog/supporting-a-teen-who-shuts-down`, `/blog/boundaries-without-guilt`.

## Schedule at a glance

**Written** means the full article is in `src/lib/content/journal/<slug>.ts`
as a DRAFT with its publish date. It goes live only after Ms. Isha has read it
and publishes it from /admin.

| # | Date | Working title | Cluster | Status |
| --- | --- | --- | --- | --- |
| 1 | Tue 5 Jan | Signs of burnout at work, and how it differs from ordinary stress | Work & burnout | **Written** (`signs-of-burnout-at-work`) |
| 2 | Fri 8 Jan | How to choose a counsellor or psychologist in Zirakpur and the tricity | Getting started | **Written** (`choosing-a-counsellor-zirakpur-tricity`) |
| 3 | Tue 12 Jan | How to stop overthinking at night | Anxiety | **Written** (`how-to-stop-overthinking-at-night`) |
| 4 | Fri 15 Jan | Anxiety symptoms in the body: what they feel like and what to do | Anxiety | **Written** (`anxiety-symptoms-in-the-body`) |
| 5 | Tue 19 Jan | Is it sadness or depression? Signs that low mood needs attention | Anxiety (also link `/counselling/depression`) | **Written** (`sadness-or-depression-signs`) |
| 6 | Fri 22 Jan | How much does counselling cost in India? What to ask before you book | Getting started | **Written** (`counselling-cost-india`) |
| 7 | Wed 27 Jan* | When to see a child counsellor: a guide for parents in Zirakpur | Parenting & teens | **Written** (`when-to-see-a-child-counsellor`) |
| 8 | Fri 29 Jan | Exam stress: a guide for students and parents during board exams | Students & exams | **Written** (`exam-stress-board-exams`). Update the CBSE date-sheet link before publishing. |
| 9 | Tue 2 Feb | Online counselling in India: how it works and how to keep it private | Getting started | To write |
| 10 | Fri 5 Feb | What to do during a panic attack, and afterwards | Anxiety | To write |
| 11 | Tue 9 Feb | Couples counselling: what it is and when to try it | Relationships | To write |
| 12 | Fri 12 Feb | Overthinking in relationships: replaying texts and reading into silences | Relationships | To write |
| 13 | Tue 16 Feb | Grief doesn't follow a timeline: what to expect after losing someone | Grief | To write |
| 14 | Fri 19 Feb | Counsellor, psychologist or psychiatrist: who should I see? | Getting started | To write |
| 15 | Tue 23 Feb | How to support someone with depression without burning out | Relationships | To write |
| 16 | Fri 26 Feb | Living with in-laws: handling joint-family conflict as a couple | Relationships | To write |
| 17 | Tue 2 Mar | What is a psychometric career test, and what does the report tell you? | Career | To write |
| 18 | Fri 5 Mar | Social anxiety at college and work: when fear of judgement holds you back | Anxiety | To write |
| 19 | Tue 9 Mar | Your first counselling session: what to say, what to ask, what you can keep to yourself | Getting started | To write |
| 20 | Fri 12 Mar | Caregiver stress: looking after ageing parents without losing yourself | Work & burnout | To write |
| 21 | Tue 16 Mar | Career counselling after Class 10: choosing a stream with less guesswork | Career | To write |
| 22 | Fri 19 Mar | Helping a child cope with the death of a grandparent | Grief | To write |
| 23 | Tue 23 Mar | Overthinking decisions: how to choose when every option feels risky | Anxiety | To write |
| 24 | Fri 26 Mar | Developmental screening: when to check on your child's milestones | Parenting & teens | To write |

\* Tue 26 Jan is Republic Day, so post 7 moves to Wednesday.

Posts 1–8 are written. Exam stress (8) was written with the first batch because
it has to land before board exams begin.

The detailed briefs below are still grouped by the original topic sets. Where a
brief's pillar differs from the table above, the table wins: it matches the code.

Timing notes: burnout opens the year as people return to work; exam stress
lands before board exams start in February; the couples post sits near
14 February; the career-stream posts run in March, as Class 10 families start
planning for the next year.

---

## Cluster 1 — Starting counselling (decision stage and local)

Pillar: `/services/individuals`

**2. How to choose a counsellor or psychologist in Zirakpur and the tricity** (Fri 8 Jan)
- Primary query: "psychologist near me Zirakpur" (also "counsellor in Zirakpur", "psychologist in Chandigarh")
- Intent: local / commercial (ready to choose someone)
- Pillar: `/services/individuals`
- Related: `/contact`, `/faq`
- Angle: a plain checklist (RCI registration and how to check it, who the sessions are with, online vs in person, how a first call feels) rather than "pick us".

**6. How much does counselling cost in India? What to ask before you book** (Fri 22 Jan)
- Primary query: "counselling fees in India" (also "psychologist fees per session India")
- Intent: commercial / decision
- Pillar: `/services/individuals`
- Related: `/book`, `/faq`
- Angle: what affects cost and what to ask (what's included, cancellations, how fees are shared) plus the free 15-minute intro call. No amounts: don't quote Serene Steps fees or "market rates" without a source.

**9. Online counselling in India: how it works and how to keep it private** (Tue 2 Feb)
- Primary query: "online counselling India"
- Intent: informational / commercial
- Pillar: `/counselling/online-counselling`
- Related: `/services/individuals`, `/book`
- Angle: practical setup (a private corner, headphones, what if the call drops), video vs phone/WhatsApp call, and who might prefer meeting in person.

**14. Counsellor, psychologist or psychiatrist: who should I see?** (Fri 19 Feb)
- Primary query: "difference between psychologist and psychiatrist in India"
- Intent: informational / decision
- Pillar: `/services/individuals`
- Related: `/faq`, `/counselling/depression`
- Angle: a plain comparison: psychiatrists are medical doctors who prescribe, RCI registers clinical psychologists, and many people see both. Stay general and factual.

**19. Your first counselling session: what to say, what to ask, what you can keep to yourself** (Tue 9 Mar)
- Primary query: "what to expect in first therapy session" (also "what to say in first counselling session")
- Intent: decision (about to book)
- Pillar: `/services/individuals`
- Related: `/book`, `/blog/the-first-step-into-therapy`
- Angle: a practical script and question list. Link to the existing first-step post rather than repeating it.

## Cluster 2 — Anxiety

Pillar: `/counselling/anxiety`

**4. Anxiety symptoms in the body: what they feel like and what to do** (Fri 15 Jan)
- Primary query: "anxiety symptoms in body" (also "anxiety chest tightness")
- Intent: informational
- Pillar: `/counselling/anxiety`
- Related: `/counselling/stress-burnout`, `/services/individuals`
- Angle: racing heart, stomach knots, tight chest: why anxiety shows up physically, and why it's still worth seeing a doctor to rule out other causes.

**10. What to do during a panic attack, and afterwards** (Fri 5 Feb)
- Primary query: "how to calm a panic attack"
- Intent: informational (often urgent)
- Pillar: `/counselling/anxiety`
- Related: `/counselling/stress-burnout`, `/book`
- Angle: steadying steps in the moment and gentle steps after. Say clearly that chest pain or breathlessness should be checked by a doctor, and point to the helplines below for crisis.

**18. Social anxiety at college and work: when fear of judgement holds you back** (Fri 5 Mar)
- Primary query: "social anxiety treatment India" (also "fear of talking to people")
- Intent: informational / commercial
- Pillar: `/counselling/anxiety`
- Related: `/counselling/overthinking`, `/services/children-teens`
- Angle: the difference between shyness and social anxiety, everyday examples (presentations, group chats, family functions), and how counselling helps.

## Cluster 3 — Overthinking

Pillar: `/counselling/overthinking`

**3. How to stop overthinking at night** (Tue 12 Jan)
- Primary query: "how to stop overthinking at night"
- Intent: informational
- Pillar: `/counselling/overthinking`
- Related: `/counselling/anxiety`, `/blog/anxiety-and-overthinking`
- Angle: a bedtime routine for a busy mind: brain dump, worry time, phone down, getting up if you can't settle. Goes deeper than the existing anxiety post's night section.

**12. Overthinking in relationships: replaying texts and reading into silences** (Fri 12 Feb)
- Primary query: "overthinking in relationship"
- Intent: informational
- Pillar: `/counselling/overthinking`
- Related: `/services/couples-families`, `/counselling/anxiety`
- Angle: "seen, no reply" spirals, needing reassurance, and how to talk about it with a partner without making it a fight.

**23. Overthinking decisions: how to choose when every option feels risky** (Tue 23 Mar)
- Primary query: "how to stop overthinking decisions"
- Intent: informational
- Pillar: `/counselling/overthinking`
- Related: `/counselling/career-assessment`, `/services/individuals`
- Angle: decision paralysis about jobs, courses, marriage or moving, and simple ways to decide "well enough".

## Cluster 4 — Stress & burnout

Pillar: `/counselling/stress-burnout`

**1. Signs of burnout at work, and how it differs from ordinary stress** (Tue 5 Jan)
- Primary query: "burnout symptoms" (also "work stress symptoms")
- Intent: informational
- Pillar: `/counselling/stress-burnout`
- Related: `/services/individuals`, `/counselling/depression`
- Angle: exhaustion, cynicism and feeling ineffective. WHO describes burn-out as an occupational phenomenon, not a medical condition; cite WHO carefully.

**8. Exam stress: a guide for students and parents during board exams** (Fri 29 Jan)
- Primary query: "how to deal with exam stress" (also "board exam stress tips")
- Intent: informational
- Pillar: `/counselling/stress-burnout`
- Related: `/services/children-teens`, `/counselling/anxiety`
- Angle: two halves, one for the student and one for the parent: sleep, study rhythm, comparison, and what to say the night before.

**20. Caregiver stress: looking after ageing parents without losing yourself** (Fri 12 Mar)
- Primary query: "caregiver stress" (also "stress of taking care of elderly parents")
- Intent: informational
- Pillar: `/counselling/stress-burnout`
- Related: `/services/couples-families`, `/counselling/grief`
- Angle: guilt, duty and exhaustion in joint and nuclear families, and sharing the load with siblings and partners.

## Cluster 5 — Low mood & depression

Pillar: `/counselling/depression`

**5. Is it sadness or depression? Signs that low mood needs attention** (Tue 19 Jan)
- Primary query: "signs of depression" (also "am I depressed or just sad")
- Intent: informational
- Pillar: `/counselling/depression`
- Related: `/services/individuals`, `/faq`
- Angle: how long, how much and how widely it affects life; when to see a doctor or psychiatrist as well as a counsellor. No self-diagnosis quizzes.

**15. How to support someone with depression without burning out** (Tue 23 Feb)
- Primary query: "how to help someone with depression"
- Intent: informational
- Pillar: `/counselling/depression`
- Related: `/services/couples-families`, `/counselling/stress-burnout`
- Angle: what to say, what not to say, encouraging professional help, and looking after yourself. Include a clear line on what to do if they talk about suicide (helplines below).

## Cluster 6 — Grief & loss

Pillar: `/counselling/grief`

**13. Grief doesn't follow a timeline: what to expect after losing someone** (Tue 16 Feb)
- Primary query: "how to cope with death of a loved one"
- Intent: informational
- Pillar: `/counselling/grief`
- Related: `/services/individuals`, `/counselling/depression`
- Angle: grief after the rituals end and visitors leave, "grief waves", and when grief becomes stuck enough to need support.

**22. Helping a child cope with the death of a grandparent** (Fri 19 Mar)
- Primary query: "how to explain death to a child"
- Intent: informational
- Pillar: `/counselling/grief`
- Related: `/services/children-teens`, `/services/couples-families`
- Angle: honest, age-appropriate words, including children in family rituals, and signs a child may need extra support.

## Cluster 7 — Children, teens & careers

Pillars: `/services/children-teens` and `/counselling/career-assessment`

**7. When to see a child counsellor: a guide for parents in Zirakpur** (Wed 27 Jan)
- Primary query: "child counsellor near me Zirakpur" (also "child psychologist Chandigarh")
- Intent: local / commercial
- Pillar: `/services/children-teens`
- Related: `/book`, `/blog/supporting-a-teen-who-shuts-down`
- Angle: signs worth acting on, what a first session with a child looks like, how parents are involved, and in-person vs online for children.

**17. What is a psychometric career test, and what does the report tell you?** (Tue 2 Mar)
- Primary query: "psychometric test for career"
- Intent: informational / commercial
- Pillar: `/counselling/career-assessment`
- Related: `/services/children-teens`, `/faq`
- Angle: what aptitude, interest and personality measures do and don't show; a test informs the choice, it doesn't decide it.

**21. Career counselling after Class 10: choosing a stream with less guesswork** (Tue 16 Mar)
- Primary query: "career counselling after 10th" (also "which stream to choose after 10th")
- Intent: commercial / decision
- Pillar: `/counselling/career-assessment`
- Related: `/services/children-teens`, `/book`
- Angle: science, commerce or humanities: balancing interest, aptitude and family expectations, and how an assessment plus a counselling conversation helps.

**24. Developmental screening: when to check on your child's milestones** (Fri 26 Mar)
- Primary query: "child development assessment near me"
- Intent: informational / commercial
- Pillar: `/services/children-teens`
- Related: `/book`, `/faq`
- Angle: what screening is (and that it is not a diagnosis), when parents might ask for one, and what happens next. Keep claims general and gentle.

## Cluster 8 — Couples & families

Pillar: `/services/couples-families`

**11. Couples counselling: what it is and when to try it** (Tue 9 Feb)
- Primary query: "couple counselling near me" (also "marriage counselling Chandigarh")
- Intent: local / commercial
- Pillar: `/services/couples-families`
- Related: `/faq`, `/blog/boundaries-without-guilt`
- Angle: you don't have to be on the brink. Recurring fights, distance, trust and parenting differences, and what happens when only one partner is keen.

**16. Living with in-laws: handling joint-family conflict as a couple** (Fri 26 Feb)
- Primary query: "how to deal with in-laws problems"
- Intent: informational
- Pillar: `/services/couples-families`
- Related: `/services/individuals`, `/counselling/stress-burnout`
- Angle: loyalty, boundaries and being a team, written with respect for joint families rather than against them.

---

## After each post goes live

- Add it to the pillar page's related content if it isn't picked up
  automatically.
- Link to it from one older post in the same cluster.
- After three months, check Search Console for the queries each post actually
  ranks for, and adjust titles and opening paragraphs to match.
