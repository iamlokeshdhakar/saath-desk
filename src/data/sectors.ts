/**
 * Content for the two sector pages (/healthcare, and /schools for education) and the
 * homepage cards that link to them. Rule references were checked against
 * the sources listed on /guides/healthcare and /guides/schools.
 */
import type { ImageMetadata } from 'astro';
import phone from '../assets/posts/new-patient-phone.png';
import howThingsWork from '../assets/posts/how-things-work.png';
import whoseProblem from '../assets/posts/whose-problem.png';
import fourQuestions from '../assets/posts/four-questions.png';
import register from '../assets/posts/parents-register.png';
import firstQuestion from '../assets/posts/first-question.png';
import allDay from '../assets/posts/what-happens-all-day.png';
import ownPage from '../assets/posts/open-your-own-page.png';

export interface Sector {
  id: 'healthcare' | 'schools';
  path: string;
  badge: string;
  badgeIcon: string;
  name: string;
  who: string;
  /** Who it's for, as listed on the homepage card. */
  audience: string[];
  /** One line on the homepage card: what this sector's visitors want to know. */
  wonder: string;
  pageTitle: string;
  description: string;
  problem: [string, string];
  lead: string;
  cta: string;
  whatsappText: string;
  post: { src: ImageMetadata; alt: string };
  services: { icon: string; title: string; body: string }[];
  never: string;
  /** A sample strategy: goal, question, post. An example, the same as in the meeting presentations. */
  strategy: { lead: string; rows: { goal: string; wonder: string; kind: string; post: string }[] };
  /** One example month, the same as in the meeting presentations. Never a client's month. */
  month: { title: string; lead: string; weeks: { reel: string; carousel: string; graphic: string }[] };
  rewrite: { before: string; after: string; sign: string };
  rules: { ref: string; text: string }[];
  guide: { href: string; label: string };
  /** "Why Saath": the usual way vs Saath's way. Saath is never called an agency. */
  why: { title: [string, string]; rows: { topic: string; usual: string; saath: string }[]; stake: { text: string; ref: string } };
  /** The four steps of one month, shown by Process.astro. */
  steps: { title: string; body: string }[];
  contactTitle: [string, string];
  contactLead: string;
  contactAsk: string[];
  /** One-line data promise, shown beside the questions. */
  dataLine: string;
  /** Posts made by Saath for this sector. */
  posts: { src: ImageMetadata; title: string; alt: string }[];
}

export const sectors: Sector[] = [
  {
    id: 'healthcare',
    path: '/healthcare',
    badge: 'Healthcare',
    badgeIcon: 'first-aid',
    name: 'healthcare',
    who: 'For private hospitals, clinics, doctors and diagnostic centres',
    audience: ['Doctors', 'Clinics', 'Hospitals', 'Dental clinics', 'Diagnostic centres'],
    wonder: 'Before they come, patients want to know what will happen, what to bring and who will see them.',
    pageTitle: 'Content for doctors, clinics and hospitals · Saath, Bhopal',
    description:
      'The content partner for clinics, hospitals and diagnostic centres. Posts and reels around what your patients ask, inside the NMC’s guidelines, every month.',
    problem: ['Patients check your page', 'before they book.'],
    lead: 'Before a first visit, people look you up. Every month, we make sure what they find is clear, kind and inside the rules the NMC holds you to.',
    cta: 'Chat about your clinic or hospital',
    whatsappText: 'Hi Saath, I run a hospital or clinic. Our Instagram page is: ',
    post: {
      src: phone,
      alt: 'Post cover: A new patient looks you up on their phone. What do they understand? A drawn phone shows a search for “clinic near me”.',
    },
    services: [
      {
        icon: 'magnifying-glass',
        title: 'Research, then a plan',
        body: 'We ask you and your front desk what patients really ask, and read your page the way a new patient would. The month is planned around what we find.',
      },
      {
        icon: 'identification-card',
        title: 'Posts, reels and a profile that show who you are',
        body: 'Which doctors a patient will meet, what a first visit is like, and what you treat. The answers people want before they book.',
      },
      {
        icon: 'shield-check',
        title: 'Posts that stay inside the NMC’s guidelines',
        body: 'No guarantees, no testimonials, no “best doctor”. Every post carries the doctor’s name, qualification and registration number.',
      },
      {
        icon: 'heartbeat',
        title: 'Health awareness in plain words',
        body: 'Real worries, one clear next step. A local-language phrase where it helps a patient feel understood.',
      },
    ],
    never: 'What we never make: patient stories or reviews, before-and-after photos, “100% success” claims, AI-made patients or doctors.',
    strategy: {
      lead: 'We start from what you want to change, find the question behind it, and only then choose the post.',
      rows: [
        { goal: 'People arrive prepared', wonder: 'What do I need to carry?', kind: 'Carousel', post: 'What to bring to your visit' },
        { goal: 'Fewer repeat calls', wonder: 'Which days is the OPD open?', kind: 'Graphic', post: 'Days and timings, in one place' },
        { goal: 'Good nurses want to join', wonder: 'What is it like to work here?', kind: 'Reel', post: 'What the night nurse checks' },
      ],
    },
    month: {
      title: 'for a clinic.',
      lead: 'This is how one month could look. Yours is planned around what your own patients ask you, so the topics will be different.',
      weeks: [
        { reel: 'What happens in the first visit', carousel: 'Fever: when to wait, when to come', graphic: 'Clinic days and timings' },
        { reel: 'How to check sugar at home', carousel: 'What to bring to your visit', graphic: 'What a fasting test means' },
        { reel: 'Why a course should be finished', carousel: 'Questions worth asking your doctor', graphic: 'After hours: where to go' },
        { reel: 'How to use an inhaler', carousel: 'What a report can and can’t say', graphic: 'Why a follow-up matters' },
      ],
    },
    rewrite: {
      before: 'Best orthopaedic surgeon in the city. 100% success rate. Book now!',
      after: 'Knee pain that wakes you at night? Here’s what happens at a first visit, step by step, and what to bring.',
      sign: 'Dr. [Name], MS (Orthopaedics) · Reg. No. [—]',
    },
    rules: [
      { ref: 'NMC 8.1(iii)', text: 'Success rates you can’t verify are out.' },
      { ref: 'NMC 8.1(iii) and proviso', text: '“Best doctor” is out. An award only if it can be checked: who gave it, how, and when.' },
      { ref: 'NMC 3.2', text: 'Name, qualification and registration number on the post.' },
    ],
    guide: { href: '/guides/healthcare', label: 'Read our healthcare rules guide' },
    why: {
      title: ['We work only for', 'healthcare and education.'],
      rows: [
        {
          topic: 'Who writes it',
          usual: 'A team that writes for gyms, cafés and builders the same week.',
          saath: 'A team that only writes for hospitals, clinics, schools and coaching centres.',
        },
        {
          topic: 'The rules',
          usual: '“Best in the city”, “100% success”, before-and-after photos. They get likes.',
          saath: 'Every post checked against the NMC guidelines before you see it, with the clause noted.',
        },
        {
          topic: 'The tone',
          usual: 'Offers, urgency and fear, because they sell in other industries.',
          saath: 'Calm, useful posts that answer what a worried patient is really asking.',
        },
        {
          topic: 'Your time',
          usual: 'Long briefs, and posts going up that you never saw.',
          saath: 'You see every post first. Nothing goes live without your yes.',
        },
      ],
      stake: {
        text: 'Whoever writes your posts, the responsibility stays with you. Under the NMC’s guidelines, the doctor or hospital still answers for every post they approve or allow. So we write each line as if your registration were on it.',
        ref: 'NMC 4.4, 8.1(xi)',
      },
    },
    steps: [
      { title: 'Listen and plan', body: 'One talk about what your patients and your front desk ask you. Then a plan for the month, around your OPD timings, health days and the season, with a reason for every post.' },
      { title: 'Write, film, design', body: 'Scripts, carousels, graphics and captions in your brand. A filming visit when it’s needed, on a day that suits you.' },
      { title: 'You approve', body: 'Every health fact sourced, every line checked against the rules. Then you or your doctor see each post first. Nothing goes live without your yes.' },
      { title: 'Post and look back', body: 'You post, or we do, as you choose. At the month’s end we look at what people saved and asked, and pick the next questions.' },
    ],
    contactTitle: ['Tell us about', 'your clinic or hospital.'],
    contactLead: 'Send us your page and one thing that worries you about it. We’ll reply with how we’d handle it.',
    dataLine: 'Your patients’ details stay with you. We never post a patient’s photo, story or review, even with consent.',
    posts: [
      { src: whoseProblem, title: 'Whose problem is a wrong post?', alt: 'Post cover: If your social media person posts something wrong, whose problem is it? A paper post is stamped “Still yours”.' },
      { src: fourQuestions, title: 'Four questions before any post', alt: 'Post: Four questions before any post. Is it a fact? Can we prove it? Is a patient in it? Does it praise us?' },
      { src: howThingsWork, title: 'How do things work here?', alt: 'Post: How do things work here? A dotted path runs from the gate to the doctor through four question marks. Do I book first? What do I bring? How long will it take?' },
    ],
    contactAsk: [
      'Is this post inside the NMC rules?',
      'What would one month look like for us?',
      'What should a doctor’s profile say?',
    ],
  },
  {
    id: 'schools',
    path: '/schools',
    badge: 'Education',
    badgeIcon: 'graduation-cap',
    name: 'education',
    who: 'For schools, preschools and coaching centres: principals, owners, trustees and admissions teams',
    audience: ['Preschools', 'Primary schools', 'Secondary schools', 'Coaching centres'],
    wonder: 'Before they visit, parents want to know who will teach their child, how a day goes and how safe it is.',
    pageTitle: 'Content for schools and coaching centres · Saath, Bhopal',
    description:
      'The content partner for schools, preschools and coaching centres. Posts and reels around what parents ask, every month. Student photos only with consent.',
    problem: ['Parents scroll your page', 'before they visit your gate.'],
    lead: 'Often in forty seconds, between the school run and work. We make those forty seconds count, every month, and keep every child’s photo on the right side of India’s data law.',
    cta: 'Chat about your school or institute',
    whatsappText: 'Hi Saath, I run a school or coaching centre. Our Instagram page is: ',
    post: {
      src: register,
      alt: 'Post cover: Before a parent calls your school, 7 questions they already have, on a drawn parent’s register.',
    },
    services: [
      {
        icon: 'magnifying-glass',
        title: 'Research, then a plan',
        body: 'We ask you and your office what parents really ask, and read your page the way a new parent would. The month is planned around what we find, from admissions to Annual Day.',
      },
      {
        icon: 'identification-card',
        title: 'Posts, reels and a profile that show who you are',
        body: 'Who teaches, how many children one teacher looks after, and what a normal day is like. The answers parents want before they call.',
      },
      {
        icon: 'users-three',
        title: 'Posts worth forwarding',
        body: 'How the van stays safe, what to pack, what happens on the first day. Useful answers, written like a person, that a parent can send on in the class WhatsApp group.',
      },
      {
        icon: 'camera',
        title: 'Consent-first student photos',
        body: 'A specific yes for a specific use. Ready for India’s data rules on children before they apply in May 2027.',
      },
    ],
    never: 'What we never make: a child’s photo with a name tag, a uniform crest and a location, all in one frame.',
    strategy: {
      lead: 'We start from what you want to change, find the question behind it, and only then choose the post.',
      rows: [
        { goal: 'The right families visit', wonder: 'Will my child be looked after?', kind: 'Reel', post: 'The first ten minutes at the gate' },
        { goal: 'Fewer repeat calls', wonder: 'What are the timings and fees?', kind: 'Graphic', post: 'Fees and timings, in one place' },
        { goal: 'Good teachers want to join', wonder: 'What is it like to work here?', kind: 'Carousel', post: 'How a teacher prepares one lesson' },
      ],
    },
    month: {
      title: 'for a primary school.',
      lead: 'This is how one month could look. Yours is planned around what your own parents ask you, so the topics will be different.',
      weeks: [
        { reel: 'The first ten minutes at the gate', carousel: 'What a Class 1 day looks like', graphic: 'What to pack on Monday' },
        { reel: 'How we teach a child to read', carousel: 'What parents ask before admission', graphic: 'Whom to call, and when' },
        { reel: 'What the tiffin break teaches', carousel: 'How the van stays safe', graphic: 'Homework: how much is enough' },
        { reel: 'A teacher on the quiet child', carousel: 'The week before exams', graphic: 'Dates parents need' },
      ],
    },
    rewrite: {
      before: 'Congratulations Riya, Class 3-B! (Photo: name tag, uniform crest and the school gate, all in one frame.)',
      after: 'Class 3 finished their first chapter books this term. Ask your child which one they’d read again.',
      sign: 'Photo: hands and books only, shared with each parent’s yes for this post.',
    },
    rules: [
      { ref: 'DPDP s. 2(f)', text: 'Anyone under 18 is a child under India’s data law.' },
      { ref: 'DPDP s. 9(1), Rule 10', text: 'A parent’s verifiable consent first. Applies from 13 May 2027.' },
      { ref: 'ASCI 3', text: 'No guaranteed ranks or admissions you can’t back up.' },
    ],
    guide: { href: '/guides/schools', label: 'Read our schools rules guide' },
    why: {
      title: ['We work only for', 'healthcare and education.'],
      rows: [
        {
          topic: 'Who writes it',
          usual: 'A team that writes for gyms, cafés and builders the same week.',
          saath: 'A team that only writes for schools, coaching centres, hospitals and clinics.',
        },
        {
          topic: 'Children’s photos',
          usual: 'Any good photo of a smiling child, with a name to go with it.',
          saath: 'Only photos you have a parent’s yes for, for that use, and never a full name with a face.',
        },
        {
          topic: 'Admissions',
          usual: '“100% results”, guaranteed ranks, “last few seats”.',
          saath: 'Claims you can back with evidence, the way ASCI’s education guidelines ask.',
        },
        {
          topic: 'Your time',
          usual: 'Long briefs, and posts going up that you never saw.',
          saath: 'Your principal or admissions head sees every post first. Nothing goes live without a yes.',
        },
      ],
      stake: {
        text: 'Parents trust you with their children before they trust you with anything else. One careless photo can cost more than a season of admissions posts can win back, so consent is part of every post we make, not paperwork.',
        ref: 'DPDP Act 2023, s. 9; Rules from 13 May 2027',
      },
    },
    steps: [
      { title: 'Listen and plan', body: 'One talk about what parents and your office ask you. Then a plan for the month, from admissions and exams to Annual Day, with a reason for every post.' },
      { title: 'Write, film, design', body: 'Scripts, carousels, graphics and captions in your brand, in English, Hindi or Hinglish. A filming visit when it’s needed, on a day that suits you.' },
      { title: 'You approve', body: 'Every fact and every child’s photo checked first. Then your principal or admissions head sees each post. Nothing goes live without your yes.' },
      { title: 'Post and look back', body: 'You post, or we do, as you choose. At the month’s end we look at what parents saved and asked, and pick the next questions.' },
    ],
    contactTitle: ['Tell us about', 'your school or institute.'],
    contactLead: 'Send us your page and one thing that worries you about it. We’ll reply with how we’d handle it.',
    dataLine: 'Your students’ details stay with you. We never post a student’s photo or details without a parent’s written consent.',
    posts: [
      { src: firstQuestion, title: 'What did you ask first?', alt: 'Post: When you were choosing a school for your child, what did you ask first? A drawn school bag beside two questions: Who are the teachers? Does the van come to our house?' },
      { src: allDay, title: 'What happens there all day?', alt: 'Post: What happens there all day? A drawn school day, from the bell to class, tiffin, play and home.' },
      { src: ownPage, title: 'Now open your own page', alt: 'Post: Now open your own page. How many can you find? A list to tick: who teaches, children per teacher, what a day is like, travel and safety, fees, how far it is, a parent to talk to.' },
    ],
    contactAsk: [
      'Can we post this Annual Day photo?',
      'What should our admissions post say?',
      'What would one month look like for us?',
    ],
  },
];

export const sectorById = (id: Sector['id']) => sectors.find((s) => s.id === id)!;
