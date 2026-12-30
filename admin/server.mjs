// MEC yönetim paneli (yalnızca bu bilgisayarda çalışır): npm run admin
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { execFile } from 'node:child_process';
import { fileURLToPath } from 'node:url';
import { fail, cleanSite, applyArticle, decodePhoto, PHOTO_RE } from './validate.mjs';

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
  (await import('../src/data/articles-gunluk.mjs')).gunlukMakaleler,
].flat();

const read = (f) => JSON.parse(fs.readFileSync(f, 'utf8'));
const save = (f, d) => { const tmp = f + '.tmp'; fs.writeFileSync(tmp, JSON.stringify(d, null, 2) + '\n'); fs.renameSync(tmp, f); };
const run = (cmd, args) => new Promise((res) => execFile(cmd, args, { cwd: ROOT, windowsHide: true, maxBuffer: 10e6 }, (err, out, errOut) => res({ ok: !err, out: (out + errOut).trim() })));
const node = (f) => run(process.execPath, [f]);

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

const meta = { base: base.map(({ body, ...a }) => a), categories: categories.map((c) => ({ slug: c.slug, name: c.name })) };
const rev = (d) => crypto.createHash('sha256').update(JSON.stringify(d)).digest('hex');
const LOCAL = { username: '', role: 'admin' };

const api = {
  'GET /api/state': async () => {
    const s = read(SITE);
    return { site: s, rev: rev(s), articles: read(ARTS), ...meta, youtube: readSnapshot(), pending: await pending(), preview: `http://127.0.0.1:${PREVIEW}`, live: site.url };
  },
  'POST /api/site': async (d) => {
    const prev = read(SITE);
    if (d.rev !== rev(prev)) fail('Site içeriği başka bir yerden değiştirildi. Sayfayı yenileyip tekrar deneyin.');
    const data = cleanSite(d.site || {}, prev);
    for (const h of data.hocalar) {
      if (!h.photo) continue;
      const name = h.photo.match(PHOTO_RE)[1];
      if (d.photos?.[h.photo]) {
        const p = decodePhoto(d.photos[h.photo]);
        fs.mkdirSync(PHOTOS, { recursive: true });
        fs.writeFileSync(path.join(PHOTOS, name), p.bytes);
      } else if (!fs.existsSync(path.join(PHOTOS, name))) delete h.photo;
    }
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
  'POST /api/article': async (d) => saveAndBuild(ARTS, applyArticle(read(ARTS), d, meta, LOCAL).list),
  'POST /api/article/delete': async (d) => saveAndBuild(ARTS, applyArticle(read(ARTS), d, meta, LOCAL, true).list),
  'POST /api/youtube': async () => {
    const l = merge(readSnapshot(), await fetchFeed(youtubeChannelId));
    fs.writeFileSync(SNAPSHOT, JSON.stringify(l, null, 2) + '\n');
    await node('src/build.mjs');
    return { count: l.length };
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
  if (url === '/text.js') { res.writeHead(200, { 'Content-Type': types['.js'], 'Cache-Control': 'no-store' }); return res.end(fs.readFileSync(path.join(HERE, 'text.mjs'))); }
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
