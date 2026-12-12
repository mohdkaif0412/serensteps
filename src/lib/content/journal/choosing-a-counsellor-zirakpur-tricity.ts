import { practitionerName, site } from "@/lib/site";
import type { JournalEntry } from "./types";

const crr = site.practitioner?.registration;

export const entry: JournalEntry = {
  slug: "choosing-a-counsellor-zirakpur-tricity",
  title: "How to choose a counsellor or psychologist in the Chandigarh tricity",
  seoTitle: "Choosing a Psychologist in the Tricity",
  excerpt:
    "Counsellor, psychologist or psychiatrist? How to check RCI registration, what to ask, red flags to notice, and in-person or online across the tricity.",
  cluster: "getting-started",
  publishedAt: "2027-01-08",
  status: "DRAFT",
  answer:
    "Start with what you need. Counsellors and psychologists offer talking support, while a psychiatrist is a medical doctor who can prescribe medicine. Check registration, such as a psychologist's RCI number, then ask how they work, how fees and cancellations are handled, and whether in-person or online suits you. A short first conversation helps you judge the fit.",
  content: `
<p>Search for a psychologist anywhere in the Chandigarh tricity and you'll find a long list of names, titles and letters after them. It's hard to tell them apart, and harder still when you're already tired or worried. This is a plain checklist for choosing well, wherever you end up.</p>
<h2>Do I need a counsellor, a psychologist or a psychiatrist?</h2>
<p>Start with what you need. For talking support with stress, relationships, grief or a decision, a counsellor or psychologist is a good first step. For a structured assessment, look for a clinical psychologist. If you may need medicine, or symptoms are severe, see a psychiatrist, who is a medical doctor.</p>
<p>In India, the <a href="https://qps.nhsrcindia.org/sites/default/files/2022-01/THE%20MENTAL%20HEALTHCARE%20ACT%2C%202017.pdf">Mental Healthcare Act 2017</a> defines two of these roles in law: a clinical psychologist must hold a clinical psychology qualification recognised by the Rehabilitation Council of India (RCI), and a psychiatrist is a doctor with a postgraduate qualification in psychiatry. "Counsellor" is a broader word, and training varies, so it's always fair to ask.</p>
<p>Our guide to <a href="/blog/counsellor-psychologist-psychiatrist-india">counsellor, psychologist or psychiatrist</a> compares training, regulation and costs side by side, and our page on <a href="/psychologist-chandigarh-tricity">seeing a psychologist in Chandigarh and the tricity</a> covers the local picture.</p>
<h2>How do I check a psychologist's RCI registration?</h2>
<p>Ask for their CRR number, which is their registration number on the Rehabilitation Council of India's Central Rehabilitation Register, and look it up yourself. The RCI website links to a register search where you can find someone by CRR number or by name. A registered professional should be glad to share their number when you ask.</p>
<p>The <a href="https://rehabcouncil.nic.in/">Rehabilitation Council of India</a> is a statutory body that maintains the Central Rehabilitation Register (CRR), and the <a href="https://rehabcouncil.nic.in/categories-u-s-19/">professional categories it registers</a> include clinical psychologists and rehabilitation psychologists. To check a registration:</p>
<ol>
<li>Open the RCI website and find "CRR Register" in the menu, or go straight to the <a href="https://rciregistration.nic.in/rehabcouncil/Select_Search.jsp">CRR register search</a>.</li>
<li>Choose to search by CRR number or name.</li>
<li>Check that the name matches, and that the category listed is the one you were told, for example clinical psychologist.</li>
</ol>
<p>The same page also lets you search by state, category and qualification, which is one way to find registered professionals in Chandigarh, Punjab or Haryana.</p>
${crr ? `<p>As an example, ${practitionerName()}, who runs Serene Steps, is registered with the RCI under CRR No. ${crr}, and you're welcome to look that number up.</p>\n` : ""}<p>Training routes differ, so not every helpful counsellor will appear on this register. If someone isn't listed, ask what qualification they hold and how their work is supervised.</p>
<h2>How do I check a psychiatrist's registration?</h2>
<p>Psychiatrists are doctors, so they're registered with a State Medical Council rather than the RCI. Ask which council they're registered with and their registration number. The National Medical Commission's <a href="https://www.nmc.org.in/information-desk/indian-medical-register/">Indian Medical Register</a> lets you search doctors registered with the State Medical Councils.</p>
<p>The NMC notes that this data is still being updated, so if a name doesn't come up, ask the doctor or check with the relevant council. In the tricity, the psychiatry departments of the government hospitals in Chandigarh are another route to a psychiatrist, at low cost.</p>
<h2>How do I make a shortlist in the tricity?</h2>
<p>Ask people you trust for names, then check each one yourself. Your family doctor, a school or college counsellor, or your employer's HR team may know professionals across the Chandigarh tricity. Then check registration, read how each person describes their work, and pick two or three to contact.</p>
<ul>
<li><strong>Your family doctor</strong> often knows local psychologists and psychiatrists, and can rule out physical causes first.</li>
<li><strong>School and college counsellors</strong> can suggest people who work with young people and families.</li>
<li><strong>Your workplace</strong> may have an employee assistance programme with a set number of confidential sessions.</li>
<li><strong>Tele-MANAS</strong>, the government's free mental health helpline, can talk things through and help you think about next steps.</li>
<li><strong>Language and fit.</strong> Look for someone who works in the language you think in, whether that's Hindi, Punjabi or English.</li>
</ul>
<h2>What should I ask a counsellor before booking?</h2>
<p>Ask about their training and registration, the kinds of difficulty they usually work with, how sessions run, what stays confidential, which languages they work in, and how fees, cancellations and rescheduling are handled. The answers matter, but so does the way they're given: clearly, patiently and without any pressure to decide on the spot.</p>
<p>The US National Institute of Mental Health suggests asking about a therapist's <a href="https://www.nimh.nih.gov/health/topics/psychotherapies">credentials, their approach, how progress will be assessed and whether meetings are confidential</a>. It also notes that rapport and trust are essential. A short list to take into a first call:</p>
<ul>
<li>What are your qualifications, and are you registered with anyone?</li>
<li>Have you worked with people facing something like what I'm facing?</li>
<li>How do you usually work, and how will we know if it's helping?</li>
<li>Which languages can we talk in? Speaking in the language you think in makes a real difference.</li>
<li>Do you offer sessions in person, by video or by phone?</li>
<li>What is the fee per session, how do I pay, and what's the cancellation policy?</li>
<li>Is paying in advance for several sessions optional?</li>
</ul>
<p>If the first session itself feels daunting, our guide to <a href="/blog/the-first-step-into-therapy">taking the first step into therapy</a> explains what usually happens. Fees vary between practitioners and settings, so it's always fair to ask before you begin. At Serene Steps, fees are shown when you book or shared before your first session.</p>
<h2>What are the red flags when choosing a therapist?</h2>
<p>Be cautious of anyone who guarantees a cure or a fixed number of sessions, pressures you to prepay for many sessions, won't share their qualifications or registration, brushes off your questions, or tells you to stop medicine a doctor prescribed. Feeling rushed, judged or talked over in a first conversation is also worth noticing.</p>
<ul>
<li><strong>Promised results.</strong> No honest professional can say exactly how many sessions you'll need or guarantee an outcome.</li>
<li><strong>Pressure to pay upfront.</strong> A large package sold before you've even met leaves you little room to decide it isn't the right fit.</li>
<li><strong>Vague answers about training.</strong> You should be able to find out what someone is qualified to do.</li>
<li><strong>Advice about your medicine.</strong> Counsellors and psychologists don't prescribe, so changes to medicine belong with the doctor who prescribed it.</li>
<li><strong>Blurred boundaries.</strong> Gossip about other clients, or pushing you to share more than you're ready to, are both reasons to pause.</li>
</ul>
<blockquote><p>A good first conversation leaves you feeling heard, not sold to.</p></blockquote>
<p>Trust that feeling. A good first conversation leaves you feeling heard, not sold to, even if you decide not to go further.</p>
<h2>Should I choose in-person counselling in the tricity or online sessions?</h2>
<p>Choose whichever lets you speak most freely and attend regularly. Some people settle best in a quiet room away from home. Others prefer video or phone from wherever they are in Chandigarh, Mohali or Panchkula, especially with long workdays or a full house. Many practices offer both, so you can switch if life changes.</p>
<p>Serene Steps has one counselling room in the tricity, and also offers sessions by video and phone. Our page on <a href="/counselling-zirakpur">visiting the counselling room in Dhakoli, Zirakpur</a> covers meeting in person, and the guide to <a href="/counselling/online-counselling">online counselling</a> explains how sessions from home work.</p>
<p>If you're going online, think about privacy first. In a joint family or a shared flat, a closed door isn't always enough. Headphones, a time when the house is out, or a quiet corner away from the main room can all make it easier to talk openly. Whichever format you choose, a time you can reliably keep is worth more than an ideal setting you keep missing.</p>
<h2>Will what I share in counselling stay confidential?</h2>
<p>It should, within clear limits. The Mental Healthcare Act 2017 gives people with mental illness a right to confidentiality and places a duty on health professionals to protect it, with specific exceptions. Whatever brings you, a good counsellor explains their own limits at the start, which usually include a serious risk of harm.</p>
<p>A few things worth asking about privacy:</p>
<ul>
<li>What notes do you keep, and who can see them?</li>
<li>For a teenager, what is shared with parents, and what stays between counsellor and young person?</li>
<li>For online sessions, which platform do you use, and are sessions ever recorded?</li>
</ul>
<p>In a close-knit place where people often know each other, it's also fair to ask how a counsellor would handle running into you at a wedding or in the market.</p>
<h2>Where to go from here</h2>
<p>Make a short list, check registrations, and have one or two first conversations before you decide. At Serene Steps you can start with a free 15-minute intro call and ask any of the questions above. Requests sent through <a href="/book">the booking page</a> are read personally by ${practitionerName()}, and nothing is set until she confirms it with you.</p>
<p>Whoever you choose, the right person will make it easier to begin, not harder. If you're in crisis, use the helplines below.</p>
`,
  faqs: [
    {
      question: "How do I find a good psychologist in the Chandigarh tricity?",
      answer:
        "Ask your family doctor, a school or college counsellor, or your workplace for names, then check each one yourself. Look up psychologists on the RCI's Central Rehabilitation Register, read how they describe their work, and have a short first conversation with two or three. Choose the person you feel heard by and can see regularly, in person or online.",
    },
    {
      question: "How can I check if a psychologist is RCI registered?",
      answer:
        "Ask for their CRR number, then use the Central Rehabilitation Register search linked from the Rehabilitation Council of India's website, rehabcouncil.nic.in. You can search by CRR number or by name, and check that the name and professional category match. A registered psychologist should be happy to share their number when you ask.",
    },
    {
      question: "How do I check a psychiatrist's registration in India?",
      answer:
        "Psychiatrists are doctors, so they register with a State Medical Council. Ask for the council and registration number, then search the Indian Medical Register on the National Medical Commission's website, nmc.org.in. The NMC notes its data is still being updated, so if a name doesn't appear, check with the doctor or the council directly.",
    },
    {
      question: "Can I have counselling online if I live in Chandigarh, Mohali or Panchkula?",
      answer:
        "Yes. Many counsellors offer video or phone sessions, which can suit long workdays or a busy home. Serene Steps offers sessions in person in the tricity, and by video and phone. Choose whichever lets you talk most freely, and find a private spot with headphones if you're joining from home.",
    },
    {
      question: "What should I ask about fees before booking counselling?",
      answer:
        "Ask the fee per session, whether a first session is priced differently, how you pay, how much notice you need to cancel or reschedule, and whether paying for several sessions upfront is optional. Clear answers before you start are a good sign. At Serene Steps, fees are shown when you book or shared before your first session.",
    },
    {
      question: "Is it okay to change counsellors if it doesn't feel right?",
      answer:
        "Yes. Feeling heard and comfortable matters, and it's reasonable to say so. You might first raise it with your counsellor, since a good one will welcome the conversation and may adjust how you work. If it still doesn't fit, it's fine to look for someone else. Choosing a new counsellor isn't a failure, and it's your decision.",
    },
  ],
  sources: [
    {
      title: "The Mental Healthcare Act, 2017",
      publisher: "National Health Systems Resource Centre, Ministry of Health and Family Welfare",
      url: "https://qps.nhsrcindia.org/sites/default/files/2022-01/THE%20MENTAL%20HEALTHCARE%20ACT%2C%202017.pdf",
    },
    {
      title: "Rehabilitation Council of India",
      publisher: "Rehabilitation Council of India",
      url: "https://rehabcouncil.nic.in/",
    },
    {
      title: "Categories of professionals (under section 19 of the RCI Act)",
      publisher: "Rehabilitation Council of India",
      url: "https://rehabcouncil.nic.in/categories-u-s-19/",
    },
    {
      title: "Central Rehabilitation Register search",
      publisher: "Rehabilitation Council of India",
      url: "https://rciregistration.nic.in/rehabcouncil/Select_Search.jsp",
    },
    {
      title: "Indian Medical Register",
      publisher: "National Medical Commission",
      url: "https://www.nmc.org.in/information-desk/indian-medical-register/",
    },
    {
      title: "Psychotherapies",
      publisher: "National Institute of Mental Health",
      url: "https://www.nimh.nih.gov/health/topics/psychotherapies",
    },
  ],
  pillar: "/psychologist-chandigarh-tricity",
  related: ["/counselling-zirakpur", "/counselling/online-counselling"],
  reviewed: "2026-12-12",
};
