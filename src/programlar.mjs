// Programlar, hocalar ve yayın takvimi
import { site, youtubeChannel, programs, hocalar, programCycle, forms } from './config.mjs';

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const DAY = 86400000;
const GUNLER = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];

const svg = (d, s = 28) => `<svg viewBox="0 0 24 24" width="${s}" height="${s}" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
const icons = {
  heart: '<path d="M12 20s-7.5-4.6-7.5-10.2A4.3 4.3 0 0 1 12 7a4.3 4.3 0 0 1 7.5 2.8C19.5 15.4 12 20 12 20z"/>',
  scale: '<path d="M12 4v16M8 20h8M5 7h14M5 7l-2.5 6a2.5 2.5 0 0 0 5 0zM19 7l-2.5 6a2.5 2.5 0 0 0 5 0z"/>',
  star: '<path d="M12 3l2.3 5.6 6 .5-4.6 3.9 1.4 5.9L12 15.7l-5.1 3.2 1.4-5.9-4.6-3.9 6-.5z"/>',
  news: '<rect x="3.5" y="5" width="14" height="14" rx="1.5"/><path d="M17.5 9h3v8.5a1.5 1.5 0 0 1-3 0M7 9h7M7 12.5h7M7 16h4"/>',
  book: '<path d="M4 5.5C4 4.7 4.7 4 5.5 4H11v15H5.5C4.7 19 4 18.3 4 17.5zM20 5.5c0-.8-.7-1.5-1.5-1.5H13v15h5.5c.8 0 1.5-.7 1.5-1.5z"/>',
  moon: '<path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a7 7 0 0 0 10.5 10.5z"/><path d="M16 4v3M14.5 5.5h3"/>',
};
const igIcon = svg('<rect x="3.5" y="3.5" width="17" height="17" rx="5"/><circle cx="12" cy="12" r="3.8"/><circle cx="17" cy="7" r=".6" fill="currentColor"/>', 16);
const calIcon = svg('<rect x="3.5" y="5" width="17" height="15" rx="2"/><path d="M8 3v4M16 3v4M3.5 10h17"/>', 16);
const pIcon = (p, s) => svg(icons[p.icon] || icons.star, s);

const hocaBy = new Map(hocalar.map((h) => [h.slug, h]));
export const hostsOf = (p) => (p.hosts || []).map((s) => hocaBy.get(s)).filter(Boolean);
const progsOf = (h) => programs.filter((p) => (p.hosts || []).includes(h.slug));
const pUrl = (p) => `/programlar/${p.slug}/`;
const hUrl = (h) => `/hocalar/#${h.slug}`;
const igUrl = (h) => `https://www.instagram.com/${h.instagram}/`;
const joinNames = (list) => (list.length > 1 ? `${list.slice(0, -1).join(', ')} ve ${list.at(-1)}` : list[0] || '');
const hostNames = (p) => joinNames(hostsOf(p).map((h) => h.name));

// ---- Takvim
const ms = (d) => Date.parse(d + 'T00:00:00Z');
const iso = (t) => new Date(t).toISOString().slice(0, 10);
const trToday = () => iso(Date.now() + 3 * 3600000);
const fmt = (d, o) => new Date(ms(d)).toLocaleDateString('tr-TR', { ...o, timeZone: 'UTC' });
const longDate = (d) => fmt(d, { day: 'numeric', month: 'long', weekday: 'long' });
const nextOf = (p, today) => {
  const s = ms(p.start), t = ms(today), c = programCycle * DAY;
  return iso(t <= s ? s : s + Math.ceil((t - s) / c) * c);
};
const upcoming = (today = trToday()) => programs.map((p) => ({ p, date: nextOf(p, today) })).sort((a, b) => a.date.localeCompare(b.date));

// ---- Video eşleştirme
const norm = (s) => s.toLocaleLowerCase('tr').replace(/[çğıöşüâîû]/g, (c) => ({ ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' })[c]).replace(/[^a-z0-9]/g, '');
export function matchProgram(v) {
  if (v.program) return programs.find((p) => p.slug === v.program);
  const t = norm(v.title || '');
  return programs.find((p) => t.includes(norm(p.name)));
}

// ---- Parçalar
const initials = (n) => { const w = n.split(/\s+/); return (w[0][0] + (w.length > 1 ? w.at(-1)[0] : '')).toLocaleUpperCase('tr'); };
const avatar = (h, cls = '') => h.photo
  ? `<img class="hoca-av ${cls}" src="${esc(h.photo)}" alt="${esc(h.name)}" width="96" height="96" loading="lazy">`
  : `<span class="hoca-av ${cls}" aria-hidden="true">${esc(initials(h.name))}</span>`;
const igLink = (h, cls = '') => h.instagram
  ? `<a class="ig ${cls}" href="${esc(igUrl(h))}" target="_blank" rel="noopener" aria-label="${esc(h.name)} Instagram hesabı: @${esc(h.instagram)}">${igIcon}<span>@${esc(h.instagram)}</span></a>`
  : '';

const hostRow = (h) => `<li class="host">${avatar(h, 'sm')}<span class="host-t"><a class="host-n" href="${hUrl(h)}">${esc(h.name)}</a>${igLink(h)}</span></li>`;

export function programCard(p, today = trToday()) {
  const next = nextOf(p, today);
  return `<article class="pcard" data-start="${p.start}" data-cycle="${programCycle}">
  <div class="pcard-top">
    <span class="pcard-ic">${pIcon(p, 34)}</span>
    <span class="pcard-day">${esc(dayLabel(p))}</span>
    <h3><a href="${pUrl(p)}">${esc(p.name)}</a></h3>
  </div>
  <div class="pcard-body">
    <p class="pcard-desc">${esc(p.description)}</p>
    <ul class="hosts">${hostsOf(p).map(hostRow).join('')}</ul>
    <div class="pcard-foot">
      <span class="pcard-date">${calIcon}<span><span data-when-label>${next === p.start ? 'İlk yayın' : 'Sıradaki yayın'}</span>: <time data-when datetime="${next}">${longDate(next)}</time></span></span>
      <a class="more" href="${pUrl(p)}" aria-label="${esc(p.name)} programını incele">İncele →</a>
    </div>
  </div>
</article>`;
}
export const programGrid = (list = programs) => `<div class="pgrid">${list.map((p) => programCard(p)).join('')}</div>`;

export function hocaCard(h, withId = false) {
  const ps = progsOf(h);
  return `<article class="hoca"${withId ? ` id="${h.slug}"` : ''}>
  ${avatar(h)}
  <h3>${esc(h.name)}</h3>
  <p class="hoca-p">${ps.map((p) => `<a href="${pUrl(p)}">${esc(p.name)}</a>`).join('<span aria-hidden="true"> · </span>')}</p>
  ${h.bio ? `<p class="hoca-bio">${esc(h.bio)}</p>` : ''}
  ${h.instagram ? igLink(h, 'ig-btn') : ps[0] ? `<a class="ig ig-btn" href="${pUrl(ps[0])}">${calIcon}<span>${esc(dayLabel(ps[0]))}</span></a>` : ''}
</article>`;
}
export const hocaGrid = (list = hocalar, withId = false) => `<div class="hgrid${list.length < 3 ? ' hgrid-few' : ''}">${list.map((h) => hocaCard(h, withId)).join('')}</div>`;

export function calendar(today = trToday()) {
  const data = programs.map((p) => ({ n: p.name, u: pUrl(p), s: p.start, h: hostNames(p) }));
  const list = upcoming(today);
  return `<ol class="pcal" data-cycle="${programCycle}" data-programs="${esc(JSON.stringify(data))}">${list.map(({ p, date }) => `<li${date === list[0].date ? ' class="is-next"' : ''}><a href="${pUrl(p)}"><span class="ud"><b>${fmt(date, { day: 'numeric' })}</b><span>${fmt(date, { month: 'short' })}</span></span><span class="ut"><strong>${esc(p.name)}</strong><span>${esc(p.day)}${date === p.start ? ' · İlk yayın' : ''}</span><span>${esc(hostNames(p))}</span></span></a></li>`).join('')}</ol>`;
}

export function weekDays() {
  return `<div class="sched pdays">${GUNLER.map((g, i) => [g, i, programs.filter((p) => p.day === g)]).filter((x) => x[2].length).map(([g, i, list]) => `<section class="sched-day" data-day="${i}"><h3>${g}</h3>${list.map((p) => `<div class="sched-item"><span class="sched-ic">${pIcon(p, 22)}</span><div><a href="${pUrl(p)}"><strong>${esc(p.name)}</strong></a><p>${esc(hostNames(p))}</p></div></div>`).join('')}</section>`).join('')}</div>`;
}

export function nextLine(today = trToday()) {
  const list = upcoming(today);
  const { date } = list[0];
  const names = list.filter((x) => x.date === date).map((x) => x.p.name);
  return `${names.length > 1 ? 'Sıradaki programlar' : 'Sıradaki program'}: ${joinNames(names)} · ${longDate(date)}`;
}

const cycleText = programCycle === 7 ? 'her hafta' : programCycle === 14 ? 'iki haftada bir' : `${programCycle} günde bir`;
export const cycleNote = `Programlarımız Pazartesi, Çarşamba ve Cuma günleri yayınlanır. Her program ${cycleText} yeni bölümüyle sizlerle.`;
const weekly = programCycle === 7 ? 'Her ' : '';
const dayLabel = (p) => (weekly ? `Her ${p.day}` : `${p.day} Günleri`);

export const askUrl = (p) => `/hocaya-soru-sor/${p ? `?program=${p.slug}` : ''}`;

export function countdownBox(target, label) {
  return `<div class="countdown" data-countdown="${target}" role="timer" aria-label="${esc(label)}">${[['d', 'Gün'], ['h', 'Saat'], ['m', 'Dakika'], ['s', 'Saniye']].map(([k, l]) => `<span><b data-cd="${k}">–</b><small>${l}</small></span>`).join('')}</div>`;
}

function launchBox(today) {
  const first = [...programs].sort((a, b) => a.start.localeCompare(b.start))[0];
  if (!first || today > first.start) return '';
  const target = `${first.start}T${first.time || '00:00'}:00+03:00`;
  return `<div class="launch" data-launch="${first.start}">
    <div class="launch-t">
      <p class="launch-k">İlk yayına kalan süre</p>
      <p class="launch-n"><a href="${pUrl(first)}">${esc(first.name)}</a></p>
      <p class="launch-s">${longDate(first.start)}${first.time ? ` · ${esc(first.time)}` : ''} · ${esc(hostNames(first))}</p>
    </div>
    ${countdownBox(target, 'İlk yayına kalan süre')}
    <p class="launch-done" hidden>İlk yayınımız bugün! <a href="${esc(youtubeChannel || '/yayinlar/')}" target="_blank" rel="noopener">YouTube'da izleyin →</a></p>
  </div>`;
}

export function homeSection() {
  if (!programs.length) return '';
  const today = trToday();
  const first = programs.map((p) => p.start).sort()[0];
  const soon = today <= first;
  return `<section class="prog-sec" aria-labelledby="prog-baslik">
  <div class="wrap">
    <div class="prog-head">
      <div>
        <p class="eyebrow">${soon ? `İlk Yayın: ${fmt(first, { day: 'numeric', month: 'long' })}` : 'MEC Programları'}</p>
        <h2 id="prog-baslik">Programlarımız ve Hocalarımız</h2>
        <p>Programlarımızda kıymetli hocalarımızla Kur'an-ı Kerim'den Peygamber Efendimizin hayatına, fıkıhtan gündeme pek çok konuyu konuşuyoruz.</p>
      </div>
      <p class="prog-actions"><a class="btn" href="/programlar/">Tüm Programlar</a> <a class="btn btn-ghost" href="/hocalar/">Hocalarımız</a></p>
    </div>
    ${launchBox(today)}
    ${programGrid()}
    <p class="prog-ask">Hocalarımıza bir sorunuz mu var? <a href="${askUrl()}">Hocaya soru sorun →</a></p>
  </div>
</section>`;
}

// ---- Sayfalar
export function buildProgramlar(ctx) {
  const { layout, write, addPage, abs, breadcrumbHtml, breadcrumbLd, videoCard, videoLd, sortedVideos, studioFig, today } = ctx;
  const search = [];
  const now = trToday();
  const person = (h) => ({
    '@type': 'Person', '@id': abs(hUrl(h)), name: h.name, url: abs(hUrl(h)),
    ...(h.instagram ? { sameAs: [igUrl(h)] } : {}),
    ...(h.photo ? { image: abs(h.photo) } : {}),
  });
  const series = (p, list) => ({
    '@context': 'https://schema.org', '@type': 'CreativeWorkSeries', '@id': abs(pUrl(p)) + '#program',
    name: p.name, description: p.description, url: abs(pUrl(p)), inLanguage: 'tr-TR',
    contributor: hostsOf(p).map(person), publisher: { '@id': abs('/#org') },
    ...(list.length ? { hasPart: list.map((v) => ({ '@id': abs(`/yayinlar/${v.slug}/`) })) } : {}),
  });
  const ytBtn = (cls = 'btn') => (youtubeChannel ? `<a class="${cls}" href="${esc(youtubeChannel)}" target="_blank" rel="noopener">YouTube'da Takip Et</a>` : '');

  for (const p of programs) {
    const list = sortedVideos.filter((v) => v.program === p.slug);
    const hs = hostsOf(p);
    const crumbs = [['/', 'Anasayfa'], ['/programlar/', 'Programlar'], [pUrl(p), p.name]];
    const next = nextOf(p, now);
    const when = weekly ? `her ${p.day}` : `${p.day} günleri`;
    const desc = `${p.name}: ${hostNames(p)} ile ${when} MEC'te. ${p.description}`;
    const meta = desc.length <= 160 ? desc : `${p.name} programı, ${hostNames(p)} ile ${when} MEC'te yayınlanıyor. Yayın takvimi ve bölümler.`;
    const others = programs.filter((x) => x !== p);
    const body = `
<div class="page-hero">
  <div class="wrap page-hero-in">
    <div>
      ${breadcrumbHtml(crumbs)}
      <p class="eyebrow">MEC Programı</p>
      <h1>${esc(p.name)}</h1>
      <p class="lead">${esc(p.description)}</p>
      <p class="prog-actions">${ytBtn()} <a class="btn btn-ghost" href="${askUrl(p)}">Hocaya Soru Sor</a></p>
    </div>
    <dl class="pfacts" data-start="${p.start}" data-cycle="${programCycle}">
      <div class="pfacts-ic">${pIcon(p, 40)}</div>
      <div><dt>Yayın günü</dt><dd>${esc(weekly + p.day)}${p.time ? ` · ${esc(p.time)}` : ''}</dd></div>
      <div><dt>İlk yayın</dt><dd><time datetime="${p.start}">${fmt(p.start, { day: 'numeric', month: 'long', year: 'numeric' })}</time></dd></div>
      ${next !== p.start ? `<div><dt>Sıradaki yayın</dt><dd><time data-when datetime="${next}">${longDate(next)}</time></dd></div>` : ''}
      <div><dt>${hs.length > 1 ? 'Hocalarımız' : 'Hocamız'}</dt><dd>${hs.map((h) => `<a href="${hUrl(h)}">${esc(h.name)}</a>`).join(', ')}</dd></div>
    </dl>
  </div>
</div>
<section class="wrap section" aria-labelledby="ph">
  <h2 id="ph" class="section-title">${hs.length > 1 ? 'Programın Hocaları' : 'Programın Hocası'}</h2>
  ${hocaGrid(hs)}
</section>
<section class="wrap section p-tight" aria-labelledby="pb">
  <h2 id="pb" class="section-title">Bölümler</h2>
  ${list.length ? `<div class="vgrid">${list.map((v) => videoCard(v)).join('')}</div>` : `<div class="coming"><p class="eyebrow dark">${now <= p.start ? 'Çok Yakında' : 'Bölümler'}</p><h3>${now <= p.start ? `İlk bölüm ${longDate(p.start)} günü yayında` : 'Bölümler burada listelenecek'}</h3><p>${esc(p.name)} bölümleri yayınlandıkça bu sayfada yer alacak. Yeni bölümleri kaçırmamak için YouTube kanalımızı takip edebilirsiniz.</p><p>${ytBtn()}</p></div>`}
</section>
<section class="wrap section p-tight" aria-labelledby="pd">
  <h2 id="pd" class="section-title">Diğer Programlarımız</h2>
  <ul class="pmini">${others.map((o) => `<li><a href="${pUrl(o)}"><span class="pmini-ic">${pIcon(o, 24)}</span><span><strong>${esc(o.name)}</strong><small>${esc(weekly + o.day)} · ${esc(hostNames(o))}</small></span></a></li>`).join('')}</ul>
</section>`;
    write(`programlar/${p.slug}/index.html`, layout({
      title: `${p.name} Programı – ${hostNames(p)}`,
      seoTitle: `${p.name} Programı`,
      description: meta,
      path: pUrl(p),
      body,
      ld: [breadcrumbLd(crumbs), series(p, list), ...list.map(videoLd)],
      current: '/programlar/',
      scripts: ['programlar.js', ...(list.length ? ['yt.js'] : [])],
      keywords: [p.name, ...hs.map((h) => h.name), 'MEC programları'],
    }));
    addPage(pUrl(p), list[0]?.date || today, 0.8, 'weekly');
    search.push({ t: p.name, d: `${weekly + p.day} · ${hostNames(p)}`, u: pUrl(p), c: 'Program', k: `program ${hostNames(p)} ${p.day}`, x: p.description });
  }

  {
    const crumbs = [['/', 'Anasayfa'], ['/programlar/', 'Programlar']];
    const desc = `MEC programları: ${programs.map((p) => p.name).join(', ')}. Hocalarımız ve yayın takvimi.`;
    const body = `
<div class="page-hero">
  <div class="wrap page-hero-in">
    <div>
      ${breadcrumbHtml(crumbs)}
      <p class="eyebrow">MEC Stüdyo</p>
      <h1>Programlarımız</h1>
      <p class="lead">Kıymetli hocalarımızla hazırladığımız programlar. Kur'an-ı Kerim'den Peygamber Efendimizin örnek hayatına, fıkhi meselelerden günümüzün gündemine.</p>
      <p class="prog-actions">${ytBtn()} <a class="btn btn-ghost" href="/hocalar/">Hocalarımız</a></p>
    </div>
    ${studioFig('studio-masa.jpg', `${site.name} yayın stüdyosu`, '', 'on-dark')}
  </div>
</div>
<section class="wrap section" aria-labelledby="pt">
  <h2 id="pt" class="section-title">Yayın Takvimi</h2>
  ${calendar(now)}
  <p class="small muted pcal-note">${cycleNote}</p>
</section>
<section class="wrap section p-tight" aria-labelledby="pp">
  <h2 id="pp" class="section-title">Programlar</h2>
  ${programGrid()}
</section>
<section class="wrap section p-tight" aria-labelledby="pg">
  <h2 id="pg" class="section-title">Yayın Günleri</h2>
  ${weekDays()}
</section>
<section class="wrap section p-tight" aria-labelledby="phh">
  <div class="section-head"><h2 id="phh" class="section-title">Hocalarımız</h2><a href="/hocalar/">Hocalarımız sayfası →</a></div>
  ${hocaGrid()}
</section>`;
    write('programlar/index.html', layout({
      title: 'Programlarımız ve Yayın Takvimi',
      description: desc.length <= 160 ? desc : 'MEC programları, hocalarımız ve yayın takvimi. Fıkıh, Kur\'an, siyer, tarih ve gündem üzerine özgün yayınlar.',
      path: '/programlar/',
      body,
      ld: [breadcrumbLd(crumbs), {
        '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Programlarımız', url: abs('/programlar/'), description: desc,
        mainEntity: { '@type': 'ItemList', itemListElement: programs.map((p, i) => ({ '@type': 'ListItem', position: i + 1, url: abs(pUrl(p)), name: p.name })) },
      }],
      current: '/programlar/',
      scripts: ['programlar.js'],
    }));
    addPage('/programlar/', today, 0.9, 'weekly');
    search.push({ t: 'Programlarımız', d: 'MEC programları ve yayın takvimi.', u: '/programlar/', c: 'Sayfa', k: 'programlar yayın takvimi', x: programs.map((p) => p.name).join(' ') });
  }

  {
    const crumbs = [['/', 'Anasayfa'], ['/hocalar/', 'Hocalarımız']];
    const desc = `MEC programlarında yer alan hocalarımız: ${hocalar.slice(0, 4).map((h) => h.name).join(', ')} ve diğerleri.`;
    const body = `
<div class="page-hero">
  <div class="wrap page-hero-in solo">
    <div>
      ${breadcrumbHtml(crumbs)}
      <p class="eyebrow">MEC Kadrosu</p>
      <h1>Hocalarımız</h1>
      <p class="lead">Programlarımızda bizlerle birlikte olan kıymetli hocalarımız. Hangi hocamızın hangi programda yer aldığını görebilir, sosyal medya hesaplarını takip edebilirsiniz.</p>
      <p class="prog-actions"><a class="btn" href="/programlar/">Programları İncele</a> <a class="btn btn-ghost" href="${askUrl()}">Hocaya Soru Sor</a></p>
    </div>
  </div>
</div>
<section class="wrap section" aria-label="Hocalarımız">
  ${hocaGrid(hocalar, true)}
</section>`;
    write('hocalar/index.html', layout({
      title: 'Hocalarımız – MEC Program Hocaları',
      description: desc,
      path: '/hocalar/',
      body,
      ld: [breadcrumbLd(crumbs), {
        '@context': 'https://schema.org', '@type': 'CollectionPage', name: 'Hocalarımız', url: abs('/hocalar/'), description: desc,
        mainEntity: { '@type': 'ItemList', itemListElement: hocalar.map((h, i) => ({ '@type': 'ListItem', position: i + 1, item: person(h) })) },
      }],
      current: '/hocalar/',
    }));
    addPage('/hocalar/', today, 0.8, 'monthly');
    for (const h of hocalar) search.push({ t: h.name, d: progsOf(h).map((p) => p.name).join(', '), u: hUrl(h), c: 'Hoca', k: `hoca ${h.instagram || ''}`, x: progsOf(h).map((p) => p.name).join(' ') });
  }
  {
    const url = '/hocaya-soru-sor/';
    const crumbs = [['/', 'Anasayfa'], ['/programlar/', 'Programlar'], [url, 'Hocaya Soru Sor']];
    const desc = 'MEC programlarındaki hocalarımıza sorunuzu gönderin. Programı seçin, sorunuz yayınlarımızda ele alınsın.';
    const subject = `${site.name} Hocaya Soru`;
    const opts = programs.map((p) => `<option value="${esc(p.name)}" data-slug="${p.slug}" data-hosts="${esc(JSON.stringify(hostsOf(p).map((h) => h.name)))}">${esc(p.name)}</option>`).join('');
    const body = `
<div class="wrap page-head">
  ${breadcrumbHtml(crumbs)}
  <p class="eyebrow dark">MEC Programları</p>
  <h1>Hocaya Soru Sor</h1>
  <p class="lead">Merak ettiğiniz soruyu programlarımızdaki hocalarımıza iletin. Uygun görülen sorular yayınlarımızda ele alınır.</p>
</div>
<div class="wrap section">
  <div class="form-card">
    <form class="mec-form" id="hoca-form" data-form="ask" data-endpoint="${esc(forms.askEndpoint)}" data-mailto="${esc(site.email)}" data-subject="${esc(subject)}" action="${esc(forms.askEndpoint || '#')}" method="post">
      <div class="field"><label for="hs-prog">Program</label><select id="hs-prog" name="program" required><option value="">Program seçin</option>${opts}<option value="Fark etmez" data-hosts="[]">Fark etmez</option></select></div>
      <div class="field" id="hs-hoca-box" hidden><label for="hs-hoca">Hoca (isteğe bağlı)</label><select id="hs-hoca" name="hoca"><option value="">Fark etmez</option></select></div>
      <div class="field"><label for="hs-ad">Adınız (isteğe bağlı)</label><input id="hs-ad" name="ad" type="text" autocomplete="name"></div>
      <div class="field"><label for="hs-sehir">Şehriniz (isteğe bağlı)</label><input id="hs-sehir" name="sehir" type="text" autocomplete="address-level1"></div>
      <div class="field"><label for="hs-mail">E-posta (isteğe bağlı)</label><input id="hs-mail" name="email" type="email" autocomplete="email"></div>
      <div class="field"><label for="hs-soru">Sorunuz</label><textarea id="hs-soru" name="soru" rows="6" required maxlength="3000"></textarea></div>
      <div class="field check"><label><input type="checkbox" name="yayin" value="evet" required> Sorumun yayınlarımızda okunmasına izin veriyorum.</label></div>
      <div class="field check"><label><input type="checkbox" name="adim_anilsin" value="evet"> Yayında adım ve şehrim anılabilir.</label></div>
      ${forms.fields(subject)}
      <input type="text" name="_gotcha" tabindex="-1" autocomplete="off" style="position:absolute;left:-9999px" aria-hidden="true">
      <button class="btn" type="submit">Soruyu Gönder</button>
      <p class="form-msg small" role="status" aria-live="polite"></p>
    </form>
    <p class="small muted">Her soruya yayında yer verilemeyebilir. Özel durumlarınız için bir din görevlisine veya Diyanet İşleri Başkanlığı'nın Alo 190 Dinî Bilgi Hattı'na başvurabilirsiniz.</p>
  </div>
</div>`;
    write('hocaya-soru-sor/index.html', layout({
      title: 'Hocaya Soru Sor – MEC Programları',
      description: desc,
      path: url,
      body,
      ld: [breadcrumbLd(crumbs), { '@context': 'https://schema.org', '@type': 'ContactPage', name: 'Hocaya Soru Sor', url: abs(url), description: desc }],
      current: '/hocaya-soru-sor/',
      scripts: ['programlar.js'],
    }));
    addPage(url, today, 0.6, 'monthly');
    search.push({ t: 'Hocaya Soru Sor', d: desc, u: url, c: 'Sayfa', k: 'hocaya soru sor program soru', x: programs.map((p) => p.name).join(' ') });
  }
  return search;
}
