// @ts-check
import { defineConfig } from 'astro/config';
import vercel from '@astrojs/vercel';

import tailwindcss from '@tailwindcss/vite';

// https://astro.build/config
// Pages stay static. Only src/pages/api/send.ts runs on the server,
// as a Vercel Function that emails form submissions.
export default defineConfig({
  // The live domain: canonical links, sitemap and share images are built on it.
  site: 'https://saathdesk.in',
  output: 'static',
  adapter: vercel(),
  vite: {
    plugins: [tailwindcss()]
  }
});
