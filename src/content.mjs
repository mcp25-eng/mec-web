// Yönetim paneli içerikleri, istatistik ve bülten entegrasyonu
import { panelArticles, analytics, newsletter, forms, site } from './config.mjs';

const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

// Basit metin biçimi: ## Başlık, ### Alt başlık, - madde, 1. madde, > alıntı, **kalın**, [metin](/adres)
const inline = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\(((?:\/|https?:\/\/)[^)\s]+)\)/g, (_, t, u) => `<a href="${u}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`);

export function textToHtml(text) {
  const out = [];
  for (const block of String(text || '').replace(/\r/g, '').split(/\n\s*\n/)) {
    const lines = block.split('\n').map((l) => l.trim()).filter(Boolean);
    let para = [], list = null;
    const flushP = () => { if (para.length) out.push(`<p>${para.map(inline).join(' ')}</p>`); para = []; };
    const flushL = () => { if (list) out.push(`<${list.t}>${list.items.map((i) => `<li>${inline(i)}</li>`).join('')}</${list.t}>`); list = null; };
    for (const l of lines) {
      let m;
      if ((m = l.match(/^(#{2,3})\s+(.+)$/))) { flushP(); flushL(); out.push(`<h${m[1].length}>${esc(m[2])}</h${m[1].length}>`); }
      else if ((m = l.match(/^[-*•]\s+(.+)$/)) || (m = l.match(/^\d+[.)]\s+(.+)$/))) {
        flushP();
        const t = /^\d/.test(l) ? 'ol' : 'ul';
        if (list && list.t !== t) flushL();
        (list ||= { t, items: [] }).items.push(m[1]);
      } else if ((m = l.match(/^>\s?(.*)$/))) { flushP(); flushL(); out.push(`<blockquote class="verse"><p class="tr">${inline(m[1])}</p></blockquote>`); }
      else { flushL(); para.push(l); }
    }
    flushP(); flushL();
  }
  return out.join('\n');
}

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
