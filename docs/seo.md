# SEO notes (saathdesk.in)

Last updated 30 December 2026. Search volumes were not available when this was written: check the
priority terms in Google Keyword Planner or Search Console (location India, then Bhopal) before
building new pages around them.

## Where things live

- Domain: `site.url` in `src/data/site.ts` and `site` in `astro.config.mjs` (both `https://saathdesk.in`).
- Page title, description and share image: set on each page through `<Layout title description image imageAlt>`.
  Sector pages take theirs from `pageTitle` / `description` in `src/data/sectors.ts`; guides from the props
  in `src/pages/guides/*.astro`.
- Canonical link, Open Graph and Twitter tags, and structured data: `src/layouts/Layout.astro`.
- Structured data helpers (Saath as a ProfessionalService, WebSite, Service, FAQPage, Article,
  BreadcrumbList): `src/data/seo.ts`. Keep every value true and visible on the site: no ratings,
  reviews, prices or client names that the pages don't show. FAQ data uses only settled answers
  (`settledFaqs` leaves out the CONFIRM ones in `faq.ts`).
- `/sitemap.xml` and `/robots.txt`: `src/pages/sitemap.xml.ts` and `src/pages/robots.txt.ts`.
  Add any new public page to the sitemap list.
- Share images (1200 x 630): `public/og/*.jpg`, rendered by `python3 scripts/og-images.py`
  (Pillow; fonts from node_modules after `pnpm install`). Edit `CARDS` in the script to change them.
- `/design-system` is `noindex`.
- `/llms.txt` and `/llms-full.txt` (llmstxt.org): a plain summary of Saath for AI assistants and answer
  engines, built from the same data as the pages in `src/data/llms.ts`. The services list is
  `src/data/services.ts`, shared with the homepage. robots.txt blocks no AI crawlers.

## Target terms per page

| Page | Main terms | Supporting terms |
| --- | --- | --- |
| `/` | Saath Bhopal (brand); content partner for healthcare and education | content creation for hospitals, clinics and schools, Instagram management for doctors and schools, posts, reels and profiles for clinics and schools |
| `/healthcare` | social media for doctors / clinics / hospitals; content for doctors and hospitals | Instagram for doctors, dental clinic and diagnostic centre marketing, NMC-safe content |
| `/schools` | social media for schools; content for schools and coaching centres | preschool and coaching institute marketing, school Instagram, admissions posts |
| `/guides/healthcare` | NMC guidelines social media doctors 2026; can doctors advertise in India | NMC advertising rules, what doctors can post on Instagram |
| `/guides/schools` | can schools post student photos; DPDP Act schools consent | school social media policy, ASCI education ads, CBSE mandatory disclosure |
| `/audit` | free first look (the offer's name on every profile) | free social media audit |
| `/about` | Saath Bhopal (brand) | |

## Rules for copy

- Write for people first; one clear phrase per page is enough. No keyword lists in the copy.
- Saath is not called an agency or a studio. It is "the content partner for healthcare and education".
  Lead with "We see your page the way patients and parents do", not with a list of services. This comes before the search terms above.
- No "best", "No. 1" or ranking promises. The NMC guidelines bar "Best doctors" claims and
  manipulated search rankings for doctors, so Saath doesn't promise either.
- Name Bhopal where it is true (based in Bhopal, for all of India).
