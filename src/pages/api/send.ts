/**
 * POST /api/send: emails a contact or free first look request.
 *
 * Runs as a Vercel Function. Everything secret comes from environment
 * variables set in Vercel (see README, "Form email"): nothing is stored here.
 *   SMTP_HOST, SMTP_PORT, SMTP_USER, SMTP_PASS  - the mailbox that sends
 *   MAIL_TO    - where requests arrive (comma-separated for several)
 *   MAIL_FROM  - sender shown on emails, e.g. "Saath <hello@yourdomain.in>"
 */
import type { APIRoute } from 'astro';
import nodemailer from 'nodemailer';

export const prerender = false;

type Kind = 'contact' | 'audit';

const LIMITS: Record<string, number> = {
  name: 100,
  email: 200,
  phone: 30,
  org: 150,
  kind: 40,
  instagram: 300,
  website: 300,
  google: 300,
  message: 2000,
};
const CHANNELS = ['Instagram', 'Website', 'Google Business Profile', 'Facebook or other social pages'];
const EMAIL_RE = /^[^\s@<>()",;:]+@[^\s@<>()",;:]+\.[^\s@<>()",;:]{2,}$/;

const json = (status: number, body: Record<string, unknown>) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json' } });

/** One line, trimmed and capped: stops header tricks and oversized input. */
const clean = (v: unknown, max: number) =>
  String(v ?? '')
    .replace(/[\r\n\t]+/g, ' ')
    .trim()
    .slice(0, max);
const cleanText = (v: unknown, max: number) =>
  String(v ?? '')
    .replace(/\r\n?/g, '\n')
    .trim()
    .slice(0, max);

export const POST: APIRoute = async ({ request }) => {
  // Vercel provides these at run time; import.meta.env covers a local .env during `pnpm dev`.
  const env: Record<string, string | undefined> = { ...import.meta.env, ...process.env };
  const missingEnv = ['SMTP_HOST', 'SMTP_USER', 'SMTP_PASS', 'MAIL_TO'].filter((k) => !env[k]);
  if (missingEnv.length) {
    console.error('Form email is not set up. Missing:', missingEnv.join(', '));
    return json(503, { ok: false, error: 'not_configured' });
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return json(400, { ok: false, error: 'bad_request' });
  }

  // Spam guards: a hidden field people never fill, and a minimum time on the page.
  const started = Number(body.started);
  if (clean(body.company_site, 200) || (started && Date.now() - started < 2500)) {
    return json(200, { ok: true, confirmed: false });
  }

  const form: Kind = body.form === 'audit' ? 'audit' : 'contact';
  const f = Object.fromEntries(
    Object.entries(LIMITS).map(([k, max]) => [k, k === 'message' ? cleanText(body[k], max) : clean(body[k], max)]),
  ) as Record<keyof typeof LIMITS, string>;
  const channels = (Array.isArray(body.channels) ? body.channels : []).map(String).filter((c) => CHANNELS.includes(c));

  const problems: string[] = [];
  if (!f.name) problems.push('name');
  if (!f.org) problems.push('org');
  if (!f.email || !EMAIL_RE.test(f.email)) problems.push('email');
  if (form === 'audit' && !f.instagram && !f.website && !f.google) problems.push('links');
  if (problems.length) return json(422, { ok: false, error: 'invalid', fields: problems });

  const kindLabel = f.kind && f.kind !== 'Something else' ? f.kind : 'Organisation';
  const lines = [
    `Name: ${f.name}`,
    `Email: ${f.email}`,
    f.phone && `Phone: ${f.phone}`,
    `${kindLabel}: ${f.org}`,
    form === 'audit' && channels.length && `Pages: ${channels.join(', ')}`,
    f.instagram && `Instagram: ${f.instagram}`,
    f.website && `Website: ${f.website}`,
    f.google && `Google Business Profile: ${f.google}`,
    f.message && `\n${form === 'audit' ? 'Please look at' : 'Message'}:\n${f.message}`,
  ].filter(Boolean);

  const port = Number(env.SMTP_PORT || 465);
  const transport = nodemailer.createTransport({
    host: env.SMTP_HOST,
    port,
    secure: port === 465,
    auth: { user: env.SMTP_USER, pass: env.SMTP_PASS },
  });
  const from = env.MAIL_FROM || `Saath <${env.SMTP_USER}>`;
  const subject = form === 'audit' ? `Free first look request: ${f.org}` : `New enquiry: ${f.org}`;

  try {
    await transport.sendMail({
      from,
      to: env.MAIL_TO,
      replyTo: { name: f.name, address: f.email },
      subject,
      text: `${form === 'audit' ? 'A free first look request' : 'A new enquiry'} came in from the website.\n\n${lines.join('\n')}\n`,
    });
  } catch (err) {
    console.error('Could not send the request email:', err);
    return json(502, { ok: false, error: 'send_failed' });
  }

  // A short "we got it" note to the visitor. If only this fails, the request still arrived.
  let confirmed = false;
  try {
    const what = form === 'audit' ? `your request for a free first look at the page of ${f.org}` : `your message about ${f.org}`;
    await transport.sendMail({
      from,
      to: { name: f.name, address: f.email },
      replyTo: env.MAIL_TO,
      subject: form === 'audit' ? 'We got your request for a free first look' : 'We got your message',
      text: [
        `Hi ${f.name},`,
        '',
        `Thank you for writing to Saath. We’ve received ${what}, and we’ll get back to you soon.`,
        '',
        'Here’s what you sent us:',
        '',
        ...lines,
        '',
        'If any of this is wrong, just reply to this email.',
        '',
        'Saath',
      ].join('\n'),
    });
    confirmed = true;
  } catch (err) {
    console.error('Could not send the confirmation email:', err);
  }

  return json(200, { ok: true, confirmed });
};
