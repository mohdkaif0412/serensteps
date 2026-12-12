import type { ServiceGuide } from "@/lib/content/guides/types";

/**
 * Answer-first additions rendered BELOW the client's own copy on each service
 * page (src/lib/content/services.ts). They don't repeat that copy — intro,
 * concerns and "what we help with" stay the client's — they add who it's for,
 * what a session is actually like, how the work proceeds, and the questions
 * people ask before booking.
 *
 * Never state session lengths, fees or a number of sessions here: the page
 * template renders lengths and fees from live booking data, and how many
 * sessions someone needs is genuinely unknown in advance.
 */
export const serviceGuides: Record<
  "children-teens" | "individuals" | "couples-families",
  ServiceGuide
> = {
  "children-teens": {
    answer:
      "A child psychologist helps children and teenagers make sense of feelings, behaviour, friendships and school pressure, and helps parents understand what's going on. At Serene Steps that means counselling for children and teens, early childhood developmental screening, and psychometric career assessment, in person in the tricity or online.",
    whoFor: {
      heading: "Who is child and teen counselling for?",
      answer:
        "Child and teen counselling is for young people who are struggling with feelings, behaviour, friendships, school or a big change, and for the parents who are worried about them. You don't need a diagnosis or a crisis to reach out. Parents also come for early childhood assessment, or for career assessment as stream choices approach.",
      body: [
        "Every child has hard phases, and many difficulties pass with time. The US National Institute of Mental Health suggests seeking help if a child's behaviour or emotions last for weeks or longer, cause distress for the child or family, or get in the way of school, home life or friendships.",
        "Worries in young people are common and often go unnoticed. The World Health Organization estimates that one in seven 10–19-year-olds worldwide experiences a mental health condition, and that these conditions largely remain unrecognised and untreated.",
      ],
      bullets: [
        "Children and teens finding feelings, behaviour, friendships or school hard",
        "Parents worried about a change in their child, or unsure what's typical for their age",
        "Families who'd like a developmental screening for a young child",
        "Students facing stream, subject or course choices",
      ],
    },
    sessions: {
      heading: "What happens in a child or teen counselling session?",
      answer:
        "The first meeting usually starts with a parent or guardian, to understand the concern, the child's history and what's been tried. After that, sessions are mostly with the young person, at a pace that suits their age. Younger children often work through play, drawing and activities; teenagers tend to talk.",
      body: [
        "Parents are involved as much or as little as helps: sometimes a short check-in at the end of a session, sometimes a separate conversation about what's happening at home. Sessions for children and teens are held online or in person at our counselling room in the tricity.",
        "Early childhood assessment works differently. It may involve developmental screening, observing your child, looking at a portfolio of their work and play, and talking with you about milestones. We'll explain which assessments suit your child, and why, before anything begins.",
      ],
    },
    approach: {
      heading: "How does counselling for children and teens work?",
      answer:
        "Counselling for children and teens works by building trust first, then helping the young person name what they feel and practise skills for handling it, such as calming down, speaking up or solving problems. Parents are kept involved, because what happens at home between sessions matters as much as the sessions themselves.",
      bullets: [
        "Consent: for anyone under 18, we ask for a parent or guardian's consent, and we also seek the young person's own agreement.",
        "Confidentiality: young people need privacy to speak freely, so we agree at the start what parents will and won't hear. If a child's safety is at risk, we will always act to keep them safe, and that can mean telling a parent.",
        "Skills to practise: small things to try at home or school, so progress isn't confined to the counselling room.",
        "Reviewing together: we check regularly with you and your child about what's changing and what isn't.",
      ],
      body: [
        "A developmental screening is not a diagnosis. Screening is a brief check designed to identify children who may be at risk of a developmental difficulty; where it flags something, it shows where a further specialist assessment may help. For medical assessment or medication, a paediatrician or psychiatrist is the right person, and we can work alongside them.",
      ],
    },
    faqs: [
      {
        question: "Will my child's counsellor tell me what they say in sessions?",
        answer:
          "Not word for word. Young people open up when they trust that their conversations are private, so we agree at the start what will be shared with parents, usually themes and progress rather than details. The exception is safety: if your child, or someone else, is at risk of harm, we will act on it and that may include telling you.",
      },
      {
        question: "Does my child need to agree to counselling?",
        answer:
          "A parent or guardian gives consent for anyone under 18, but counselling works best when the young person also wants to be there. If your child is reluctant, that's common. A first session can simply be about meeting and seeing how it feels, with no pressure to talk about anything difficult straight away.",
      },
      {
        question: "Is developmental screening the same as a diagnosis?",
        answer:
          "No. Developmental screening is a brief, standardised check that can flag whether a child might benefit from a closer look. It cannot diagnose a condition. If screening raises a concern, we'll explain what it means and where further specialist assessment, for example with a developmental paediatrician, may help to get a clearer picture.",
      },
      {
        question: "How should I explain counselling to my child?",
        answer:
          "Keep it simple, honest and free of blame. For a young child, something like \"a person whose job is helping kids with big feelings\" works well. For a teenager, acknowledge that things seem hard and that this is a place to talk to someone who isn't a parent or teacher. Avoid presenting it as a punishment.",
      },
      {
        question: "How many sessions will my child need?",
        answer:
          "It varies a great deal with the child, the concern and what's happening at home and school, so we don't give a fixed number at the start. We'll review progress together with you and your child at regular points, and talk openly about whether to continue, change the focus or bring the work to a close.",
      },
      {
        question: "Can children and teens have sessions online?",
        answer:
          "Yes. Sessions for children and teens are available online by video call or in person at our counselling room in the Chandigarh tricity. Some younger children find it easier to engage in a room with drawing and play materials, while many teenagers are comfortable online. We can talk through what suits your child on the free intro call.",
      },
      {
        question: "Do you prescribe medication for children?",
        answer:
          "No. Counselling and psychological assessment don't involve prescribing. If medication might help, a child psychiatrist or paediatrician is the right person to assess that, and counselling can continue alongside their care. With your consent, it helps if the professionals involved in your child's care share information so everyone is working together.",
      },
    ],
    sources: [
      {
        title: "Children and Mental Health: Is This Just a Stage?",
        publisher: "National Institute of Mental Health (NIMH)",
        url: "https://www.nimh.nih.gov/health/publications/children-and-mental-health",
      },
      {
        title: "Mental health of adolescents",
        publisher: "World Health Organization",
        url: "https://www.who.int/news-room/fact-sheets/detail/adolescent-mental-health",
      },
      {
        title: "Understanding basic concepts of developmental diagnosis in children",
        publisher: "Translational Pediatrics (via PubMed Central)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC7082247/",
      },
    ],
    relatedTopics: ["anxiety", "overthinking", "stress-burnout", "depression", "career-assessment"],
    reviewed: "2026-12-12",
  },

  individuals: {
    answer:
      "Individual counselling is one-to-one talking therapy for adults: a private, confidential space to work through anxiety, low mood, stress, grief, relationship problems or a big change with a trained professional. At Serene Steps you work with an RCI-registered psychologist counsellor, in person in the tricity, online by video, or by phone.",
    whoFor: {
      heading: "Who is individual counselling for?",
      answer:
        "Individual counselling is for adults who want a private, confidential space to work through something difficult, whether that's anxiety, low mood, grief, a relationship, a big decision or a feeling that something isn't right. You don't need a diagnosis, and you don't need to be in crisis. Wanting to feel better is reason enough.",
      body: [
        "The NHS describes counselling as a talking therapy that can help with difficult emotions such as stress, low mood, worry or anger, with life events like illness or bereavement, and with problems in relationships or at work.",
        "Some people come with a clear problem; others only know they feel stuck. Both are good places to start.",
        "Counselling isn't an emergency service. If you are thinking about ending your life or are in immediate danger, please use the crisis support listed on this page straight away.",
      ],
      bullets: [
        "Adults living with worry, overthinking, low mood or burnout",
        "Anyone grieving a loss or adjusting to a big change",
        "People who keep meeting the same patterns in relationships or at work",
        "Anyone who feels stuck and isn't sure why",
      ],
    },
    sessions: {
      heading: "What happens in an individual counselling session?",
      answer:
        "Your first session is mostly about getting to know each other: what's bringing you here, what you'd like to be different, and whether working together feels right. Later sessions are a conversation in which your counsellor listens without judgement, helps you make sense of what's happening, and works with you on practical ways forward.",
      body: [
        "You decide what to talk about, and you never have to share more than you're ready to. Some sessions are mostly talking; others include working through a specific situation, noticing patterns in your thoughts, or trying a technique you can use during the week.",
        "Between sessions, you might be invited to notice something, try a different response or jot down a few lines about your week. It's never compulsory; it simply helps the work carry into everyday life.",
        "Individual sessions are available by online video call, by phone or WhatsApp call, or in person at our counselling room in the Chandigarh tricity.",
      ],
    },
    approach: {
      heading: "How does individual counselling work?",
      answer:
        "Individual counselling works through a trusting, collaborative relationship. Together you agree what you want to change, then use evidence-based psychological approaches suited to you to understand what's keeping a difficulty going and to build skills for coping with it. Progress is reviewed together, so the work keeps pointing at what matters to you.",
      bullets: [
        "Understanding: noticing the thoughts, feelings and habits that keep a problem going.",
        "Coping: building ways to manage stress, worry and difficult emotions as they come up.",
        "Relationships: looking at how you communicate, set boundaries and ask for what you need.",
        "Direction: clarifying your values, so decisions feel more like your own.",
      ],
      body: [
        "Your counsellor won't usually tell you what to do. The aim is to help you see your situation more clearly and find answers that fit your own life and values.",
        "Counselling can be used on its own or alongside medication. If you are already seeing a psychiatrist, counselling can work alongside that care; if medication might help, we can suggest you speak to one.",
      ],
    },
    faqs: [
      {
        question: "How many counselling sessions will I need?",
        answer:
          "It varies, so we can't give you a fixed number before getting to know you. It depends on what you're working on, how long it has been going on and what you want from counselling. We'll review progress together at regular points and decide together whether to continue, change focus or finish.",
      },
      {
        question: "Is individual counselling confidential?",
        answer:
          "Yes. What you share in sessions stays private. There are a few specific situations where confidentiality has limits, most importantly if there is a serious risk of harm to you or someone else. We explain these limits clearly at the start, so you know exactly where you stand before you share anything.",
      },
      {
        question: "Do you prescribe medication?",
        answer:
          "No. Counselling is a talking therapy and doesn't involve prescribing. If you're taking medication, or wondering whether it could help, a psychiatrist is the right person to assess that. Counselling and medication are often used together, and you're welcome to continue counselling while under a psychiatrist's care.",
      },
      {
        question: "Can I have counselling online or by phone?",
        answer:
          "Yes. Individual counselling is offered by online video call, by phone or WhatsApp call, or in person at our counselling room in the Chandigarh tricity. Choose whichever helps you feel most at ease and able to speak freely. You can also switch between formats later if your circumstances change.",
      },
      {
        question: "What if I don't know what to talk about?",
        answer:
          "That's very common, and it isn't a problem. Many people arrive with a general sense that something isn't right rather than a clear question. Your counsellor will ask gentle questions to help you find a starting point, and what matters most often becomes clearer over the first few conversations.",
      },
      {
        question: "How is counselling different from talking to a friend?",
        answer:
          "A good friend listens, but they're also part of your life and have their own feelings about it. A counsellor is trained to listen without judgement, notice patterns you might not see, and help you find your own solutions. The conversation is entirely about you, and it stays confidential.",
      },
      {
        question: "How do I know if working together is a good fit?",
        answer:
          "Feeling comfortable with your counsellor matters, so it's reasonable to check before committing. You can book a free 15-minute intro call to ask questions and get a sense of how sessions work. Any booking you make is a request, and the practice confirms it with you before the session.",
      },
    ],
    sources: [
      {
        title: "Counselling",
        publisher: "NHS",
        url: "https://www.nhs.uk/mental-health/talking-therapies-medicine-treatments/talking-therapies-and-counselling/counselling/",
      },
      {
        title: "Psychotherapies",
        publisher: "National Institute of Mental Health (NIMH)",
        url: "https://www.nimh.nih.gov/health/topics/psychotherapies",
      },
    ],
    relatedTopics: [
      "anxiety",
      "depression",
      "overthinking",
      "stress-burnout",
      "grief",
      "online-counselling",
    ],
    reviewed: "2026-12-12",
  },

  "couples-families": {
    answer:
      "Couples and family counselling helps partners and family members understand the patterns behind recurring conflict, communicate more safely, and rebuild trust and closeness. Sessions focus on the relationship rather than on blaming anyone. At Serene Steps they're held in person in the tricity or online by video, so partners can join from two places if needed.",
    whoFor: {
      heading: "Who is couples and family counselling for?",
      answer:
        "Couples and family counselling is for partners and families who want to change how they relate to each other: arguing less destructively, rebuilding trust, parenting as a team or getting through a major change. You don't need to be on the brink of separating. Many people come because they want to stay close and aren't sure how.",
      body: [
        "Couples can be married or not, newly together or decades in. Family sessions might include parents and children, co-parents who live apart, or adult family members dealing with caregiving or a shared loss. Family counselling can also help when a teenager and parents keep clashing, or when the wider family is part of the strain.",
        "If there is violence, threats or fear in the relationship, joint sessions may not be safe or helpful. Please tell us privately, so we can talk about what kind of support is right first.",
      ],
      bullets: [
        "Couples, married or not, caught in the same arguments",
        "Partners rebuilding trust after a rupture or betrayal",
        "Parents and co-parents who want to work as a team",
        "Families facing in-law tension, caregiving or a major change",
      ],
    },
    sessions: {
      heading: "What happens in a couples or family session?",
      answer:
        "Couples sessions usually include both partners together, so each person can be heard with the other in the room. Early on, it can also help for each partner to have a short conversation alone. Family sessions bring together whoever is most involved in the difficulty, and that can change as the work goes on.",
      body: [
        "The first session is about understanding the relationship: what brought you here, what each of you hopes for, and the patterns that keep repeating. We also agree some ground rules, such as taking turns and pausing when things get heated, so sessions feel safe enough to be honest in.",
        "Sessions can feel intense, especially at first. That's normal, and part of the work is learning to stay in a hard conversation without it turning into the usual fight.",
        "Couples and family sessions are held online by video call or in person at our counselling room in the Chandigarh tricity.",
      ],
    },
    approach: {
      heading: "How does couples and family counselling work?",
      answer:
        "Couples and family counselling works by looking at the relationship rather than blaming one person. Your counsellor helps you see the patterns you get caught in, slow down the conversations that usually escalate, and practise new ways of listening and asking for what you need. Reviews of research find couple therapy can reduce relationship distress.",
      bullets: [
        "No sides: your counsellor's job is to help everyone feel heard, not to decide who is right.",
        "Patterns, not just incidents: the same argument about different topics usually has one shape underneath.",
        "Skills to practise: ways to listen, repair after conflict and make decisions together, tried between sessions.",
        "Shared goals: you agree what you're working towards and review it together as you go.",
      ],
      body: [
        "Sometimes one person also benefits from individual counselling, for example when anxiety, low mood or grief is spilling into the relationship. We'll talk openly about whether that would help and how the two would fit together.",
      ],
    },
    faqs: [
      {
        question: "Do both partners need to come to couples counselling?",
        answer:
          "Couples counselling works best with both partners, because the focus is on what happens between you. Early on, each partner may also have a short individual conversation. If your partner isn't ready to come, individual counselling can still help you understand your part in the pattern and decide what you want next.",
      },
      {
        question: "Will the counsellor take sides?",
        answer:
          "No. The counsellor's role is to help each person be heard and understood, not to judge who is right. That doesn't mean everything is treated as equal: if something harmful is happening, it will be named. But the aim is to change the pattern between you, not to win the argument for one person.",
      },
      {
        question: "Is couples counselling only for married couples?",
        answer:
          "No. Couples counselling is open to any couple, married or not, whether you've been together a few months or many years. Some couples come before marriage to talk through expectations; others come after a difficult event, or simply because they've drifted apart and want to feel close again.",
      },
      {
        question: "If I share something privately, will you tell my partner?",
        answer:
          "We'll agree at the start how anything shared in an individual conversation is handled, before anyone shares something private. Counsellors approach this differently, so it's a fair question to ask on the free intro call. The aim is a process that feels honest and safe for both of you.",
      },
      {
        question: "Can children take part in family counselling?",
        answer:
          "Yes, when it's helpful and appropriate for their age. Sometimes children join some sessions and parents attend others on their own, for example to work on parenting together. We'll talk with you about who should be in the room and why, and a parent or guardian's consent is needed for anyone under 18.",
      },
      {
        question: "Can we have couples counselling online?",
        answer:
          "Yes. Couples and family sessions are available by online video call or in person at our counselling room in the Chandigarh tricity. Online sessions can help when partners or family members live in different places or have difficult schedules. If you join from home, try to find a private space where you won't be overheard.",
      },
      {
        question: "How many sessions do couples usually need?",
        answer:
          "It varies with what you're working on and how long the difficulty has been going on, so we don't set a number at the start. We'll review progress together at regular points, and talk openly about whether to continue, change the focus or finish. You stay in charge of that decision throughout.",
      },
    ],
    sources: [
      {
        title: "Couple therapy in the 2020s: Current status and emerging developments",
        publisher: "Family Process (via PubMed Central)",
        url: "https://pmc.ncbi.nlm.nih.gov/articles/PMC10087549/",
      },
      {
        title: "Counselling",
        publisher: "NHS",
        url: "https://www.nhs.uk/mental-health/talking-therapies-medicine-treatments/talking-therapies-and-counselling/counselling/",
      },
      {
        title: "Psychotherapies",
        publisher: "National Institute of Mental Health (NIMH)",
        url: "https://www.nimh.nih.gov/health/topics/psychotherapies",
      },
    ],
    relatedTopics: ["stress-burnout", "online-counselling"],
    reviewed: "2026-12-12",
  },
};
