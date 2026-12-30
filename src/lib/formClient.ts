/**
 * Wires a contact or audit form: checks the fields, then either emails it
 * through /api/send or opens WhatsApp with the message filled in.
 */
import { sendForm } from './sendForm';

type Get = (k: string) => string;

interface Options {
  form: 'contact' | 'audit';
  /** Extra check after name, organisation and (for email) the email address. Return an error and a field to focus. */
  validate?: (get: Get) => { message: string; focus: string } | null;
  /** The WhatsApp text, built from the fields. */
  whatsappText: (get: Get, data: FormData) => string;
}

export function wireForm(form: HTMLFormElement, opts: Options) {
  const started = Date.now();
  const error = form.querySelector<HTMLElement>('[data-form-error]')!;
  const success = form.querySelector<HTMLElement>('[data-form-success]')!;
  const actions = form.querySelector<HTMLElement>('[data-form-actions]')!;
  const emailBtn = form.querySelector<HTMLButtonElement>('[data-email-button]');
  const emailLabel = emailBtn?.querySelector<HTMLElement>('[data-label]');
  const whatsapp = form.dataset.whatsapp;

  const showError = (msg: string) => {
    error.textContent = msg;
    error.classList.toggle('hidden', !msg);
  };
  const fail = (msg: string, field: string) => {
    showError(msg);
    form.querySelector<HTMLElement>(`[name=${field}]`)?.focus();
  };

  form.addEventListener('submit', async (e) => {
    e.preventDefault();
    const submitter = (e as SubmitEvent).submitter as HTMLButtonElement | null;
    const channel = submitter?.value || (emailBtn ? 'email' : 'whatsapp');
    const data = new FormData(form);
    const get: Get = (k) => String(data.get(k) ?? '').trim();

    if (!get('name')) return fail('Please add your name.', 'name');
    if (!get('org')) return fail('Please add the name of your hospital, clinic, school or coaching centre.', 'org');
    if (channel === 'email' && !/^\S+@\S+\.\S{2,}$/.test(get('email'))) {
      return fail('Please add your email address, so we can reply.', 'email');
    }
    const extra = opts.validate?.(get);
    if (extra) return fail(extra.message, extra.focus);
    showError('');

    if (channel === 'whatsapp' && whatsapp) {
      window.open(`https://wa.me/${whatsapp}?text=${encodeURIComponent(opts.whatsappText(get, data))}`, '_blank', 'noopener');
      return;
    }

    if (emailBtn && emailLabel) {
      emailBtn.disabled = true;
      emailLabel.textContent = 'Sending…';
    }
    const fields = Object.fromEntries([...data.keys()].filter((k) => k !== 'channels').map((k) => [k, get(k)]));
    const result = await sendForm({ ...fields, form: opts.form, channels: data.getAll('channels').map(String), started });
    if (emailBtn && emailLabel) {
      emailBtn.disabled = false;
      emailLabel.textContent = 'Send by email';
    }
    if (!result.ok) return showError(result.message);

    form.querySelectorAll<HTMLElement>('[data-form-body]').forEach((el) => (el.hidden = true));
    actions.hidden = true;
    success.classList.remove('hidden');
    success.querySelector<HTMLElement>('[data-success-copy]')!.hidden = !result.confirmed;
    success.scrollIntoView({ block: 'center', behavior: 'smooth' });
  });
}
