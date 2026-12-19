/**
 * Site-wide details. Fill these in before going live.
 * Anything left empty is hidden on the page.
 * Lines marked PLACEHOLDER hold stand-in values: replace them before launch.
 */
export const site = {
  name: 'Saath',
  url: '', // e.g. 'https://saath.in' once the domain is chosen
  description:
    'Saath is a content studio for hospitals, clinics and schools in India. Posts patients and parents actually read, written inside the rules you are held to.',
  /** Contact email, e.g. 'hello@yourdomain'. Empty = "coming soon" shown instead. */
  email: '',
  /** WhatsApp number in international format without +, e.g. '9198xxxxxxxx'. */
  whatsapp: '919755786633',
  /** Instagram handle without @, shown as "Follow @handle". Fill in with the real handle. */
  instagram: '',
  /** PLACEHOLDER: Instagram page link. Replace with the real page, e.g. 'https://www.instagram.com/yourhandle/'. */
  instagramUrl: 'https://www.instagram.com/',
  /** PLACEHOLDER: LinkedIn page link. Replace with the real page, e.g. 'https://www.linkedin.com/company/yourpage/'. */
  linkedinUrl: 'https://www.linkedin.com/',

  /**
   * TO FILL: About section on the homepage. Hidden until `name` and `why` are filled.
   * photo: put the picture in /public (e.g. public/about/founder.jpg) and write '/about/founder.jpg'.
   */
  about: {
    name: '',
    role: 'Founder',
    photo: '',
    /** One or two sentences, in your own words: why you started Saath. */
    why: '',
  },

  /**
   * TO FILL: a first step for new clients, shown on the sector pages and the homepage
   * contact section. Hidden until `title` is filled. Only offer what you're happy to give,
   * e.g. title: 'A free 15-minute review of your page', body: 'Send us your page link…'.
   */
  offer: {
    title: '',
    body: '',
  },
};

/** Instagram link: the real handle when set, otherwise the placeholder link. */
export const instagramLink = site.instagram ? `https://www.instagram.com/${site.instagram}/` : site.instagramUrl;
