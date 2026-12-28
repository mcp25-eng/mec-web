(function () {
  'use strict';
  var TOKEN = document.querySelector('meta[name="token"]').content;
  var app = document.getElementById('app');
  var S = null, view = 'home', dirty = false;
  var DAYS = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  var ICONS = { heart: 'Kalp', scale: 'Terazi', star: 'Yıldız', news: 'Haber', book: 'Kitap', moon: 'Hilal' };
  var NAV = [['home', 'Genel Bakış'], ['articles', 'Makaleler'], ['programs', 'Programlar'], ['hocalar', 'Hocalar'], ['videos', 'Yayınlar ve Özetler'], ['live', 'Canlı Yayın'], ['settings', 'Ayarlar']];

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function today() { return new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10); }
  function lines(s) { return String(s || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
  function slug(v) { var m = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' }; return String(v).replace(/İ/g, 'i').toLowerCase().replace(/[çğıöşüâîû]/g, function (c) { return m[c]; }).replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  function api(path, data) {
    return fetch(path, { method: data ? 'POST' : 'GET', headers: { 'x-token': TOKEN, 'content-type': 'application/json' }, body: data ? JSON.stringify(data) : undefined })
      .then(function (r) { return r.json().then(function (j) { if (!r.ok) throw new Error(j.error || 'Hata'); return j; }); });
  }
  var tt;
  function toast(t, err) { var el = $('#toast'); el.textContent = t; el.className = err ? 'err' : ''; el.hidden = false; clearTimeout(tt); tt = setTimeout(function () { el.hidden = true; }, err ? 9000 : 3500); }
  function busy(t) { $('#busy').hidden = !t; $('#busy-t').textContent = t || ''; }
  function task(label, p, ok) {
    busy(label);
    return p.then(function (r) { return load().then(function () { busy(); if (ok) toast(typeof ok === 'function' ? ok(r) : ok); return r; }); })
      .catch(function (e) { busy(); toast(e.message, true); throw e; });
  }
  function load() {
    return api('/api/state').then(function (s) {
      S = s;
      $('#pending').textContent = s.pending ? 'Yayınlanmamış değişiklikler var.' : 'Tüm değişiklikler yayında.';
      $('#preview').href = s.preview; $('#live').href = s.live;
    });
  }
  function saveSite(site, back) { return task('Kaydediliyor…', api('/api/site', site), 'Kaydedildi. Sitede görünmesi için "Siteye Yayınla" düğmesine basın.').then(function () { dirty = false; go(back || view); }, function () {}); }
  function saveArts(list) { return task('Kaydediliyor…', api('/api/articles', list), 'Kaydedildi. Sitede görünmesi için "Siteye Yayınla" düğmesine basın.').then(function () { dirty = false; go('articles'); }, function () {}); }

  function field(name, label, val, o) {
    o = o || {};
    var attrs = ' name="' + name + '"' + (o.req ? ' required' : '') + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + (o.dis ? ' disabled' : '');
    var inp;
    if (o.opts) inp = '<select' + attrs + '>' + o.opts.map(function (x) { var v = Array.isArray(x) ? x[0] : x, l = Array.isArray(x) ? x[1] : x; return '<option value="' + esc(v) + '"' + (String(v) === String(val == null ? '' : val) ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join('') + '</select>';
    else if (o.area) inp = '<textarea' + attrs + (o.cls ? ' class="' + o.cls + '"' : '') + ' rows="' + (o.rows || 4) + '">' + esc(val) + '</textarea>';
    else inp = '<input type="' + (o.type || 'text') + '"' + attrs + ' value="' + esc(val) + '">';
    return '<label class="f">' + label + inp + (o.hint ? '<small>' + o.hint + '</small>' : '') + '</label>';
  }
  function head(t, sub, btn) { return '<div class="head"><div><h1>' + t + '</h1><p class="sub">' + (sub || '') + '</p></div>' + (btn || '') + '</div>'; }
  function actions(del) { return '<div class="actions"><button class="btn" type="submit">Kaydet</button><button class="btn ghost" type="button" data-back>Vazgeç</button><span class="sp"></span>' + (del ? '<button class="btn danger" type="button" data-del>' + del + '</button>' : '') + '</div>'; }
  function bindForm(onSave, onDel) {
    var f = $('form', app);
    f.addEventListener('input', function () { dirty = true; });
    f.addEventListener('submit', function (e) { e.preventDefault(); var d = {}; Array.prototype.forEach.call(f.elements, function (el) { if (el.name && el.type !== 'checkbox' && el.type !== 'file') d[el.name] = el.value.trim(); }); onSave(d, f); });
    $('[data-back]', f).onclick = function () { go(view); };
    if (onDel && $('[data-del]', f)) $('[data-del]', f).onclick = function () { if (confirm('Emin misiniz?')) onDel(); };
    window.scrollTo(0, 0);
    return f;
  }
  function hocaName(s) { var h = S.site.hocalar.filter(function (x) { return x.slug === s; })[0]; return h ? h.name : s; }
  function catName(s) { var c = S.categories.filter(function (x) { return x.slug === s; })[0]; return c ? c.name : s; }
  function allArticles() {
    var m = {};
    S.base.forEach(function (a) { m[a.slug] = Object.assign({ _base: true }, a); });
    S.articles.forEach(function (a) { m[a.slug] = Object.assign({}, m[a.slug] || {}, a, { _edit: true }); });
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return b.date.localeCompare(a.date); });
  }
  function allVideos() {
    var m = {};
    S.youtube.forEach(function (v) { m[v.id] = Object.assign({ _yt: true }, v); });
    S.site.videos.forEach(function (v) { m[v.id] = Object.assign({}, m[v.id] || {}, v, { _own: v }); });
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
  }

  var views = {
    home: function () {
      app.innerHTML = head('Genel Bakış', 'Değişiklikleri kaydedin, önizlemede kontrol edin ve ardından siteye yayınlayın.') +
        '<div class="stats">' + [['articles', allArticles().length, 'Makale'], ['programs', S.site.programs.length, 'Program'], ['hocalar', S.site.hocalar.length, 'Hoca'], ['videos', allVideos().length, 'Yayın']].map(function (x) { return '<button data-go="' + x[0] + '"><b>' + x[1] + '</b>' + x[2] + '</button>'; }).join('') + '</div>' +
        '<div class="card"><h2>Hızlı işlemler</h2><div class="actions"><button class="btn" data-new="article">Yeni makale</button><button class="btn ghost" data-new="program">Yeni program</button><button class="btn ghost" data-new="hoca">Yeni hoca</button><button class="btn ghost" data-go="live">Canlı yayın ayarı</button></div></div>' +
        '<div class="card"><h2>Bağlantılar</h2><p>Ziyaretçi istatistikleri: <b>' + (S.site.analytics.provider ? 'Açık' : 'Kapalı') + '</b><br>Bülten servisi: <b>' + (S.site.newsletter.provider ? 'Bağlı' : 'Bağlı değil (abonelikler e-postanıza geliyor)') + '</b></p><button class="btn ghost sm" data-go="settings">Ayarlara git</button></div>';
    },

    articles: function () {
      app.innerHTML = head('Makaleler', 'Yeni makale ekleyin veya mevcut makaleleri düzenleyin.', '<button class="btn" data-new="article">Yeni makale</button>') + '<input class="search" type="search" placeholder="Makale ara…"><div class="rows"></div>';
      var rows = $('.rows', app), q = $('.search', app);
      function draw() {
        var t = q.value.toLocaleLowerCase('tr');
        rows.innerHTML = allArticles().filter(function (a) { return a.title.toLocaleLowerCase('tr').indexOf(t) >= 0; }).map(function (a) {
          return '<div class="row"><div class="t"><b>' + esc(a.title) + (a._edit ? '<span class="tag">' + (a._base ? 'Düzenlendi' : 'Yeni') + '</span>' : '') + '</b><small>' + esc(catName(a.category)) + ' · ' + esc(a.date) + '</small></div><a class="btn ghost sm" target="_blank" href="' + S.preview + '/' + a.category + '/' + a.slug + '/">Gör</a><button class="btn sm" data-edit="' + a.slug + '">Düzenle</button></div>';
        }).join('');
      }
      q.oninput = draw; draw();
      rows.onclick = function (e) { var s = e.target.getAttribute('data-edit'); if (s) editArticle(allArticles().filter(function (a) { return a.slug === s; })[0]); };
    },

    programs: function () {
      app.innerHTML = head('Programlar', 'Program adı, yayın günü, saati ve hocaları.', '<button class="btn" data-new="program">Yeni program</button>') +
        '<div class="rows">' + S.site.programs.map(function (p, i) { return '<div class="row"><div class="t"><b>' + esc(p.name) + '</b><small>' + esc(p.day) + (p.time ? ' ' + esc(p.time) : '') + ' · ' + esc((p.hosts || []).map(hocaName).join(', ')) + '</small></div><button class="btn sm" data-i="' + i + '">Düzenle</button></div>'; }).join('') + '</div>';
      $('.rows', app).onclick = function (e) { var i = e.target.getAttribute('data-i'); if (i != null) editProgram(+i); };
    },

    hocalar: function () {
      app.innerHTML = head('Hocalar', 'Fotoğraf, Instagram hesabı ve kısa tanıtım.', '<button class="btn" data-new="hoca">Yeni hoca</button>') +
        '<div class="rows">' + S.site.hocalar.map(function (h, i) { return '<div class="row">' + (h.photo ? '<img src="' + esc(h.photo) + '" alt="">' : '<span class="av">' + esc(h.name.charAt(0)) + '</span>') + '<div class="t"><b>' + esc(h.name) + '</b><small>' + (h.instagram ? '@' + esc(h.instagram) : 'Instagram eklenmedi') + '</small></div><button class="btn sm" data-i="' + i + '">Düzenle</button></div>'; }).join('') + '</div>';
      $('.rows', app).onclick = function (e) { var i = e.target.getAttribute('data-i'); if (i != null) editHoca(+i); };
    },

    videos: function () {
      app.innerHTML = head('Yayınlar ve Özetler', 'YouTube videolarına özet, öne çıkanlar ve konu başlıkları ekleyin.', '<div class="actions"><button class="btn ghost" id="yt">YouTube\'dan yenile</button><button class="btn" data-new="video">Video ekle</button></div>') +
        '<p class="note">YouTube açıklamasına <b>00:00 Giriş</b>, <b>05:30 Konu</b> gibi satırlar yazarsanız konu başlıkları kendiliğinden oluşur.</p>' +
        '<div class="rows">' + allVideos().map(function (v) { return '<div class="row"><img class="th" src="https://i.ytimg.com/vi/' + esc(v.id) + '/mqdefault.jpg" alt=""><div class="t"><b>' + esc(v.title || v.id) + (v.hidden ? '<span class="tag">Gizli</span>' : '') + (v.summary ? '<span class="tag">Özet var</span>' : '') + '</b><small>' + esc(v.date || '') + '</small></div><button class="btn sm" data-v="' + esc(v.id) + '">Düzenle</button></div>'; }).join('') + '</div>';
      $('#yt').onclick = function () { task('YouTube kontrol ediliyor…', api('/api/youtube', {}), function (r) { return r.count + ' video bulundu.'; }).then(function () { go('videos'); }, function () {}); };
      $('.rows', app).onclick = function (e) { var id = e.target.getAttribute('data-v'); if (id) editVideo(allVideos().filter(function (v) { return v.id === id; })[0]); };
    },

    live: function () {
      var l = S.site.live;
      app.innerHTML = head('Canlı Yayın', 'Canlı yayın başladığında YouTube bağlantısını buraya ekleyip yayınlayın.') + '<form class="card">' +
        field('videoId', 'YouTube canlı yayın bağlantısı', l.videoId, { ph: 'https://www.youtube.com/watch?v=…', hint: 'Yayın bitince bu alanı boşaltıp kaydedin.' }) +
        field('note', 'Yayın başlığı', l.note) + actions() + '</form>';
      bindForm(function (d) { var s = clone(S.site); s.live = d; saveSite(s); });
    },

    settings: function () {
      var s = S.site;
      app.innerHTML = head('Ayarlar', 'İstatistik, bülten ve diğer site ayarları.') + '<form>' +
        '<div class="card"><h2>Ziyaretçi istatistikleri</h2><div class="grid">' +
        field('ap', 'Servis', s.analytics.provider, { opts: [['', 'Kapalı'], ['ga4', 'Google Analytics 4'], ['goatcounter', 'GoatCounter'], ['cloudflare', 'Cloudflare Web Analytics'], ['umami', 'Umami']] }) +
        field('ai', 'Kimlik', s.analytics.id, { ph: 'G-XXXXXXXXXX', hint: 'Google Analytics ölçüm kimliği, GoatCounter site kodu veya diğer servisin kimliği.' }) + '</div></div>' +
        '<div class="card"><h2>Bülten servisi</h2><div class="grid">' +
        field('np', 'Servis', s.newsletter.provider, { opts: [['', 'Bağlı değil'], ['mailerlite', 'MailerLite'], ['brevo', 'Brevo'], ['mailchimp', 'Mailchimp'], ['buttondown', 'Buttondown']] }) +
        field('na', 'Form adresi', s.newsletter.action, { ph: 'https://…', hint: 'Servisin verdiği gömme kodundaki form action adresi. Kodun tamamını da yapıştırabilirsiniz.' }) + '</div></div>' +
        '<div class="card"><h2>Diğer</h2><div class="grid">' +
        field('cycle', 'Program yayın sıklığı', s.programCycle, { opts: [[7, 'Haftada bir'], [14, 'İki haftada bir']] }) +
        field('fa', 'Fitre tutarı (₺)', s.fitre.amount, { type: 'number' }) +
        field('fy', 'Fitre yılı', s.fitre.year, { type: 'number' }) + '</div></div>' + actions() + '</form>';
      bindForm(function (d) {
        var n = clone(S.site), act = d.na, m = act.match(/action=["']([^"']+)["']/);
        if (m) act = m[1].replace(/&amp;/g, '&');
        var aid = d.ai, am = aid.match(/G-[A-Z0-9]{6,}|[0-9a-f]{8}-[0-9a-f-]{27}|[0-9a-f]{32}/i) || aid.match(/([\w-]+)\.goatcounter\.com/);
        if (am) aid = am[1] || am[0];
        n.analytics = { provider: d.ap, id: aid }; n.newsletter = { provider: d.np, action: act };
        n.programCycle = +d.cycle; n.fitre = { amount: d.fa, year: d.fy };
        saveSite(n);
      });
    },
  };

  function editArticle(a) {
    var isNew = !a; a = a || { date: today(), text: '' };
    var editable = !a._base;
    app.innerHTML = head(isNew ? 'Yeni makale' : 'Makaleyi düzenle', '') + '<form class="card">' +
      field('title', 'Başlık', a.title, { req: true }) +
      '<div class="grid">' + field('category', 'Kategori', a.category || S.categories[0].slug, { opts: S.categories.map(function (c) { return [c.slug, c.name]; }), dis: !editable }) + field('date', 'Yayın tarihi', a.date, { type: 'date', req: true }) + '</div>' +
      field('description', 'Kısa açıklama', a.description, { area: true, rows: 2, req: true, hint: 'Google sonuçlarında görünür. 70–160 karakter önerilir.' }) +
      field('keywords', 'Anahtar kelimeler', (a.keywords || []).join(', '), { hint: 'Virgülle ayırın.' }) +
      (editable
        ? '<div class="f"><label for="ta">Makale metni</label><div class="toolbar"><button type="button" class="btn ghost sm" data-ins="## ">Başlık</button><button type="button" class="btn ghost sm" data-ins="### ">Alt başlık</button><button type="button" class="btn ghost sm" data-ins="- ">Madde</button><button type="button" class="btn ghost sm" data-ins="> ">Alıntı</button><button type="button" class="btn ghost sm" data-wrap="**">Kalın</button></div><textarea id="ta" class="big" name="text" required>' + esc(a.text) + '</textarea><small>Paragraflar arasında bir boş satır bırakın.</small></div>'
        : '<p class="note">Bu makale sitenin hazır içeriğidir. Başlık, açıklama ve sorularını buradan düzenleyebilirsiniz.</p>') +
      field('faq', 'Sık sorulan sorular', (a.faq || []).map(function (f) { return f.q + ' | ' + f.a; }).join('\n'), { area: true, hint: 'Her satıra bir soru: Soru? | Cevap' }) +
      field('sources', 'Kaynaklar', (a.sources || []).join('\n'), { area: true, rows: 3, hint: 'Her satıra bir kaynak.' }) +
      actions(isNew ? '' : a._base ? (a._edit ? 'Değişiklikleri geri al' : '') : 'Makaleyi sil') + '</form>';
    var f = bindForm(function (d) {
      var s = a.slug || slug(d.title);
      if (isNew && allArticles().some(function (x) { return x.slug === s; })) return toast('Bu başlıkla bir makale zaten var.', true);
      var rec = { slug: s, category: d.category, title: d.title, description: d.description, summary: a.summary && a.summary !== a.description ? a.summary : d.description, keywords: d.keywords.split(',').map(function (x) { return x.trim(); }).filter(Boolean), date: d.date,
        faq: lines(d.faq).map(function (l) { var i = l.indexOf('|'); return i < 0 ? null : { q: l.slice(0, i).trim(), a: l.slice(i + 1).trim() }; }).filter(Boolean), sources: lines(d.sources) };
      if (!isNew && today() > d.date) rec.updated = today();
      if (editable) rec.text = d.text;
      saveArts(S.articles.filter(function (x) { return x.slug !== s; }).concat([rec]));
    }, isNew ? null : function () { saveArts(S.articles.filter(function (x) { return x.slug !== a.slug; })); });
    var ta = f.elements.text;
    $$('[data-ins]', f).forEach(function (b) { b.onclick = function () { var p = ta.selectionStart, pre = p && ta.value[p - 1] !== '\n' ? '\n' : ''; ta.setRangeText(pre + b.getAttribute('data-ins'), p, p, 'end'); ta.focus(); dirty = true; }; });
    $$('[data-wrap]', f).forEach(function (b) { b.onclick = function () { var w = b.getAttribute('data-wrap'), s0 = ta.selectionStart, s1 = ta.selectionEnd; ta.setRangeText(w + (ta.value.slice(s0, s1) || 'metin') + w, s0, s1, 'end'); ta.focus(); dirty = true; }; });
  }

  function editProgram(i) {
    var p = i == null ? { day: 'Pazartesi', start: today(), icon: 'star', hosts: [] } : S.site.programs[i];
    app.innerHTML = head(i == null ? 'Yeni program' : 'Programı düzenle', '') + '<form class="card">' +
      field('name', 'Program adı', p.name, { req: true }) +
      '<div class="grid">' + field('day', 'Yayın günü', p.day, { opts: DAYS }) + field('start', 'İlk yayın tarihi', p.start, { type: 'date', req: true }) + field('time', 'Yayın saati', p.time, { type: 'time', hint: 'İsteğe bağlı' }) +
      field('icon', 'Simge', p.icon, { opts: Object.keys(ICONS).map(function (k) { return [k, ICONS[k]]; }) }) + '</div>' +
      '<b style="font-size:.9rem">Hocalar</b><div class="checks">' + S.site.hocalar.map(function (h) { return '<label><input type="checkbox" value="' + esc(h.slug) + '"' + ((p.hosts || []).indexOf(h.slug) >= 0 ? ' checked' : '') + '>' + esc(h.name) + '</label>'; }).join('') + '</div>' +
      field('description', 'Açıklama', p.description, { area: true, req: true }) + actions(i == null ? '' : 'Programı sil') + '</form>';
    bindForm(function (d, f) {
      var checked = $$('.checks input:checked', f).map(function (c) { return c.value; });
      var hosts = (p.hosts || []).filter(function (h) { return checked.indexOf(h) >= 0; }).concat(checked.filter(function (h) { return (p.hosts || []).indexOf(h) < 0; }));
      var s = clone(S.site), rec = Object.assign({}, p, d, { hosts: hosts, slug: p.slug || slug(d.name) });
      if (i == null) s.programs.push(rec); else s.programs[i] = rec;
      saveSite(s, 'programs');
    }, i == null ? null : function () { var s = clone(S.site); s.programs.splice(i, 1); saveSite(s, 'programs'); });
  }

  function editHoca(i) {
    var h = i == null ? {} : S.site.hocalar[i], photo = h.photo || '';
    app.innerHTML = head(i == null ? 'Yeni hoca' : 'Hocayı düzenle', '') + '<form class="card">' +
      '<div class="photo"><span id="ph"></span><input type="file" id="file" accept="image/*" aria-label="Fotoğraf seç"><button type="button" class="btn ghost sm" id="rmph">Fotoğrafı kaldır</button></div>' +
      '<div class="grid">' + field('name', 'Ad soyad', h.name, { req: true }) + field('instagram', 'Instagram kullanıcı adı', h.instagram, { ph: 'kullaniciadi' }) + '</div>' +
      field('bio', 'Kısa tanıtım', h.bio, { area: true, hint: 'İsteğe bağlı' }) + actions(i == null ? '' : 'Hocayı sil') + '</form>';
    var f = bindForm(function (d) {
      var s = clone(S.site), rec = { slug: h.slug || slug(d.name), name: d.name, instagram: d.instagram, bio: d.bio, photo: photo };
      if (i == null) s.hocalar.push(rec); else s.hocalar[i] = rec;
      saveSite(s, 'hocalar');
    }, i == null ? null : function () { var s = clone(S.site); s.hocalar.splice(i, 1); saveSite(s, 'hocalar'); });
    function show() { $('#ph').innerHTML = photo ? '<img src="' + esc(photo) + '" alt="">' : '<span class="av">?</span>'; $('#rmph').hidden = !photo; }
    show();
    $('#rmph').onclick = function () { photo = ''; dirty = true; show(); };
    $('#file').onchange = function () {
      var file = this.files[0]; if (!file) return;
      var img = new Image();
      img.onload = function () {
        var c = document.createElement('canvas'), n = 320, m = Math.min(img.width, img.height);
        c.width = c.height = n;
        c.getContext('2d').drawImage(img, (img.width - m) / 2, (img.height - m) / 4, m, m, 0, 0, n, n);
        busy('Fotoğraf yükleniyor…');
        api('/api/photo', { name: f.elements.name.value || 'hoca', data: c.toDataURL('image/webp', 0.85) }).then(function (r) { busy(); photo = r.path; dirty = true; show(); }, function (e) { busy(); toast(e.message, true); });
      };
      img.onerror = function () { toast('Bu dosya açılamadı.', true); };
      img.src = URL.createObjectURL(file);
    };
  }

  function editVideo(v) {
    var isNew = !v; v = v || {};
    var own = v._own || {};
    app.innerHTML = head(isNew ? 'Video ekle' : 'Yayını düzenle', isNew ? '' : esc(v.title || v.id)) + '<form class="card">' +
      (v._yt ? '' : field('id', 'YouTube bağlantısı', v.id, { req: true, ph: 'https://www.youtube.com/watch?v=…' }) + field('title', 'Başlık', v.title, { req: true }) +
        '<div class="grid">' + field('date', 'Tarih', v.date || today(), { type: 'date' }) + field('description', 'Kısa açıklama', v.description) + '</div>') +
      '<div class="grid">' + field('program', 'Program', own.program, { opts: [['', 'Otomatik (başlığa göre)']].concat(S.site.programs.map(function (p) { return [p.slug, p.name]; })) }) + field('category', 'Etiket', own.category, { ph: 'Örn. Tanıtım' }) + '</div>' +
      field('summary', 'Yayın özeti', v.summary, { area: true, rows: 7, hint: 'Paragraflar arasında bir boş satır bırakın.' }) +
      field('takeaways', 'Öne çıkanlar', (v.takeaways || []).join('\n'), { area: true, hint: 'Her satıra bir madde.' }) +
      field('chapters', 'Bölümdeki konular', (v.chapters || []).map(function (c) { return c.t + ' ' + c.title; }).join('\n'), { area: true, ph: '00:00 Giriş\n05:30 İlk konu', hint: 'Her satıra süre ve konu adı.' }) +
      field('transcript', 'Yayın metni', v.transcript, { area: true, rows: 5, hint: 'İsteğe bağlı' }) +
      '<div class="checks"><label><input type="checkbox" id="hid"' + (v.hidden ? ' checked' : '') + '>Bu videoyu sitede gizle</label></div>' +
      actions(isNew || !v._own ? '' : v._yt ? 'Düzenlemeleri kaldır' : 'Videoyu sil') + '</form>';
    bindForm(function (d) {
      var chapters = lines(d.chapters).map(function (l) { var m = l.match(/^((?:\d{1,2}:)?\d{1,2}:\d{2})\s*[-–]?\s*(.+)$/); return m ? { t: m[1], title: m[2] } : null; });
      if (chapters.some(function (c) { return !c; })) return toast('Konu satırları "05:30 Konu adı" biçiminde olmalı.', true);
      var rec = Object.assign({}, own, d, { id: d.id || v.id, takeaways: lines(d.takeaways), chapters: chapters, hidden: $('#hid').checked });
      if (v._yt && !own.chapters) {
        var yt = S.youtube.filter(function (x) { return x.id === v.id; })[0];
        if (yt && JSON.stringify(yt.chapters || []) === JSON.stringify(chapters)) rec.chapters = [];
      }
      var s = clone(S.site);
      s.videos = s.videos.filter(function (x) { return x.id !== v.id; }).concat([rec]);
      saveSite(s, 'videos');
    }, v._own ? function () { var s = clone(S.site); s.videos = s.videos.filter(function (x) { return x.id !== v.id; }); saveSite(s, 'videos'); } : null);
  }

  function go(v) {
    if (dirty && !confirm('Kaydedilmemiş değişiklikler var. Çıkılsın mı?')) return;
    dirty = false; view = v;
    $('#nav').innerHTML = NAV.map(function (n) { return '<button data-nav="' + n[0] + '"' + (n[0] === v ? ' class="on"' : '') + '>' + n[1] + '</button>'; }).join('');
    views[v]();
    window.scrollTo(0, 0);
  }
  $('#nav').onclick = function (e) { var v = e.target.getAttribute('data-nav'); if (v) go(v); };
  app.addEventListener('click', function (e) {
    var g = e.target.closest('[data-go]'), n = e.target.getAttribute('data-new');
    if (g) go(g.getAttribute('data-go'));
    if (n === 'article') { view = 'articles'; editArticle(); }
    if (n === 'program') { view = 'programs'; editProgram(); }
    if (n === 'hoca') { view = 'hocalar'; editHoca(); }
    if (n === 'video') editVideo();
  });
  $('#publish').onclick = function () {
    if (dirty) return toast('Önce açık olan formu kaydedin.', true);
    if (!confirm('Değişiklikler canlı siteye yayınlansın mı?')) return;
    task('Yayınlanıyor…', api('/api/publish', {}), 'Yayınlandı. Değişiklikler 1–2 dakika içinde sitede görünür.').catch(function () {});
  };
  window.addEventListener('beforeunload', function (e) { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
  load().then(function () { go('home'); }, function (e) { app.textContent = e.message; });
})();
