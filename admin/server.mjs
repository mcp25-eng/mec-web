// MEC yönetim paneli (yalnızca bu bilgisayarda çalışır): npm run admin
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const HERE = path.dirname(fileURLToPath(import.meta.url));
const ROOT = path.join(HERE, '..');
const PORT = +(process.env.ADMIN_PORT || 8090);
const PREVIEW = PORT + 1;
const TOKEN = crypto.randomBytes(24).toString('hex');
const SITE = path.join(ROOT, 'content', 'site.json');
const ARTS = path.join(ROOT, 'content', 'articles.json');
const PHOTOS = path.join(ROOT, 'src', 'static', 'img', 'hocalar');
const PUBLISH_PATHS = ['content', 'src/static/img/hocalar', 'src/data/youtube.json'];

const { categories, youtubeChannelId, site } = await import('../src/config.mjs');
const { fetchFeed, readSnapshot, merge, SNAPSHOT } = await import('../src/youtube.mjs');
const base = [
  (await import('../src/data/articles-ibadet.mjs')).ibadet,
  (await import('../src/data/articles-diger.mjs')).diger,
  (await import('../src/data/articles-ek.mjs')).ek,
  (await import('../src/data/articles-yeni.mjs')).yeni,
  (await import('../src/data/articles-seo.mjs')).seoMakaleler,
].flat();

const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const save = (f, d) => { const tmp = f + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(d, null, 2) + '\n'); fs.renameSync(tmp, f); };
const run = (cmd, args) => new Promise((res) => execFile(cmd, args, { cwd: ROOT, windowsHide: true, maxBuffer: 10e6 }, (err, out, errOut) => res({ ok: !err, out: (out + errOut).trim() })));
const node = (f) => run(process.execPath, [f]);

const str = (v, max = 5000) => String(v ?? '').trim().slice(0, max);
const slug = (v) => str(v, 100).replace(/İ/g, 'i').toLowerCase().replace(/[çğıöşüâîû]/g, (c) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' })[c]).replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
const list = (v) => (Array.isArray(v) ? v : String(v || '').split('\n')).map((x) => str(x, 1000)).filter(Boolean);
const isDate = (d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && !isNaN(Date.parse(d));
const clean = (o) => Object.fromEntries(Object.entries(o).filter(([, v]) => v !== '' && v != null && !(Array.isArray(v) && !v.length)));
const fail = (m) => { throw Object.assign(new Error(m), { user: true }); };
const DAYS = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
const ytId = (v) => { const s = str(v, 200); const m = s.match(/(?:v=|youtu\.be\/|embed\/|shorts\/|live\/)([\w-]{11})/); return m ? m[1] : /^[\w-]{11}$/.test(s) ? s : ''; };

function cleanSite(d) {
  const prev = read(SITE);
  const seen = new Set();
  const uniq = (s) => { let x = s || 'kayit', i = 2; while (seen.has(x)) x = `${s}-${i++}`; seen.add(x); return x; };
  const hocalar = (d.hocalar || []).map((h) => {
    const name = str(h.name, 100) || fail('Hoca adı boş olamaz.');
    const photo = str(h.photo, 200);
    return clean({ slug: uniq(slug(h.slug || name)), name, instagram: str(h.instagram, 100).replace(/^.*instagram\.com\//, '').replace(/^@|\/.*$/g, '').replace(/[^\w.]/g, ''), photo: /^\/img\/hocalar\/[\w.-]+$/.test(photo) ? photo : '', bio: str(h.bio, 1500) });
  });
  seen.clear();
  const hs = new Set(hocalar.map((h) => h.slug));
  const programs = (d.programs || []).map((p) => {
    const name = str(p.name, 100) || fail('Program adı boş olamaz.');
    if (!DAYS.includes(p.day)) fail(`${name}: yayın günü seçin.`);
    if (!isDate(p.start)) fail(`${name}: ilk yayın tarihini seçin.`);
    const time = str(p.time, 5);
    return clean({ slug: uniq(slug(p.slug || name)), name, day: p.day, start: p.start, time: /^\d{2}:\d{2}$/.test(time) ? time : '', icon: str(p.icon, 20) || 'star', hosts: list(p.hosts).filter((h) => hs.has(h)), description: str(p.description, 600), related: list(p.related) });
  });
  const videos = (d.videos || []).map((v) => {
    const id = ytId(v.id) || fail('Geçerli bir YouTube bağlantısı girin.');
    const chapters = (v.chapters || []).map((c) => ({ t: str(c.t, 10), title: str(c.title, 200) })).filter((c) => /^(\d{1,2}:)?\d{1,2}:\d{2}$/.test(c.t) && c.title);
    return clean({ id, title: str(v.title, 200), description: str(v.description, 300), date: isDate(v.date) ? v.date : '', category: str(v.category, 60), slug: slug(v.slug), program: str(v.program, 100), summary: str(v.summary, 20000), takeaways: list(v.takeaways), chapters, transcript: str(v.transcript, 200000), hidden: v.hidden ? true : '' });
  });
  const a = d.analytics || {}, n = d.newsletter || {};
  if (a.provider && !str(a.id)) fail('İstatistik servisinin kimliğini yazın.');
  const analytics = ['ga4', 'goatcounter', 'cloudflare', 'umami'].includes(a.provider) && str(a.id) ? { provider: a.provider, id: str(a.id, 100).replace(/[^\w-]/g, '') } : { provider: '', id: '' };
  const action = str(n.action, 500);
  if (n.provider && !/^https:\/\//.test(action)) fail('Bülten form adresi https:// ile başlamalı.');
  const newsletter = ['buttondown', 'mailerlite', 'brevo', 'mailchimp'].includes(n.provider) && action ? { provider: n.provider, action } : { provider: '', action: '' };
  const liveId = str(d.live?.videoId) ? ytId(d.live.videoId) || fail('Canlı yayın bağlantısı geçersiz.') : '';
  const amount = parseFloat(d.fitre?.amount), year = parseInt(d.fitre?.year, 10);
  return { ...prev, hocalar, programs, videos, programCycle: [7, 14].includes(+d.programCycle) ? +d.programCycle : 7, live: { videoId: liveId, note: str(d.live?.note, 200) }, fitre: { amount: amount > 0 ? amount : null, year: year > 2000 ? year : null }, analytics, newsletter };
}

function cleanArticles(arr) {
  const baseSlugs = new Map(base.map((a) => [a.slug, a]));
  const cats = new Set(categories.map((c) => c.slug));
  const seen = new Set();
  return arr.map((a) => {
    const title = str(a.title, 160) || fail('Makale başlığı boş olamaz.');
    const s = slug(a.slug || title);
    if (!s || seen.has(s)) fail(`"${title}" için adres kullanılamıyor.`);
    seen.add(s);
    const b = baseSlugs.get(s);
    const category = b ? b.category : a.category;
    if (!cats.has(category)) fail(`"${title}": kategori seçin.`);
    const description = str(a.description, 300) || fail(`"${title}": kısa açıklama yazın.`);
    const date = isDate(a.date) ? a.date : new Date().toISOString().slice(0, 10);
    const out = { slug: s, category, title, description, summary: str(a.summary, 300) || description, keywords: list(a.keywords), date, ...(isDate(a.updated) ? { updated: a.updated } : {}), faq: (a.faq || []).map((f) => ({ q: str(f.q, 300), a: str(f.a, 3000) })).filter((f) => f.q && f.a), sources: list(a.sources) };
    if (a.text != null) { out.text = str(a.text, 200000); if (!out.text) fail(`"${title}": makale metni boş olamaz.`); }
    else if (!b) fail(`"${title}": makale metni boş olamaz.`);
    return out;
  });
}

async function build() {
  const b = await node('src/build.mjs');
  if (!b.ok) return b;
  const c = await node('tools/check-links.mjs');
  return { ok: c.ok, out: `${b.out}\n${c.out}` };
}

async function saveAndBuild(file, data) {
  const old = fs.readFileSync(file);
  save(file, data);
  const r = await build();
  if (!r.ok) { fs.writeFileSync(file, old); await node('src/build.mjs'); fail('Kaydedilemedi, değişiklik geri alındı:\n' + r.out.slice(-800)); }
  return { ok: true };
}

const pending = async () => (await run('git', ['status', '--porcelain', '--', ...PUBLISH_PATHS])).out.split('\n').filter(Boolean).length;

const api = {
  'GET /api/state': async () => ({
    site: read(SITE), articles: read(ARTS),
    base: base.map(({ body, ...a }) => a),
    categories: categories.map((c) => ({ slug: c.slug, name: c.name })),
    youtube: readSnapshot(), pending: await pending(), preview: `http://127.0.0.1:${PREVIEW}`, live: site.url,
  }),
  'POST /api/site': async (d) => {
    const data = cleanSite(d);
    const r = await saveAndBuild(SITE, data);
    if (fs.existsSync(PHOTOS)) {
      const used = new Set(data.hocalar.map((h) => h.photo && path.basename(h.photo)));
      const stale = fs.readdirSync(PHOTOS).filter((f) => !used.has(f));
      stale.forEach((f) => fs.rmSync(path.join(PHOTOS, f)));
      if (!fs.readdirSync(PHOTOS).length) fs.rmdirSync(PHOTOS);
      if (stale.length) await node('src/build.mjs');
    }
    return r;
  },
  'POST /api/articles': async (d) => saveAndBuild(ARTS, cleanArticles(d)),
  'POST /api/youtube': async () => {
    const l = merge(readSnapshot(), await fetchFeed(youtubeChannelId));
    fs.writeFileSync(SNAPSHOT, JSON.stringify(l, null, 2) + '\n');
    await node('src/build.mjs');
    return { count: l.length };
  },
  'POST /api/photo': async (d) => {
    const m = String(d.data || '').match(/^data:image\/webp;base64,([A-Za-z0-9+/=]+)$/) || fail('Fotoğraf okunamadı.');
    const buf = Buffer.from(m[1], 'base64');
    if (buf.subarray(8, 12).toString() !== 'WEBP') fail('Fotoğraf okunamadı.');
    fs.mkdirSync(PHOTOS, { recursive: true });
    const name = `${slug(d.name) || 'hoca'}-${Date.now().toString(36)}.webp`;
    fs.writeFileSync(path.join(PHOTOS, name), buf);
    return { path: `/img/hocalar/${name}` };
  },
  'POST /api/publish': async () => {
    const paths = [];
    for (const p of PUBLISH_PATHS) if (fs.existsSync(path.join(ROOT, p)) || (await run('git', ['ls-files', '--', p])).out) paths.push(p);
    const b = await build();
    if (!b.ok) fail('Site oluşturulamadı:\n' + b.out.slice(-800));
    await run('git', ['add', '--', ...paths]);
    const staged = (await run('git', ['diff', '--cached', '--name-only', '--', ...paths])).out;
    if (staged) {
      const c = await run('git', ['commit', '-m', 'Yonetim panelinden icerik guncellendi', '--', ...paths]);
      if (!c.ok) fail('Kaydedilemedi:\n' + c.out);
    }
    const pull = await run('git', ['pull', '--rebase', '--autostash', 'origin', 'main']);
    if (!pull.ok) { await run('git', ['rebase', '--abort']); fail('GitHub ile eşitlenemedi:\n' + pull.out); }
    const p = await run('git', ['push', 'origin', 'main']);
    if (!p.ok) fail('Yayınlanamadı:\n' + p.out);
    return { ok: true };
  },
};

const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.json': 'application/json; charset=utf-8', '.xml': 'application/xml', '.png': 'image/png', '.jpg': 'image/jpeg', '.webp': 'image/webp', '.ico': 'image/x-icon', '.svg': 'image/svg+xml', '.txt': 'text/plain; charset=utf-8', '.webmanifest': 'application/manifest+json' };
function serve(root, url, res) {
  let file;
  try { file = path.join(root, decodeURIComponent(url.split('?')[0])); } catch { res.writeHead(400); return res.end(); }
  if (!file.startsWith(root + path.sep) && file !== root) { res.writeHead(403); return res.end(); }
  if (fs.existsSync(file) && fs.statSync(file).isDirectory()) file = path.join(file, 'index.html');
  if (!fs.existsSync(file)) { res.writeHead(404); return res.end('Bulunamadı'); }
  res.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream', 'Cache-Control': 'no-store' });
  fs.createReadStream(file).pipe(res);
}
const hostOk = (req, port) => [`127.0.0.1:${port}`, `localhost:${port}`].includes(req.headers.host);
const json = (res, code, d) => { res.writeHead(code, { 'Content-Type': 'application/json; charset=utf-8', 'Cache-Control': 'no-store' }); res.end(JSON.stringify(d)); };

const open = () => { if (process.argv.includes('--open') && process.platform === 'win32') execFile('cmd', ['/c', 'start', '', `http://127.0.0.1:${PORT}/`]); };
const admin = http.createServer(async (req, res) => {
  if (!hostOk(req, PORT)) { res.writeHead(403); return res.end(); }
  const url = req.url.split('?')[0];
  if (url.startsWith('/api/')) {
    if (req.headers['x-token'] !== TOKEN) return json(res, 403, { error: 'Oturum geçersiz. Sayfayı yenileyin.' });
    const fn = api[`${req.method} ${url}`];
    if (!fn) return json(res, 404, { error: 'Bulunamadı' });
    try {
      const chunks = []; let size = 0;
      for await (const c of req) { size += c.length; if (size > 15e6) fail('Veri çok büyük.'); chunks.push(c); }
      const body = chunks.length ? JSON.parse(Buffer.concat(chunks).toString()) : {};
      json(res, 200, await fn(body));
    } catch (e) { json(res, e.user ? 400 : 500, { error: e.message }); }
    return;
  }
  if (url === '/') {
    res.writeHead(200, { 'Content-Type': types['.html'], 'Cache-Control': 'no-store', 'X-Frame-Options': 'DENY' });
    return res.end(fs.readFileSync(path.join(HERE, 'index.html'), 'utf8').replace('__TOKEN__', TOKEN));
  }
  if (url.startsWith('/img/')) return serve(path.join(ROOT, 'src', 'static'), url, res);
  if (['/admin.js', '/admin.css'].includes(url)) return serve(HERE, url, res);
  res.writeHead(404); res.end();
});
const preview = http.createServer((req, res) => {
  if (!hostOk(req, PREVIEW)) { res.writeHead(403); return res.end(); }
  serve(path.join(ROOT, 'dist'), req.url, res);
});
let busyPort = false;
for (const s of [admin, preview]) s.on('error', (e) => {
  if (e.code !== 'EADDRINUSE') throw e;
  if (busyPort) return;
  busyPort = true;
  console.log('Yönetim paneli zaten açık.');
  open();
  setTimeout(() => process.exit(0), 500);
});
if (!fs.existsSync(path.join(ROOT, 'dist', 'index.html'))) { console.log('Önizleme hazırlanıyor…'); await node('src/build.mjs'); }
admin.listen(PORT, '127.0.0.1', () => {
  console.log(`MEC yönetim paneli: http://127.0.0.1:${PORT}/\nBu pencereyi kapatırsanız panel kapanır.`);
  open();
});
preview.listen(PREVIEW, '127.0.0.1');
