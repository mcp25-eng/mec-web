// Ramazan rehberi ve il imsakiyeleri
(function () {
  var o = {};
  function now() {
    new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit', hour: '2-digit', minute: '2-digit', second: '2-digit', hourCycle: 'h23' }).formatToParts(new Date()).forEach(function (x) { o[x.type] = x.value; });
    return { d: o.year + '-' + o.month + '-' + o.day, s: (+o.hour % 24) * 3600 + +o.minute * 60 + +o.second };
  }
  var today = now().d;
  function pad(n) { return (n < 10 ? '0' : '') + n; }

  var hero = document.querySelector('.rhero');
  if (hero) {
    var st = hero.getAttribute('data-rstart'), en = hero.getAttribute('data-rend');
    if (today >= st && today <= en) {
      var cd = hero.querySelector('.countdown'); if (cd) cd.hidden = true;
      hero.querySelector('[data-rlabel]').textContent = 'Ramazan-ı Şerif';
      var r = hero.querySelector('[data-rnow]');
      r.hidden = false;
      r.textContent = (Math.round((Date.parse(today) - Date.parse(st)) / 864e5) + 1) + '. gün';
    }
  }

  var plan = document.querySelector('[data-rplan]');
  if (plan) {
    var key = 'mec_ramazan_' + plan.getAttribute('data-rplan'), done = {};
    try { done = JSON.parse(localStorage.getItem(key) || '{}'); } catch (e) {}
    var boxes = plan.querySelectorAll('[data-done]'), prog = document.querySelector('[data-rprog]');
    var upd = function () {
      var c = 0;
      Array.prototype.forEach.call(boxes, function (b) { if (b.checked) c++; b.closest('.rday').classList.toggle('done', b.checked); });
      prog.textContent = c + ' / ' + boxes.length + ' gün tamamlandı';
    };
    Array.prototype.forEach.call(boxes, function (b) {
      b.checked = !!done[b.getAttribute('data-done')];
      b.addEventListener('change', function () {
        done[b.getAttribute('data-done')] = b.checked;
        try { localStorage.setItem(key, JSON.stringify(done)); } catch (e) {}
        upd();
      });
    });
    var cur = plan.querySelector('[data-day="' + today + '"]');
    if (cur) { cur.classList.add('is-today'); cur.querySelector('details').open = true; }
    upd();
  }

  var ims = document.querySelector('[data-imsak]');
  if (ims) {
    var sel = document.getElementById('ims-city');
    sel.addEventListener('change', function () { location.href = sel.value; });
    ims.querySelector('[data-print]').addEventListener('click', function () { window.print(); });
    var row = ims.querySelector('tr[data-d="' + today + '"]');
    if (row) {
      row.classList.add('today-row');
      var b = row.querySelectorAll('b'), f = b[0].textContent, m = b[1].textContent;
      var box = ims.querySelector('[data-ims-today]');
      box.hidden = false;
      box.querySelector('[data-f]').textContent = f;
      box.querySelector('[data-m]').textContent = m;
      var sec = function (t) { var p = t.split(':'); return +p[0] * 3600 + +p[1] * 60; };
      var tick = function () {
        var s = now().s, target = s < sec(f) ? sec(f) : s < sec(m) ? sec(m) : null;
        box.querySelector('[data-cl]').textContent = target === null ? 'Bugünkü oruç' : target === sec(f) ? 'İmsaka kalan' : 'İftara kalan';
        var l = target === null ? 0 : target - s;
        box.querySelector('[data-c]').textContent = target === null ? 'Tamamlandı' : pad(Math.floor(l / 3600)) + ':' + pad(Math.floor(l / 60) % 60) + ':' + pad(l % 60);
      };
      tick(); setInterval(tick, 1000);
    }
  }
})();
