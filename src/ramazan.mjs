// Ramazan rehberi ve 81 il imsakiye sayfaları
import { cities } from './data/cities.mjs';
import { vakitler, VAKITLER } from './vakit.mjs';
import { ilSlug, ilUrl, da } from './extra-iller.mjs';
import { kuranData, kuranCuzSayfalari } from './extra-kuran.mjs';
import { countdownBox } from './programlar.mjs';
import { sss } from './data/sss.mjs';

const DAY = 86400000;
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const ms = (d) => Date.parse(d + 'T00:00:00Z');
const fmt = (d, o = { day: 'numeric', month: 'long', weekday: 'long' }) => new Date(ms(d)).toLocaleDateString('tr-TR', { ...o, timeZone: 'UTC' });
const today = iso(Date.now() + 3 * 3600000);
export const imsakiyeUrl = (n) => `/ramazan-imsakiyesi/${ilSlug(n)}/`;

function findRamazan() {
  const f = new Intl.DateTimeFormat('en-US-u-ca-islamic-umalqura-nu-latn', { day: 'numeric', month: 'numeric', year: 'numeric', timeZone: 'UTC' });
  const days = [];
  let hy = 0;
  for (let i = -40; i < 420; i++) {
    const t = ms(today) + i * DAY;
    const o = {};
    for (const p of f.formatToParts(t)) o[p.type] = +p.value;
    if (o.month === 9) { days.push(iso(t)); hy = o.year; }
    else if (days.length) {
      if (days.at(-1) >= today) break;
      days.length = 0;
    }
  }
  return { days, hy, year: +days[0].slice(0, 4), start: days[0], end: days.at(-1), kadir: days[25], bayram: iso(ms(days.at(-1)) + DAY) };
}
export const ramazan = findRamazan();

const mins = (s) => { const [h, m] = s.split(':').map(Number); return h * 60 + m; };
const dur = (m) => `${Math.floor(m / 60)} saat ${m % 60} dakika`;

// [başlık, görev, sure, ayet]
const PLAN = [
  ['Niyeti tazelemek', 'Bu Ramazan için kendinize üç hedef belirleyin ve bir kâğıda yazın.', 2, 183],
  ['Sahurun bereketi', 'Sahura kalkın ve sahurdan sonra birkaç dakika dua edin.', 2, 186],
  ['Dilin orucu', 'Bugün gıybetten ve kırıcı sözden uzak durmaya özen gösterin.', 49, 12],
  ['Kur\'an ile buluşmak', 'Okuduğunuz cüzden bir ayetin mealini okuyup üzerine düşünün.', 2, 185],
  ['Şükür', 'Bugün sahip olduğunuz nimetlerden beşini sayın ve şükredin.', 14, 7],
  ['Anne baba', 'Anne babanızı arayın ya da ziyaret edin; vefat ettilerse dua edin.', 17, 23],
  ['Sabır', 'Sizi öfkelendiren bir durumda susmayı ve sabretmeyi deneyin.', 2, 153],
  ['İnfak', 'Az da olsa bir sadaka verin.', 2, 261],
  ['Namazda huşu', 'Bir vakit namazınızı acele etmeden, okuduklarınızı düşünerek kılın.', 29, 45],
  ['Tövbe', 'Gün içinde 100 defa istiğfar edin.', 39, 53],
  ['Komşuluk', 'Bir komşunuza ikramda bulunun ya da hâlini sorun.', 4, 36],
  ['Zikir', 'Gün içinde sık sık "Sübhânallâhi ve bihamdihî" deyin.', 13, 28],
  ['Akrabalık', 'Uzun süredir görüşmediğiniz bir akrabanızı arayın.', 4, 1],
  ['İsraftan kaçınmak', 'İftar sofrasını sade tutun, artan yemeği değerlendirin.', 7, 31],
  ['Affetmek', 'Kırgın olduğunuz birini bağışlamaya niyet edin.', 3, 134],
  ['Güzel söz', 'Bugün birine içten bir teşekkür ya da güzel bir söz söyleyin.', 17, 53],
  ['Tevekkül', 'Sizi kaygılandıran bir konuyu Allah\'a havale edip dua edin.', 65, 3],
  ['İftar sofrası', 'Birine iftar verin ya da iftarlık ikram edin.', 76, 8],
  ['Salavat', 'Peygamber Efendimize (s.a.v.) 100 defa salavat getirin.', 33, 56],
  ['Tefekkür', 'Birkaç dakika yalnız kalıp geçen yirmi günü gözden geçirin.', 3, 191],
  ['Son on gece', 'Son geceleri ibadetle değerlendirmek için bir plan yapın.', 97, 1],
  ['Gece namazı', 'Gece ya da sahur vaktinde iki rekât nafile namaz kılın.', 32, 16],
  ['Yetim ve ihtiyaç sahipleri', 'İhtiyaç sahibi birine gizlice yardım edin.', 2, 215],
  ['Fitre', 'Fitrenizi henüz vermediyseniz hesaplayıp ihtiyaç sahibine ulaştırın.', 2, 271],
  ['Dua listesi', 'Kendiniz, aileniz ve tüm Müslümanlar için bir dua listesi hazırlayın.', 40, 60],
  ['Kadir Gecesi', 'Kadir Gecesi\'ni namaz, Kur\'an ve dua ile ihya edin.', 97, 3],
  ['İhlas', 'Bugün yaptığınız bir iyiliği kimseye anlatmayın.', 98, 5],
  ['Kur\'an\'ın şifası', 'Bugünkü cüzünüzü okuduktan sonra Kur\'an\'ın şifası için dua edin.', 17, 82],
  ['Bayrama hazırlık', 'Hatminizi tamamlayın ve Ramazan\'da kazandığınız bir alışkanlığı sürdürmeye karar verin.', 2, 201],
  ['İstikamet', 'Ramazan\'dan sonra da ibadetlerinizi sürdürmek için dua edin.', 3, 8],
];

export function buildRamazan(ctx) {
  const { layout, write, addPage, esc, abs, breadcrumbHtml, breadcrumbLd, faqHtml, faqLd, today: buildDay, articles } = ctx;
  const search = [];
  const R = ramazan;
  const n = R.days.length;
  const cuz = kuranCuzSayfalari();
  const cityList = `<ul class="chips il-list">${cities.map((c) => `<li><a href="${imsakiyeUrl(c[0])}">${esc(c[0])}</a></li>`).join('')}</ul>`;

  // ---- Ramazan rehberi
  {
    const url = '/ramazan/';
    const crumbs = [['/', 'Anasayfa'], [url, `Ramazan ${R.year}`]];
    const desc = `Ramazan ${R.year} ne zaman başlıyor? İlk oruç ${fmt(R.start, { day: 'numeric', month: 'long' })}, Kadir Gecesi ${fmt(R.kadir, { day: 'numeric', month: 'long' })}, bayram ${fmt(R.bayram, { day: 'numeric', month: 'long' })}. İmsakiye ve günlük Ramazan programı.`;
    const before = today < R.start;
    const plan = R.days.map((d, i) => {
      // Kadir Gecesi her zaman 26. güne, veda son güne denk gelsin
      let p = PLAN[i];
      if (i === n - 1) p = PLAN[28];
      else if (i === 28) p = PLAN[29];
      const [title, task, sn, an] = p;
      const s = kuranData[sn - 1], a = s.ayet[an - 1];
      const c = cuz[i];
      const cuzLabel = n < 30 && i === n - 1 ? `${c.j}. ve 30. cüz` : `${c.j}. cüz`;
      return `<li class="rday${d === R.kadir ? ' kadir' : ''}" data-day="${d}" id="gun-${i + 1}">
  <label class="rday-c" title="Tamamlandı"><input type="checkbox" data-done="${i + 1}" aria-label="${i + 1}. gün tamamlandı"></label>
  <details${d === today ? ' open' : ''}>
    <summary><span class="rday-n">${i + 1}</span><span class="rday-t"><strong>${esc(title)}</strong><small>${fmt(d)}</small></span></summary>
    <div class="rday-b">
      <p><strong>Günün görevi:</strong> ${esc(task)}</p>
      <p><strong>Hatim:</strong> <a href="${c.sure.url}#ayet-${c.ayet}">${cuzLabel}</a> (${esc(c.sure.ad)} Suresi ${c.ayet}. ayetten başlar)</p>
      <blockquote class="verse"><p class="tr">${esc(a.tr)}</p><cite><a href="${s.url}#ayet-${an}">${esc(s.ad)} Suresi, ${an}</a></cite></blockquote>
    </div>
  </details>
</li>`;
    }).join('\n');
    const guides = ['ramazan-ayi-ve-oruc', 'orucu-bozan-durumlar-ve-kaza-orucu', 'teravih-namazi-nasil-kilinir', 'fitre-nedir-kimlere-verilir', 'bayram-namazi-nasil-kilinir', 'zekat-nedir-kimlere-verilir']
      .map((s) => articles.find((a) => a.slug === s)).filter(Boolean);
    const qs = ['orucu-bozan-seyler', 'kadir-gecesi-ne-zaman', 'fitre-ne-zaman-verilir', 'fidye-kimlere-gerekir', 'hayiz-halinde-namaz-ve-oruc'].map((s) => sss.find((q) => q.slug === s)).filter(Boolean);
    const faq = [
      { q: `Ramazan ${R.year} ne zaman başlıyor?`, a: `Ramazan ${R.year} (${R.hy} Hicri) ${fmt(R.start)} günü başlıyor. İlk teravih namazı ${fmt(iso(ms(R.start) - DAY))} akşamı kılınır.` },
      { q: `Ramazan ${R.year} kaç gün?`, a: `Ramazan ${R.year} ${n} gün sürüyor. Son oruç ${fmt(R.end)} günü tutulacak.` },
      { q: `Kadir Gecesi ${R.year} ne zaman?`, a: `Kadir Gecesi ${fmt(R.kadir)} akşamı idrak edilecek.` },
      { q: `Ramazan Bayramı ${R.year} ne zaman?`, a: `Ramazan Bayramı'nın birinci günü ${fmt(R.bayram)}. Bayram üç gün sürer.` },
    ];
    const body = `
<div class="page-hero">
  <div class="wrap page-hero-in">
    <div>
      ${breadcrumbHtml(crumbs)}
      <p class="eyebrow">Hicri ${R.hy}</p>
      <h1>Ramazan ${R.year} Rehberi</h1>
      <p class="lead">Ramazan tarihleri, illere göre imsakiye, oruç rehberleri ve her gün için bir görev, bir ayet ve bir cüzden oluşan Ramazan programı.</p>
      <p class="prog-actions"><a class="btn" href="#imsakiye">İmsakiyeyi Gör</a> <a class="btn btn-ghost" href="#program">Günlük Program</a></p>
    </div>
    <div class="rhero" data-rstart="${R.start}" data-rend="${R.end}">
      <p class="launch-k" data-rlabel>${before ? 'Ramazan\'a kalan süre' : 'Ramazan-ı Şerif'}</p>
      ${before ? countdownBox(`${R.start}T00:00:00+03:00`, 'Ramazan\'a kalan süre') : ''}
      <p class="rnow" data-rnow${before ? ' hidden' : ''}></p>
      <dl class="rdates">
        <div><dt>İlk oruç</dt><dd>${fmt(R.start)}</dd></div>
        <div><dt>Kadir Gecesi</dt><dd>${fmt(R.kadir)}</dd></div>
        <div><dt>Son oruç (Arefe)</dt><dd>${fmt(R.end)}</dd></div>
        <div><dt>Ramazan Bayramı</dt><dd>${fmt(R.bayram)}</dd></div>
      </dl>
    </div>
  </div>
</div>
<section class="wrap section" aria-labelledby="imsakiye">
  <h2 id="imsakiye" class="section-title anchor">İllere Göre ${R.year} Ramazan İmsakiyesi</h2>
  <p class="muted">Şehrinizi seçerek Ramazan boyunca sahur ve iftar vakitlerini görün.</p>
  ${cityList}
</section>
<section class="wrap section p-tight" aria-labelledby="program">
  <h2 id="program" class="section-title anchor">${n} Günlük Ramazan Programı</h2>
  <p class="muted">Her gün için bir görev, bir ayet ve okunacak cüz. Tamamladığınız günleri işaretleyin; ilerlemeniz bu cihazda saklanır.</p>
  <p class="rprog" data-rprog aria-live="polite"></p>
  <ol class="rplan" data-rplan="${R.year}">${plan}</ol>
</section>
<section class="wrap section p-tight" aria-labelledby="rehber">
  <h2 id="rehber" class="section-title">Ramazan Rehberleri</h2>
  <div class="qa-list">${guides.map((a) => `<a class="qa" href="${a.url}"><strong>${esc(a.title)}</strong><span>${esc(a.summary)}</span></a>`).join('')}</div>
  <ul class="chips"><li><a href="/hatim-takip/">Hatim takip</a></li><li><a href="/zekat-hesaplama/">Zekât ve fitre hesaplama</a></li><li><a href="/dualar/">Dualar</a></li><li><a href="/zikirmatik/">Zikirmatik</a></li><li><a href="/kuran/">Kur'an oku ve dinle</a></li></ul>
</section>
<div class="wrap section p-tight"><div class="prose prose-block">
  ${faqHtml(faq, `Ramazan ${R.year} Hakkında Sorular`)}
  <h2>Oruçla İlgili Merak Edilenler</h2>
  <ul>${qs.map((q) => `<li><a href="/soru-cevap/${q.slug}/">${esc(q.q)}</a></li>`).join('')}</ul>
  <p class="small muted">Tarihler hicri takvim hesabına göredir. Resmî tarihler için <a href="https://vakithesaplama.diyanet.gov.tr/" target="_blank" rel="noopener">Diyanet İşleri Başkanlığı</a> takvimini esas alınız. Ayet mealleri: Elmalılı Hamdi Yazır.</p>
</div></div>`;
    write('ramazan/index.html', layout({
      title: `Ramazan ${R.year}: Ne Zaman Başlıyor, İmsakiye ve Program`,
      seoTitle: `Ramazan ${R.year}: Tarihler, İmsakiye ve Günlük Program`,
      description: desc,
      path: url,
      body,
      current: '/ramazan/',
      scripts: ['countdown.js', 'ramazan.js'],
      keywords: [`ramazan ${R.year}`, `ramazan ${R.year} ne zaman`, `kadir gecesi ${R.year}`, `ramazan bayramı ${R.year}`, 'ramazan programı'],
      ld: [breadcrumbLd(crumbs), faqLd(faq), { '@context': 'https://schema.org', '@type': 'WebPage', name: `Ramazan ${R.year} Rehberi`, url: abs(url), description: desc, inLanguage: 'tr-TR', isPartOf: { '@id': abs('/#website') } }],
    }));
    addPage(url, buildDay, 0.9, 'weekly');
    search.push({ t: `Ramazan ${R.year} Rehberi`, d: desc, u: url, c: 'Sayfa', k: `ramazan ${R.year} kadir gecesi bayram program oruç`, x: PLAN.map((p) => p[0]).join(' ') });
  }

  // ---- İl imsakiyeleri
  const head = VAKITLER.map(([k, l]) => (k === 'Maghrib' ? 'İftar' : l));
  for (const [c, lat, lon] of cities) {
    const url = imsakiyeUrl(c);
    const rows = R.days.map((d) => { const [y, m, dd] = d.split('-').map(Number); return { d, v: vakitler(y, m, dd, lat, lon) }; });
    const a = rows[0].v, z = rows.at(-1).v;
    const len = (v) => mins(v.Maghrib) - mins(v.Fajr);
    const crumbs = [['/', 'Anasayfa'], ['/ramazan-imsakiyesi/', 'Ramazan İmsakiyesi'], [url, c]];
    const desc = `${c} Ramazan imsakiyesi ${R.year}: ${n} günlük sahur (imsak) ve iftar vakitleri. İlk gün imsak ${a.Fajr}, iftar ${a.Maghrib}. Yazdırılabilir tablo.`;
    const near = cities.filter((x) => x[0] !== c).map((x) => ({ n: x[0], d: Math.hypot(x[1] - lat, (x[2] - lon) * Math.cos((lat * Math.PI) / 180)) })).sort((p, q) => p.d - q.d).slice(0, 8);
    const faq = [
      { q: `${da(c)} ilk sahur ve iftar saat kaçta?`, a: `${fmt(R.start)} günü ${c} için imsak ${a.Fajr}, iftar ${a.Maghrib} olarak hesaplanmıştır.` },
      { q: `${da(c)} oruç kaç saat sürüyor?`, a: `${c} için oruç süresi Ramazan'ın ilk günü yaklaşık ${dur(len(a))}, son günü yaklaşık ${dur(len(z))} olur.` },
      { q: `${c} imsakiyesi nasıl hesaplandı?`, a: `Vakitler ${c} il merkezinin koordinatlarına göre Diyanet İşleri Başkanlığı hesaplama yöntemiyle bulunmuştur. Resmî imsakiyeyle bir iki dakikalık fark olabilir.` },
    ];
    const body = `
<div class="wrap page-head">
  ${breadcrumbHtml(crumbs)}
  <h1>${esc(c)} Ramazan İmsakiyesi ${R.year}</h1>
  <p class="lead">${esc(c)} için Ramazan ${R.year} boyunca günlük sahur (imsak) ve iftar vakitleri. Ramazan ${fmt(R.start)} başlıyor, ${fmt(R.end)} sona eriyor.</p>
</div>
<div class="wrap section imsakiye" data-imsak>
  <div class="imsak-tools">
    <div class="field"><label for="ims-city">Şehir</label><select id="ims-city" class="city-select">${cities.map((x) => `<option value="${imsakiyeUrl(x[0])}"${x[0] === c ? ' selected' : ''}>${esc(x[0])}</option>`).join('')}</select></div>
    <button type="button" class="btn" data-print>Yazdır</button>
  </div>
  <div class="im-today" data-ims-today hidden><div><span>Bugün imsak (sahur bitişi)</span><b data-f></b></div><div><span>Bugün iftar</span><b data-m></b></div><div><span data-cl>Kalan süre</span><b data-c></b></div></div>
  <div class="table-wrap"><table class="imsak-table il-table ims-table">
    <thead><tr><th>#</th><th>Tarih</th>${head.map((h) => `<th>${h}</th>`).join('')}</tr></thead>
    <tbody>${rows.map((r, i) => `<tr data-d="${r.d}"><td>${i + 1}</td><td><span class="d-long">${fmt(r.d, { day: 'numeric', month: 'long', weekday: 'short' })}</span><span class="d-short">${fmt(r.d, { day: 'numeric', month: 'short' })}</span></td>${VAKITLER.map(([k]) => (k === 'Fajr' || k === 'Maghrib' ? `<td><b>${r.v[k]}</b></td>` : `<td>${r.v[k]}</td>`)).join('')}</tr>`).join('')}</tbody>
  </table></div>
  <p class="small muted">Vakitler ${esc(c)} il merkezi için Diyanet yöntemiyle hesaplanmıştır. Kesin vakitler için <a href="https://kurul.diyanet.gov.tr/tr/imsakiye" target="_blank" rel="noopener">Diyanet imsakiyesini</a> esas alınız.</p>
  <div class="prose prose-block">
    <h2>${esc(c)} Ramazan ${R.year} Bilgileri</h2>
    <p>${esc(da(c))} Ramazan'ın ilk günü imsak <strong>${a.Fajr}</strong>, iftar <strong>${a.Maghrib}</strong>; son günü imsak <strong>${z.Fajr}</strong>, iftar <strong>${z.Maghrib}</strong> olarak hesaplanmıştır. Kadir Gecesi ${fmt(R.kadir)}, Ramazan Bayramı ${fmt(R.bayram)} günüdür.</p>
    <p>Günlük namaz vakitleri için <a href="${ilUrl(c)}">${esc(c)} namaz vakitleri</a>, Ramazan boyunca günlük görevler için <a href="/ramazan/">Ramazan ${R.year} rehberi</a> sayfasına bakabilirsiniz.</p>
    ${faqHtml(faq, `${c} İmsakiyesi Hakkında Sorular`)}
    <h2>Yakın İllerin İmsakiyesi</h2>
    <ul class="chips">${near.map((x) => `<li><a href="${imsakiyeUrl(x.n)}">${esc(x.n)} imsakiye</a></li>`).join('')}<li><a href="/ramazan-imsakiyesi/">Tüm iller</a></li></ul>
  </div>
</div>`;
    write(`ramazan-imsakiyesi/${ilSlug(c)}/index.html`, layout({
      title: `${c} İmsakiye ${R.year}: Sahur ve İftar Vakitleri`,
      seoTitle: `${c} İmsakiye ${R.year}: Sahur ve İftar Vakitleri`,
      description: desc,
      path: url,
      body,
      current: '/ramazan-imsakiyesi/',
      scripts: ['ramazan.js'],
      keywords: [`${c} imsakiye ${R.year}`, `${c} iftar vakti`, `${c} sahur vakti`, `${c} ramazan imsakiyesi`],
      ld: [breadcrumbLd(crumbs), faqLd(faq), { '@context': 'https://schema.org', '@type': 'WebPage', name: `${c} Ramazan İmsakiyesi ${R.year}`, url: abs(url), description: desc, inLanguage: 'tr-TR', about: { '@type': 'City', name: c }, isPartOf: { '@id': abs('/#website') } }],
    }));
    addPage(url, buildDay, 0.6, 'monthly');
    search.push({ t: `${c} İmsakiye ${R.year}`, d: desc, u: url, c: 'İmsakiye', k: `${c} imsakiye sahur iftar ramazan`, x: `${c} imsakiye` });
  }
  return search;
}
