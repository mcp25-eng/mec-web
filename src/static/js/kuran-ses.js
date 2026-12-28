// Sesli Kur'an: ayet ayet oynatma
(function () {
  var box = document.getElementById('qplayer');
  if (!box) return;
  var offset = +box.getAttribute('data-offset'), count = +box.getAttribute('data-count');
  var hasB = box.getAttribute('data-besmele') === '1';
  var sel = document.getElementById('qp-reciter');
  var playBtn = box.querySelector('[data-qp="play"]');
  var status = box.querySelector('[data-qp-status]');
  var audio = new Audio(), pre = new Audio();
  audio.preload = 'auto'; pre.preload = 'auto';
  var cur = null; // 0 = besmele, 1..n = ayet
  var playing = false, active = null;
  var header = document.querySelector('.site-header');
  function place() { if (header) box.style.top = header.offsetHeight + 8 + 'px'; }
  place(); window.addEventListener('resize', place);

  try { var saved = localStorage.getItem('mec_reciter'); if (saved) { sel.value = saved; if (!sel.value) sel.selectedIndex = 0; } } catch (e) {}
  function src(n) { return 'https://cdn.islamic.network/quran/audio/' + sel.value + '/' + (n === 0 ? 1 : offset + n) + '.mp3'; }

  function ui() {
    playBtn.firstChild.textContent = playing ? '❚❚' : '▶';
    playBtn.setAttribute('aria-label', playing ? 'Duraklat' : 'Dinle');
    box.classList.toggle('on', playing);
  }
  function mark(n) {
    if (active) active.classList.remove('playing');
    active = n === 0 ? document.querySelector('.besmele') : document.getElementById('ayet-' + n);
    if (!active) return;
    active.classList.add('playing');
    var r = active.getBoundingClientRect(), top = box.getBoundingClientRect().bottom + 10;
    if (r.top < top || r.bottom > innerHeight) window.scrollTo({ top: window.pageYOffset + r.top - top - 10, behavior: 'smooth' });
  }
  function go(n) {
    cur = n;
    audio.src = src(n);
    status.textContent = n === 0 ? 'Besmele' : n + '. ayet / ' + count;
    mark(n);
    playing = true; ui();
    var p = audio.play();
    if (p && p.catch) p.catch(function (e) { if (e && e.name === 'NotAllowedError') { playing = false; ui(); } });
    if (n < count) pre.src = src(n + 1);
  }
  function toggle() {
    if (cur === null) return go(hasB ? 0 : 1);
    if (playing) { audio.pause(); playing = false; }
    else { playing = true; audio.play().catch(function () {}); }
    ui();
  }
  audio.addEventListener('ended', function () {
    if (cur < count) return go(cur + 1);
    playing = false; cur = null; ui();
    if (active) active.classList.remove('playing');
    var next = box.getAttribute('data-next');
    status.innerHTML = 'Sure tamamlandı.' + (next ? ' <a href="' + next + '">Sonraki sureye geç →</a>' : '');
  });
  audio.addEventListener('error', function () {
    if (cur === null) return;
    playing = false; cur = null; ui();
    status.textContent = 'Ses kaydı yüklenemedi. Bağlantınızı kontrol edip tekrar deneyin.';
  });
  box.addEventListener('click', function (e) {
    var b = e.target.closest('[data-qp]');
    if (!b) return;
    var a = b.getAttribute('data-qp');
    if (a === 'play') toggle();
    if (a === 'next') go(cur === null ? 1 : Math.min(count, cur + 1));
    if (a === 'prev') go(cur === null ? 1 : Math.max(1, cur - 1));
  });
  document.querySelector('.kv-list').addEventListener('click', function (e) {
    var b = e.target.closest('[data-play]');
    if (!b) return;
    var n = +b.getAttribute('data-play');
    if (n === cur) toggle(); else go(n);
  });
  sel.addEventListener('change', function () {
    try { localStorage.setItem('mec_reciter', sel.value); } catch (e) {}
    if (cur !== null && playing) go(cur); else if (cur !== null) audio.src = src(cur);
  });
  if ('mediaSession' in navigator) {
    try {
      navigator.mediaSession.setActionHandler('play', toggle);
      navigator.mediaSession.setActionHandler('pause', toggle);
      navigator.mediaSession.setActionHandler('nexttrack', function () { go(Math.min(count, (cur || 0) + 1)); });
      navigator.mediaSession.setActionHandler('previoustrack', function () { go(Math.max(1, (cur || 2) - 1)); });
    } catch (e) {}
  }
})();
