// Basit metin biçimi: ## Başlık, ### Alt başlık, - madde, 1. madde, > alıntı, **kalın**, [metin](/adres)
const esc = (s) => String(s ?? '').replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');

const inline = (s) => esc(s)
  .replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>')
  .replace(/\[([^\]]+)\]\(((?:\/(?!\/)|https?:\/\/)[^)\s]+)\)/g, (_, t, u) => `<a href="${u}"${u.startsWith('http') ? ' target="_blank" rel="noopener"' : ''}>${t}</a>`);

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
