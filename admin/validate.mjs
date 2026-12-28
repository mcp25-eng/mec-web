// Yönetim paneli içerik doğrulaması (yerel panel ve çevrimiçi servis ortak kullanır)
export const fail = (m, code = 400) => { throw Object.assign(new Error(m), { user: true, code }); };
export const str = (v, max = 5000) => String(v ?? '').trim().slice(0, max);
const TR = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' };
export const slug = (v) => str(v, 100).replace(/İ/g, 'i').toLowerCase().replace(/[çğıöşüâîû]/g, (c) => TR[c]).replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const list = (v, max = 100) => (Array.isArray(v) ? v : String(v || '').split('\n')).slice(0, max).map((x) => str(x, 1000)).filter(Boolean);
const arr = (v, max = 500) => (Array.isArray(v) ? v.slice(0, max).filter((x) => x && typeof x === 'object') : []);
const isDate = (d) => typeof d === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(Date.parse(d)) && new Date(d).toISOString().startsWith(d);
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v != null && !(Array.isArray(v) && !v.length)));
const DAYS = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
const ICONS = ['heart', 'scale', 'star', 'news', 'book', 'moon'];
export const ytId = (v) => { const s = str(v, 200); const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/); return m ? m[1] : /^[\w-]{11}$/.test(s) ? s : ''; };
export const PHOTO_RE = /^\/img\/hocalar\/([\w-]+\.(?:webp|jpg))$/;

export function cleanSite(d, prev) {
  const seen = new Set();
  const uniq = (s) => { s ||= 'kayit'; let x = s, i = 2; while (seen.has(x)) x = `${s}-${i++}`; seen.add(x); return x; };
  const hocalar = arr(d.hocalar, 100).map((h) => {
    const name = str(h.name, 100) || fail('Hoca adı boş olamaz.');
    const photo = str(h.photo, 200);
    return clean({ slug: uniq(slug(h.slug || name)), name, instagram: str(h.instagram, 100).replace(/^.*instagram\.com\//, '').replace(/^@|\/.*$/g, '').replace(/[^\w.]/g, ''), photo: PHOTO_RE.test(photo) ? photo : '', bio: str(h.bio, 1500) });
  });
  seen.clear();
  const hs = new Set(hocalar.map((h) => h.slug));
  const programs = arr(d.programs, 50).map((p) => {
    const name = str(p.name, 100) || fail('Program adı boş olamaz.');
    if (!DAYS.includes(p.day)) fail(`${name}: yayın günü seçin.`);
    if (!isDate(p.start)) fail(`${name}: ilk yayın tarihini seçin.`);
    const time = str(p.time, 5);
    const description = str(p.description, 600) || fail(`${name}: açıklama yazın.`);
    return clean({ slug: uniq(slug(p.slug || name)), name, day: p.day, start: p.start, time: /^([01]\d|2[0-3]):[0-5]\d$/.test(time) ? time : '', icon: ICONS.includes(p.icon) ? p.icon : 'star', hosts: list(p.hosts).filter((h) => hs.has(h)), description, related: list(p.related) });
  });
  const vids = new Set();
  const videos = arr(d.videos, 2000).map((v) => {
    const id = ytId(v.id) || fail('Geçerli bir YouTube bağlantısı girin.');
    if (vids.has(id)) fail('Bu video zaten ekli.');
    vids.add(id);
    const chapters = arr(v.chapters, 200).map((c) => ({ t: str(c.t, 10), title: str(c.title, 200) })).filter((c) => /^(\d{1,2}:)?\d{1,2}:\d{2}$/.test(c.t) && c.title);
    return clean({ id, title: str(v.title, 200), description: str(v.description, 300), date: isDate(v.date) ? v.date : '', category: str(v.category, 60), slug: slug(v.slug), program: str(v.program, 100), summary: str(v.summary, 20000), takeaways: list(v.takeaways), chapters, transcript: str(v.transcript, 200000), hidden: v.hidden ? true : '' });
  });
  const a = d.analytics || {}, n = d.newsletter || {};
  if (a.provider && !str(a.id)) fail('İstatistik servisinin kimliğini yazın.');
  const analytics = ['ga4', 'goatcounter', 'cloudflare', 'umami'].includes(a.provider) && str(a.id) ? { provider: a.provider, id: str(a.id, 100).replace(/[^\w-]/g, '') } : { provider: '', id: '' };
  const action = str(n.action, 500);
  if (n.provider && !/^https:\/\/[^\s"<>]+$/.test(action)) fail('Bülten form adresi https:// ile başlamalı.');
  const newsletter = ['buttondown', 'mailerlite', 'brevo', 'mailchimp'].includes(n.provider) && action ? { provider: n.provider, action } : { provider: '', action: '' };
  const liveId = str(d.live?.videoId) ? ytId(d.live.videoId) || fail('Canlı yayın bağlantısı geçersiz.') : '';
  const amount = parseFloat(d.fitre?.amount), year = parseInt(d.fitre?.year, 10);
  return { ...prev, hocalar, programs, videos, programCycle: [7, 14].includes(+d.programCycle) ? +d.programCycle : 7, live: { videoId: liveId, note: str(d.live?.note, 200) }, fitre: { amount: amount > 0 ? amount : null, year: year > 2000 ? year : null }, analytics, newsletter };
}

export function cleanArticle(a, { base, categories }) {
  if (!a || typeof a !== 'object') fail('Makale okunamadı.');
  const title = str(a.title, 160) || fail('Makale başlığı boş olamaz.');
  const s = slug(a.slug || title);
  if (!s) fail(`"${title}" için adres kullanılamıyor.`);
  const b = base.find((x) => x.slug === s);
  const category = b ? b.category : a.category;
  if (!categories.some((c) => c.slug === category)) fail(`"${title}": kategori seçin.`);
  const description = str(a.description, 300) || fail(`"${title}": kısa açıklama yazın.`);
  const date = isDate(a.date) ? a.date : new Date().toISOString().slice(0, 10);
  const out = { slug: s, category, title, description, summary: str(a.summary, 300) || description, keywords: list(a.keywords, 30), date, ...(isDate(a.updated) ? { updated: a.updated } : {}), faq: arr(a.faq, 50).map((f) => ({ q: str(f.q, 300), a: str(f.a, 3000) })).filter((f) => f.q && f.a), sources: list(a.sources) };
  if (!b) { out.text = str(a.text, 200000); if (!out.text) fail(`"${title}": makale metni boş olamaz.`); }
  return out;
}

const same = (x, y) => JSON.stringify(x ?? null) === JSON.stringify(y ?? null);

// Tek bir makaleyi ekler, günceller veya siler. user: { username, role }
export function applyArticle(current, { article, slug: del, prev }, meta, user, remove = false) {
  const admin = user.role === 'admin';
  const key = remove ? slug(del) : slug(article?.slug || article?.title);
  const old = current.find((x) => x.slug === key) || null;
  if (!same(old, prev)) {
    if (!prev && old) fail('Bu başlıkla bir makale zaten var.', 409);
    fail('Bu makale siz düzenlerken başka biri tarafından değiştirildi. Sayfayı yenileyip tekrar deneyin.', 409);
  }
  const isBase = meta.base.some((x) => x.slug === key);
  if (!admin) {
    if (isBase) fail('Sitenin hazır makalelerini yalnızca yönetici düzenleyebilir.', 403);
    if (old && old.author !== user.username) fail('Yalnızca kendi makalelerinizi düzenleyebilirsiniz.', 403);
  }
  if (remove) {
    if (!old) fail('Makale bulunamadı.', 404);
    return { list: current.filter((x) => x.slug !== key), title: old.title };
  }
  const rec = cleanArticle(article, meta);
  if (old && !isBase) rec.category = old.category;
  const author = old ? old.author : user.username;
  if (author && !isBase) rec.author = author;
  return { list: old ? current.map((x) => (x.slug === key ? rec : x)) : [...current, rec], title: rec.title };
}

export function decodePhoto(data) {
  const m = String(data || '').match(/^data:image\/(webp|jpeg);base64,([A-Za-z0-9+/=]+)$/) || fail('Fotoğraf okunamadı.');
  if (m[2].length > 1.5e6) fail('Fotoğraf çok büyük.');
  const bin = atob(m[2]);
  const bytes = Uint8Array.from(bin, (c) => c.charCodeAt(0));
  const ok = m[1] === 'webp' ? bin.slice(0, 4) === 'RIFF' && bin.slice(8, 12) === 'WEBP' : bytes[0] === 0xff && bytes[1] === 0xd8;
  if (!ok) fail('Fotoğraf okunamadı.');
  return { bytes, b64: m[2], ext: m[1] === 'webp' ? 'webp' : 'jpg' };
}
