// Yeni SEO sayfaları için tarayıcı testi. Önce: npm start
import puppeteer from 'puppeteer-core';
import fs from 'node:fs';
import os from 'node:os';
import path from 'node:path';

const out = path.join(os.tmpdir(), 'mec-shots');
fs.mkdirSync(out, { recursive: true });
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: 'new' });
const page = await browser.newPage();
const errors = [];
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'light' }]);
page.on('pageerror', (e) => errors.push(e.message));
page.on('response', (r) => { if (r.url().startsWith('http://localhost') && r.status() >= 400) errors.push(`${r.status()} ${r.url()}`); });
const go = (u) => page.goto('http://localhost:8080' + u, { waitUntil: 'load' });
const shot = async (name, sel) => {
  if (sel) await page.$eval(sel, (e) => e.scrollIntoView({ behavior: 'instant', block: 'center' }));
  await new Promise((r) => setTimeout(r, 300));
  await page.screenshot({ path: path.join(out, name + '.png') });
};

for (const [w, h, tag] of [[1280, 800, 'd'], [360, 740, 'm']]) {
  await page.setViewport({ width: w, height: h, isMobile: w < 600, hasTouch: w < 600 });
  await go('/');
  console.log(tag, 'hero', await page.$eval('.hero-media > img', (i) => `${i.currentSrc} ${i.naturalWidth}`));
  await shot(tag + '-home');
  await shot(tag + '-homevideo', '.vcard');
  await go('/namaz-vakitleri/igdir/');
  console.log(tag, 'il', await page.$eval('#city-full', (s) => s.value), await page.$eval('#prayer-next', (e) => e.textContent));
  await shot(tag + '-il');
  await shot(tag + '-iltab', '.il-h2');
  console.log(tag, 'tablo', await page.$eval('.il-table', (t) => `${t.scrollWidth}/${t.parentElement.clientWidth}`));
  await Promise.all([page.waitForNavigation(), page.select('#city-full', 'İstanbul')]);
  console.log(tag, 'geçiş', page.url());
  await go('/dua-ve-zikir/namaz-dualari-okunusu-ve-anlami/');
  await shot(tag + '-dua', '.verse');
  await shot(tag + '-rel', '.rel-links');
  await go('/yayinlar/');
  await shot(tag + '-yayin', '.vcard');
  await go('/yayinlar/islami-yayincilikta-yeni-bir-donem/');
  await shot(tag + '-video');
  for (const u of ['/', '/namaz-vakitleri/', '/namaz-vakitleri/kahramanmaras/', '/dua-ve-zikir/namaz-dualari-okunusu-ve-anlami/', '/ibadet/fitre-nedir-kimlere-verilir/', '/yayinlar/', '/yayinlar/islami-yayincilikta-yeni-bir-donem/', '/kisa-sureler/', '/kible-pusulasi/']) {
    await go(u);
    const over = await page.evaluate(() => [...document.querySelectorAll('main *')].filter((e) => e.getBoundingClientRect().right > innerWidth + 1 && !e.closest('.table-wrap, table')).map((e) => e.tagName + '.' + e.className).slice(0, 3));
    if (over.length) console.log(tag, 'TAŞMA', u, over);
  }
}
await page.setViewport({ width: 320, height: 700, isMobile: true, hasTouch: true });
await go('/namaz-vakitleri/kahramanmaras/');
console.log('320 tablo', await page.$eval('.il-table', (t) => `${t.scrollWidth}/${t.parentElement.clientWidth}`));
await shot('s-iltab', '.il-h2');
await page.emulateMediaFeatures([{ name: 'prefers-color-scheme', value: 'dark' }]);
await go('/dua-ve-zikir/namaz-dualari-okunusu-ve-anlami/');
await shot('dark-dua', '.verse');
console.log('hatalar:', errors.length ? errors : 'yok');
await browser.close();
