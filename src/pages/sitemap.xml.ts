/**
 * /sitemap.xml, built at deploy time from the site's pages.
 * Pages kept out of search (design system, API) are left out.
 * Add a new public page here when it should appear in search.
 */
import type { APIRoute } from 'astro';
import { abs } from '../data/seo';

const pages: { path: string; priority: string }[] = [
  { path: '/', priority: '1.0' },
  { path: '/healthcare', priority: '0.9' },
  { path: '/schools', priority: '0.9' },
  { path: '/audit', priority: '0.8' },
  { path: '/guides/healthcare', priority: '0.8' },
  { path: '/guides/schools', priority: '0.8' },
  { path: '/about', priority: '0.6' },
  { path: '/privacy', priority: '0.2' },
];

export const GET: APIRoute = () => {
  const today = new Date().toISOString().slice(0, 10);
  const urls = pages
    .map((p) => `  <url><loc>${abs(p.path)}</loc><lastmod>${today}</lastmod><priority>${p.priority}</priority></url>`)
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>\n`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
