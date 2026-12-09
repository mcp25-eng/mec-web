// IndexNow: sitemap'teki tüm adresleri Bing/Yandex/Seznam/Naver'a bildirir (Google desteklemez).
// Kullanım: node tools/indexnow.mjs   (yayından sonra; GitHub Actions bunu otomatik çalıştırır)
import fs from 'node:fs';
import { site } from '../src/config.mjs';

if (!site.indexNowKey || site.url.includes('example.com')) {
  console.log('IndexNow atlandı (anahtar veya alan adı yok).');
  process.exit(0);
}
const sitemap = fs.readFileSync('dist/sitemap.xml', 'utf8');
const urlList = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => m[1]);
const host = new URL(site.url).hostname;

const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json; charset=utf-8' },
  body: JSON.stringify({ host, key: site.indexNowKey, keyLocation: `${site.url}/${site.indexNowKey}.txt`, urlList }),
});
console.log(`IndexNow: ${urlList.length} adres gönderildi → HTTP ${res.status}`);
// 200/202 başarılı; 422/429 gibi durumlar yayını durdurmasın
process.exit(0);
