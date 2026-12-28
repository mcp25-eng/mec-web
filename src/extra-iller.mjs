// 81 il için namaz vakti sayfaları: /namaz-vakitleri/<il>/
import { cities, qibla } from './data/cities.mjs';
import { vakitler, VAKITLER } from './vakit.mjs';

const trMap = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u' };
export const ilSlug = (n) => n.replace(/İ/g, 'i').toLowerCase().replace(/[çğıöşü]/g, (c) => trMap[c]);
export const ilUrl = (n) => `/namaz-vakitleri/${ilSlug(n)}/`;

// Türkçe bulunma eki: İstanbul'da, İzmir'de, Tokat'ta, Siirt'te
export function da(n) {
  const l = n.replace(/İ/g, 'i').replace(/I/g, 'ı').toLowerCase();
  const vowels = l.match(/[aeıioöuü]/g) || ['a'];
  const front = 'eiöü'.includes(vowels[vowels.length - 1]);
  const hard = 'fstkçşhp'.includes(l[l.length - 1]);
  return `${n}'${hard ? 't' : 'd'}${front ? 'e' : 'a'}`;
}

const dirName = (deg) => ['kuzey', 'kuzeydoğu', 'doğu', 'güneydoğu', 'güney', 'güneybatı', 'batı', 'kuzeybatı'][Math.round(deg / 45) % 8];
const mins = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const dur = (m) => `${Math.floor(m / 60)} saat ${m % 60} dakika`;

export function buildIller(ctx) {
  const { layout, write, addPage, esc, abs, breadcrumbHtml, breadcrumbLd, faqHtml, faqLd, today } = ctx;
  const search = [];
  // Türkiye saatiyle bugün
  const now = new Date(Date.now() + 3 * 3600e3);
  const y = now.getUTCFullYear(), mo = now.getUTCMonth() + 1, d0 = now.getUTCDate();
  const days = Array.from({ length: 30 }, (_, i) => {
    const t = new Date(Date.UTC(y, mo - 1, d0 + i));
    return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), t };
  });
  const dfmt = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'long', weekday: 'short', timeZone: 'UTC' });
  const dshort = new Intl.DateTimeFormat('tr-TR', { day: 'numeric', month: 'short', timeZone: 'UTC' });
  const key = (x) => `${String(x.d).padStart(2, '0')}-${String(x.m).padStart(2, '0')}-${x.y}`;

  for (const [n, lat, lon] of cities) {
    const url = ilUrl(n);
    const rows = days.map((x) => ({ ...x, v: vakitler(x.y, x.m, x.d, lat, lon) }));
    const t0 = rows[0].v;
    const q = qibla(lat, lon);
    const near = cities
      .filter((c) => c[0] !== n)
      .map((c) => ({ n: c[0], dist: Math.hypot(c[1] - lat, (c[2] - lon) * Math.cos((lat * Math.PI) / 180)) }))
      .sort((a, b) => a.dist - b.dist)
      .slice(0, 8);
    const ist = vakitler(y, mo, d0, 41.01, 28.98);
    const diff = mins(t0.Dhuhr) - mins(ist.Dhuhr);
    const rel = n === 'İstanbul' || diff === 0 ? '' : ` Öğle vakti İstanbul'a göre yaklaşık ${Math.abs(diff)} dakika ${diff < 0 ? 'önce' : 'sonra'} girer.`;
    const crumbs = [['/', 'Anasayfa'], ['/namaz-vakitleri/', 'Namaz Vakitleri'], [url, n]];
    const faq = [
      { q: `${da(n)} kıble hangi yöndedir?`, a: `${n} il merkezinden Kâbe'nin yönü kuzeyden saat yönünde yaklaşık ${q.bearing.toFixed(1)}° (${dirName(q.bearing)}) olup Kâbe'ye uzaklık yaklaşık ${Math.round(q.km).toLocaleString('tr-TR')} km'dir.` },
      { q: `${n} namaz vakitleri nasıl hesaplanıyor?`, a: `${n} namaz vakitleri, il merkezinin koordinatlarına (${lat}° K, ${lon}° D) göre Diyanet İşleri Başkanlığı hesaplama yöntemiyle bulunur. İlçelerde birkaç dakikalık fark olabilir.` },
      { q: `${da(n)} oruç ne zaman başlar ve biter?`, a: `${da(n)} oruç imsak vaktiyle başlar ve akşam vaktiyle (güneşin batışı) sona erer. Bugün imsak ${t0.Fajr}, akşam ${t0.Maghrib} olarak hesaplanmıştır.` },
    ];
    const data = Object.fromEntries(rows.map((r) => [key(r), r.v]));
    const body = `
<div class="wrap page-head">
  ${breadcrumbHtml(crumbs)}
  <h1>${esc(n)} Namaz Vakitleri</h1>
  <p class="lead">${esc(n)} için bugünün imsak, güneş, öğle, ikindi, akşam ve yatsı vakitleri ile 30 günlük namaz vakti tablosu.</p>
</div>
<div class="wrap section">
  <div class="panel prayer-widget big" id="prayer-widget" data-mode="full" data-city="${esc(n)}" data-times="${esc(JSON.stringify(data))}">
    <div class="prayer-top">
      <label for="city-full"><strong>Şehir:</strong></label>
      <select id="city-full" class="city-select"></select>
      <p class="dates"><span id="date-greg"></span> · <span id="date-hijri"></span></p>
    </div>
    <p class="next big-next" id="prayer-next" aria-live="polite">${esc(n)} bugünkü namaz vakitleri</p>
    <ul class="times" id="prayer-times">${VAKITLER.map(([k, l]) => `<li><span>${l}</span><b>${t0[k]}</b></li>`).join('')}</ul>
    <p class="small muted">Vakitler Diyanet İşleri Başkanlığı hesaplama yöntemine göre ${esc(n)} il merkezi için hesaplanmıştır. Kesin vakitler için yerel Diyanet takvimini esas alınız.</p>
  </div>

  <h2 class="section-title il-h2">${esc(n)} 30 Günlük Namaz Vakitleri</h2>
  <div class="table-wrap"><table class="imsak-table il-table">
    <thead><tr><th>Tarih</th>${VAKITLER.map(([, l]) => `<th>${l}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((r, i) => `<tr data-d="${key(r)}"${i === 0 ? ' class="today-row"' : ''}><td><span class="d-long">${dfmt.format(r.t)}</span><span class="d-short">${dshort.format(r.t)}</span></td>${VAKITLER.map(([k]) => `<td>${r.v[k]}</td>`).join('')}</tr>`).join('')}</tbody>
  </table></div>

  <div class="prose prose-block">
    <h2>${esc(n)} İçin Kıble Yönü ve Gündüz Süresi</h2>
    <p>${esc(da(n))} bugün güneşin doğuşu saat ${t0.Sunrise}, akşam vaktinin girişi saat ${t0.Maghrib} olarak hesaplanmıştır; gündüz süresi yaklaşık ${dur(mins(t0.Maghrib) - mins(t0.Sunrise))} olur.${rel}</p>
    <p>${esc(n)} il merkezinden kıble yönü kuzeyden saat yönünde <strong>${q.bearing.toFixed(1)}°</strong> (${dirName(q.bearing)}) açısındadır. Kâbe'ye kuş uçuşu uzaklık yaklaşık ${Math.round(q.km).toLocaleString('tr-TR')} km'dir. Telefonunuzla kıbleyi bulmak için <a href="/kible-pusulasi/">kıble pusulasını</a> kullanabilirsiniz.</p>
    <p>Ramazan boyunca sahur ve iftar vakitleri için <a href="/ramazan-imsakiyesi/${ilSlug(n)}/">${esc(n)} Ramazan imsakiyesi</a> sayfasına bakabilirsiniz.</p>
    ${faqHtml(faq, `${n} Namaz Vakitleri Hakkında Sorular`)}
    <h2>${esc(n)} Yakınındaki İller</h2>
    <ul class="chips">${near.map((c) => `<li><a href="${ilUrl(c.n)}">${esc(c.n)} namaz vakitleri</a></li>`).join('')}<li><a href="/namaz-vakitleri/">Tüm iller</a></li></ul>
  </div>
</div>`;
    const desc = `${n} namaz vakitleri: bugünün imsak, güneş, öğle, ikindi, akşam ve yatsı saatleri, 30 günlük vakit tablosu ve ${n} kıble yönü.`;
    write(
      `namaz-vakitleri/${ilSlug(n)}/index.html`,
      layout({
        title: `${n} Namaz Vakitleri: Bugünkü Ezan Saatleri`,
        description: desc,
        path: url,
        body,
        current: '/namaz-vakitleri/',
        keywords: [`${n} namaz vakitleri`, `${n} ezan vakitleri`, `${n} imsak vakti`, `${n} iftar saati`, `${n} kıble yönü`],
        ld: [breadcrumbLd(crumbs), faqLd(faq), { '@context': 'https://schema.org', '@type': 'WebPage', name: `${n} Namaz Vakitleri`, url: abs(url), description: desc, inLanguage: 'tr-TR', about: { '@type': 'City', name: n, geo: { '@type': 'GeoCoordinates', latitude: lat, longitude: lon } }, isPartOf: { '@id': abs('/#website') } }],
        scripts: ['prayer.js'],
      })
    );
    addPage(url, today, 0.6, 'daily');
    search.push({ t: `${n} Namaz Vakitleri`, d: desc, u: url, c: 'Namaz Vakitleri', k: `${n} namaz vakitleri ezan imsak iftar kıble`, x: `${n} namaz vakitleri` });
  }
  return search;
}
