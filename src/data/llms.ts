/**
 * Text for /llms.txt and /llms-full.txt: a plain summary of Saath for AI
 * assistants and answer engines (the llms.txt convention, llmstxt.org).
 * Built from the same data as the pages, so it stays in step with them.
 * Keep it factual: only what the site itself says.
 * The services list is shared with the homepage (src/data/services.ts).
 */
import { site } from './site';
import { sectors } from './sectors';
import { homeFaqs, settledFaqs } from './faq';
import { services } from './services';
import { abs } from './seo';

const pages = {
  main: [
    ['Home', '/', 'What Saath does, who it is for, how the research works, sample posts and common questions.'],
    ['Saath for healthcare', '/healthcare', 'Monthly content for private hospitals, clinics, doctors, dental and diagnostic centres, written inside the NMC guidelines, with a sample strategy and month for a clinic.'],
    ['Saath for education', '/schools', 'Monthly content for primary and secondary schools, preschools and coaching centres, with a sample strategy and month for a primary school. Student photos only with a parent’s consent.'],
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
  site.phone ? `Phone: ${site.phone}` : '',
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
    'Saath makes content for private hospitals, clinics, doctors and diagnostic centres, and for schools, preschools and coaching centres. It does nothing else. For one fixed monthly fee it takes on the whole job: research, the look and voice of the posts, strategy and planning, filming, editing and design, publishing, and a review every month. The research comes first: what patients or parents ask, what the client’s page says today, what others in the field show, which formats work well in India and abroad, and what the rules allow. Every post is checked against the rules the client is held to (the National Medical Commission’s guidelines for doctors; consent and child-safety rules for schools). The client approves every post before it goes live and chooses who posts it, Saath or their own team. Saath is based in Bhopal, Madhya Pradesh, for all of India. Content is written in English, Hindi or Hinglish. Saath does not promise patients, admissions or followers. New clients can start with a free first look at their page: three things a patient or a parent would notice.',
    '',
    '## Services',
    '',
    ...services.map((x) => `- ${x.title}: ${x.body}`),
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
      '### A sample strategy (an example, not a client)',
      '',
      ...s.strategy.rows.map((r) => `- Goal: ${r.goal}. What they wonder: “${r.wonder}” The post: ${r.post} (${r.kind.toLowerCase()}).`),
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
  out.push('## Team', '', ...site.about.team.map((m) => `- ${m.name}, ${m.role}`), '', site.about.together, '');
  return out.join('\n');
}
