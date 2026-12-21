/** /robots.txt: everything public may be crawled; the form endpoint is not a page. */
import type { APIRoute } from 'astro';
import { abs } from '../data/seo';

export const GET: APIRoute = () =>
  new Response(`User-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${abs('/sitemap.xml')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
