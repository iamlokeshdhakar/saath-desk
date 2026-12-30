/**
 * Text for /llms.txt and /llms-full.txt: a plain summary of Saath for AI
 * assistants and answer engines (the llms.txt convention, llmstxt.org).
 * Built from the same data as the pages, so it stays in step with them.
 * Keep it factual: only what the site itself says.
 * The services list mirrors src/components/home/Services.astro; update both together.
 */
import { site } from './site';
import { sectors } from './sectors';
import { homeFaqs, settledFaqs } from './faq';
import { abs } from './seo';

export const services = [
  ['Posts that answer real questions', 'Carousels and single posts on what patients and parents ask before they come: who you are, how you work and whom you can help.'],
  ['Reels that explain one thing', 'Short videos built around one question people ask you, in simple English or Hinglish.'],
  ['A profile that says who you are', 'Bio, highlights, contact buttons and pinned posts, so someone seeing you for the first time knows if you are right for them.'],
  ['A plan before any post', 'We learn what your patients or parents worry about, then plan the month around it. You see the plan first.'],
  ['Every post checked against the rules', 'NMC rules for doctors and hospitals. Consent, child-safety and advertising rules for schools and coaching centres.'],
  ['Website and Google profile, if you want', 'Only if you ask. We make your website and look after your Google listing too, so you deal with one team, not many.'],
];

const pages = {
  main: [
    ['Home', '/', 'What Saath does, who it is for, how it works, sample posts and common questions.'],
    ['Saath for healthcare', '/healthcare', 'Monthly content for private hospitals, clinics, doctors, dental and diagnostic centres, written inside the NMC guidelines, with a sample month for a clinic.'],
    ['Saath for education', '/schools', 'Monthly content for primary and secondary schools, preschools and coaching centres, with a sample month for a primary school. Student photos only with a parent’s consent.'],
    ['Free first look', '/audit', 'Send your page and get three things a patient or a parent would notice, free.'],
  ],
  guides: [
    ['Healthcare content rules, in plain words', '/guides/healthcare', 'What doctors, clinics and hospitals in India can and can’t post under the NMC guidelines of October 2026, with each rule’s clause and source.'],
    ['School content rules, in plain words', '/guides/schools', 'What schools in India can and can’t post: student photos and consent under the DPDP Act, ASCI rules for education ads and CBSE public disclosure.'],
  ],
  optional: [
    ['About us', '/about', 'Why Saath started and the three founders behind it.'],
    ['Privacy', '/privacy', 'How the website handles the details people send through its forms.'],
  ],
};

const link = ([name, path, note]: string[]) => `- [${name}](${abs(path)}): ${note}`;

const contact = [
  site.whatsapp ? `WhatsApp: +${site.whatsapp}` : '',
  site.email ? `Email: ${site.email}` : '',
  site.instagram ? `Instagram: @${site.instagram}` : '',
  site.linkedinUrl ? `LinkedIn: ${site.linkedinUrl}` : '',
  site.facebookUrl ? `Facebook: ${site.facebookUrl}` : '',
  site.xUrl ? `X: ${site.xUrl}` : '',
].filter(Boolean);

export function llmsTxt() {
  return [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    'Saath is a monthly content creation partner. For one fixed monthly fee it takes on the whole job, from research and planning to filming, editing, design and captions, and makes posts and a profile that show who a place is, how it works and whom it can help. A website and a Google profile are made only if the client asks. It is for private hospitals, clinics and doctors, and for schools, preschools and coaching centres. It is based in Bhopal, Madhya Pradesh, for all of India. Every post is checked against the rules the client is held to (the National Medical Commission’s guidelines for doctors; consent and child-safety rules for schools), and the client approves every post before it goes live and chooses who posts it, Saath or their own team. Content is written in English, Hindi or Hinglish. New clients can start with a free first look at their page: three things a patient or a parent would notice.',
    '',
    '## Services',
    '',
    ...services.map(([t, b]) => `- ${t}: ${b}`),
    '',
    '## Main pages',
    '',
    ...pages.main.map(link),
    '',
    '## Guides',
    '',
    ...pages.guides.map(link),
    '',
    ...(contact.length ? ['## Contact', '', ...contact.map((c) => `- ${c}`), ''] : []),
    '## Optional',
    '',
    ...pages.optional.map(link),
    `- [Full text for AI assistants](${abs('/llms-full.txt')}): the services, both sector pages and the common questions in one file.`,
    '',
  ].join('\n');
}

export function llmsFullTxt() {
  const out: string[] = [llmsTxt().trimEnd(), '', '---', ''];
  for (const s of sectors) {
    out.push(
      `## ${s.badge}: ${s.who}`,
      '',
      `Page: ${abs(s.path)}`,
      `For: ${s.audience.join(', ')}.`,
      '',
      `${s.problem.join(' ')} ${s.lead}`,
      '',
      '### What we do',
      '',
      ...s.services.map((x) => `- ${x.title}: ${x.body}`),
      '',
      s.never,
      '',
      `### A sample month ${s.month.title.replace(/\.$/, '')} (an example, not a client)`,
      '',
      s.month.lead,
      '',
      ...s.month.weeks.map((w, i) => `- Week ${i + 1}. Reel: ${w.reel}. Carousel: ${w.carousel}. Graphic: ${w.graphic}.`),
      '',
      '### Example rewrite',
      '',
      `- Usual: ${s.rewrite.before}`,
      `- Saath: ${s.rewrite.after}`,
      '',
      '### The rules we follow',
      '',
      ...s.rules.map((r) => `- ${r.text} (${r.ref})`),
      `- Full guide: ${abs(s.guide.href)}`,
      '',
      `### ${s.why.title.join(' ')}`,
      '',
      ...s.why.rows.map((r) => `- ${r.topic}. The usual way: ${r.usual} Saath: ${r.saath}`),
      '',
      `${s.why.stake.text} (${s.why.stake.ref})`,
      '',
      '### How one month works',
      '',
      ...s.steps.map((x, i) => `${i + 1}. ${x.title}: ${x.body}`),
      '',
      s.dataLine,
      '',
    );
  }
  out.push('## Common questions', '', ...settledFaqs(homeFaqs).flatMap((f) => [`### ${f.q}`, '', f.a, '']));
  if (site.offer.title) out.push(`## ${site.offer.title}`, '', site.offer.body, `Request it: ${abs(site.offer.href)}`, '');
  out.push('## Why Saath started', '', ...site.about.why.flatMap((p) => [p, '']));
  out.push('## Team', '', ...site.about.team.map((m) => `- ${m.name}, ${m.role} (${m.background})`), '');
  return out.join('\n');
}
