// Mobil menü + alt menü
(function () {
  var btn = document.querySelector('.menu-btn');
  var nav = document.getElementById('ana-menu');
  if (btn && nav) {
    btn.addEventListener('click', function () {
      var open = nav.classList.toggle('open');
      btn.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  }
  document.querySelectorAll('.sub-btn').forEach(function (b) {
    b.addEventListener('click', function (e) {
      e.stopPropagation();
      var li = b.parentNode;
      var open = li.classList.toggle('open');
      b.setAttribute('aria-expanded', open ? 'true' : 'false');
    });
  });
  document.addEventListener('click', function () {
    document.querySelectorAll('.has-sub.open').forEach(function (li) {
      li.classList.remove('open');
      li.querySelector('.sub-btn').setAttribute('aria-expanded', 'false');
    });
  });
  document.addEventListener('keydown', function (e) {
    if (e.key !== 'Escape') return;
    document.querySelectorAll('.has-sub.open').forEach(function (li) {
      li.classList.remove('open');
      li.querySelector('.sub-btn').setAttribute('aria-expanded', 'false');
    });
    if (nav && nav.classList.contains('open')) {
      nav.classList.remove('open');
      btn.setAttribute('aria-expanded', 'false');
      btn.focus();
    }
  });
})();

// Okuma ilerleme çubuğu (makale sayfaları) + yukarı çık düğmesi
(function () {
  var article = document.querySelector('.article');
  var bar = null;
  if (article) {
    bar = document.createElement('div');
    bar.className = 'progress';
    bar.setAttribute('aria-hidden', 'true');
    document.body.appendChild(bar);
  }
  var top = document.createElement('button');
  top.type = 'button';
  top.className = 'to-top';
  top.setAttribute('aria-label', 'Sayfanın başına dön');
  top.innerHTML = '&uarr;';
  top.hidden = true;
  document.body.appendChild(top);
  top.addEventListener('click', function () { window.scrollTo({ top: 0, behavior: 'smooth' }); });

  var ticking = false;
  function update() {
    var y = window.pageYOffset || document.documentElement.scrollTop;
    top.hidden = y < 600;
    if (bar && article) {
      var start = article.offsetTop;
      var h = article.offsetHeight - window.innerHeight * 0.6;
      var p = Math.max(0, Math.min(1, (y - start) / Math.max(h, 1)));
      bar.style.transform = 'scaleX(' + p + ')';
    }
    ticking = false;
  }
  window.addEventListener('scroll', function () {
    if (!ticking) { ticking = true; requestAnimationFrame(update); }
  }, { passive: true });
  update();
})();

// Görünüm ayarları: koyu tema ve yazı boyutu
(function () {
  var d = document.documentElement;
  var themeBtn = document.getElementById('theme-btn');
  var inc = document.getElementById('fs-inc');
  var dec = document.getElementById('fs-dec');
  function store(k, v) { try { localStorage.setItem(k, v); } catch (e) {} }
  function sync() { if (themeBtn) themeBtn.setAttribute('aria-pressed', d.getAttribute('data-theme') === 'dark' ? 'true' : 'false'); }
  sync();
  if (themeBtn) themeBtn.addEventListener('click', function () {
    var dark = d.getAttribute('data-theme') === 'dark';
    if (dark) d.removeAttribute('data-theme'); else d.setAttribute('data-theme', 'dark');
    store('mec_theme', dark ? 'light' : 'dark');
    sync();
  });
  function fs(delta) {
    var cur = parseInt(d.getAttribute('data-fs') || '0', 10);
    var n = Math.max(-1, Math.min(3, cur + delta));
    if (n === 0) d.removeAttribute('data-fs'); else d.setAttribute('data-fs', String(n));
    store('mec_fs', n === 0 ? '' : String(n));
  }
  if (inc) inc.addEventListener('click', function () { fs(1); });
  if (dec) dec.addEventListener('click', function () { fs(-1); });
})();

// PWA: service worker + "Uygulamayı Yükle"
(function () {
  if ('serviceWorker' in navigator && (location.protocol === 'https:' || location.hostname === 'localhost')) {
    window.addEventListener('load', function () { navigator.serviceWorker.register('/sw.js').catch(function () {}); });
  }
  var btn = document.getElementById('install-btn');
  var deferred = null;
  window.addEventListener('beforeinstallprompt', function (e) {
    e.preventDefault(); deferred = e;
    if (btn) btn.hidden = false;
  });
  if (btn) btn.addEventListener('click', function () {
    if (!deferred) return;
    deferred.prompt();
    deferred.userChoice.then(function () { deferred = null; btn.hidden = true; });
  });
  window.addEventListener('appinstalled', function () { if (btn) btn.hidden = true; });
})();

// Formlar (bülten / soru sor): uç nokta varsa gönderir, yoksa e-posta uygulamasını açar
(function () {
  document.querySelectorAll('form[data-form]').forEach(function (form) {
    var msg = form.querySelector('.form-msg');
    function say(t, ok) { if (msg) { msg.textContent = t; msg.className = 'form-msg small ' + (ok ? 'ok' : 'err'); } }
    form.addEventListener('submit', function (e) {
      e.preventDefault();
      var fd = new FormData(form);
      if (fd.get('_gotcha')) return;
      var endpoint = form.getAttribute('data-endpoint');
      var kind = form.getAttribute('data-form');
      var provider = form.getAttribute('data-provider');
      if (provider && endpoint) {
        fd.delete('_gotcha');
        say('Gönderiliyor…', true);
        var done = function () { form.reset(); say('Teşekkürler! Aboneliğinizi tamamlamak için e-postanıza gelen onay bağlantısına tıklayın.', true); };
        if (provider === 'buttondown') {
          // Buttondown onay sayfasını yeni sekmede açar
          form.target = '_blank';
          form.querySelector('[name="_gotcha"]').disabled = true;
          form.submit();
          form.querySelector('[name="_gotcha"]').disabled = false;
          done();
          return;
        }
        fetch(endpoint, { method: 'POST', body: new URLSearchParams(fd), mode: 'no-cors' })
          .then(done)
          .catch(function () { say('Gönderilemedi. Lütfen daha sonra tekrar deneyin.', false); });
        return;
      }
      if (endpoint) {
        say('Gönderiliyor…', true);
        fetch(endpoint, { method: 'POST', body: fd, headers: { Accept: 'application/json' } })
          .then(function (r) { return r.json().catch(function () { return {}; }).then(function (j) { if (!r.ok || j.success === false) throw new Error('http'); }); })
          .then(function () {
            form.reset();
            say(kind === 'newsletter' ? 'Teşekkürler! Aboneliğiniz alındı.' : 'Teşekkürler! Sorunuz bize ulaştı.', true);
          })
          .catch(function () { say('Gönderilemedi. Lütfen daha sonra tekrar deneyin.', false); });
        return;
      }
      var to = form.getAttribute('data-mailto');
      var lines = [];
      fd.forEach(function (v, k) { if (k !== '_gotcha' && v) lines.push(k + ': ' + v); });
      var url = 'mailto:' + to + '?subject=' + encodeURIComponent(form.getAttribute('data-subject') || 'Form') + '&body=' + encodeURIComponent(lines.join('\n'));
      say('E-posta uygulamanız açılıyor; gönder düğmesine basarak tamamlayabilirsiniz.', true);
      window.location.href = url;
    });
  });
})();

// Ziyaretçi istatistikleri (yalnızca yönetim panelinde tanımlandıysa)
(function () {
  var s = window.MEC_STATS;
  if (!s || !s.id || /^(localhost|127\.)/.test(location.hostname)) return;
  function load(src, attrs) {
    var el = document.createElement('script');
    el.src = src; el.async = true;
    for (var k in attrs || {}) el.setAttribute(k, attrs[k]);
    document.head.appendChild(el);
  }
  if (s.p === 'goatcounter') return load('https://gc.zgo.at/count.js', { 'data-goatcounter': 'https://' + s.id + '.goatcounter.com/count' });
  if (s.p === 'cloudflare') return load('https://static.cloudflareinsights.com/beacon.min.js', { 'data-cf-beacon': JSON.stringify({ token: s.id }) });
  if (s.p === 'umami') return load('https://cloud.umami.is/script.js', { 'data-website-id': s.id });
  if (s.p !== 'ga4') return;
  function start() {
    window.dataLayer = window.dataLayer || [];
    window.gtag = function () { window.dataLayer.push(arguments); };
    window.gtag('js', new Date());
    window.gtag('config', s.id, { anonymize_ip: true });
    load('https://www.googletagmanager.com/gtag/js?id=' + encodeURIComponent(s.id));
  }
  var c = null;
  try { c = localStorage.getItem('mec_consent'); } catch (e) {}
  if (c === 'yes') return start();
  if (c === 'no') return;
  var box = document.createElement('div');
  box.className = 'consent';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-label', 'Çerez tercihi');
  box.innerHTML = '<p>Sitemizi geliştirmek için ziyaret istatistikleri tutmak istiyoruz. <a href="/gizlilik-politikasi/">Ayrıntılar</a></p><div><button type="button" class="btn" data-c="yes">Kabul Et</button><button type="button" class="btn btn-ghost-dark" data-c="no">Reddet</button></div>';
  box.addEventListener('click', function (e) {
    var v = e.target.getAttribute && e.target.getAttribute('data-c');
    if (!v) return;
    try { localStorage.setItem('mec_consent', v); } catch (err) {}
    box.remove();
    if (v === 'yes') start();
  });
  document.body.appendChild(box);
})();