import type { ImageMetadata } from 'astro';
import lokesh from '../assets/team/lokesh.png';
import vishnu from '../assets/team/vishnu.png';
import harshit from '../assets/team/harshit.png';

export interface TeamMember {
  name: string;
  role: string;
  photo: ImageMetadata | null;
}

/**
 * Site-wide details. Fill these in before going live.
 * Anything left empty is hidden on the page.
 * Lines marked PLACEHOLDER hold stand-in values: replace them before launch.
 */
export const site = {
  name: 'Saath',
  /** The live domain. Used for canonical links, the sitemap, share images and structured data. */
  url: 'https://saathdesk.in',
  description:
    'Saath is the content partner for healthcare and education. We find out what your patients or parents really ask, then make your content around it, every month. Three founders in Bhopal, Madhya Pradesh, for hospitals, clinics, diagnostic centres, schools and coaching centres in all of India.',
  /** Contact email, e.g. 'hello@yourdomain'. Empty = "coming soon" shown instead. */
  email: 'contact@saathdesk.in',
  /**
   * Forms send by email through /api/send (a Vercel Function). It works once the
   * mail settings are added in Vercel; see README, "Form email". Set false to hide.
   */
  sendByEmail: true,
  /** WhatsApp number in international format without +, e.g. '9198xxxxxxxx'. */
  whatsapp: '919755786633',
  /** Number for calls, as people read it. The tap-to-call link is built from it. Empty = no call link. */
  phone: '+91 97557 86633',
  /** How soon we reply, shown beside the number and after a form is sent. */
  replyTime: 'We usually reply within two hours during the day.',
  /** Instagram handle without @, shown as "Follow @handle". */
  instagram: 'saathdesk',
  /** Used only when `instagram` above is empty. */
  instagramUrl: '',
  /** Page links shown in the footer and given to search engines. Empty hides one. */
  linkedinUrl: 'https://www.linkedin.com/company/saathdesk',
  facebookUrl: 'https://www.facebook.com/saathdesk',
  xUrl: 'https://x.com/saathdesk',

  /**
   * The About us page (/about). Spell names exactly as they should appear.
   * Photos live in src/assets/team/; set photo to null to show initials instead.
   */
  about: {
    /** In plain words, from the founders' own reasons. Edit freely. */
    why: [
      'People look a hospital, clinic or school up online before they ever walk in. Your page now matters as much as your front door.',
      'A café, a gym and a hospital often get the same package, with no feel for the rules each field works under. We know the rules hospitals, clinics and schools are held to, and we built Saath to work inside them.',
      'So we don’t start with posts. We start by finding out what your patients or parents really ask. The posts come after, every month.',
    ],
    /** One line under the team heading: the three founders share the work. */
    together: 'All three of us work on your content, from the research to the filming, design and editing.',
    team: [
      { name: 'Lokesh Dhakad', role: 'Founder', photo: lokesh },
      { name: 'Vishnu Vishwakarma', role: 'Co-Founder', photo: vishnu },
      { name: 'Harshit Dongre', role: 'Co-Founder', photo: harshit },
    ] as TeamMember[],
  },

  /**
   * First step for new clients. Shown on the sector pages and the homepage
   * contact section, linking to the form at /audit.
   * The offer is the same everywhere (site, Instagram, LinkedIn): three things, no written report.
   * Leave `title` empty to hide it everywhere.
   */
  offer: {
    title: 'Free first look at your page',
    body: 'Send us your page. We tell you three things a patient or a parent would notice. If you want us to take care of your content every month, you get one fixed monthly fee in writing first, and nothing starts without your yes.',
    href: '/audit',
    cta: 'Get a free first look',
  },
};

/** Instagram link: the real handle when set, otherwise the placeholder link. */
export const instagramLink = site.instagram ? `https://www.instagram.com/${site.instagram}/` : site.instagramUrl;

/** Tap-to-call link, e.g. tel:+9198xxxxxxxx. Empty when no phone number is set. */
export const phoneLink = site.phone ? `tel:${site.phone.replace(/[^+\d]/g, '')}` : '';
