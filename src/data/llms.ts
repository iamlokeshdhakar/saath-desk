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
  ['Content strategy from industry insight', 'We study what parents or patients worry about, then plan what your page should say each month.'],
  ['Brand identity setup', 'We study your clinic or school and set your colours, tone and profile so the page looks like you.'],
  ['Instagram posts and carousels', 'Designed posts with captions that follow the plan, in English, Hindi or Hinglish.'],
  ['Rule-safe content', 'Every post is checked against NMC rules for doctors, or consent and child-safety rules for schools.'],
  ['Profile cleanup', 'Bio, highlights, contact buttons and pinned posts that answer what patients and parents ask first.'],
  ['Google Business Profile', 'We set up and look after your listing on Google Search and Maps, so people find the right details.'],
];

const pages = {
  main: [
    ['Home', '/', 'What Saath does, who it is for, how it works, sample posts and common questions.'],
    ['Saath for healthcare', '/healthcare', 'Social media and Instagram content for private hospitals, clinics, doctors, dental and diagnostic centres, written inside the NMC guidelines.'],
    ['Saath for schools', '/schools', 'Social media and Instagram content for primary and secondary schools, preschools and coaching institutes, with student photos shared only with a parent’s consent.'],
    ['Free audit', '/audit', 'Request a free review of your Instagram, website and Google Business Profile, with a detailed report.'],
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
].filter(Boolean);

export function llmsTxt() {
  return [
    `# ${site.name}`,
    '',
    `> ${site.description}`,
    '',
    'Saath works with private hospitals, clinics and doctors, and with schools, preschools and coaching institutes. It is based in Bhopal, Madhya Pradesh, and works across India. Every post is checked against the rules the client is held to (the National Medical Commission’s guidelines for doctors; consent and child-safety rules for schools), and the client approves every post before it goes live. Content is written in English, Hindi or Hinglish. New clients can start with a free audit of their Instagram, website and Google Business Profile.',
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
      ...s.why.rows.map((r) => `- ${r.topic}. Usual agency: ${r.usual} Saath: ${r.saath}`),
      '',
      `${s.why.stake.text} (${s.why.stake.ref})`,
      '',
      '### How it works',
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
