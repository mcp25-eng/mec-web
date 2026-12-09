// SEO denetimi: dist/ içindeki tüm sayfaları tarar.  Kullanım: node src/build.mjs && node tools/seo-audit.mjs
import fs from 'node:fs';
import path from 'node:path';

const root = 'dist';
const files = [];
(function w(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); e.isDirectory() ? w(p) : p.endsWith('.html') && files.push(p); } })(root);

const issues = {};
const add = (k, f) => (issues[k] ||= []).push(f.replace(/^dist[\\/]/, '').replace(/\\/g, '/'));
const titles = new Map(), descs = new Map();

for (const f of files) {
  const h = fs.readFileSync(f, 'utf8');
  if (/name="robots"[^>]*noindex/.test(h)) continue;
  const title = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
  const desc = (h.match(/<meta name="description" content="([^"]*)"/) || [])[1] || '';
  if (!title) add('başlık yok', f);
  else { if (title.length > 65) add('başlık >65 karakter', f); if (title.length < 20) add('başlık <20 karakter', f); (titles.get(title) || titles.set(title, []).get(title)).push(f); }
  if (!desc) add('açıklama yok', f);
  else { if (desc.length > 165) add('açıklama >165 karakter', f); if (desc.length < 70) add('açıklama <70 karakter', f); (descs.get(desc) || descs.set(desc, []).get(desc)).push(f); }
  const h1 = (h.match(/<h1[\s>]/g) || []).length;
  if (h1 === 0) add('h1 yok', f); if (h1 > 1) add('birden fazla h1', f);
  if (!/<link rel="canonical"/.test(h)) add('canonical yok', f);
  if (!/property="og:image"/.test(h)) add('og:image yok', f);
  if (!/name="twitter:card"/.test(h)) add('twitter:card yok', f);
  if (!/application\/ld\+json/.test(h)) add('JSON-LD yok', f);
  if (/<img(?![^>]*\balt=)[^>]*>/.test(h)) add('alt eksik <img>', f);
  if (/<img(?![^>]*\b(width|height)=)[^>]*>/.test(h)) add('img width/height yok (CLS)', f);
  if (!/<html[^>]*lang=/.test(h)) add('html lang yok', f);
}
for (const [t, fs_] of titles) if (fs_.length > 1) fs_.forEach((f) => add('yinelenen başlık', f));
for (const [t, fs_] of descs) if (fs_.length > 1) fs_.forEach((f) => add('yinelenen açıklama', f));

console.log(`${files.length} sayfa tarandı.`);
const keys = Object.keys(issues);
if (!keys.length) console.log('Sorun yok.');
const all = process.argv.includes('--all');
for (const k of keys) console.log(`- ${k}: ${issues[k].length}  ${all ? '\n    ' + issues[k].join('\n    ') : '(örn. ' + issues[k].slice(0, 3).join(', ') + ')'}`);
if (all) {
  for (const f of files) {
    const h = fs.readFileSync(f, 'utf8');
    const t = (h.match(/<title>([^<]*)<\/title>/) || [])[1] || '';
    if (t.length > 65 || t.length < 20) console.log(t.length, t, '=>', f.replace(/^dist[\\/]/, ''));
  }
}
