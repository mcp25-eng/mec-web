// Yönetim paneli içerikleri, istatistik ve bülten entegrasyonu
import { panelArticles, analytics, newsletter, forms, site } from './config.mjs';
import { textToHtml } from '../admin/text.mjs';

export { textToHtml };
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

export function mergeArticles(base) {
  const map = new Map(base.map((a) => [a.slug, a]));
  for (const a of panelArticles) {
    const prev = map.get(a.slug) || {};
    const next = { ...prev, ...a };
    if (a.text != null) next.body = textToHtml(a.text);
    next.keywords = next.keywords?.length ? next.keywords : [next.title];
    next.summary ||= next.description;
    next.faq ||= [];
    map.set(a.slug, next);
  }
  return [...map.values()].filter((a) => !a.draft);
}

// ---- İstatistik
export const analyticsName = { ga4: 'Google Analytics', goatcounter: 'GoatCounter', cloudflare: 'Cloudflare Web Analytics', umami: 'Umami' }[analytics.provider] || '';
export const analyticsOn = Boolean(analyticsName && analytics.id);
export const analyticsHtml = analyticsOn
  ? `<script>window.MEC_STATS=${JSON.stringify({ p: analytics.provider, id: analytics.id }).replace(/</g, '\\u003c')}</script>`
  : '';

// ---- Bülten
const NL_FIELD = { buttondown: 'email', mailerlite: 'fields[email]', brevo: 'EMAIL', mailchimp: 'EMAIL' };
export const newsletterOn = Boolean(NL_FIELD[newsletter.provider] && /^https:\/\//.test(newsletter.action || ''));
export const newsletterName = { buttondown: 'Buttondown', mailerlite: 'MailerLite', brevo: 'Brevo', mailchimp: 'Mailchimp' }[newsletter.provider] || '';

export function newsletterForm({ id, cls = '', label = '' }) {
  const subject = `${site.name} Bülten Aboneliği`;
  const action = newsletterOn ? newsletter.action : forms.newsletterEndpoint;
  const name = newsletterOn ? NL_FIELD[newsletter.provider] : 'email';
  const extra = newsletterOn
    ? (newsletter.provider === 'brevo' ? '<input type="hidden" name="email_address_check" value=""><input type="hidden" name="locale" value="en">' : '')
    : forms.fields(subject);
  const input = `<input id="${id}" name="${name}" type="email" ${label ? '' : 'placeholder="E-posta adresiniz" '}required autocomplete="email">`;
  return `<form class="mec-form${cls ? ' ' + cls : ''}" data-form="newsletter"${newsletterOn ? ` data-provider="${newsletter.provider}"` : ''} data-endpoint="${esc(action)}" data-mailto="${esc(site.email)}" data-subject="${esc(subject)}" action="${esc(action || '/bulten/')}" method="post">
      ${label ? `<div class="field"><label for="${id}">${label}</label>${input}</div>` : `<label class="sr" for="${id}">E-posta adresiniz</label>\n      ${input}`}
      ${extra}
      <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
      <button class="btn" type="submit">Abone Ol</button>
      <p class="form-msg small" role="status" aria-live="polite"></p>
    </form>`;
}
