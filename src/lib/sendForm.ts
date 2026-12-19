/**
 * Sends a form to /api/send and reports back in plain words.
 * On the live site this emails Saath; anywhere the endpoint isn't running
 * (a static preview, or before the mail settings are added) it says so
 * and points to WhatsApp instead.
 */
export type SendResult = { ok: true; confirmed: boolean } | { ok: false; message: string };

export async function sendForm(payload: Record<string, unknown>): Promise<SendResult> {
  const fallback = 'We couldn’t send this by email just now. Please try WhatsApp, or try again in a little while.';
  try {
    const res = await fetch('/api/send', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify(payload),
    });
    const data = await res.json().catch(() => null);
    if (res.ok && data?.ok) return { ok: true, confirmed: Boolean(data.confirmed) };
    if (data?.error === 'invalid' && Array.isArray(data.fields)) {
      if (data.fields.includes('email')) return { ok: false, message: 'Please check your email address.' };
      return { ok: false, message: 'Please fill in the required fields and try again.' };
    }
    return { ok: false, message: fallback };
  } catch {
    return { ok: false, message: fallback };
  }
}
