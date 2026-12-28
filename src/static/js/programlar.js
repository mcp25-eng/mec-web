// Program takvimi: sıradaki yayın tarihlerini ziyaretçinin gününe göre günceller (Türkiye saati)
(function () {
  var DAY = 86400000;
  var o = {};
  new Intl.DateTimeFormat('en-GB', { timeZone: 'Europe/Istanbul', year: 'numeric', month: '2-digit', day: '2-digit' }).formatToParts(new Date()).forEach(function (x) { o[x.type] = x.value; });
  var today = o.year + '-' + o.month + '-' + o.day;
  function ms(d) { return Date.parse(d + 'T00:00:00Z'); }
  function iso(t) { return new Date(t).toISOString().slice(0, 10); }
  function next(start, cycle) {
    var s = ms(start), t = ms(today), c = cycle * DAY;
    return iso(t <= s ? s : s + Math.ceil((t - s) / c) * c);
  }
  function fmt(d, o) { o.timeZone = 'UTC'; return new Date(ms(d)).toLocaleDateString('tr-TR', o); }
  function long(d) { return fmt(d, { day: 'numeric', month: 'long', weekday: 'long' }); }
  function el(tag, cls, text) { var e = document.createElement(tag); if (cls) e.className = cls; if (text != null) e.textContent = text; return e; }

  Array.prototype.forEach.call(document.querySelectorAll('[data-start]'), function (box) {
    var start = box.getAttribute('data-start');
    var d = next(start, +box.getAttribute('data-cycle') || 7);
    var t = box.querySelector('[data-when]'), l = box.querySelector('[data-when-label]');
    if (t) { t.setAttribute('datetime', d); t.textContent = long(d); }
    if (l) l.textContent = d === start ? 'İlk yayın' : 'Sıradaki yayın';
  });

  Array.prototype.forEach.call(document.querySelectorAll('.pcal[data-programs]'), function (ol) {
    var list;
    try { list = JSON.parse(ol.getAttribute('data-programs')); } catch (e) { return; }
    var cycle = +ol.getAttribute('data-cycle') || 7;
    list.forEach(function (p) { p.d = next(p.s, cycle); });
    list.sort(function (a, b) { return a.d < b.d ? -1 : a.d > b.d ? 1 : 0; });
    ol.textContent = '';
    list.forEach(function (p) {
      var li = el('li', p.d === list[0].d ? 'is-next' : ''), a = el('a'), ud = el('span', 'ud'), ut = el('span', 'ut');
      a.href = p.u;
      ud.appendChild(el('b', '', fmt(p.d, { day: 'numeric' })));
      ud.appendChild(el('span', '', fmt(p.d, { month: 'short' })));
      ut.appendChild(el('strong', '', p.n));
      var label = p.d === today ? 'Bugün' : fmt(p.d, { weekday: 'long' });
      ut.appendChild(el('span', '', label + (p.d === p.s ? ' · İlk yayın' : '')));
      ut.appendChild(el('span', '', p.h));
      a.appendChild(ud); a.appendChild(ut); li.appendChild(a); ol.appendChild(li);
    });
    var nx = document.getElementById('live-next');
    if (nx && nx.hasAttribute('data-program') && list[0]) {
      var names = list.filter(function (p) { return p.d === list[0].d; }).map(function (p) { return p.n; });
      var txt = names.length > 1 ? 'Sıradaki programlar: ' + names.slice(0, -1).join(', ') + ' ve ' + names[names.length - 1] : 'Sıradaki program: ' + names[0];
      nx.textContent = txt + ' · ' + long(list[0].d);
    }
  });

  var launch = document.querySelector('[data-launch]');
  if (launch && today > launch.getAttribute('data-launch')) launch.hidden = true;

  var form = document.getElementById('hoca-form');
  if (form) {
    var prog = document.getElementById('hs-prog'), hoca = document.getElementById('hs-hoca'), box = document.getElementById('hs-hoca-box');
    var subj = form.querySelector('input[name="subject"]'), base = form.getAttribute('data-subject');
    var fill = function () {
      var o = prog.options[prog.selectedIndex], hosts = [];
      try { hosts = JSON.parse(o.getAttribute('data-hosts') || '[]'); } catch (e) {}
      hoca.length = 1;
      hosts.forEach(function (h) { hoca.add(new Option(h, h)); });
      box.hidden = hosts.length < 2;
      var s = prog.value ? base + ': ' + prog.value : base;
      form.setAttribute('data-subject', s);
      if (subj) subj.value = s;
    };
    var want = new URLSearchParams(location.search).get('program');
    Array.prototype.forEach.call(prog.options, function (o) { if (want && o.getAttribute('data-slug') === want) o.selected = true; });
    prog.addEventListener('change', fill);
    form.addEventListener('reset', function () { setTimeout(fill, 0); });
    fill();
  }

  var wd = (new Date(ms(today)).getUTCDay() + 6) % 7;
  Array.prototype.forEach.call(document.querySelectorAll('.pdays .sched-day'), function (s) {
    s.classList.toggle('is-today', +s.getAttribute('data-day') === wd);
  });
})();
