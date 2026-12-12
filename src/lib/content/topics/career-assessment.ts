import type { Topic } from "@/lib/content/guides/types";

/**
 * /counselling/career-assessment — career counselling & psychometric testing.
 *
 * Deliberately silent on test names, session length, fees and report
 * turnaround: the template renders the live session data, and which tests suit
 * a person is decided case by case. Every claim about what tests measure is
 * sourced (NCERT's psychology textbook defines aptitude, interest and
 * personality in exactly these terms).
 */
export const topic: Topic = {
  slug: "career-assessment",
  metaTitle: "Career Counselling & Psychometric Assessment",
  metaDescription:
    "Career counselling with psychometric tests for students and adults: aptitude, interests, personality, a written report and 1:1 session. Tricity or online.",
  eyebrow: "Career counselling & assessment",
  h1: "Career counselling & psychometric assessment in the Chandigarh tricity and online",
  label: "Career assessment",
  forWhom: "Students choosing a stream, subject or course, and adults weighing a change of career",
  summary:
    "Career counselling with psychometric assessment helps a student or adult understand their aptitudes, interests and personality, then turn that understanding into realistic next steps. You take standardised tests, receive a written career report, and talk it through one-to-one, so the results become a personalised roadmap rather than a label. Sessions are online or in person in the tricity.",
  sections: [
    {
      heading: "What is a psychometric career assessment?",
      answer:
        "A psychometric career assessment uses standardised psychological tests to measure things that matter for career choices, such as aptitude, interests and personality. Scores are compared against a reference group, then interpreted by a qualified professional, so you get a structured picture of strengths and preferences instead of a guess.",
      body: [
        "NCERT's psychology textbook describes a psychological test as an objective and standardised measure of a person's mental and behavioural characteristics, and notes that such tests are widely used for guidance. Standardised means everyone takes the test under the same conditions and is scored the same way, which is what makes the results comparable.",
      ],
    },
    {
      heading: "What do aptitude, interest and personality tests tell you?",
      answer:
        "Each type of test answers a different question. Aptitude tests look at your potential to learn particular skills, interest inventories look at the activities you prefer, and personality measures look at your typical ways of thinking and behaving. None of them names a career by itself; read together, they help narrow the options worth exploring.",
      body: [
        "NCERT puts it simply: to succeed in a field, a person needs both aptitude and interest. Either one without the other is worth knowing about before choosing a stream or course.",
      ],
      table: {
        caption: "What each kind of career assessment can and can't tell you",
        columns: ["Assessment", "What it looks at", "What it can tell you", "What it can't tell you"],
        rows: [
          [
            "Aptitude",
            "Potential for acquiring specific skills, such as verbal, numerical or mechanical reasoning",
            "Areas where training is likely to pay off",
            "Whether you'll enjoy that work, or how hard you'll choose to work at it",
          ],
          [
            "Interest",
            "Which kinds of activities you prefer over others",
            "Subjects and fields you're likely to find satisfying",
            "Whether you currently have the skills those fields need",
          ],
          [
            "Personality",
            "Relatively enduring traits, such as how outgoing or steady you tend to be",
            "Work settings and styles that may suit you",
            "Which career is right; traits fit many careers",
          ],
          [
            "Counselling conversation",
            "Your values, goals, circumstances and family expectations",
            "How to weigh the test results against real life",
            "Anything with certainty: plans change as people grow",
          ],
        ],
      },
    },
    {
      heading: "What happens during a career assessment with us?",
      answer:
        "You begin by talking about what you're trying to decide and what you already know about yourself. You then take a set of psychometric tests, which are scored and written up in a career report. Finally, a one-to-one counselling session goes through the report with you and turns it into a personalised roadmap.",
      bullets: [
        "A first conversation about your question: a stream after Class 10, a course after Class 12, or a change at work.",
        "Psychometric tests chosen for your age and your question. We'll explain which assessments suit you or your child, and why.",
        "A written career report that sets out the results in plain language.",
        "A one-to-one session to talk the report through and connect it to your plans.",
        "A personalised roadmap: options worth exploring, with practical next steps.",
      ],
    },
    {
      heading: "Who is career counselling for?",
      answer:
        "Career counselling suits anyone facing a decision about study or work who wants more than opinions to go on. That includes students choosing a stream or subjects, those deciding on a course or college, graduates unsure where to begin, and working adults thinking about a change. Parents are welcome to be part of the process.",
      body: [
        "For a student under 18, we need a parent or guardian's consent, and we also want the young person's own agreement. They are the one living with the choice, so their voice comes first, with parents joining for the parts that involve the whole family.",
      ],
    },
    {
      heading: "What can a career test not tell you?",
      answer:
        "A career test can't tell you the one right job, predict your future or decide for you. Results describe you at one point in time, and interests and skills keep developing. Treat the report as good evidence to think with, weighed alongside your marks, your values and your circumstances, not as a verdict.",
      body: [
        "Be cautious of quizzes that promise your perfect career in a few minutes. Many free online tests haven't been standardised, so their scores have nothing reliable to be compared against. A psychometric assessment is interpreted by a qualified psychologist who talks it through with you, rather than handing over a list of jobs.",
        "If the results surprise you or don't match what you hoped, that is worth talking about rather than ignoring.",
        "Once you have a shortlist, the Government of India's National Career Service portal offers career information and counselling resources that can help you research each option further.",
      ],
    },
  ],
  whenToReachOut: [
    "A stream, subject or course decision is coming up and you feel stuck between options.",
    "You and your family disagree about the right path and conversations keep ending in arguments.",
    "You're working but feel you're in the wrong field and don't know what would suit you better.",
    "Worry about exams, results or your future is affecting sleep, appetite, mood or concentration.",
  ],
  faqs: [
    {
      question: "At what age is a career assessment useful?",
      answer:
        "Many families come when stream or subject choices are approaching, often between Class 9 and Class 12, but college students and working adults come too. Psychometric tests are designed for particular age groups, so we choose ones suited to the person's age and stage, and explain why.",
    },
    {
      question: "Can a psychometric test find the perfect career for my child?",
      answer:
        "No, and it's best to be wary of anyone who promises that. A well-chosen test gives reliable information about aptitudes, interests and personality, which helps narrow the options. The decision still rests on your child's values, marks, opportunities and what they want, and the counselling session is where all of that is weighed together.",
    },
    {
      question: "What do I receive at the end of the assessment?",
      answer:
        "You receive a written career report explaining the results in plain language, a one-to-one counselling session to go through it, and a personalised roadmap of options and practical next steps. You're welcome to question anything in the report that doesn't feel like you.",
    },
    {
      question: "Can the career assessment be done online?",
      answer:
        "Yes. Career and psychometric assessment can be done by online video call or in person at our counselling room in the Chandigarh tricity. You choose the format when you request a time, and the practice then confirms the booking with you. The free 15-minute intro call is a good place to ask questions first.",
    },
    {
      question: "Do parents need to attend the session?",
      answer:
        "For students under 18, a parent or guardian gives consent and is usually involved, especially when the report and roadmap are discussed. We also make space for the young person to speak for themselves. Adults usually attend on their own, unless they'd like someone with them.",
    },
    {
      question: "What if career stress is affecting my child's mental health?",
      answer:
        "It's worth taking seriously. If worry about exams or the future is affecting sleep, mood or confidence, counselling can help alongside the assessment. If your child talks about harming themselves or wanting to die, seek urgent help straight away using the crisis support listed on this page.",
    },
  ],
  sources: [
    {
      title: "Psychology, Class XII, Chapter 1: Variations in Psychological Attributes",
      publisher: "National Council of Educational Research and Training (NCERT)",
      url: "https://ncert.nic.in/textbook/pdf/lepy101.pdf",
    },
    {
      title: "National Career Service",
      publisher: "Ministry of Labour & Employment, Government of India",
      url: "https://www.ncs.gov.in/",
    },
    {
      title: "Counselling",
      publisher: "NHS",
      url: "https://www.nhs.uk/mental-health/talking-therapies-medicine-treatments/talking-therapies-and-counselling/counselling/",
    },
  ],
  relatedServices: ["children-teens", "individuals"],
  // The exam-stress article (draft) shows here once it is published.
  relatedPosts: ["exam-stress-board-exams"],
  relatedTopics: ["stress-burnout", "anxiety"],
  reviewed: "2026-12-12",
};
