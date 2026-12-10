import { postCover } from "@/lib/images";

export type Post = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  /** ISO date string. */
  publishedAt: string;
  readingMinutes: number;
  coverAlt: string;
  /** HTML body (as Tiptap will store it in Phase 3). */
  content: string;
};

/**
 * Seed content for the journal. The database (Post model) is the live source —
 * these are upserted by slug on `npm run db:seed`, then owned by the admin:
 * editable and deletable there without ever being overwritten from here.
 */
export const posts: Post[] = [
  {
    slug: "psychology-astrology-tarot-self-reflection",
    title:
      "Psychology, Astrology & Tarot: Can they work together for self-reflection?",
    excerpt:
      "Many people are searching for more than stress relief — they're searching for meaning. Where psychology, astrology, and tarot can genuinely meet, and where they can't.",
    category: "Reflection",
    publishedAt: "2026-07-18",
    readingMinutes: 6,
    coverAlt: "Soft morning light falling across an open notebook",
    content: `
<p>In today's fast-moving world, many people are searching for more than stress relief — they're searching for meaning. Questions like <em>"Why do I keep repeating the same patterns?"</em>, <em>"Why do I feel stuck?"</em>, or <em>"What direction should I take?"</em> often lead people to explore both psychology and spiritual practices.</p>
<p>But can psychology, astrology, and tarot work together? The answer depends on how they are used.</p>
<h2>Psychology: the foundation</h2>
<p>Psychology is based on scientific research. It helps us understand how our thoughts, emotions, beliefs, and behaviours influence our mental well-being.</p>
<p>Therapies such as Cognitive Behaviour Therapy (CBT) teach practical skills to:</p>
<ul>
<li>Challenge negative thinking</li>
<li>Reduce anxiety</li>
<li>Improve emotional regulation</li>
<li>Build healthier relationships</li>
<li>Increase self-awareness</li>
</ul>
<p>Psychology focuses on helping people develop coping strategies and make informed choices.</p>
<h2>Astrology: a tool for reflection</h2>
<p>Many people find astrology meaningful because it offers a symbolic way to think about personality traits, life themes, and relationships.</p>
<p>Whether or not someone believes astrology has predictive value, discussing a birth chart can encourage reflection by prompting questions such as:</p>
<ul>
<li>What are my strengths?</li>
<li>Which habits keep repeating?</li>
<li>How do I respond to challenges?</li>
<li>What values matter most to me?</li>
</ul>
<p>These conversations can support self-awareness when approached thoughtfully, rather than as certainty.</p>
<h2>Tarot: a mirror, not a prediction</h2>
<p>Tarot cards are often misunderstood. At Serene Steps, tarot is not used to predict fixed outcomes. Instead, the images and symbols on the cards act as prompts for reflection and conversation.</p>
<p>For example, a card may encourage someone to think about:</p>
<ul>
<li>Fear versus courage</li>
<li>Letting go of unhealthy patterns</li>
<li>Personal values</li>
<li>Emotional balance</li>
<li>Decision-making</li>
</ul>
<p>Rather than providing answers, tarot can help people explore questions they may not have considered.</p>
<h2>A balanced approach</h2>
<p>Imagine someone struggling with career uncertainty. A counselling session may identify self-doubt, perfectionism, or fear of failure. An optional astrology discussion might explore personality themes that resonate with the client. A tarot reflection could open a conversation about hopes, fears, and possible paths forward.</p>
<p>Together, these approaches can encourage deeper self-reflection while keeping practical decision-making grounded in psychological principles.</p>
<h2>What we believe</h2>
<p>At Serene Steps, your mental health comes first.</p>
<p>Psychological counselling provides the foundation for emotional well-being. Astrology and tarot are available only for clients who find them personally meaningful and wish to use them as reflective tools — <strong>not as scientific assessments, and not as guarantees about the future.</strong></p>
<p>Every meaningful journey begins with understanding yourself. And sometimes, the first step toward healing is simply giving yourself permission to pause, reflect, and grow.</p>
<blockquote>Healing isn't about predicting tomorrow. It's about understanding yourself today.</blockquote>
`,
  },
  {
    slug: "the-first-step-into-therapy",
    title: "The first step into therapy — and why it's the hardest",
    excerpt:
      "What actually happens when you start therapy, why the first step feels so heavy, and how to tell whether a counsellor is the right fit for you.",
    category: "Getting started",
    publishedAt: "2026-06-28",
    readingMinutes: 7,
    coverAlt: "A quiet doorway opening onto soft morning light",
    content: `
<p>Starting therapy usually begins with one unhurried conversation. You share what has brought you, as much or as little as you like, and the counsellor listens, asks gentle questions and explains how the work could go. You don't need to prepare, have the right words or be in crisis. For most people, the hardest part is simply reaching out.</p>
<p>If you've found your way to this page, chances are you've been thinking about reaching out for a while. Maybe for weeks. Maybe for years. That quiet, circling consideration is itself a kind of courage — and it deserves gentleness, not judgment.</p>
<p>People often imagine the first session as an exam they might fail. It isn't. There's nothing you need to prepare, no tidy story you have to tell, no right way to feel. This guide walks through what therapy actually is, what tends to happen when you begin, and how to tell whether a counsellor is right for you.</p>
<h2>What is therapy, really?</h2>
<p>Therapy, also called counselling or talking therapy, is a series of confidential conversations with a trained professional about your thoughts, feelings and patterns. The aim isn't to hand you advice. It's to help you understand what's happening and find ways forward that fit your life. You don't need a diagnosis to begin.</p>
<p>The US National Institute of Mental Health (NIMH) describes psychotherapy as treatments that help a person <a href="https://www.nimh.nih.gov/health/topics/psychotherapies">identify and change troubling emotions, thoughts, and behaviors</a>, with the broad goals of easing symptoms, supporting daily life and improving quality of life. The NHS puts counselling even more simply: you talk about your thoughts, feelings and life experiences, and the therapist <a href="https://www.nhs.uk/tests-and-treatments/talking-therapies/">listens and helps you find your own solutions</a>.</p>
<p>A few words you'll come across:</p>
<ul>
<li><strong>Counselling</strong> often focuses on a particular difficulty or season of life, such as stress, grief, a relationship or a big decision.</li>
<li><strong>Psychotherapy</strong> is the broader term for talking treatments, and sometimes goes deeper into long-standing patterns.</li>
<li><strong>Assessment</strong> uses structured questionnaires and tests to understand something specific, such as a child's development or a young person's career interests.</li>
</ul>
<p>In practice the words overlap, and you don't need to know which one you need before you get in touch.</p>
<h2>Do I need to be in crisis to start therapy?</h2>
<p>No. Many people start therapy because something has felt heavy for a while, not because everything has fallen apart. Stress that won't lift, a loss, a relationship under strain, or simply feeling stuck are all good reasons. Reaching out early, before things build up, is often easier than waiting until you feel you have no choice.</p>
<p>NIMH lists some of the reasons people seek therapy, including:</p>
<ul>
<li>Severe or long-term stress from work or a family situation</li>
<li>The loss of a loved one, or relationship and family problems</li>
<li>Changes in sleep or appetite, or low energy</li>
<li>Losing interest or pleasure in things you used to enjoy</li>
<li>Ongoing irritability, excessive worry, or a sense of hopelessness that won't go away</li>
</ul>
<p>The same guidance makes a sensible point: changes in mood or concentration can sometimes come from a physical health issue, so it can help to see a doctor as well, to rule that out.</p>
<p>If you're an adult wondering whether any of this applies to you, our page on <a href="/services/individuals">individual counselling</a> lists the kinds of things people bring.</p>
<h2>Why does the first step feel so hard?</h2>
<p>The first step feels heavy because reaching out means admitting, even just to yourself, that something matters enough to change. That's vulnerable. Add worries about being judged, not knowing what to say, or feeling your problems aren't "big enough", and it's no wonder so many people wait for months or years.</p>
<p>A few of the thoughts that keep people circling:</p>
<ul>
<li><em>"Other people have it worse."</em> Therapy isn't a competition. Your difficulty deserves attention because it's affecting you.</li>
<li><em>"I should be able to handle this myself."</em> Asking for support is one way of handling it.</li>
<li><em>"What will people think?"</em> Stigma is real. The World Health Organization names social stigma among the <a href="https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders">barriers that keep people with anxiety from care</a>, alongside not knowing that it's treatable. What you share in counselling stays confidential.</li>
<li><em>"I won't know what to say."</em> You don't have to. Finding the words is part of the work, and helping you find them is the counsellor's job.</li>
</ul>
<p>But naming something is also the beginning of loosening its grip.</p>
<h2>What happens in the first counselling session?</h2>
<p>Mostly, it's a conversation. You and the counsellor get to know each other, you share what's bringing you here, and together you begin to understand what you're hoping for. You'll also hear how sessions work, what stays confidential, and what happens next. You're never asked to share more than you're ready to.</p>
<p>Most first sessions touch on some version of these questions:</p>
<ul>
<li>What's been happening, and how long has it been going on?</li>
<li>How is it affecting your sleep, work or studies, and relationships?</li>
<li>What have you already tried, and what helped, even a little?</li>
<li>What would you like to be different?</li>
</ul>
<h3>What you don't have to do</h3>
<ul>
<li>There's no pressure to relive anything you're not ready to.</li>
<li>You don't have to tell your whole story in one go.</li>
<li>You don't have to commit to a set number of sessions.</li>
<li>You can ask questions about how we work at any point.</li>
<li>You get to notice whether it feels like the right fit.</li>
</ul>
<p>Confidentiality is explained near the start. What you share stays private, with rare and specific limits, for example where there's a serious risk of harm to you or someone else. You'll know where you stand before you begin.</p>
<h2>How do I know if a counsellor is the right fit?</h2>
<p>You'll usually know by how you feel in the room: heard, unhurried and not judged. NIMH notes that <a href="https://www.nimh.nih.gov/health/topics/psychotherapies">rapport and trust are essential</a>, because the conversations are deeply personal. It's reasonable to ask questions before you start, and it's fine to say if something isn't working. A good counsellor will welcome that.</p>
<p>Questions worth asking in a first call or session:</p>
<ul>
<li><strong>Are you registered, and with whom?</strong> In India, the Rehabilitation Council of India (RCI) keeps a register that includes psychologists. Ms. Isha, who founded Serene Steps, is an RCI-registered psychologist and counsellor (CRR No. B136702).</li>
<li><strong>How do you usually work, and why?</strong></li>
<li><strong>How will we know if it's helping?</strong></li>
<li><strong>What happens if it doesn't feel helpful?</strong></li>
<li><strong>How are fees and cancellations handled?</strong></li>
</ul>
<p>If you'd like to test the fit before committing to anything, Serene Steps offers a free 15-minute intro call: a short, no-pressure conversation to see whether working together feels right.</p>
<h2>Should I choose online, phone or in-person sessions?</h2>
<p>Choose whichever makes it easiest for you to speak freely. Some people settle best in a calm room away from home; others open up more from their own space, or need the flexibility of a call. The NHS notes that talking therapies can happen in person or through a video or phone call.</p>
<p>At Serene Steps, you can meet in person at the practice in Dhakoli, Zirakpur, by online video call, or by phone or WhatsApp call, depending on the type of session. If you live outside the tricity or your days are packed, our page on <a href="/counselling/online-counselling">online counselling</a> explains how sessions from home work.</p>
<h2>How can I prepare for my first session?</h2>
<p>You don't need to prepare anything. If it helps you feel steadier, jot down a few notes beforehand: what prompted you to reach out, one thing you'd like to be different, and any questions you have. Bring them, read from them, or ignore them entirely. Whatever you arrive with is enough.</p>
<ul>
<li><strong>For online or phone sessions:</strong> find a private spot where you won't be overheard, and use headphones if you can.</li>
<li><strong>For in-person sessions:</strong> the address and directions are shared once your time is confirmed.</li>
<li><strong>About fees:</strong> these are shown when you book or shared before your first session, so there are no surprises.</li>
</ul>
<p>Feeling nervous is normal. You can say so at the start; many people do, and saying it out loud often eases the first few minutes.</p>
<h2>Where to go from here</h2>
<p>Healing isn't about fixing what is broken; it's about discovering the strength that was already inside you. We're just here to help you find the way — one step at a time.</p>
<p>When you feel ready, you can <a href="/book">request a session or a free intro call</a>. Every request is read personally by Ms. Isha, and nothing is set until she confirms it with you. If you have questions first, the <a href="/faq">FAQ</a> may answer them. And if you're in crisis or feel unsafe right now, please don't wait for an appointment: use the helplines below.</p>
`,
  },
  {
    slug: "anxiety-and-overthinking",
    title: "When your mind won't stop: gentle ways back to the present",
    excerpt:
      "What overthinking is, why it feels like protection, gentle ways back to the present (including at night), and when anxiety is worth talking through.",
    category: "Anxiety",
    publishedAt: "2026-06-10",
    readingMinutes: 7,
    coverAlt: "Calm water with soft ripples catching the light",
    content: `
<p>You usually can't think your way out of overthinking, but you can step out of it. Noticing the loop, naming it, and gently bringing your attention back to your body and the room around you gives an anxious mind some breathing space. With practice, and sometimes with support, the loops get shorter and lose some of their grip.</p>
<p>Anxiety loves a story about the future. It replays conversations, rehearses worst cases, and convinces us that if we just think hard enough, we'll finally feel safe. But overthinking rarely delivers the certainty it promises.</p>
<p>This guide explains what overthinking is, why it feels so convincing, a few soft and practical ways back to the present, and when it's worth reaching out for support.</p>
<h2>What is overthinking?</h2>
<p>Overthinking is going over the same thoughts again and again without reaching a decision or feeling any better. It usually takes two forms: <strong>worry</strong>, which runs ahead into "what if" futures, and <strong>rumination</strong>, which circles back over things already said or done. Both feel productive in the moment. Neither tends to move you forward.</p>
<p>It can sound like:</p>
<ul>
<li>Replaying a message you sent, word by word, hunting for what might have gone wrong.</li>
<li>Planning every way a meeting, an exam or a family conversation could go badly.</li>
<li>Lying awake asking "why did I say that?" or "what if they're upset with me?"</li>
<li>Struggling with small decisions because every option seems to carry a risk.</li>
</ul>
<h2>Why does overthinking feel like it's helping?</h2>
<p>Overthinking feels helpful because it looks like preparation. If you consider every outcome, surely nothing can take you by surprise. But real problem-solving ends in a decision or an action, while overthinking circles back to where it started. The relief it offers is brief, and the next loop often begins soon after.</p>
<p>A simple check, after a few minutes of thinking: <em>is there a next step here I can actually take?</em> If yes, take it, or write it down for later. If the honest answer is no, you're probably in a loop rather than solving a problem, and that's your cue to try something different.</p>
<h2>Is overthinking a sign of an anxiety disorder?</h2>
<p>Not necessarily. Everyone worries sometimes, and overthinking on its own isn't a diagnosis. The difference is usually about intensity and impact: the NHS says generalised anxiety disorder is more likely if you feel anxious most of the time and it affects your everyday life. Only a qualified professional can assess that properly.</p>
<p>The World Health Organization describes anxiety disorders as fear and worry that is <a href="https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders">both intense and excessive</a>, hard to control, and disruptive to family, social, school or working life. It calls them the world's most common mental disorders, affecting an estimated 470 million people in 2023, and it also notes that highly effective treatments exist.</p>
<p>Anxiety isn't only in your head. The <a href="https://www.nhs.uk/mental-health/conditions/generalised-anxiety-disorder-gad/">NHS lists symptoms</a> such as:</p>
<ul>
<li>Difficulty sleeping</li>
<li>Feeling restless or irritable, or finding it hard to concentrate</li>
<li>Getting tired easily, and feeling tense</li>
<li>Stomach problems</li>
<li>A noticeable or unusual heartbeat (palpitations)</li>
</ul>
<p>Physical symptoms like these are worth mentioning to a doctor too, so that other causes can be ruled out.</p>
<h2>How do I notice the loop without fighting it?</h2>
<p>Start by naming it rather than arguing with it. Pushing thoughts away tends to make them louder, while a quiet label puts a little distance between you and the worry. You're not trying to make the thoughts disappear. You're practising noticing them, so they stop running the show unobserved.</p>
<p>You don't have to win an argument with your anxious mind. Often the kindest move is simply to notice: <em>Ah, I'm in the loop again.</em> That small moment of awareness creates a little space — and space is where choice lives.</p>
<p>A few ways to practise:</p>
<ul>
<li>Add "I'm having the thought that…" in front of the worry. "I'm having the thought that I'll fail" lands differently from "I'll fail."</li>
<li>Give the loop a nickname, like "the late-night committee" or "the replay channel." A little lightness helps.</li>
<li>Notice the pattern rather than the content: when does it start, and what tends to set it off?</li>
</ul>
<h2>How can I come back to my body when worry takes over?</h2>
<p>Use your senses and your breath as anchors. Worry lives in the future; your body lives in the present. Feeling your feet on the floor, slowing your out-breath, or naming what you can see gives your attention somewhere real to land, and gives your nervous system a chance to settle.</p>
<p>Gentle anchors can help you return:</p>
<ul>
<li>Feel your feet on the floor and name three things you can see.</li>
<li>Let your out-breath be a little longer than your in-breath.</li>
<li>Hold something warm and notice its weight in your hands.</li>
</ul>
<p>The NHS describes a simple <a href="https://www.nhs.uk/mental-health/self-help/guides-tools-and-activities/breathing-exercises-for-stress/">calming breathing exercise</a>: get comfortable, breathe in gently through your nose and out through your mouth, and if it helps, count steadily from one to five on each breath. Keep going for at least five minutes. You'll get the most from it by making it part of your daily routine, not only saving it for hard moments.</p>
<p>None of this makes the worry wrong or shameful. It simply reminds your nervous system that, right now, in this moment, you are okay.</p>
<h2>How do I stop overthinking at night?</h2>
<p>Give your worries somewhere to go before bed, so they aren't waiting for the lights to go off. Writing them down, setting aside a short "worry time" earlier in the evening, and keeping a calm wind-down routine can all help. If you can't settle, getting up briefly often works better than wrestling with the loop.</p>
<ul>
<li><strong>Do a brain dump.</strong> Before bed, write every worry on paper. Next to each, note one small next step, or "nothing to do tonight."</li>
<li><strong>Book a worry time.</strong> Pick fifteen minutes earlier in the evening. When a worry turns up later, tell it, kindly, "not now. I'll think about you tomorrow at seven."</li>
<li><strong>Put the phone down.</strong> Late-night scrolling and re-reading old chats tend to feed the replay.</li>
<li><strong>Get up if you can't settle.</strong> Sit somewhere dim and quiet, do something calm, and go back to bed when you feel sleepy.</li>
</ul>
<p>If poor sleep goes on for weeks, or worry keeps you awake most nights, that's a good reason to talk to someone.</p>
<h2>How can counselling help with anxiety and overthinking?</h2>
<p>Counselling gives you a steady place to understand what feeds your loops and to practise new ways of responding to them. Rather than simply telling you to "stop worrying", a counsellor helps you notice your patterns, work out where they come from, and build skills that make worry easier to live with and less in charge.</p>
<p>One well-researched approach is cognitive behavioural therapy (CBT). The NHS describes it as a talking therapy where a therapist <a href="https://www.nhs.uk/tests-and-treatments/cognitive-behavioural-therapy-cbt/">helps you change how you think and act</a>. In a typical CBT session you talk about situations you find difficult and how they make you think, feel and act, then work on things like:</p>
<ul>
<li>Questioning unhelpful thoughts and considering other ways of looking at things</li>
<li>Noticing emotions and physical feelings without reacting to them</li>
<li>Gradually doing things you've been avoiding</li>
</ul>
<p>The NHS lists talking therapies, usually CBT, among the main treatments for generalised anxiety disorder, with medicine as another option. Medicines are prescribed by doctors, such as a psychiatrist; counsellors don't prescribe, and counselling can sit alongside medical care.</p>
<p>Our pages on <a href="/counselling/overthinking">overthinking</a> and <a href="/counselling/anxiety">anxiety</a> explain more about how counselling can help, and <a href="/services/individuals">individual counselling</a> describes what working together looks like for adults.</p>
<h2>When should I get help for overthinking?</h2>
<p>It's worth reaching out when overthinking has stopped being an occasional visitor and started shaping your days. You don't have to wait until it feels unbearable. Support can help at any stage, and a pattern is often easier to loosen before it has settled in for years. These signs suggest it's time:</p>
<ul>
<li>You worry most days, and it has been going on for weeks or months.</li>
<li>The worry feels hard to control, even when you know it's out of proportion.</li>
<li>It's affecting your sleep, work, studies or relationships.</li>
<li>You've started avoiding people, places or decisions because of it.</li>
<li>You're leaning on alcohol, constant reassurance or endless scrolling to cope.</li>
</ul>
<p>If you're having thoughts of harming yourself, or you feel unsafe, please don't wait for an appointment. If you're in crisis, use the helplines below to talk to someone today.</p>
<h2>Where to go from here</h2>
<p>If the loop feels relentless, that's worth exploring with support — not because you're failing, but because you deserve to feel steadier.</p>
<p>A free 15-minute intro call is a gentle place to start. You can <a href="/book">request one here</a>; Ms. Isha reads every request herself, and nothing is set until she confirms it with you. Until then, try one anchor from this page the next time the loop starts, and notice what changes, even slightly.</p>
`,
  },
  {
    slug: "boundaries-without-guilt",
    title: "Setting boundaries without the guilt",
    excerpt:
      "If saying 'no' leaves you feeling selfish, you're not alone. Boundaries aren't walls — they're the doorways that let real closeness in.",
    category: "Relationships",
    publishedAt: "2026-05-22",
    readingMinutes: 4,
    coverAlt: "A hand resting gently on a wooden gate",
    content: `
<p>For many people — especially those who learned early that love had to be earned — boundaries feel dangerous. Saying no can trigger a wave of guilt so strong it's easier to just say yes and quietly resent it later.</p>
<h2>A boundary is information, not rejection</h2>
<p>A boundary simply tells someone how to be close to you. "I can't talk tonight, but I'd love to tomorrow" isn't a door slammed shut — it's a door held open on honest terms.</p>
<h2>The guilt is old, not accurate</h2>
<p>That guilty feeling is often a memory, not a fact. It made sense once, in relationships where your needs weren't safe. It doesn't have to run the show now.</p>
<ul>
<li>Start small, with lower-stakes moments.</li>
<li>Keep it kind and clear — you don't owe a lengthy defense.</li>
<li>Expect the guilt to show up, and let it pass without obeying it.</li>
</ul>
<p>Boundaries aren't walls. They're the shape that lets a relationship hold real closeness — the kind that doesn't cost you yourself.</p>
`,
  },
  {
    slug: "supporting-a-teen-who-shuts-down",
    title: "Supporting a teenager who's shutting down",
    excerpt:
      "Why teens go quiet, how to tell normal privacy from something more, what to say and avoid, and how to suggest counselling so it feels like support.",
    category: "Parenting",
    publishedAt: "2026-05-04",
    readingMinutes: 7,
    coverAlt: "Two mugs on a kitchen table in warm afternoon light",
    content: `
<p>When a teenager shuts down, the most helpful thing is usually steady, low-pressure presence. Stay available, listen more than you correct, and let connection happen in small everyday moments rather than big talks. Withdrawal is often a sign of overwhelm, not rejection. If it lasts for weeks or affects sleep, school or friendships, it's worth getting support.</p>
<p>When your once-chatty child starts closing their door — literally and emotionally — it can feel like grief. You want to reach them, but every question seems to push them further away.</p>
<p>This guide looks at why teens go quiet, how to tell ordinary teenage privacy from something that needs attention, what tends to help, and how to suggest counselling in a way that feels like support rather than punishment.</p>
<h2>Why do teenagers shut down?</h2>
<p>Teenagers often shut down because they're dealing with more than they can put into words. Adolescence brings fast physical, emotional and social change, and many teens are also juggling exams, friendships, comparison and questions about who they are. Going quiet can be a way of coping, of protecting their privacy, or of not wanting to worry you.</p>
<p>The World Health Organization points to <a href="https://www.who.int/news-room/fact-sheets/detail/adolescent-mental-health">pressure to conform with peers and the exploration of identity</a> among the things that can add stress during adolescence, and notes that the quality of home life and relationships with peers matter too. For many teens in India, board exams, coaching schedules and early decisions about careers sit on top of all that.</p>
<h3>Their silence isn't rejection of you</h3>
<p>Shutting down is often a sign of overwhelm, not defiance. Underneath it is usually a young person working very hard to manage feelings they don't yet have words for. Some teens also stay quiet because they worry that telling an adult will make things worse, or that they'll be lectured rather than heard.</p>
<h2>Is it normal teenage behaviour or something more?</h2>
<p>Some withdrawal is a normal part of growing up: wanting more privacy, more time with friends, and fewer questions from parents. It becomes a concern when the change is lasting, wide-ranging, or getting in the way of daily life. A useful rule of thumb: notice how long it has gone on and how many areas of life it touches.</p>
<p>The US National Institute of Mental Health (NIMH) encourages teens to talk to a trusted adult if they've been <a href="https://www.nimh.nih.gov/health/publications/teen-depression">feeling sad most of the time for a few weeks or longer</a> and can't concentrate or enjoy the things they used to. The signs it lists include:</p>
<ul>
<li>Often feeling sad, anxious, worthless or "empty"</li>
<li>Losing interest in activities they used to enjoy</li>
<li>Getting easily frustrated, irritable or angry</li>
<li>Withdrawing from friends and family</li>
<li>Grades dropping</li>
<li>Changes in eating or sleeping habits</li>
<li>Tiredness or memory problems</li>
</ul>
<p>You're not overreacting by paying attention. The WHO estimates that one in seven 10–19-year-olds worldwide experiences a mental health condition, and that these conditions largely go unrecognised and untreated. A conversation with a professional can help you work out what's going on, without jumping to labels.</p>
<p>If your teen talks about suicide or self-harm, or you're worried about their immediate safety, take it seriously and act today. Don't wait for an appointment; use the helplines below.</p>
<h2>How do I get my teenager to talk to me?</h2>
<p>Make talking easy and low-stakes. Teens often open up sideways, not head-on, so the car, the kitchen or a late-night snack tend to work better than a sit-down "we need to talk." Ask open questions, listen without rushing to fix or correct, and let short, ordinary conversations count for something.</p>
<p>Connection tends to arrive in low-pressure moments:</p>
<ul>
<li>Be available without hovering.</li>
<li>Lead with curiosity, not correction.</li>
<li>Let small conversations be enough; they add up.</li>
</ul>
<p>The NHS guidance on <a href="https://www.nhs.uk/mental-health/children-and-young-adults/advice-for-parents/talk-to-your-teenager/">talking to your teenager</a> adds a few more ideas:</p>
<ul>
<li><strong>Don't judge.</strong> Start by assuming they have a good reason for what they're doing, and be curious about it.</li>
<li><strong>Don't assume you know what's wrong.</strong> Instead of "Are you being bullied?", the NHS suggests something like: "I've been worried about you. You do not seem your usual self…"</li>
<li><strong>Ask open questions.</strong> "How has your day been?" invites more than a yes or no.</li>
<li><strong>Pick your battles.</strong> If all they hear is nagging, they stop listening. Let small things go, so you're still talking when the big things come up.</li>
<li><strong>Try not to react to angry outbursts.</strong> Teens often hit out at the people they love and trust most, because they feel confused, not because they mean it.</li>
</ul>
<h2>What should I avoid when my teen goes quiet?</h2>
<p>Try to avoid anything that turns a conversation into a cross-examination. Rapid-fire questions, lectures, comparisons with siblings or cousins, and brushing their worries aside can all confirm a teen's fear that talking isn't safe. Pressure tends to push them further inward, while patience keeps the door open even when it looks closed.</p>
<ul>
<li><strong>"You have nothing to be stressed about."</strong> To them, it's real. Acknowledge the feeling first.</li>
<li><strong>"When I was your age…"</strong> It can land as a lecture, even when you mean it as empathy.</li>
<li><strong>"Look at your cousin."</strong> Comparison is already loud in many teens' lives.</li>
<li><strong>Forcing the conversation right now.</strong> If they're not ready, say you're there whenever they are, and mean it.</li>
</ul>
<p>Boundaries and safety still matter. Being gentle doesn't mean ignoring risky behaviour. It means raising it calmly and directly, and making it clear that you want to help.</p>
<h2>How do I suggest counselling to my teenager?</h2>
<p>Frame counselling as a space that belongs to them, not a punishment or a sign that something is wrong with them. Explain that it's someone outside the family to talk to, that what they share is private within clear safety limits, and give them some say in how it happens. Having a choice tends to lower resistance.</p>
<p>A calm, neutral space of their own — somewhere that's <em>theirs</em>, not yours — can help them find the words they haven't found at home. A few things make the idea easier to accept:</p>
<ul>
<li><strong>Keep it low-key.</strong> "I think it might help to have someone to talk to who isn't me" goes further than a big announcement.</li>
<li><strong>Offer choices.</strong> At Serene Steps, sessions for young people can be online or in person at the practice in Zirakpur.</li>
<li><strong>Start small.</strong> A free 15-minute intro call lets you, and them, get a feel for things first.</li>
<li><strong>Be honest about privacy.</strong> Teens open up more when they trust the space is private. Confidentiality, and its limits where there's a serious risk of harm, is explained to both of you at the start, so nobody is surprised later.</li>
</ul>
<p>Parents are involved as much or as little as helps. You can read more about <a href="/services/children-teens">counselling and assessment for children and teens</a>, and if worry seems to sit at the centre of things, our page on <a href="/counselling/anxiety">anxiety</a> may help too.</p>
<h2>How do I look after myself while supporting my teen?</h2>
<p>Look after your own steadiness, because your teen borrows it. Worrying about a child who has gone quiet is exhausting, and it's easy to swing between pushing hard and giving up. Talking things through with your partner, a friend or a professional can help you stay patient and consistent, which is what a struggling teen needs most.</p>
<p>Sometimes the silence is part of a bigger family picture: tension at home, a separation, a move, a new baby, or a loss. In those cases, <a href="/services/couples-families">family counselling</a> can help everyone be heard, not only the young person.</p>
<h2>Where to go from here</h2>
<p>And if things feel stuck, you don't have to work it out alone. That's often where we come in.</p>
<p>You can <a href="/book">request a session or a free intro call</a> whenever you're ready. Every request is read personally by Ms. Isha, and nothing is set until she confirms it with you. In the meantime, keep the door open: one unhurried cup of tea, with no agenda, can matter more than it seems.</p>
`,
  },
];

export const getPost = (slug: string) => posts.find((p) => p.slug === slug);

export const publishedPosts = () =>
  [...posts].sort(
    (a, b) => +new Date(b.publishedAt) - +new Date(a.publishedAt),
  );

export const withCover = (post: Post) => ({
  ...post,
  cover: postCover(post.slug),
});
