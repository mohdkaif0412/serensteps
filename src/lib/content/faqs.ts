import { practitionerName, site } from "@/lib/site";

export type Faq = {
  question: string;
  answer: string;
  category: string;
  order: number;
};

/**
 * Static FAQ content for Phase 2. In Phase 4 this is replaced by the database
 * (same shape), so the UI that consumes it won't need to change.
 */
export const faqs: Faq[] = [
  // Getting started
  {
    category: "Getting started",
    order: 1,
    question: "I've never been to therapy before. What happens first?",
    answer:
      "Taking the first step is often the hardest part, and there's no wrong way to begin. You'll start with a gentle first session where we simply get to know each other — what's bringing you here, what you're hoping for, and any questions you have. There's no pressure to share more than you're ready to.",
  },
  {
    category: "Getting started",
    order: 2,
    question: "How do I know if therapy is right for me?",
    answer:
      "You don't need to be in crisis to benefit from support. Whether you're navigating a heavy season, feeling stuck, or simply want to understand yourself better, therapy can help. If you're unsure, a first session is a low-pressure way to find out whether it feels like the right fit.",
  },
  {
    category: "Getting started",
    order: 3,
    question: "Do you work with children and teenagers?",
    answer:
      "Yes. We offer a calm, judgment-free space for young people, and we work closely with parents and carers where it's helpful. Our approach with children and teens is warm, age-appropriate, and always at their own pace.",
  },
  {
    category: "Getting started",
    order: 4,
    question: "How do I know if I need counselling?",
    answer:
      "A good sign is when something has been weighing on you for a few weeks and is starting to affect your sleep, work, studies or relationships. Ongoing worry, low mood, irritability, losing interest in things you used to enjoy, or feeling stuck after a loss or big change are all common reasons people reach out. You don't need a diagnosis or a crisis to begin. If you're unsure, the free 15-minute intro call is a gentle way to talk it through.",
  },
  {
    category: "Getting started",
    order: 5,
    question: "What if it doesn't feel like the right fit?",
    answer:
      `Say so: it's a normal and welcome part of counselling. The relationship matters, so if something isn't working, whether it's the pace, the focus or how sessions feel, tell ${practitionerName()} and it can be talked through and adjusted. You're never obliged to continue, and choosing to see someone else is completely okay. If you'd like to check the fit before committing, the free intro call is a low-pressure place to start.`,
  },
  {
    category: "Getting started",
    order: 6,
    question: "Who will I be working with?",
    answer:
      `You'll work with ${practitionerName()}, the founder of Serene Steps and an RCI-registered psychologist and counsellor. She is the practice's only counsellor, so the person you speak with on your intro call is the same person you'd see for your sessions. That continuity means you don't have to repeat your story to someone new, and she reads every booking request herself.`,
  },

  // Sessions & approach
  {
    category: "Sessions & approach",
    order: 1,
    question: "How long are sessions, and how often will we meet?",
    answer:
      "Sessions are typically 50 minutes. Many people begin weekly, then adjust the rhythm as they go. There's no fixed number of sessions — we'll regularly check in on what's working and move at a pace that feels right for you.",
  },
  {
    category: "Sessions & approach",
    order: 2,
    question: "What kind of approach do you use?",
    answer:
      "We draw on evidence-based approaches and tailor them to you rather than fitting you into a method. The heart of our work is a trusting, collaborative relationship — a place to look honestly at what's there, make sense of it, and gently work it through.",
  },
  {
    category: "Sessions & approach",
    order: 3,
    question: "Do you offer online or in-person sessions?",
    answer:
      "Both. Some people feel most comfortable meeting in person; others prefer the ease of meeting online from home. We're happy to work whichever way suits you, and you can switch if your needs change.",
  },
  {
    category: "Sessions & approach",
    order: 4,
    question: "What should I expect in my first counselling session?",
    answer:
      `Your first session is mostly a conversation about what's brought you, how it's affecting your life, and what you'd like to be different. ${practitionerName()} will explain how sessions work, what stays confidential and where its limits are, and answer any questions you have. You don't need to prepare or tell your whole story at once. Afterwards, you can take your time deciding whether you'd like to continue.`,
  },
  {
    category: "Sessions & approach",
    order: 5,
    question: "Can I choose between online, phone and in-person sessions?",
    answer:
      `Yes, depending on the type of session. In-person sessions take place at the counselling room in ${site.serviceArea}. Online sessions are held by private video call, with the link sent to you before your session, and some sessions, including individual counselling and the intro call, can also be held by phone or WhatsApp call. Choose whichever helps you speak most freely, and you can switch later if your needs change.`,
  },
  {
    category: "Sessions & approach",
    order: 6,
    question: "How many counselling sessions will I need?",
    answer:
      "There's no fixed number; it depends on what you're bringing and what you'd like to change. Some people come for a few sessions around a particular decision or difficult patch, while others find longer-term support helpful. You'll review together, regularly, how things are going and whether to continue, pause or change the rhythm. You're never locked into a set number of sessions.",
  },
  {
    category: "Sessions & approach",
    order: 7,
    question: "Can I come with my partner or my child?",
    answer:
      "Yes. Couples and family sessions are there for partners, and for parents and children who want to work on things together, such as communication, recurring conflict, trust or parenting stress. For children and teens, parents are involved as much or as little as helps the young person. If only one of you is ready to start, individual counselling is a good beginning too, and you can widen the circle later.",
  },
  {
    category: "Sessions & approach",
    order: 8,
    question: "Can I bring a friend or family member to my session?",
    answer:
      "You can ask to, and it's best to mention it when you book. Some people feel steadier with someone they trust beside them, especially at the start. It's worth keeping some time just for yourself too, because individual counselling works best as your own confidential space. If you'd like the other person to take part fully, a couples or family session may suit you better.",
  },
  {
    category: "Sessions & approach",
    order: 9,
    question: "What's the difference between a counsellor, a psychologist and a psychiatrist?",
    answer:
      "The main differences are training and whether they can prescribe medicine. A psychiatrist is a medical doctor who can diagnose mental health conditions and prescribe medication. A psychologist has postgraduate training in psychology; in India, clinical psychologists are registered with the Rehabilitation Council of India (RCI) and provide psychological assessment and therapy. A counsellor offers talking support for emotional and life difficulties. Many people see a counsellor or psychologist alongside a psychiatrist.",
  },
  {
    category: "Sessions & approach",
    order: 10,
    question: "Do you prescribe medication?",
    answer:
      "No. Counsellors and psychologists don't prescribe medication; only medical doctors, such as psychiatrists, can. If medication might help you, it may be suggested that you see a psychiatrist or your own doctor, and counselling can continue alongside that care. If you already take medication, keep following your doctor's advice, and don't stop or change it without speaking to them first.",
  },

  // Booking & payment
  {
    category: "Booking & payment",
    order: 1,
    question: "How do I book a session?",
    answer:
      "You can book directly through the Book Now button, or send us a message through the contact page and we'll help you find a time. If you're not sure where to start, just reach out — we'll guide you.",
  },
  {
    category: "Booking & payment",
    order: 2,
    question: "What if I need to cancel or reschedule?",
    answer:
      "Life happens. We simply ask for as much notice as you can give so the time can be offered to someone else. You can reschedule easily through your booking confirmation, or by getting in touch.",
  },
  {
    category: "Booking & payment",
    order: 3,
    question: "How much does counselling cost?",
    answer:
      "Fees are shown when you book, or shared with you before your first session, so you'll always know the cost before you commit. No payment is taken through this website. If you'd like to ask questions first, the 15-minute intro call is free and comes with no obligation to book further sessions, so you can find out about fees, timings and how sessions work at no cost.",
  },
  {
    category: "Booking & payment",
    order: 4,
    question: "What is the free 15-minute intro call?",
    answer:
      `It's a short, no-pressure conversation with ${practitionerName()} to see whether working together feels right. You can share a little about what's bringing you, ask about how sessions work, fees and confidentiality, and then decide whether you'd like to book. The call happens by phone or online video, costs nothing, and comes with no commitment beyond the call itself.`,
  },
  {
    category: "Booking & payment",
    order: 5,
    question: "Is my booking confirmed straight away?",
    answer:
      `No. A booking is a request until ${practitionerName()} confirms it personally. When you choose a time, it's held for you while she reviews it, and once it's confirmed you'll receive an email with the details, including the video link or the address for in-person sessions. Until that email arrives, please treat the time as requested rather than fixed.`,
  },
  {
    category: "Booking & payment",
    order: 6,
    question: "Is there a cancellation fee?",
    answer:
      "Any specific cancellation terms will be shared with you when you book, so you'll know them before your session. In general, if you need to cancel or reschedule, we simply ask for as much notice as you can give so the time can be offered to someone else. You can cancel through the private link in your confirmation email, or by getting in touch.",
  },

  // Astrology & tarot
  {
    category: "Astrology & tarot",
    order: 1,
    question: "Do I have to use astrology or tarot?",
    answer:
      "Not at all. Counselling is the foundation of everything we do, and it stands entirely on its own. Astrology and tarot are optional extras, offered only to people who find them personally meaningful — if they're not for you, simply say so and they'll never come up.",
  },
  {
    category: "Astrology & tarot",
    order: 2,
    question: "Will you predict my future?",
    answer:
      "No. We don't tell you what your future will be, and astrology and tarot are never used to predict it. They're used as reflective tools — prompts for thinking about patterns, values, hopes, and fears — always alongside evidence-based psychological support, never instead of it.",
  },
  {
    category: "Astrology & tarot",
    order: 3,
    question: "How does a reflective session actually work?",
    answer:
      "It's a conversation. A birth chart or a spread of cards gives us something to think with, and we connect what it raises to psychological ideas — attachment, emotional regulation, coping patterns, decision-making. You leave with clearer questions and practical direction, not a forecast.",
  },

  // Privacy & confidentiality
  {
    category: "Privacy & confidentiality",
    order: 1,
    question: "Is what I share kept private?",
    answer:
      "Yes. What you share in sessions is confidential. We'll always explain the rare, specific circumstances where confidentiality may be limited (for example, where there's a serious risk of harm) so you know exactly where you stand from the start.",
  },
  {
    category: "Privacy & confidentiality",
    order: 2,
    question: "How is my personal information handled?",
    answer:
      "Your information is stored securely and only used to provide your care. We never share your details for marketing, and you can ask us about what we hold at any time. You can read more on our privacy page.",
  },
  {
    category: "Privacy & confidentiality",
    order: 3,
    question: "Are there limits to confidentiality?",
    answer:
      "Yes, a few, and they're explained at the start so you know where you stand. What you share stays private, but confidentiality may be limited where there's a serious risk of harm to you or someone else, including a risk to a child's safety, or where the law requires information to be shared. If you're unsure how something would be handled, you can always ask before you share it.",
  },
  {
    category: "Privacy & confidentiality",
    order: 4,
    question: "Will parents be told what my teenager says in sessions?",
    answer:
      "Usually not in detail. Young people tend to open up when sessions feel private, so the details of what a teen shares are kept confidential, while parents stay involved in the bigger picture as much as helps. The exception is safety: if there's a serious risk of harm to the young person or someone else, that will be shared with the people who need to know. How this works is explained to both of you at the start.",
  },

  // About the practice
  {
    category: "About the practice",
    order: 1,
    question: "Where is Serene Steps located?",
    answer:
      `${site.name} is at ${site.addressLine}, within easy reach of Chandigarh, Mohali and Panchkula. Directions are shared once your in-person session is confirmed. If travelling isn't easy, you can also meet by online video call, and some sessions, including individual counselling, can be held by phone or WhatsApp call.`,
  },
  {
    category: "About the practice",
    order: 2,
    question: "Do you work with people outside the tricity?",
    answer:
      "Yes. Online video sessions mean you can work with Serene Steps from elsewhere in India, as long as you have a private space and a reliable connection, and some sessions can also be held by phone or WhatsApp call. People from across the Chandigarh tricity are welcome in person at the practice. If you live outside India, please get in touch first to check what's possible.",
  },
  {
    category: "About the practice",
    order: 3,
    question: "What does RCI registration mean?",
    answer:
      `It means a professional is listed on the Central Rehabilitation Register kept by the Rehabilitation Council of India (RCI), the statutory body that regulates training for rehabilitation professionals in India, including psychologists. ${practitionerName()} is an RCI-registered psychologist and counsellor, CRR No. B136702. Registration shows that a professional holds a recognised qualification, and you're always welcome to ask about it.`,
  },
];

/** Preserve first-seen category order, then sort items within each by `order`. */
export function groupFaqsByCategory(items: Faq[]) {
  const groups: { category: string; items: Faq[] }[] = [];
  for (const faq of items) {
    let group = groups.find((g) => g.category === faq.category);
    if (!group) {
      group = { category: faq.category, items: [] };
      groups.push(group);
    }
    group.items.push(faq);
  }
  for (const group of groups) group.items.sort((a, b) => a.order - b.order);
  return groups;
}

/** Page furniture for /faq — the closing note and the related-reading band. */
export const faqPage = {
  /** Last change to this page's copy (the questions themselves are database rows), `YYYY-MM-DD`. Bump it when you edit the copy (see src/lib/content-date.ts). */
  updated: "2026-12-12",
  seo: {
    // Not "Starting therapy…": the first-step article owns that search.
    title: "Counselling FAQ: Fees, Privacy & Booking",
    description: `Common questions about counselling at ${site.name}: booking, fees, first sessions, confidentiality, and how astrology and tarot are kept separate.`,
  },
  eyebrow: "Common questions",
  /** The h1. */
  title: "Counselling questions, gently answered",
  intro:
    "It's completely normal to have questions before you begin. Here are some of the ones we hear most — and if yours isn't here, we'd love to hear from you.",
  stillAsking: {
    heading: "Still have a question?",
    text: "There's no such thing as a silly question when it comes to your wellbeing. Reach out and we'll answer honestly.",
    cta: "Get in touch",
    whatsapp: "Or message us on WhatsApp",
  },
  related: {
    eyebrow: "The work itself",
    heading: "Read more about how we help",
  },
} as const;
