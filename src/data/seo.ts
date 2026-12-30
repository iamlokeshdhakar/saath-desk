/**
 * Search and sharing helpers: structured data (JSON-LD) that pages pass to
 * <Layout schema={...}>. Keep every value true and visible on the site:
 * no ratings, reviews, prices or client names that the pages don't show.
 * Titles, descriptions and share images are set on each page; the target
 * search terms for each page are listed in docs/seo.md.
 */
import { site } from './site';
import type { Faq } from './faq';

export const siteUrl = site.url.replace(/\/$/, '');
export const abs = (path: string) => new URL(path, siteUrl + '/').href;

const ORG_ID = `${siteUrl}/#organization`;
const SITE_ID = `${siteUrl}/#website`;

const sameAs = [
  site.instagram ? `https://www.instagram.com/${site.instagram}/` : '',
  site.linkedinUrl,
  site.facebookUrl,
  site.xUrl,
].filter(Boolean);

/** Saath as a business. On every page, so other nodes can point to it. */
export const organization = {
  '@type': 'ProfessionalService',
  '@id': ORG_ID,
  name: site.name,
  url: siteUrl + '/',
  logo: abs('/saath-logo.png'),
  image: abs('/og/home.jpg'),
  description: site.description,
  ...(site.whatsapp ? { telephone: `+${site.whatsapp}` } : {}),
  ...(site.email ? { email: site.email } : {}),
  address: {
    '@type': 'PostalAddress',
    addressLocality: 'Bhopal',
    addressRegion: 'Madhya Pradesh',
    addressCountry: 'IN',
  },
  areaServed: [
    { '@type': 'City', name: 'Bhopal' },
    { '@type': 'State', name: 'Madhya Pradesh' },
    { '@type': 'Country', name: 'India' },
  ],
  knowsAbout: [
    'Monthly content creation and social media management',
    'Social media content for doctors and clinics',
    'Social media content for schools and coaching centres',
    'Instagram posts, reels and profiles for clinics and schools',
    'Websites and Google Business Profiles for clinics, hospitals and schools',
    'NMC guidelines on advertising by doctors',
    'Digital Personal Data Protection Act consent for student photos',
  ],
  knowsLanguage: ['en', 'hi'],
  founder: site.about.team.map((m) => ({ '@type': 'Person', name: m.name, jobTitle: m.role })),
  ...(sameAs.length ? { sameAs } : {}),
};

export const website = {
  '@type': 'WebSite',
  '@id': SITE_ID,
  url: siteUrl + '/',
  name: site.name,
  inLanguage: 'en-IN',
  publisher: { '@id': ORG_ID },
};

export const breadcrumbs = (items: { name: string; path: string }[]) => ({
  '@type': 'BreadcrumbList',
  itemListElement: [{ name: 'Home', path: '/' }, ...items].map((it, i) => ({
    '@type': 'ListItem',
    position: i + 1,
    name: it.name,
    item: abs(it.path),
  })),
});

/** Only pass questions whose answers are settled (not the CONFIRM ones in faq.ts). */
export const faqPage = (faqs: Faq[]) => ({
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a },
  })),
});

export const service = (o: { name: string; path: string; description: string; serviceType: string; audience: string[] }) => ({
  '@type': 'Service',
  name: o.name,
  url: abs(o.path),
  description: o.description,
  serviceType: o.serviceType,
  provider: { '@id': ORG_ID },
  areaServed: organization.areaServed,
  audience: o.audience.map((a) => ({ '@type': 'Audience', audienceType: a })),
});

/** A rules guide. `checked` is the page's "Last checked" date, e.g. '18 December 2026'. */
export const guide = (o: { headline: string; path: string; description: string; checked: string; image: string }) => {
  const d = new Date(`${o.checked} 12:00 UTC`);
  const iso = Number.isNaN(d.getTime()) ? undefined : d.toISOString().slice(0, 10);
  return {
    '@type': 'Article',
    headline: o.headline,
    description: o.description,
    url: abs(o.path),
    image: abs(o.image),
    inLanguage: 'en-IN',
    ...(iso ? { dateModified: iso } : {}),
    author: { '@id': ORG_ID },
    publisher: { '@id': ORG_ID },
    mainEntityOfPage: abs(o.path),
  };
};
