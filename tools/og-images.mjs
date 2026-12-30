// Her makale için 1200x630 paylaşım görseli üretir → src/static/img/og/<slug>.jpg
// Kullanım: node tools/og-images.mjs   (puppeteer-core + Edge gerekir)
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';
import { categories } from '../src/config.mjs';
import { ibadet } from '../src/data/articles-ibadet.mjs';
import { diger } from '../src/data/articles-diger.mjs';
import { ek } from '../src/data/articles-ek.mjs';
import { yeni } from '../src/data/articles-yeni.mjs';
import { seoMakaleler } from '../src/data/articles-seo.mjs';
import { gunlukMakaleler } from '../src/data/articles-gunluk.mjs';

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), '..');
const outDir = path.join(root, 'src', 'static', 'img', 'og');
fs.mkdirSync(outDir, { recursive: true });
const logo = fs.readFileSync(path.join(root, 'src', 'static', 'img', 'logo-192.png')).toString('base64');
const catName = (slug) => (categories.find((c) => c.slug === slug) || {}).name || '';

const card = (title, category) => `<!DOCTYPE html><html><head><meta charset="utf-8"><style>
  * { margin: 0; padding: 0; box-sizing: border-box; }
  body { width: 1200px; height: 630px; overflow: hidden; font-family: "Segoe UI", Arial, sans-serif;
    background: linear-gradient(135deg, #08242b 0%, #0c3d46 60%, #0d5c66 100%); color: #fff; }
  .bar { position: absolute; left: 0; top: 0; bottom: 0; width: 14px; background: #b0842f; }
  .in { padding: 64px 80px 56px 78px; height: 100%; display: flex; flex-direction: column; }
  .brand { display: flex; align-items: center; gap: 18px; }
  .brand img { width: 72px; height: 72px; border-radius: 50%; background: #fff; }
  .brand strong { font-size: 34px; letter-spacing: .04em; }
  .brand span { display: block; color: #9fd4d8; font-size: 20px; font-weight: 400; }
  .cat { margin-top: 46px; align-self: flex-start; color: #08242b; background: #e8c36a; font-weight: 700;
    font-size: 20px; letter-spacing: .06em; padding: 8px 18px; border-radius: 999px; }
  h1 { margin-top: 28px; font-size: 54px; line-height: 1.18; font-weight: 750; max-width: 1000px; }
  .foot { margin-top: auto; color: #9fd4d8; font-size: 24px; }
</style></head><body>
  <div class="bar"></div>
  <div class="in">
    <div class="brand"><img src="data:image/png;base64,${logo}" alt=""><div><strong>MEC</strong><span>Sana İyi Gelen Her Şey</span></div></div>
    <div class="cat">${category.toLocaleUpperCase('tr-TR')}</div>
    <h1>${title.replace(/&/g, '&amp;').replace(/</g, '&lt;')}</h1>
    <div class="foot">mecmedya.org</div>
  </div>
</body></html>`;

const onlyNew = process.argv.includes('--yeni');
const articles = [...ibadet, ...diger, ...ek, ...yeni, ...seoMakaleler, ...gunlukMakaleler]
  .filter((a) => !onlyNew || !fs.existsSync(path.join(outDir, `${a.slug}.jpg`)));
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: 'new' });
const page = await browser.newPage();
await page.setViewport({ width: 1200, height: 630, deviceScaleFactor: 1 });
for (const a of articles) {
  await page.setContent(card(a.title, catName(a.category)), { waitUntil: 'load' });
  await page.screenshot({ path: path.join(outDir, `${a.slug}.jpg`), type: 'jpeg', quality: 82 });
  fs.rmSync(path.join(outDir, `${a.slug}.png`), { force: true });
}
await browser.close();
console.log(`${articles.length} görsel → src/static/img/og/`);
