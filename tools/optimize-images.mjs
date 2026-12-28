// Görselleri küçültür: stüdyo ve logo için WebP, paylaşım görseli için JPEG.  Kullanım: node tools/optimize-images.mjs
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import puppeteer from 'puppeteer-core';

const dir = path.join(path.dirname(fileURLToPath(import.meta.url)), '..', 'src', 'static', 'img');
const jobs = [
  ['studio-masa.jpg', 'studio-masa.webp', 'image/webp', 0.78, 1024],
  ['studio-masa.jpg', 'studio-masa-640.webp', 'image/webp', 0.78, 640],
  ['studio-genel.jpg', 'studio-genel.webp', 'image/webp', 0.78, 1024],
  ['studio-genel.jpg', 'studio-genel-640.webp', 'image/webp', 0.78, 640],
  ['logo-192.png', 'logo-192.webp', 'image/webp', 0.85, 192],
  ['logo-96.png', 'logo-96.webp', 'image/webp', 0.85, 96],
  ['og-image.png', 'og-image.jpg', 'image/jpeg', 0.82, 1200],
];
const browser = await puppeteer.launch({ executablePath: 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', headless: 'new' });
const page = await browser.newPage();
for (const [src, out, type, q, w] of jobs) {
  const buf = fs.readFileSync(path.join(dir, src));
  const mime = src.endsWith('.png') ? 'image/png' : 'image/jpeg';
  const b64 = await page.evaluate(async (url, type, q, w) => {
    const img = new Image();
    img.src = url;
    await img.decode();
    const c = document.createElement('canvas');
    c.width = Math.min(w, img.naturalWidth);
    c.height = Math.round((img.naturalHeight * c.width) / img.naturalWidth);
    const x = c.getContext('2d');
    x.imageSmoothingQuality = 'high';
    x.drawImage(img, 0, 0, c.width, c.height);
    return c.toDataURL(type, q).split(',')[1];
  }, `data:${mime};base64,${buf.toString('base64')}`, type, q, w);
  const res = Buffer.from(b64, 'base64');
  fs.writeFileSync(path.join(dir, out), res);
  console.log(`${src} ${Math.round(buf.length / 1024)} KB → ${out} ${Math.round(res.length / 1024)} KB`);
}
await browser.close();
