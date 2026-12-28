// MEC çevrimiçi yönetim servisi (Cloudflare Worker + Durable Object)
import { fail, str, cleanSite, applyArticle, decodePhoto, PHOTO_RE } from '../validate.mjs';

const SITE = 'content/site.json';
const ARTS = 'content/articles.json';
const PHOTOS = 'src/static/img/hocalar/';
const SESSION_MS = 12 * 3600e3;
const REMEMBER_MS = 14 * 86400e3;
const LOCK_MS = 15 * 60e3;
const enc = new TextEncoder();

const hex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
const rand = (n = 32) => hex(crypto.getRandomValues(new Uint8Array(n)));
const sha = async (s) => hex(await crypto.subtle.digest('SHA-256', enc.encode(s)));
async function hmac(secret, s) {
  const k = await crypto.subtle.importKey('raw', enc.encode(secret), { name: 'HMAC', hash: 'SHA-256' }, false, ['sign']);
  return hex(await crypto.subtle.sign('HMAC', k, enc.encode(s)));
}
async function equal(a, b) {
  const [x, y] = await Promise.all([sha(String(a)), sha(String(b))]);
  let d = 0;
  for (let i = 0; i < x.length; i++) d |= x.charCodeAt(i) ^ y.charCodeAt(i);
  return d === 0;
}
const json = (d, code = 200) => new Response(JSON.stringify(d), { status: code, headers: { 'content-type': 'application/json; charset=utf-8', 'cache-control': 'no-store' } });
const pretty = (d) => JSON.stringify(d, null, 2) + '\n';

const username = (v) => {
  const u = str(v, 40).toLowerCase();
  if (!/^[a-z0-9._-]{3,30}$/.test(u)) fail('Kullanıcı adı 3–30 karakter olmalı; yalnızca İngilizce harf, rakam, nokta, tire ve alt çizgi kullanılabilir.');
  return u;
};
// Tarayıcı şifreyi PBKDF2 ile türetip gönderir; sunucu bunu gizli anahtarla imzalayıp saklar.
const clientKey = (v) => (typeof v === 'string' && /^[0-9a-f]{64}$/.test(v) ? v : fail('Şifre okunamadı.'));
const pub = (u) => ({ username: u.username, name: u.name, role: u.role, created: u.created, lastLogin: u.lastLogin || null });

export default {
  async fetch(req, env) {
    const origin = req.headers.get('origin') || '';
    const allowed = String(env.ALLOWED_ORIGINS || env.SITE_URL).split(',').map((s) => s.trim());
    const ok = allowed.includes(origin);
    const cors = ok ? { 'access-control-allow-origin': origin, 'access-control-allow-methods': 'GET, POST, OPTIONS', 'access-control-allow-headers': 'authorization, content-type', 'access-control-max-age': '86400', vary: 'origin' } : {};
    if (req.method === 'OPTIONS') return new Response(null, { status: ok ? 204 : 403, headers: cors });
    if (!ok) return json({ error: 'İzin verilmeyen istek.' }, 403);
    if (+(req.headers.get('content-length') || 0) > 8e6) return json({ error: 'Veri çok büyük.' }, 413);
    const stub = env.STORE.get(env.STORE.idFromName('mec'));
    const r = await stub.fetch(req);
    const h = new Headers(r.headers);
    for (const [k, v] of Object.entries(cors)) h.set(k, v);
    h.set('x-content-type-options', 'nosniff');
    return new Response(r.body, { status: r.status, headers: h });
  },
};

export class Store {
  constructor(ctx, env) {
    this.db = ctx.storage;
    this.env = env;
    this.queue = Promise.resolve();
    this.metaCache = null;
  }

  async fetch(req) {
    try {
      const url = new URL(req.url);
      const route = `${req.method} ${url.pathname}`;
      let body = {};
      if (req.method === 'POST') {
        const t = await req.text();
        if (t.length > 8e6) fail('Veri çok büyük.', 413);
        try { body = t ? JSON.parse(t) : {}; } catch { fail('Geçersiz istek.'); }
        if (!body || typeof body !== 'object') fail('Geçersiz istek.');
      }
      const ip = req.headers.get('cf-connecting-ip') || 'yerel';
      if (route === 'GET /api/status') return json({ setup: !(await this.users()).length });
      if (route === 'POST /api/setup') return json(await this.setup(body, ip));
      if (route === 'POST /api/login') return json(await this.login(body, ip));

      const { user, sid } = await this.auth(req);
      const admin = () => { if (user.role !== 'admin') fail('Bu işlem için yönetici yetkisi gerekiyor.', 403); };
      switch (route) {
        case 'POST /api/logout': await this.db.delete('s:' + sid); return json({ ok: true });
        case 'GET /api/state': return json(await this.state(user));
        case 'GET /api/deploy': return json(await this.deployStatus(url.searchParams.get('sha')));
        case 'POST /api/article': return json(await this.article(body, user, false));
        case 'POST /api/article/delete': return json(await this.article(body, user, true));
        case 'POST /api/password': return json(await this.changePassword(body, user, sid, ip));
        case 'POST /api/site': admin(); return json(await this.saveSite(body, user));
        case 'GET /api/users': admin(); return json({ users: (await this.users()).map(pub) });
        case 'POST /api/users': admin(); return json(await this.saveUser(body, user));
        case 'POST /api/users/delete': admin(); return json(await this.deleteUser(body, user));
        default: return json({ error: 'Bulunamadı' }, 404);
      }
    } catch (e) {
      if (e.user) return json({ error: e.message }, e.code || 400);
      console.error(e);
      return json({ error: 'Beklenmeyen bir hata oluştu. Lütfen tekrar deneyin.' }, 500);
    }
  }

  // ---------- kullanıcılar ve oturum
  async users() { return [...(await this.db.list({ prefix: 'u:' })).values()]; }
  async hashKey(key, salt) { return hmac(this.env.SECRET, `${salt}:${key}`); }
  async makeUser(u, name, role, key) {
    const salt = rand(16);
    return { username: u, name: str(name, 80) || u, role: role === 'admin' ? 'admin' : 'editor', salt, hash: await this.hashKey(key, salt), created: Date.now() };
  }
  async throttle(keys) {
    const now = Date.now();
    for (const k of keys) {
      const r = await this.db.get('r:' + k);
      if (r && r.until > now && r.n >= r.max) fail('Çok fazla hatalı deneme yapıldı. 15 dakika sonra tekrar deneyin.', 429);
    }
  }
  async miss(keys) {
    const now = Date.now();
    for (const k of keys) {
      const r = await this.db.get('r:' + k);
      const cur = r && r.until > now ? r : { n: 0, until: now + LOCK_MS, max: k.startsWith('ip:') ? 20 : 8 };
      cur.n++;
      await this.db.put('r:' + k, cur);
    }
  }
  async session(user, remember) {
    const token = rand(32);
    const now = Date.now();
    const all = await this.db.list({ prefix: 's:' });
    const stale = [...all].filter(([, s]) => s.exp < now).map(([k]) => k);
    for (let i = 0; i < stale.length; i += 100) await this.db.delete(stale.slice(i, i + 100));
    const rates = await this.db.list({ prefix: 'r:' });
    const old = [...rates].filter(([, r]) => r.until < now).map(([k]) => k);
    for (let i = 0; i < old.length; i += 100) await this.db.delete(old.slice(i, i + 100));
    const exp = now + (remember ? REMEMBER_MS : SESSION_MS);
    await this.db.put('s:' + (await sha(token)), { username: user.username, exp });
    return { token, exp, user: pub(user) };
  }
  async dropSessions(u, keep) {
    const all = await this.db.list({ prefix: 's:' });
    const ks = [...all].filter(([k, s]) => s.username === u && k !== 's:' + keep).map(([k]) => k);
    for (let i = 0; i < ks.length; i += 100) await this.db.delete(ks.slice(i, i + 100));
  }
  async auth(req) {
    const token = (req.headers.get('authorization') || '').replace(/^Bearer /, '');
    if (!/^[0-9a-f]{64}$/.test(token)) fail('Lütfen giriş yapın.', 401);
    const sid = await sha(token);
    const s = await this.db.get('s:' + sid);
    if (!s || s.exp < Date.now()) { if (s) await this.db.delete('s:' + sid); fail('Oturumunuzun süresi doldu. Lütfen tekrar giriş yapın.', 401); }
    const user = await this.db.get('u:' + s.username);
    if (!user) fail('Lütfen giriş yapın.', 401);
    return { user, sid };
  }
  async setup(b, ip) {
    const keys = ['ip:' + ip];
    await this.throttle(keys);
    if ((await this.users()).length) fail('Kurulum zaten tamamlandı.', 409);
    if (!this.env.SETUP_CODE || !(await equal(str(b.code, 200), this.env.SETUP_CODE))) { await this.miss(keys); fail('Kurulum kodu hatalı.', 403); }
    const user = await this.makeUser(username(b.username), b.name, 'admin', clientKey(b.key));
    user.lastLogin = Date.now();
    if ((await this.users()).length) fail('Kurulum zaten tamamlandı.', 409);
    await this.db.put('u:' + user.username, user);
    return this.session(user, b.remember);
  }
  async login(b, ip) {
    const u = str(b.username, 40).toLowerCase();
    const keys = ['ip:' + ip, 'u:' + u];
    await this.throttle(keys);
    const key = clientKey(b.key);
    const user = await this.db.get('u:' + u);
    const h = await this.hashKey(key, user ? user.salt : 'yok');
    if (!user || !(await equal(h, user.hash))) { await this.miss(keys); fail('Kullanıcı adı veya şifre hatalı.', 401); }
    await this.db.delete('r:u:' + u);
    user.lastLogin = Date.now();
    await this.db.put('u:' + u, user);
    return this.session(user, b.remember);
  }
  async changePassword(b, user, sid, ip) {
    const keys = ['ip:' + ip, 'u:' + user.username];
    await this.throttle(keys);
    if (!(await equal(await this.hashKey(clientKey(b.old), user.salt), user.hash))) { await this.miss(keys); fail('Mevcut şifre hatalı.'); }
    const salt = rand(16);
    await this.db.put('u:' + user.username, { ...user, salt, hash: await this.hashKey(clientKey(b.key), salt) });
    await this.dropSessions(user.username, sid);
    return { ok: true };
  }
  async saveUser(b, me) {
    const u = username(b.username);
    const old = await this.db.get('u:' + u);
    if (b.create) {
      if (old) fail('Bu kullanıcı adı kullanılıyor.', 409);
      if ((await this.users()).length >= 100) fail('Kullanıcı sınırına ulaşıldı.');
      const user = await this.makeUser(u, b.name, b.role, clientKey(b.key));
      await this.db.put('u:' + u, user);
      return { user: pub(user) };
    }
    if (!old) fail('Kullanıcı bulunamadı.', 404);
    const role = b.role === 'admin' ? 'admin' : 'editor';
    if (u === me.username && role !== 'admin') fail('Kendi yönetici yetkinizi kaldıramazsınız.');
    const next = { ...old, name: str(b.name, 80) || u, role };
    if (b.key) { next.salt = rand(16); next.hash = await this.hashKey(clientKey(b.key), next.salt); }
    await this.db.put('u:' + u, next);
    if (b.key || role !== old.role) { if (u !== me.username) await this.dropSessions(u); }
    return { user: pub(next) };
  }
  async deleteUser(b, me) {
    const u = username(b.username);
    if (u === me.username) fail('Kendi hesabınızı silemezsiniz.');
    await this.db.delete('u:' + u);
    await this.dropSessions(u);
    return { ok: true };
  }

  // ---------- GitHub
  async gh(path, opt = {}) {
    const r = await fetch(`${this.env.GITHUB_API || 'https://api.github.com'}/repos/${this.env.REPO}${path}`, {
      method: opt.method || 'GET',
      headers: { authorization: `Bearer ${this.env.GITHUB_TOKEN}`, accept: opt.raw ? 'application/vnd.github.raw+json' : 'application/vnd.github+json', 'user-agent': 'mec-yonetim', 'x-github-api-version': '2022-11-28', ...(opt.body ? { 'content-type': 'application/json' } : {}) },
      body: opt.body ? JSON.stringify(opt.body) : undefined,
    });
    if (r.status === 404 && opt.optional) return null;
    if (!r.ok) {
      const t = await r.text();
      console.error('GitHub', path, r.status, t.slice(0, 300));
      if (r.status === 401 || r.status === 403) fail('Yayın bağlantısının (GitHub anahtarı) süresi dolmuş veya yetkisi yetersiz. Yöneticinin anahtarı yenilemesi gerekiyor.', 502);
      if (r.status === 422 && path.startsWith('/git/refs/')) fail('Aynı anda başka bir değişiklik yayınlandı. Lütfen tekrar deneyin.', 409);
      fail('Site deposuna ulaşılamadı. Lütfen biraz sonra tekrar deneyin.', 502);
    }
    return opt.raw ? r.text() : r.json();
  }
  get branch() { return this.env.BRANCH || 'main'; }
  async head() { return (await this.gh(`/git/ref/heads/${this.branch}`)).object.sha; }
  async readJson(path, ref) { return JSON.parse(await this.gh(`/contents/${path}?ref=${ref}`, { raw: true })); }
  async commit(parent, files, message) {
    const base = (await this.gh(`/git/commits/${parent}`)).tree.sha;
    const tree = [];
    for (const f of files) {
      if (f.remove) tree.push({ path: f.path, mode: '100644', type: 'blob', sha: null });
      else if (f.b64) tree.push({ path: f.path, mode: '100644', type: 'blob', sha: (await this.gh('/git/blobs', { method: 'POST', body: { content: f.b64, encoding: 'base64' } })).sha });
      else tree.push({ path: f.path, mode: '100644', type: 'blob', content: f.text });
    }
    const t = await this.gh('/git/trees', { method: 'POST', body: { base_tree: base, tree } });
    const c = await this.gh('/git/commits', { method: 'POST', body: { message, tree: t.sha, parents: [parent] } });
    await this.gh(`/git/refs/heads/${this.branch}`, { method: 'PATCH', body: { sha: c.sha, force: false } });
    return c.sha;
  }
  lock(fn) {
    const run = this.queue.then(fn, fn);
    this.queue = run.catch(() => {});
    return run;
  }
  async meta() {
    if (this.metaCache && this.metaCache.at > Date.now() - 600e3) return this.metaCache.data;
    try {
      const r = await fetch(`${this.env.SITE_URL}/yonetim/meta.json`, { headers: { 'user-agent': 'mec-yonetim' } });
      if (!r.ok) throw new Error(r.status);
      const data = await r.json();
      this.metaCache = { at: Date.now(), data };
      await this.db.put('meta', data);
      return data;
    } catch (e) {
      const saved = this.metaCache?.data || (await this.db.get('meta'));
      if (saved) return saved;
      fail('Site bilgileri alınamadı. Lütfen biraz sonra tekrar deneyin.', 502);
    }
  }

  // ---------- içerik
  async state(user) {
    const ref = await this.head();
    const [articles, meta] = await Promise.all([this.readJson(ARTS, ref), this.meta()]);
    const out = { user: pub(user), articles, base: meta.base, categories: meta.categories, live: this.env.SITE_URL, preview: this.env.SITE_URL };
    if (user.role === 'admin') {
      const site = await this.readJson(SITE, ref);
      Object.assign(out, { site, rev: await sha(JSON.stringify(site)), youtube: meta.youtube, photoBase: `${this.env.RAW_BASE || `https://raw.githubusercontent.com/${this.env.REPO}/${this.branch}`}/src/static` });
    }
    return out;
  }
  article(b, user, remove) {
    return this.lock(async () => {
      const ref = await this.head();
      const [cur, meta] = await Promise.all([this.readJson(ARTS, ref), this.meta()]);
      const { list, title } = applyArticle(cur, b, meta, user, remove);
      const msg = `${remove ? 'Makale kaldırıldı' : 'Makale yayınlandı'}: ${title} (${user.username})`;
      return { ok: true, sha: await this.commit(ref, [{ path: ARTS, text: pretty(list) }], msg) };
    });
  }
  saveSite(b, user) {
    return this.lock(async () => {
      const ref = await this.head();
      const prev = await this.readJson(SITE, ref);
      if (b.rev !== (await sha(JSON.stringify(prev)))) fail('Site içeriği başka bir yerden değiştirildi. Sayfayı yenileyip tekrar deneyin.', 409);
      const next = cleanSite(b.site || {}, prev);
      const files = [];
      const listing = (await this.gh(`/contents/${PHOTOS.slice(0, -1)}?ref=${ref}`, { optional: true })) || [];
      const existing = new Set(listing.map((f) => f.name));
      const uploads = b.photos && typeof b.photos === 'object' ? b.photos : {};
      const used = new Set();
      for (const h of next.hocalar) {
        if (!h.photo) continue;
        const name = h.photo.match(PHOTO_RE)[1];
        if (uploads[h.photo]) {
          const p = decodePhoto(uploads[h.photo]);
          if (!name.endsWith('.' + p.ext)) fail('Fotoğraf okunamadı.');
          files.push({ path: PHOTOS + name, b64: p.b64 });
        } else if (!existing.has(name)) { delete h.photo; continue; }
        used.add(name);
      }
      for (const name of existing) if (!used.has(name)) files.push({ path: PHOTOS + name, remove: true });
      files.push({ path: SITE, text: pretty(next) });
      return { ok: true, sha: await this.commit(ref, files, `Yönetim panelinden içerik güncellendi (${user.username})`) };
    });
  }
  async deployStatus(s) {
    if (!/^[0-9a-f]{40}$/.test(s || '')) fail('Geçersiz istek.');
    try {
      const r = await this.gh(`/actions/runs?head_sha=${s}&per_page=1`);
      const run = r.workflow_runs?.[0];
      if (!run) return { state: 'queued' };
      if (run.status !== 'completed') return { state: 'running' };
      return { state: run.conclusion === 'success' ? 'done' : run.conclusion === 'cancelled' ? 'replaced' : 'failed' };
    } catch { return { state: 'unknown' }; }
  }
}
