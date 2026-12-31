## Development

When starting the dev server, use background mode:

```
astro dev --background
```

Manage the background server with `astro dev stop`, `astro dev status`, and `astro dev logs`.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Using React, Vue, Svelte, or other framework components](https://docs.astro.build/en/guides/framework-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles or using Tailwind](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)

## Design system

- Tokens live in `src/styles/global.css` (Tailwind v4 `@theme`). Tailwind's default palette is removed: use only brand colours (`deep-teal`, `sage`, `ink`, `white`, `mist`), the derived `teal-*` / `sage-*` scales, and `success` / `warning` / `error` / `info`.
- Fonts: Montserrat for headings (applied to h1–h6; `font-heading` elsewhere, weights 600 and 700), Roboto for all other text (the default, weights 400 and 500, so use `font-medium` and not `font-bold` for emphasis), Hind (`font-hindi`) for Hindi. No serif or italic accents: the second half of a heading is only a change of colour.
- Logos: `src/components/brand/Logo.astro` (`horizontal` | `stacked` | `icon`). Pass `tone="dark"` on deep teal or ink backgrounds; white versions exist for `horizontal` and `icon` only, so don't use `stacked` on dark until a reversed file is supplied.
- Homepage: `src/pages/index.astro`, built from `src/components/home/*`. Order: hero (says who Saath is), why your page matters (`Problem.astro`), Who it's for (`Sectors.astro`, audiences in `sectors.ts`), how the research works (`Research.astro`), what we do (`Services.astro`, list in `src/data/services.ts`), why Saath (`Why.astro`, also used on the sector pages), How we work, posts, free first look strip, FAQ, contact. The name story (`about/Name.astro`) is on `/about`. Contact details live in `src/data/site.ts`; empty values hide those links, the floating WhatsApp button and the form's send buttons. Forms send by email through `/api/send` (Vercel Function, Nodemailer, settings in Vercel env vars; see README "Form email") or open WhatsApp. Visits are counted with Vercel Web Analytics (`<Analytics />` in `Layout.astro`; switched on in the Vercel dashboard). `/privacy` describes exactly that, so update it if the site ever adds anything else, such as a newsletter. `site.phone` and `site.replyTime` feed the call line (`ui/CallLine.astro`), the footer and the message after a form.
- Sector pages: `/healthcare` and `/schools` (labelled "Education" everywhere; the address stays `/schools` so shared links keep working), one component (`src/components/sector/SectorPage.astro`) fed by `src/data/sectors.ts`. Sections: opening, what we do every month, a sample strategy (`SampleStrategy.astro`, `strategy`) and a sample month (`SampleMonth.astro`, `month`), both in `sectors.ts` and always marked "A sample plan by Saath" (they are never a client’s), why Saath (usual way vs Saath, and what is at stake), the rules we follow, how it works, contact (WhatsApp with the sector already in the message, plus sample questions that open WhatsApp). The homepage cards in `Sectors.astro` read the same data, so edit `sectors.ts` once.
- Trust pieces: real posts per sector (`posts` in `sectors.ts`, shown by `Notes.astro`); FAQ answers in `src/data/faq.ts` (answers marked CONFIRM are not settled terms); a data promise beside the FAQ. `site.about` (team and why we started, shown on `/about`; photos in `src/assets/team/`) and `site.offer` (free first look: three things, no written report; form at `/audit`, same no-server approach as the contact form) live in `site.ts`.
- Rules guides: `/guides/healthcare` and `/guides/schools` (pages in `src/pages/guides/`, shared parts in `src/components/guides/`). Every point names its source and clause; re-check against the sources listed on each page and update its "Last checked" date before changing a rule. They are summaries for awareness, not legal advice.
- Living reference: `/design-system`. Brand source: `docs/brand/brand-identity-01.png`.
- Search and sharing: the domain is `https://saathdesk.in` (`site.url` and `astro.config.mjs`). Every page passes `title`, `description` and a share `image` (`public/og/*.jpg`, made by `scripts/og-images.py`) to `Layout`, which adds the canonical link, Open Graph/Twitter tags and structured data (`src/data/seo.ts`). `/sitemap.xml` and `/robots.txt` are built from `src/pages/sitemap.xml.ts` and `robots.txt.ts`; add new public pages to the sitemap. `/llms.txt` and `/llms-full.txt` (for AI assistants) come from `src/data/llms.ts`; its services list is `src/data/services.ts`, shared with the homepage. Target terms per page and the copy rules are in `docs/seo.md`.
- Fixed wording: “Saath is the content partner for healthcare and education. We find out what your patients or parents really ask, then make your content around it, every month.” Saath sells one monthly partnership for a fixed fee, with no price on the site. Website and Google profile work is not offered on the site. Never promise patients, admissions or followers. Never call Saath an agency. Patients’ photos, stories and reviews are never posted, even with consent; students’ photos only with a parent’s written consent.
