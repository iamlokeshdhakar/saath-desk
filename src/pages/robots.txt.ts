/**
 * /robots.txt: everything public may be crawled, by search engines and AI
 * crawlers alike (GPTBot, ClaudeBot, PerplexityBot, Google-Extended...).
 * The form endpoint is not a page. AI assistants also get /llms.txt.
 */
import type { APIRoute } from 'astro';
import { abs } from '../data/seo';

export const GET: APIRoute = () =>
  new Response(`# Search engines and AI crawlers are welcome. Summary for AI assistants: ${abs('/llms.txt')}\nUser-agent: *\nAllow: /\nDisallow: /api/\n\nSitemap: ${abs('/sitemap.xml')}\n`, {
    headers: { 'Content-Type': 'text/plain; charset=utf-8' },
  });
