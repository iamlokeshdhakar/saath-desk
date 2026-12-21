/** /llms-full.txt for AI assistants (llmstxt.org). Content lives in src/data/llms.ts. */
import type { APIRoute } from 'astro';
import { llmsFullTxt } from '../data/llms';

export const GET: APIRoute = () =>
  new Response(llmsFullTxt(), { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
