// İç bağlantı özeti: makale içi bağlantılar ve kırık #çapalar.
import fs from 'node:fs';
import path from 'node:path';
const files = [];
(function w(d) { for (const e of fs.readdirSync(d, { withFileTypes: true })) { const p = path.join(d, e.name); e.isDirectory() ? w(p) : p.endsWith('.html') && files.push(p); } })('dist');
let bad = 0;
const cache = new Map();
const read = (f) => cache.get(f) || cache.set(f, fs.readFileSync(f, 'utf8')).get(f);
for (const f of files) {
  const h = read(f);
  for (const m of h.matchAll(/href="(\/[^"#]*)#([^"]+)"/g)) {
    const t = path.join('dist', m[1], 'index.html');
    if (fs.existsSync(t) && !read(t).includes(`id="${m[2]}"`)) { bad++; console.log('ÇAPA YOK', f, m[1] + '#' + m[2]); }
  }
  if (process.argv.includes('--all') && h.includes('itemprop="articleBody"')) {
    const b = h.split('itemprop="articleBody"')[1].split('</div>\n    ')[0];
    console.log(f, [...b.matchAll(/<a href="[^"]+">([^<]+)<\/a>/g)].map((m) => m[1]).join(' | '));
  }
}
console.log('Kırık çapa:', bad);
if (bad) process.exit(1);
