/** /llms.txt for AI assistants (llmstxt.org). Content lives in src/data/llms.ts. */
import type { APIRoute } from 'astro';
import { llmsTxt } from '../data/llms';

export const GET: APIRoute = () =>
  new Response(llmsTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
