import { practitionerName } from "@/lib/site";
import type { JournalEntry } from "./types";

export const entry: JournalEntry = {
  slug: "the-first-step-into-therapy",
  title: "The first step into therapy — and why it's the hardest",
  seoTitle: "Starting Therapy: Your First Session",
  excerpt:
    "What actually happens when you start therapy, why the first step feels so heavy, and how to tell whether a counsellor is the right fit for you.",
  cluster: "getting-started",
  publishedAt: "2026-06-28",
  status: "PUBLISHED",
  answer:
    "Starting therapy usually begins with one unhurried conversation. You share what has brought you, as much or as little as you like, and the counsellor listens, asks gentle questions and explains how the work could go. You don't need to prepare, have the right words or be in crisis. For most people, the hardest part is simply reaching out.",
  content: `
<p>If you've found your way to this page, chances are you've been thinking about reaching out for a while. Maybe for weeks. Maybe for years. That quiet, circling consideration is itself a kind of courage, and it deserves gentleness, not judgment.</p>
<p>People often imagine the first session as an exam they might fail. It isn't. There's nothing you need to prepare, no tidy story you have to tell, no right way to feel. This guide walks through what therapy actually is, what tends to happen when you begin, and how to tell whether a counsellor is right for you.</p>
<h2>What is therapy, really?</h2>
<p>Therapy, also called counselling or talking therapy, is a series of confidential conversations with a trained professional about your thoughts, feelings and patterns. The aim isn't to hand you advice. It's to help you understand what's happening and find ways forward that fit your life. You don't need a diagnosis to begin.</p>
<p>The US National Institute of Mental Health (NIMH) describes psychotherapy as treatments that help a person <a href="https://www.nimh.nih.gov/health/topics/psychotherapies">identify and change troubling emotions, thoughts, and behaviors</a>. The NHS puts counselling even more simply: you talk about your thoughts, feelings and life experiences, and the therapist <a href="https://www.nhs.uk/tests-and-treatments/talking-therapies/">listens and helps you find your own solutions</a>.</p>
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
<p>You're far from alone in waiting. In the foreword to India's <a href="https://indianmhs.nimhans.ac.in/phase1">National Mental Health Survey</a>, NIMHANS notes that nearly 150 million Indians need mental health care, while fewer than 30 million are seeking it. In many families, "log kya kahenge" (what will people say) still carries real weight.</p>
<p>A few of the thoughts that keep people circling:</p>
<ul>
<li><em>"Other people have it worse."</em> Therapy isn't a competition. Your difficulty deserves attention because it's affecting you.</li>
<li><em>"I should be able to handle this myself."</em> Asking for support is one way of handling it.</li>
<li><em>"What will people think?"</em> Stigma is real. The World Health Organization names social stigma among the <a href="https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders">barriers that keep people with anxiety from care</a>, alongside not knowing that it's treatable. What you share in counselling stays confidential.</li>
<li><em>"I won't know what to say."</em> You don't have to. Finding the words is part of the work, and helping you find them is the counsellor's job.</li>
</ul>
<blockquote><p>Naming something is also the beginning of loosening its grip.</p></blockquote>
<h2>What happens in the first counselling session?</h2>
<p>Mostly, it's a conversation. You and the counsellor get to know each other, you share what's bringing you here, and together you begin to understand what you're hoping for. You'll also hear how sessions work, what stays confidential, and what happens next. You're never asked to share more than you're ready to.</p>
<p>Most first sessions touch on some version of these questions:</p>
<ul>
<li>What's been happening, and how long has it been going on?</li>
<li>How is it affecting your sleep, work or studies, and relationships?</li>
<li>What have you already tried, and what helped, even a little?</li>
<li>What would you like to be different?</li>
</ul>
<p>And a few things you don't have to do:</p>
<ul>
<li>There's no pressure to relive anything you're not ready to.</li>
<li>You don't have to tell your whole story in one go.</li>
<li>You don't have to commit to a set number of sessions.</li>
<li>You can ask questions about how the work goes at any point.</li>
</ul>
<p>Confidentiality is explained near the start. What you share stays private, with rare and specific limits, for example where there's a serious risk of harm to you or someone else. You'll know where you stand before you begin.</p>
<h2>How do I know if a counsellor is the right fit?</h2>
<p>You'll usually know by how you feel in the room: heard, unhurried and not judged. NIMH notes that rapport and trust are essential, because the conversations are deeply personal. It's reasonable to ask questions before you start, and it's fine to say if something isn't working. A good counsellor will welcome that.</p>
<p>Questions worth asking in a first call or session:</p>
<ul>
<li><strong>Are you registered, and with whom?</strong> In India, the Rehabilitation Council of India (RCI) keeps a register that includes psychologists. ${practitionerName()}, who founded Serene Steps, is an RCI-registered psychologist and counsellor (CRR No. B136702).</li>
<li><strong>How do you usually work, and why?</strong></li>
<li><strong>How will we know if it's helping?</strong></li>
<li><strong>What happens if it doesn't feel helpful?</strong></li>
<li><strong>How are fees and cancellations handled?</strong> Fees are shown when you book or shared before your first session.</li>
</ul>
<p>If you'd like to test the fit before committing to anything, Serene Steps offers a free 15-minute intro call: a short, no-pressure conversation to see whether working together feels right.</p>
<h2>Should I choose online, phone or in-person sessions?</h2>
<p>Choose whichever makes it easiest for you to speak freely. Some people settle best in a calm room away from home; others open up more from their own space, or need the flexibility of a call. The NHS notes that talking therapies can happen in person or through a video or phone call.</p>
<p>At Serene Steps, you can meet in person at <a href="/counselling-zirakpur">the counselling room in Dhakoli, Zirakpur</a>, by online video call, or by phone or WhatsApp call, depending on the type of session. Here's how the three tend to compare:</p>
<table><thead><tr><th>Format</th><th>Often suits you if</th><th>Worth thinking about</th></tr></thead><tbody><tr><td>In person, in the tricity</td><td>You live in the tricity and want a quiet space away from home</td><td>Travel time across Chandigarh, Mohali or Panchkula traffic</td></tr><tr><td>Online video</td><td>You're outside the tricity, or your days are packed</td><td>A private room and a steady internet connection</td></tr><tr><td>Phone or WhatsApp call</td><td>You find it easier to talk without being seen</td><td>Finding a spot where you won't be overheard</td></tr></tbody></table>
<p>In a joint family or a shared flat, privacy at home can be the deciding factor. Some people take calls from a parked car or a quiet terrace. Our page on <a href="/counselling/online-counselling">online counselling</a> explains how sessions from home work.</p>
<h2>How can I prepare for my first session?</h2>
<p>You don't need to prepare anything. If it helps you feel steadier, jot down a few notes beforehand: what prompted you to reach out, one thing you'd like to be different, and any questions you have. Bring them, read from them, or ignore them entirely. Whatever you arrive with is enough.</p>
<ul>
<li><strong>For online or phone sessions:</strong> find a private spot where you won't be overheard, and use headphones if you can.</li>
<li><strong>For in-person sessions:</strong> the address and directions are shared once ${practitionerName()} has confirmed your time with you.</li>
<li><strong>About fees:</strong> these are shown when you book or shared before your first session, so there are no surprises.</li>
</ul>
<p>Feeling nervous is normal. You can say so at the start; many people do, and saying it out loud often eases the first few minutes.</p>
<h2>Where to go from here</h2>
<p>When you feel ready, the gentlest start is often the free 15-minute intro call. You can <a href="/book">request a session or an intro call</a> at any time. Every request is read personally by ${practitionerName()}, and nothing is set until she confirms it with you. If you have questions first, the <a href="/faq">FAQ</a> may answer them.</p>
<p>Healing isn't about fixing what is broken; it's about discovering the strength that was already inside you. And if you're in crisis or feel unsafe right now, please don't wait for an appointment: use the helplines below.</p>
`,
  faqs: [
    {
      question: "What should I say in my first therapy session?",
      answer:
        "Whatever feels true right now is enough. Many people start with what made them reach out this week, or simply say they're not sure where to begin. The counsellor will ask gentle questions to help. You don't need a neat story, and you never have to share more than you're ready to.",
    },
    {
      question: "Is counselling confidential in India?",
      answer:
        "Yes. What you share in counselling stays private, and that is explained at the start of your first session. There are rare, specific limits, for example where there's a serious risk of harm to you or someone else. You'll know exactly where those limits sit before you begin, so nothing comes as a surprise.",
    },
    {
      question: "How many therapy sessions will I need?",
      answer:
        "There's no fixed number, and nobody can honestly promise one in advance. It depends on what you bring, what you hope will change and how the work feels as it goes. You don't have to commit to a set number of sessions, and you can review how things are going with your counsellor at any point.",
    },
    {
      question: "Is online counselling as good as meeting in person?",
      answer:
        "For many people, online sessions work well, and the NHS notes that talking therapies can take place in person or by video or phone call. What matters most is that you can speak freely and privately. If you're unsure, you can talk through the options during the free 15-minute intro call before choosing.",
    },
    {
      question: "What is the difference between a counsellor and a psychiatrist?",
      answer:
        "A counsellor or psychologist works through conversation: understanding what's happening and finding ways forward with you. A psychiatrist is a medical doctor who can diagnose conditions and prescribe medicine. Counsellors don't prescribe. Some people see both, and counselling can sit alongside medical care when that helps.",
    },
  ],
  sources: [
    {
      title: "Psychotherapies",
      publisher: "National Institute of Mental Health (NIMH)",
      url: "https://www.nimh.nih.gov/health/topics/psychotherapies",
    },
    {
      title: "Talking therapies",
      publisher: "NHS",
      url: "https://www.nhs.uk/tests-and-treatments/talking-therapies/",
    },
    {
      title: "Anxiety disorders (fact sheet)",
      publisher: "World Health Organization",
      url: "https://www.who.int/news-room/fact-sheets/detail/anxiety-disorders",
    },
    {
      title: "National Mental Health Survey of India (Phase 1)",
      publisher: "NIMHANS",
      url: "https://indianmhs.nimhans.ac.in/phase1",
    },
  ],
  pillar: "/services/individuals",
  related: ["/counselling/online-counselling", "/faq"],
  reviewed: "2026-12-11",
};
