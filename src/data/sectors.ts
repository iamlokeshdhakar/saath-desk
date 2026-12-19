/**
 * Content for the two sector pages (/healthcare, /schools) and the
 * homepage cards that link to them. Rule references were checked against
 * the sources listed on /guides/healthcare and /guides/schools.
 */
import type { ImageMetadata } from 'astro';
import nmc from '../assets/posts/nmc-rules.png';
import forty from '../assets/posts/forty-seconds.png';

export interface Sector {
  id: 'healthcare' | 'schools';
  path: string;
  badge: string;
  badgeIcon: string;
  name: string;
  who: string;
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
  steps: { title: string; body: string }[];
  contactTitle: [string, string];
  contactLead: string;
}

export const sectors: Sector[] = [
  {
    id: 'healthcare',
    path: '/healthcare',
    badge: 'Healthcare',
    badgeIcon: 'first-aid',
    name: 'healthcare',
    who: 'For private hospitals, clinics and doctors',
    pageTitle: 'Saath for healthcare · Content for hospitals, clinics and doctors',
    description:
      'Instagram content for hospitals, clinics and doctors in India: clear, kind posts that patients read, written inside the NMC’s guidelines.',
    problem: ['Patients check your page', 'before they book.'],
    lead: 'Before a first visit, people look you up. We make sure what they find is clear, kind, and inside the rules the NMC holds you to.',
    cta: 'Chat about your clinic',
    whatsappText: 'Hi Saath, I’d like to talk about content for our hospital or clinic.',
    post: {
      src: nmc,
      alt: 'Instagram post cover: Your clinic’s Instagram, after the new rules. What doctors and hospitals must stop, check and keep doing online.',
    },
    services: [
      {
        icon: 'shield-check',
        title: 'Posts that stay inside the NMC’s guidelines',
        body: 'No guarantees, no testimonials, no “best” you can’t prove. Every post carries the doctor’s name, qualification and registration number.',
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
      { ref: 'NMC 8.1, proviso', text: '“Best” only if it can be checked: who said so, how, and when.' },
      { ref: 'NMC 3.2', text: 'Name, qualification and registration number on the post.' },
    ],
    guide: { href: '/guides/healthcare', label: 'Read our healthcare rules guide' },
    steps: [
      { title: 'Listen', body: 'Your specialities, your patients, and the questions your front desk hears every day.' },
      { title: 'Plan', body: 'A calendar around your OPD timings, health days and the worries each season brings.' },
      { title: 'Create', body: 'Carousels, posts and captions in your brand. Every health fact sourced, every line checked against the rules.' },
      { title: 'You approve', body: 'You or your doctor see every post first. Change anything, drop anything. Nothing goes live without your yes.' },
    ],
    contactTitle: ['Tell us about', 'your clinic.'],
    contactLead: 'A hospital, a clinic or your own practice. Send us a line on WhatsApp, and we’ll begin by listening.',
  },
  {
    id: 'schools',
    path: '/schools',
    badge: 'Schools',
    badgeIcon: 'graduation-cap',
    name: 'education',
    who: 'For primary and secondary schools: principals, trustees and admissions teams',
    pageTitle: 'Saath for schools · Content for primary and secondary schools',
    description:
      'Instagram content for schools in India: posts parents read and forward, with every child’s photo handled under India’s data law.',
    problem: ['Parents scroll your page', 'before they visit your gate.'],
    lead: 'Often in forty seconds, between the school run and work. We make those forty seconds count, and keep every child’s photo on the right side of India’s data law.',
    cta: 'Chat about your school',
    whatsappText: 'Hi Saath, I’d like to talk about content for our school.',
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
    steps: [
      { title: 'Listen', body: 'Your school’s values, your parents, and the questions your office answers every admissions season.' },
      { title: 'Plan', body: 'A calendar for the school year, from admissions and exams to results and Annual Day.' },
      { title: 'Create', body: 'Carousels, posts and captions in your brand, in English, Hindi or Hinglish.' },
      { title: 'You approve', body: 'Your principal or admissions head sees every post first. Nothing goes live without your yes.' },
    ],
    contactTitle: ['Tell us about', 'your school.'],
    contactLead: 'A primary school, a secondary school, or a group of them. Send us a line on WhatsApp, and we’ll begin by listening.',
  },
];

export const sectorById = (id: Sector['id']) => sectors.find((s) => s.id === id)!;
