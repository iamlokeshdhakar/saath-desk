/**
 * Content for the two sector pages (/healthcare, /schools) and the
 * homepage cards that link to them. Rule references were checked against
 * the sources listed on /guides/healthcare and /guides/schools.
 */
import type { ImageMetadata } from 'astro';
import nmc from '../assets/posts/nmc-rules.png';
import forty from '../assets/posts/forty-seconds.png';
import review from '../assets/posts/one-star-review.png';
import nera from '../assets/posts/nera-formula.png';
import fact from '../assets/posts/same-fact.png';
import studentPhotos from '../assets/posts/student-photos.png';
import boardExams from '../assets/posts/board-exams.png';
import annualDay from '../assets/posts/annual-day-photo.png';

export interface Sector {
  id: 'healthcare' | 'schools';
  path: string;
  badge: string;
  badgeIcon: string;
  name: string;
  who: string;
  /** Who it's for, as listed on the homepage card. */
  audience: string[];
  pageTitle: string;
  description: string;
  problem: [string, string];
  lead: string;
  cta: string;
  whatsappText: string;
  post: { src: ImageMetadata; alt: string };
  services: { icon: string; title: string; body: string }[];
  never: string;
  rewrite: { before: string; after: string; sign: string };
  rules: { ref: string; text: string }[];
  guide: { href: string; label: string };
  /** "Why Saath, not a regular agency": the usual way vs Saath's way. */
  why: { title: [string, string]; rows: { topic: string; usual: string; saath: string }[]; stake: { text: string; ref: string } };
  steps: { title: string; body: string }[];
  contactTitle: [string, string];
  contactLead: string;
  contactAsk: string[];
  /** One-line data promise, shown beside the questions. */
  dataLine: string;
  /** Real posts from Saath's Instagram for this sector. */
  posts: { src: ImageMetadata; title: string; alt: string }[];
}

export const sectors: Sector[] = [
  {
    id: 'healthcare',
    path: '/healthcare',
    badge: 'Healthcare',
    badgeIcon: 'first-aid',
    name: 'healthcare',
    who: 'For private hospitals, clinics and doctors',
    audience: ['Doctors', 'Clinics', 'Hospitals', 'Dental centres', 'Diagnostic centres'],
    pageTitle: 'Content for doctors, clinics and hospitals · Saath, Bhopal',
    description:
      'We see your page the way patients do. Posts and content for doctors, clinics and hospitals in Bhopal and across India, written inside the NMC’s guidelines.',
    problem: ['Patients check your page', 'before they book.'],
    lead: 'Before a first visit, people look you up. We make sure what they find is clear, kind, and inside the rules the NMC holds you to.',
    cta: 'Chat about your clinic',
    whatsappText: 'Hi Saath, I run a hospital or clinic. Our Instagram page is: ',
    post: {
      src: nmc,
      alt: 'Instagram post cover: Your clinic’s Instagram, after the new rules. What doctors and hospitals must stop, check and keep doing online.',
    },
    services: [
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
      {
        icon: 'chat-circle-text',
        title: 'Calm replies to reviews and questions',
        body: 'Kind and public, without ever sharing a patient detail, even when a review is unfair.',
      },
    ],
    never: 'What we never make: before-and-after promotions, “100% success” claims, AI-made patients or doctors.',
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
      title: ['Why not just', 'any agency?'],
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
        text: 'Hiring an agency doesn’t move the responsibility. Under the NMC’s guidelines, the doctor or hospital still answers for every post. So we write each line as if your registration were on it.',
        ref: 'NMC 4.4, 8.1(xi)',
      },
    },
    steps: [
      { title: 'Listen', body: 'Your specialities, your patients, and the questions your front desk hears every day.' },
      { title: 'Plan', body: 'A calendar around your OPD timings, health days and the worries each season brings.' },
      { title: 'Create', body: 'Carousels, posts and captions in your brand. Every health fact sourced, every line checked against the rules.' },
      { title: 'You approve', body: 'You or your doctor see every post first. Change anything, drop anything. Nothing goes live without your yes.' },
    ],
    contactTitle: ['Tell us about', 'your clinic.'],
    contactLead: 'Send us your page and one thing that worries you about it. We’ll reply with how we’d handle it.',
    dataLine: 'Your patients’ details stay with you. We never post a patient’s photo, story or details without their written consent.',
    posts: [
      { src: review, title: 'A 1-star review just came in', alt: 'Instagram post cover: A 1-star review just came in. What to do in the next hour, and what never to write.' },
      { src: nera, title: 'The NERA caption formula', alt: 'Instagram post cover: The NERA caption formula, for health awareness posts that stay inside the NMC’s guidelines.' },
      { src: fact, title: 'Same fact. Two sentences.', alt: 'Instagram post: Same fact, two sentences. “Your HbA1c is 8.2” rewritten as “Your sugar has been higher than we’d like for about three months. Here’s what we’ll try first.”' },
    ],
    contactAsk: [
      'Is this post inside the NMC rules?',
      'How do we answer a one-star review?',
      'What should a doctor’s profile say?',
    ],
  },
  {
    id: 'schools',
    path: '/schools',
    badge: 'Schools',
    badgeIcon: 'graduation-cap',
    name: 'education',
    who: 'For schools, preschools and coaching centres: principals, owners, trustees and admissions teams',
    audience: ['Primary schools', 'Secondary schools', 'Preschools', 'Coaching centres'],
    pageTitle: 'Content for schools and coaching centres · Saath, Bhopal',
    description:
      'We see your page the way parents and students do. Posts and content for schools, preschools and coaching centres across India. Student photos only with consent.',
    problem: ['Parents scroll your page', 'before they visit your gate.'],
    lead: 'Often in forty seconds, between the school run and work. We make those forty seconds count, and keep every child’s photo on the right side of India’s data law.',
    cta: 'Chat about your school',
    whatsappText: 'Hi Saath, I run a school or coaching centre. Our Instagram page is: ',
    post: {
      src: forty,
      alt: 'Instagram post cover: 40 seconds on your school’s page. Phone in one hand, the other in the school-run queue.',
    },
    services: [
      {
        icon: 'users-three',
        title: 'Messages parents actually forward',
        body: 'Admissions, circulars, events and PTMs, written like a person, so they travel well in parent WhatsApp groups.',
      },
      {
        icon: 'camera',
        title: 'Consent-first student photos',
        body: 'A specific yes for a specific use. Ready for India’s data rules on children before they apply in May 2027.',
      },
      {
        icon: 'calendar-dots',
        title: 'A calendar for the whole school year',
        body: 'Admissions, board exams, results, Annual Day and the new term. Planned ahead, not rushed the night before.',
      },
    ],
    never: 'What we never make: a child’s photo with a name tag, a uniform crest and a location, all in one frame.',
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
      title: ['Why not just', 'any agency?'],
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
      { title: 'Listen', body: 'Your school’s values, your parents, and the questions your office answers every admissions season.' },
      { title: 'Plan', body: 'A calendar for the school year, from admissions and exams to results and Annual Day.' },
      { title: 'Create', body: 'Carousels, posts and captions in your brand, in English, Hindi or Hinglish.' },
      { title: 'You approve', body: 'Your principal or admissions head sees every post first. Nothing goes live without your yes.' },
    ],
    contactTitle: ['Tell us about', 'your school.'],
    contactLead: 'Send us your page and one thing that worries you about it. We’ll reply with how we’d handle it.',
    dataLine: 'Your students’ details stay with you. We never post a student’s photo or details without a parent’s written consent.',
    posts: [
      { src: studentPhotos, title: 'Student photos and the DPDP Rules', alt: 'Instagram post cover: Student photos and the DPDP Rules. What changes for schools, and four steps to start this term.' },
      { src: annualDay, title: 'Before you post that Annual Day photo', alt: 'Instagram post: Would this child’s parent be glad to see it on a stranger’s phone? Three questions to ask before posting a student photo.' },
      { src: boardExams, title: 'Six posts for board exam season', alt: 'Instagram post cover: Six posts for board exam season, and one to skip.' },
    ],
    contactAsk: [
      'Can we post this Annual Day photo?',
      'What should our admissions post say?',
      'How do we answer a worried parent in public?',
    ],
  },
];

export const sectorById = (id: Sector['id']) => sectors.find((s) => s.id === id)!;
