(function () {
  'use strict';
  var meta = function (n) { var m = document.querySelector('meta[name="' + n + '"]'); return m ? m.content : ''; };
  var TOKEN = meta('token'), API = meta('api'), ONLINE = !!API;
  if (ONLINE && window.top !== window.self) { document.body.innerHTML = ''; return; }
  var app = document.getElementById('app');
  var S = null, view = 'home', dirty = false, photos = {};
  var DAYS = ['Pazartesi', 'Salı', 'Çarşamba', 'Perşembe', 'Cuma', 'Cumartesi', 'Pazar'];
  var ICONS = { heart: 'Kalp', scale: 'Terazi', star: 'Yıldız', news: 'Haber', book: 'Kitap', moon: 'Hilal' };
  var NAV = [['home', 'Genel Bakış'], ['articles', 'Makaleler'], ['programs', 'Programlar'], ['hocalar', 'Hocalar'], ['videos', 'Yayınlar ve Özetler'], ['live', 'Canlı Yayın'], ['settings', 'Ayarlar']];
  if (ONLINE) NAV.push(['users', 'Kullanıcılar'], ['account', 'Hesabım']);
  function isAdmin() { return !ONLINE || (S && S.user.role === 'admin'); }
  function navItems() { return isAdmin() ? NAV : [['articles', 'Makaleler'], ['account', 'Hesabım']]; }
  function photoSrc(p) { return photos[p] || (S && S.photoBase ? S.photoBase + p : p); }

  function esc(s) { return String(s == null ? '' : s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function $(s, r) { return (r || document).querySelector(s); }
  function $$(s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); }
  function clone(o) { return JSON.parse(JSON.stringify(o)); }
  function today() { return new Date(Date.now() + 3 * 36e5).toISOString().slice(0, 10); }
  function lines(s) { return String(s || '').split('\n').map(function (x) { return x.trim(); }).filter(Boolean); }
  function slug(v) { var m = { ç: 'c', ğ: 'g', ı: 'i', ö: 'o', ş: 's', ü: 'u', â: 'a', î: 'i', û: 'u' }; return String(v).replace(/İ/g, 'i').toLowerCase().replace(/[çğıöşüâîû]/g, function (c) { return m[c]; }).replace(/['’]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }

  function getSession() { try { return sessionStorage.getItem('mec_yonetim') || localStorage.getItem('mec_yonetim') || ''; } catch (e) { return ''; } }
  function setSession(t, remember) {
    try { sessionStorage.removeItem('mec_yonetim'); localStorage.removeItem('mec_yonetim'); if (t) (remember ? localStorage : sessionStorage).setItem('mec_yonetim', t); } catch (e) {}
  }
  function api(path, data) {
    var h = { 'content-type': 'application/json' };
    if (ONLINE) { var t = getSession(); if (t) h.authorization = 'Bearer ' + t; } else h['x-token'] = TOKEN;
    return fetch(API + path, { method: data ? 'POST' : 'GET', headers: h, body: data ? JSON.stringify(data) : undefined, cache: 'no-store' })
      .catch(function () { throw new Error('Sunucuya bağlanılamadı. İnternet bağlantınızı kontrol edin.'); })
      .then(function (r) {
        return r.json().catch(function () { return {}; }).then(function (j) {
          if (ONLINE && r.status === 401 && path !== '/api/login') { setSession(''); dirty = false; showLogin(j.error); }
          if (!r.ok) throw new Error(j.error || 'Hata');
          return j;
        });
      });
  }
  function derive(user, pass) {
    var enc = new TextEncoder();
    return crypto.subtle.importKey('raw', enc.encode(pass), 'PBKDF2', false, ['deriveBits']).then(function (k) {
      return crypto.subtle.deriveBits({ name: 'PBKDF2', hash: 'SHA-256', salt: enc.encode('mec-yonetim:' + user.toLowerCase()), iterations: 300000 }, k, 256);
    }).then(function (b) { return Array.prototype.map.call(new Uint8Array(b), function (x) { return ('0' + x.toString(16)).slice(-2); }).join(''); });
  }
  function passError(p, p2) {
    if (p.length < 10) return 'Şifre en az 10 karakter olmalı.';
    if (p2 != null && p !== p2) return 'Şifreler birbiriyle aynı değil.';
    return '';
  }
  var watchTimer;
  function watchDeploy(sha) {
    clearTimeout(watchTimer);
    var el = $('#pending'), tries = 0;
    el.textContent = 'Değişiklik siteye yükleniyor…';
    (function poll() {
      watchTimer = setTimeout(function () {
        api('/api/deploy?sha=' + sha).then(function (r) {
          if (r.state === 'done' || r.state === 'replaced') el.textContent = 'Son değişiklik sitede yayında.';
          else if (r.state === 'failed') el.textContent = 'Yayınlama sırasında hata oluştu.';
          else if (r.state === 'unknown' || ++tries > 40) el.textContent = 'Değişiklikler 1–2 dakika içinde sitede görünür.';
          else poll();
        }, function () {});
      }, 8000);
    })();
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
      if (ONLINE) {
        $('#who').innerHTML = '<b>' + esc(s.user.name) + '</b><small>' + (s.user.role === 'admin' ? 'Yönetici' : 'Yazar') + '</small>';
      } else {
        $('#pending').textContent = s.pending ? 'Yayınlanmamış değişiklikler var.' : 'Tüm değişiklikler yayında.';
        $('#preview').href = s.preview;
      }
      $('#live').href = s.live;
    });
  }
  var SAVED = ONLINE ? 'Kaydedildi. 1–2 dakika içinde sitede görünür.' : 'Kaydedildi. Sitede görünmesi için "Siteye Yayınla" düğmesine basın.';
  function saved(r) { if (ONLINE && r && r.sha) watchDeploy(r.sha); dirty = false; }
  function saveSite(site, back) {
    var up = {};
    (site.hocalar || []).forEach(function (h) { if (photos[h.photo]) up[h.photo] = photos[h.photo]; });
    return task(ONLINE ? 'Yayınlanıyor…' : 'Kaydediliyor…', api('/api/site', { site: site, rev: S.rev, photos: up }), SAVED).then(function (r) { photos = {}; saved(r); go(back || view); }, function () {});
  }
  function saveArt(path, data) { return task(ONLINE ? 'Yayınlanıyor…' : 'Kaydediliyor…', api(path, data), SAVED).then(function (r) { saved(r); go('articles'); return true; }, function () { return false; }); }

  function field(name, label, val, o) {
    o = o || {};
    var attrs = ' name="' + name + '"' + (o.req ? ' required' : '') + (o.ph ? ' placeholder="' + esc(o.ph) + '"' : '') + (o.dis ? ' disabled' : '') + (o.ac ? ' autocomplete="' + o.ac + '"' : '');
    var inp;
    if (o.opts) inp = '<select' + attrs + '>' + o.opts.map(function (x) { var v = Array.isArray(x) ? x[0] : x, l = Array.isArray(x) ? x[1] : x; return '<option value="' + esc(v) + '"' + (String(v) === String(val == null ? '' : val) ? ' selected' : '') + '>' + esc(l) + '</option>'; }).join('') + '</select>';
    else if (o.area) inp = '<textarea' + attrs + (o.cls ? ' class="' + o.cls + '"' : '') + ' rows="' + (o.rows || 4) + '">' + esc(val) + '</textarea>';
    else inp = '<input type="' + (o.type || 'text') + '"' + attrs + ' value="' + esc(val) + '">';
    return '<label class="f">' + label + inp + (o.hint ? '<small>' + o.hint + '</small>' : '') + '</label>';
  }
  function head(t, sub, btn) { return '<div class="head"><div><h1>' + t + '</h1><p class="sub">' + (sub || '') + '</p></div>' + (btn || '') + '</div>'; }
  function actions(del, label) { return '<div class="actions"><button class="btn" type="submit">' + (label || (ONLINE ? 'Kaydet ve Yayınla' : 'Kaydet')) + '</button><button class="btn ghost" type="button" data-back>Vazgeç</button><span class="sp"></span>' + (del ? '<button class="btn danger" type="button" data-del>' + del + '</button>' : '') + '</div>'; }
  function bindForm(onSave, onDel) {
    var f = $('form', app);
    f.addEventListener('input', function () { dirty = true; });
    f.addEventListener('submit', function (e) { e.preventDefault(); var d = {}; Array.prototype.forEach.call(f.elements, function (el) { if (el.name && el.type !== 'checkbox' && el.type !== 'file') d[el.name] = el.type === 'password' ? el.value : el.value.trim(); }); onSave(d, f); });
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
  function ownRec(s) { return S.articles.filter(function (x) { return x.slug === s; })[0] || null; }
  function canEdit(a) { return isAdmin() || (!a._base && a.author === S.user.username); }
  function allVideos() {
    var m = {};
    S.youtube.forEach(function (v) { m[v.id] = Object.assign({ _yt: true }, v); });
    S.site.videos.forEach(function (v) { m[v.id] = Object.assign({}, m[v.id] || {}, v, { _own: v }); });
    return Object.keys(m).map(function (k) { return m[k]; }).sort(function (a, b) { return (b.date || '').localeCompare(a.date || ''); });
  }

  var views = {
    home: function () {
      app.innerHTML = head('Genel Bakış', ONLINE ? 'Kaydettiğiniz değişiklikler 1–2 dakika içinde sitede yayınlanır.' : 'Değişiklikleri kaydedin, önizlemede kontrol edin ve ardından siteye yayınlayın.') +
        '<div class="stats">' + [['articles', allArticles().length, 'Makale'], ['programs', S.site.programs.length, 'Program'], ['hocalar', S.site.hocalar.length, 'Hoca'], ['videos', allVideos().length, 'Yayın']].map(function (x) { return '<button data-go="' + x[0] + '"><b>' + x[1] + '</b>' + x[2] + '</button>'; }).join('') + '</div>' +
        '<div class="card"><h2>Hızlı işlemler</h2><div class="actions"><button class="btn" data-new="article">Yeni makale</button><button class="btn ghost" data-new="program">Yeni program</button><button class="btn ghost" data-new="hoca">Yeni hoca</button><button class="btn ghost" data-go="live">Canlı yayın ayarı</button></div></div>' +
        '<div class="card"><h2>Bağlantılar</h2><p>Ziyaretçi istatistikleri: <b>' + (S.site.analytics.provider ? 'Açık' : 'Kapalı') + '</b><br>Bülten servisi: <b>' + (S.site.newsletter.provider ? 'Bağlı' : 'Bağlı değil (abonelikler e-postanıza geliyor)') + '</b></p><button class="btn ghost sm" data-go="settings">Ayarlara git</button></div>';
    },

    articles: function () {
      app.innerHTML = head('Makaleler', isAdmin() ? 'Yeni makale ekleyin veya mevcut makaleleri düzenleyin.' : 'Yeni makale yazıp yayınlayın. Kendi makalelerinizi buradan düzenleyebilirsiniz.', '<button class="btn" data-new="article">Yeni makale</button>') +
        '<div class="filters"><input class="search" type="search" placeholder="Makale ara…" aria-label="Makale ara">' + (isAdmin() ? '' : '<select id="scope" aria-label="Makale filtresi"><option value="mine">Benim makalelerim</option><option value="all">Tüm makaleler</option></select>') + '</div><div class="rows"></div>';
      var rows = $('.rows', app), q = $('.search', app), sc = $('#scope', app);
      function draw() {
        var t = q.value.toLocaleLowerCase('tr');
        rows.innerHTML = allArticles().filter(function (a) { return a.title.toLocaleLowerCase('tr').indexOf(t) >= 0 && (!sc || sc.value === 'all' || canEdit(a)); }).map(function (a) {
          return '<div class="row"><div class="t"><b>' + esc(a.title) + (a._edit ? '<span class="tag">' + (a._base ? 'Düzenlendi' : 'Yeni') + '</span>' : '') + '</b><small>' + esc(catName(a.category)) + ' · ' + esc(a.date) + (a.author && isAdmin() ? ' · ' + esc(a.author) : '') + '</small></div><a class="btn ghost sm" target="_blank" rel="noopener" href="' + S.preview + '/' + a.category + '/' + a.slug + '/">Gör</a>' + (canEdit(a) ? '<button class="btn sm" data-edit="' + a.slug + '">Düzenle</button>' : '') + '</div>';
        }).join('') || '<div class="row"><div class="t">' + (t ? 'Aramanıza uyan makale yok.' : 'Henüz makaleniz yok. "Yeni makale" ile ilk yazınızı ekleyin.') + '</div></div>';
      }
      q.oninput = draw; if (sc) sc.onchange = draw; draw();
      rows.onclick = function (e) { var s = e.target.getAttribute('data-edit'); if (s) editArticle(allArticles().filter(function (a) { return a.slug === s; })[0]); };
    },

    programs: function () {
      app.innerHTML = head('Programlar', 'Program adı, yayın günü, saati ve hocaları.', '<button class="btn" data-new="program">Yeni program</button>') +
        '<div class="rows">' + S.site.programs.map(function (p, i) { return '<div class="row"><div class="t"><b>' + esc(p.name) + '</b><small>' + esc(p.day) + (p.time ? ' ' + esc(p.time) : '') + ' · ' + esc((p.hosts || []).map(hocaName).join(', ')) + '</small></div><button class="btn sm" data-i="' + i + '">Düzenle</button></div>'; }).join('') + '</div>';
      $('.rows', app).onclick = function (e) { var i = e.target.getAttribute('data-i'); if (i != null) editProgram(+i); };
    },

    hocalar: function () {
      app.innerHTML = head('Hocalar', 'Fotoğraf, Instagram hesabı ve kısa tanıtım.', '<button class="btn" data-new="hoca">Yeni hoca</button>') +
        '<div class="rows">' + S.site.hocalar.map(function (h, i) { return '<div class="row">' + (h.photo ? '<img src="' + esc(photoSrc(h.photo)) + '" alt="">' : '<span class="av">' + esc(h.name.charAt(0)) + '</span>') + '<div class="t"><b>' + esc(h.name) + '</b><small>' + (h.instagram ? '@' + esc(h.instagram) : 'Instagram eklenmedi') + '</small></div><button class="btn sm" data-i="' + i + '">Düzenle</button></div>'; }).join('') + '</div>';
      $('.rows', app).onclick = function (e) { var i = e.target.getAttribute('data-i'); if (i != null) editHoca(+i); };
    },

    videos: function () {
      app.innerHTML = head('Yayınlar ve Özetler', 'YouTube videolarına özet, öne çıkanlar ve konu başlıkları ekleyin.', '<div class="actions">' + (ONLINE ? '' : '<button class="btn ghost" id="yt">YouTube\'dan yenile</button>') + '<button class="btn" data-new="video">Video ekle</button></div>') +
        '<p class="note">YouTube açıklamasına <b>00:00 Giriş</b>, <b>05:30 Konu</b> gibi satırlar yazarsanız konu başlıkları kendiliğinden oluşur.</p>' +
        '<div class="rows">' + allVideos().map(function (v) { return '<div class="row"><img class="th" src="https://i.ytimg.com/vi/' + esc(v.id) + '/mqdefault.jpg" alt=""><div class="t"><b>' + esc(v.title || v.id) + (v.hidden ? '<span class="tag">Gizli</span>' : '') + (v.summary ? '<span class="tag">Özet var</span>' : '') + '</b><small>' + esc(v.date || '') + '</small></div><button class="btn sm" data-v="' + esc(v.id) + '">Düzenle</button></div>'; }).join('') + '</div>';
      if ($('#yt')) $('#yt').onclick = function () { task('YouTube kontrol ediliyor…', api('/api/youtube', {}), function (r) { return r.count + ' video bulundu.'; }).then(function () { go('videos'); }, function () {}); };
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

    users: function () {
      app.innerHTML = head('Kullanıcılar', 'Panele giriş yapabilecek kişileri yönetin.', '<button class="btn" id="newuser">Yeni kullanıcı</button>') + '<div class="rows" id="ulist"><div class="row">Yükleniyor…</div></div>';
      $('#newuser').onclick = function () { editUser(); };
      api('/api/users').then(function (r) {
        var ul = $('#ulist'); if (!ul) return;
        ul.innerHTML = r.users.map(function (u, i) {
          return '<div class="row"><span class="av">' + esc(u.name.charAt(0).toLocaleUpperCase('tr')) + '</span><div class="t"><b>' + esc(u.name) + '<span class="tag">' + (u.role === 'admin' ? 'Yönetici' : 'Yazar') + '</span></b><small>' + esc(u.username) + ' · ' + (u.lastLogin ? 'Son giriş: ' + new Date(u.lastLogin).toLocaleString('tr-TR', { dateStyle: 'medium', timeStyle: 'short' }) : 'Henüz giriş yapmadı') + '</small></div><button class="btn sm" data-u="' + i + '">Düzenle</button></div>';
        }).join('');
        ul.onclick = function (e) { var i = e.target.getAttribute('data-u'); if (i != null) editUser(r.users[+i]); };
      }, function (e) { toast(e.message, true); });
    },

    account: function () {
      app.innerHTML = head('Hesabım', esc(S.user.name) + ' (' + esc(S.user.username) + ')') + '<form class="card narrow"><h2>Şifre değiştir</h2>' +
        '<input type="text" autocomplete="username" value="' + esc(S.user.username) + '" hidden>' +
        field('old', 'Mevcut şifre', '', { type: 'password', req: true, ac: 'current-password' }) +
        field('p1', 'Yeni şifre', '', { type: 'password', req: true, ac: 'new-password', hint: 'En az 10 karakter.' }) +
        field('p2', 'Yeni şifre (tekrar)', '', { type: 'password', req: true, ac: 'new-password' }) + actions('', 'Şifreyi değiştir') + '</form>';
      bindForm(function (d) {
        var err = passError(d.p1, d.p2); if (err) return toast(err, true);
        var u = S.user.username;
        task('Kaydediliyor…', Promise.all([derive(u, d.old), derive(u, d.p1)]).then(function (k) { return api('/api/password', { old: k[0], key: k[1] }); }), 'Şifreniz değiştirildi.').then(function () { dirty = false; go('account'); }, function () {});
      });
    },
  };

  function editUser(u) {
    var isNew = !u; u = u || { role: 'editor' };
    var self = u.username === S.user.username;
    app.innerHTML = head(isNew ? 'Yeni kullanıcı' : 'Kullanıcıyı düzenle', '') + '<form class="card narrow">' +
      field('name', 'Ad soyad', u.name, { req: true, ac: 'off' }) +
      field('username', 'Kullanıcı adı', u.username, { req: true, dis: !isNew, ac: 'off', hint: isNew ? 'İngilizce küçük harf ve rakam kullanın. Örn. ahmet.yilmaz' : '' }) +
      field('role', 'Yetki', u.role, { opts: [['editor', 'Yazar – yalnızca makale yayınlar'], ['admin', 'Yönetici – her şeyi düzenler']], dis: self }) +
      field('pass', isNew ? 'Şifre' : 'Yeni şifre', '', { type: 'text', req: isNew, ac: 'off', hint: isNew ? 'En az 10 karakter. Bu şifreyi kişiye siz iletin.' : 'Değiştirmek istemiyorsanız boş bırakın.' }) +
      '<p><button type="button" class="btn ghost sm" id="gen">Şifre oluştur</button></p>' +
      actions(isNew || self ? '' : 'Kullanıcıyı sil', 'Kaydet') + '</form>';
    var f = bindForm(function (d) {
      var un = d.username.toLowerCase();
      if (!/^[a-z0-9._-]{3,30}$/.test(un)) return toast('Kullanıcı adında yalnızca İngilizce harf, rakam, nokta ve tire kullanın.', true);
      if (d.pass) { var err = passError(d.pass); if (err) return toast(err, true); }
      var body = { create: isNew, username: un, name: d.name, role: d.role };
      task('Kaydediliyor…', (d.pass ? derive(un, d.pass).then(function (k) { body.key = k; }) : Promise.resolve()).then(function () { return api('/api/users', body); }), isNew ? 'Kullanıcı oluşturuldu. Giriş adresi: ' + location.origin + '/yonetim' : 'Kullanıcı güncellendi.').then(function () { dirty = false; go('users'); }, function () {});
    }, isNew || self ? null : function () { task('Siliniyor…', api('/api/users/delete', { username: u.username }), 'Kullanıcı silindi.').then(function () { dirty = false; go('users'); }, function () {}); });
    $('#gen').onclick = function () {
      var abc = 'abcdefghjkmnpqrstuvwxyzABCDEFGHJKLMNPQRSTUVWXYZ23456789', b = crypto.getRandomValues(new Uint8Array(14));
      f.elements.pass.value = Array.prototype.map.call(b, function (x) { return abc[x % abc.length]; }).join(''); dirty = true;
    };
    if (isNew) f.elements.name.addEventListener('input', function () { if (!f.elements.username.dataset.touched) f.elements.username.value = slug(this.value).replace(/-/g, '.').slice(0, 30); });
    f.elements.username.addEventListener('input', function () { this.dataset.touched = 1; });
  }

  function showLogin(msg) {
    clearTimeout(watchTimer);
    S = null; photos = {};
    document.body.classList.add('out');
    app.innerHTML = '<div class="login"><div class="brand"><img src="/img/logo-96.webp" width="48" height="48" alt=""><div><b>MEC</b><small>Yönetim Paneli</small></div></div><div id="lbox">Yükleniyor…</div></div>';
    api('/api/status').then(function (st) {
      var box = $('#lbox'); if (!box) return;
      box.innerHTML = '<form>' + (st.setup
        ? '<h1>İlk kurulum</h1><p class="sub">Yönetici hesabınızı oluşturun.</p>' + field('code', 'Kurulum kodu', '', { req: true, ac: 'off' }) + field('name', 'Ad soyad', '', { req: true, ac: 'name' }) +
          field('username', 'Kullanıcı adı', '', { req: true, ac: 'username', hint: 'İngilizce küçük harf ve rakam.' }) + field('pass', 'Şifre', '', { type: 'password', req: true, ac: 'new-password', hint: 'En az 10 karakter.' }) + field('pass2', 'Şifre (tekrar)', '', { type: 'password', req: true, ac: 'new-password' })
        : '<h1>Giriş yapın</h1>' + field('username', 'Kullanıcı adı', '', { req: true, ac: 'username' }) + field('pass', 'Şifre', '', { type: 'password', req: true, ac: 'current-password' })) +
        '<div class="checks"><label><input type="checkbox" name="remember">Bu cihazda oturumum açık kalsın</label></div>' +
        '<p class="lerr" role="alert">' + esc(msg || '') + '</p><button class="btn wide" type="submit">' + (st.setup ? 'Hesabı oluştur' : 'Giriş yap') + '</button></form>';
      var f = $('form', box), err = $('.lerr', box), btn = $('button', f);
      var km = location.hash.match(/^#kurulum=([\w-]+)$/);
      if (st.setup && km) { f.elements.code.value = km[1]; f.elements.code.parentNode.hidden = true; history.replaceState(null, '', location.pathname); f.elements.name.focus(); }
      else f.elements[0].focus();
      f.onsubmit = function (e) {
        e.preventDefault();
        var el = f.elements, u = el.username.value.trim().toLowerCase(), rem = el.remember.checked;
        if (st.setup) { var pe = passError(el.pass.value, el.pass2.value); if (pe) { err.textContent = pe; return; } }
        err.textContent = ''; btn.disabled = true; var label = btn.textContent; btn.textContent = 'Bekleyin…';
        derive(u, el.pass.value).then(function (key) {
          return st.setup ? api('/api/setup', { code: el.code.value.trim(), name: el.name.value, username: u, key: key, remember: rem }) : api('/api/login', { username: u, key: key, remember: rem });
        }).then(function (r) { setSession(r.token, rem); return enter(); }).catch(function (x) { err.textContent = x.message; btn.disabled = false; btn.textContent = label; if (st.setup && /kod/i.test(x.message)) el.code.parentNode.hidden = false; });
      };
    }, function (e) { var box = $('#lbox'); if (box) box.innerHTML = '<p class="lerr">' + esc(e.message) + '</p>'; });
  }
  function enter() {
    return load().then(function () {
      document.body.classList.remove('out');
      $('#pending').textContent = '';
      go(isAdmin() ? 'home' : 'articles');
    });
  }

  function editArticle(a) {
    var isNew = !a; a = a || { date: today(), text: '' };
    var editable = !a._base, prev = isNew ? null : ownRec(a.slug);
    var dkey = 'mec_taslak_' + (ONLINE ? S.user.username : 'yerel'), draft = null;
    if (isNew) { try { draft = JSON.parse(localStorage.getItem(dkey) || 'null'); } catch (e) {} }
    app.innerHTML = head(isNew ? 'Yeni makale' : 'Makaleyi düzenle', '') + (draft ? '<p class="note" id="draft">Kaydedilmemiş bir taslağınız var. <button type="button" class="btn sm" id="dload">Geri yükle</button> <button type="button" class="btn ghost sm" id="ddrop">Sil</button></p>' : '') + '<form class="card">' +
      field('title', 'Başlık', a.title, { req: true }) +
      '<div class="grid">' + field('category', 'Kategori', a.category || S.categories[0].slug, { opts: S.categories.map(function (c) { return [c.slug, c.name]; }), dis: !isNew }) + field('date', 'Yayın tarihi', a.date, { type: 'date', req: true }) + '</div>' +
      field('description', 'Kısa açıklama', a.description, { area: true, rows: 2, req: true, hint: 'Google sonuçlarında görünür. 70–160 karakter önerilir.' }) +
      field('keywords', 'Anahtar kelimeler', (a.keywords || []).join(', '), { hint: 'Virgülle ayırın.' }) +
      (editable
        ? '<div class="f"><label for="ta">Makale metni</label><div class="toolbar"><button type="button" class="btn ghost sm" data-ins="## ">Başlık</button><button type="button" class="btn ghost sm" data-ins="### ">Alt başlık</button><button type="button" class="btn ghost sm" data-ins="- ">Madde</button><button type="button" class="btn ghost sm" data-ins="> ">Alıntı</button><button type="button" class="btn ghost sm" data-wrap="**">Kalın</button><span class="sp"></span><button type="button" class="btn ghost sm" id="pv">Önizleme</button></div><textarea id="ta" class="big" name="text" required>' + esc(a.text) + '</textarea><div class="pv" id="pvbox" hidden></div><small>Paragraflar arasında bir boş satır bırakın.</small></div>'
        : '<p class="note">Bu makale sitenin hazır içeriğidir. Başlık, açıklama ve sorularını buradan düzenleyebilirsiniz.</p>') +
      field('faq', 'Sık sorulan sorular', (a.faq || []).map(function (f) { return f.q + ' | ' + f.a; }).join('\n'), { area: true, hint: 'Her satıra bir soru: Soru? | Cevap' }) +
      field('sources', 'Kaynaklar', (a.sources || []).join('\n'), { area: true, rows: 3, hint: 'Her satıra bir kaynak.' }) +
      actions(isNew ? '' : a._base ? (a._edit ? 'Değişiklikleri geri al' : '') : 'Makaleyi sil', isNew && ONLINE ? 'Yayınla' : '') + '</form>';
    var f = bindForm(function (d) {
      var s = a.slug || slug(d.title.slice(0, 100));
      if (isNew && !s) return toast('Başlıkta harf veya rakam kullanın.', true);
      if (isNew && allArticles().some(function (x) { return x.slug === s; })) return toast('Bu başlıkla bir makale zaten var.', true);
      var badFaq = lines(d.faq).filter(function (l) { return l.indexOf('|') < 0; });
      if (badFaq.length) return toast('Soru ile cevabı | işaretiyle ayırın: ' + badFaq[0], true);
      var rec = { slug: s, category: d.category, title: d.title, description: d.description, summary: a.summary && a.summary !== a.description ? a.summary : d.description, keywords: d.keywords.split(',').map(function (x) { return x.trim(); }).filter(Boolean), date: d.date,
        faq: lines(d.faq).map(function (l) { var i = l.indexOf('|'); return i < 0 ? null : { q: l.slice(0, i).trim(), a: l.slice(i + 1).trim() }; }).filter(Boolean), sources: lines(d.sources) };
      if (!isNew && today() > d.date) rec.updated = today();
      if (editable) rec.text = d.text;
      saveArt('/api/article', { article: rec, prev: prev }).then(function (ok) { if (ok && isNew) { try { localStorage.removeItem(dkey); } catch (e) {} } });
    }, isNew ? null : function () { saveArt('/api/article/delete', { slug: a.slug, prev: prev }); });
    var ta = f.elements.text;
    function keep() {
      if (!isNew || $('#draft')) return;
      var o = {}; ['title', 'category', 'description', 'keywords', 'text', 'faq', 'sources'].forEach(function (k) { o[k] = f.elements[k].value; });
      try { if (o.title || o.text) localStorage.setItem(dkey, JSON.stringify(o)); } catch (e) {}
    }
    f.addEventListener('input', keep);
    if (draft) {
      $('#dload').onclick = function () { Object.keys(draft).forEach(function (k) { if (f.elements[k]) f.elements[k].value = draft[k]; }); $('#draft').remove(); dirty = true; };
      $('#ddrop').onclick = function () { try { localStorage.removeItem(dkey); } catch (e) {} $('#draft').remove(); keep(); };
    }
    function changed() { dirty = true; keep(); }
    $$('[data-ins]', f).forEach(function (b) { b.onclick = function () { var p = ta.selectionStart, pre = p && ta.value[p - 1] !== '\n' ? '\n' : ''; ta.setRangeText(pre + b.getAttribute('data-ins'), p, p, 'end'); ta.focus(); changed(); }; });
    $$('[data-wrap]', f).forEach(function (b) { b.onclick = function () { var w = b.getAttribute('data-wrap'), s0 = ta.selectionStart, s1 = ta.selectionEnd; ta.setRangeText(w + (ta.value.slice(s0, s1) || 'metin') + w, s0, s1, 'end'); ta.focus(); changed(); }; });
    if (ta) $('#pv').onclick = function () {
      var box = $('#pvbox'), btn = this, on = box.hidden;
      if (on) {
        if (!ta.value.trim()) return toast('Önce makale metnini yazın.', true);
        import(ONLINE ? '/yonetim/text.js' : '/text.js').then(function (m) { box.innerHTML = '<h1>' + esc(f.elements.title.value) + '</h1><p class="sub">' + esc(f.elements.description.value) + '</p>' + m.textToHtml(ta.value); });
      }
      box.hidden = !on; ta.hidden = on; btn.textContent = on ? 'Düzenlemeye dön' : 'Önizleme';
      $$('[data-ins],[data-wrap]', f).forEach(function (b) { b.disabled = on; });
    };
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
    function show() { $('#ph').innerHTML = photo ? '<img src="' + esc(photoSrc(photo)) + '" alt="">' : '<span class="av">?</span>'; $('#rmph').hidden = !photo; }
    show();
    $('#rmph').onclick = function () { photo = ''; dirty = true; show(); };
    $('#file').onchange = function () {
      var file = this.files[0]; if (!file) return;
      var img = new Image();
      img.onload = function () {
        var c = document.createElement('canvas'), n = 320, m = Math.min(img.width, img.height);
        c.width = c.height = n;
        c.getContext('2d').drawImage(img, (img.width - m) / 2, (img.height - m) / 4, m, m, 0, 0, n, n);
        var data = c.toDataURL('image/webp', 0.85), ext = 'webp';
        if (data.indexOf('data:image/webp') !== 0) { data = c.toDataURL('image/jpeg', 0.88); ext = 'jpg'; }
        photo = '/img/hocalar/' + (slug(f.elements.name.value).slice(0, 60) || 'hoca') + '-' + Date.now().toString(36) + '.' + ext;
        photos[photo] = data; dirty = true; show();
        URL.revokeObjectURL(img.src);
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
    dirty = false; view = v; photos = {};
    $('#nav').innerHTML = navItems().map(function (n) { return '<button data-nav="' + n[0] + '"' + (n[0] === v ? ' class="on"' : '') + '>' + n[1] + '</button>'; }).join('');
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
  window.addEventListener('beforeunload', function (e) { if (dirty) { e.preventDefault(); e.returnValue = ''; } });
  if (ONLINE) {
    $('#logout').onclick = function () {
      if (dirty && !confirm('Kaydedilmemiş değişiklikler var. Çıkılsın mı?')) return;
      api('/api/logout', {}).catch(function () {}).then(function () { setSession(''); dirty = false; showLogin(); });
    };
    if (getSession()) enter().catch(function (e) { if (getSession()) app.textContent = e.message; });
    else showLogin();
    return;
  }
  $('#publish').onclick = function () {
    if (dirty) return toast('Önce açık olan formu kaydedin.', true);
    if (!confirm('Değişiklikler canlı siteye yayınlansın mı?')) return;
    task('Yayınlanıyor…', api('/api/publish', {}), 'Yayınlandı. Değişiklikler 1–2 dakika içinde sitede görünür.').catch(function () {});
  };
  load().then(function () { go('home'); }, function (e) { app.textContent = e.message; });
})();
