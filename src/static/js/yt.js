// YouTube videosu: tıklanınca yüklenir (sayfa hızını korur, gizlilik dostu domain)
(function () {
  document.addEventListener('click', function (e) {
    var a = e.target.closest ? e.target.closest('.vthumb') : null;
    if (!a) return;
    e.preventDefault();
    var iframe = document.createElement('iframe');
    iframe.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(a.getAttribute('data-id')) + '?autoplay=1&rel=0';
    iframe.title = a.getAttribute('data-title') || 'Video';
    iframe.allow = 'accelerometer; autoplay; encrypted-media; gyroscope; picture-in-picture; fullscreen';
    iframe.allowFullscreen = true;
    iframe.className = 'vframe';
    a.replaceWith(iframe);
  });
  // Konu başlıklarından videonun ilgili anına git
  var player = document.getElementById('vplayer');
  if (player) {
    var seek = function (s, auto) {
      player.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(player.getAttribute('data-id')) + '?rel=0&start=' + s + (auto ? '&autoplay=1' : '');
    };
    var t = parseInt(new URLSearchParams(location.search).get('t'), 10);
    if (t > 0) seek(t, false);
    document.querySelectorAll('[data-seek]').forEach(function (a) {
      a.addEventListener('click', function (e) {
        e.preventDefault();
        seek(parseInt(a.getAttribute('data-seek'), 10) || 0, true);
        player.scrollIntoView({ behavior: 'smooth', block: 'center' });
      });
    });
  }
  // maxresdefault yoksa hqdefault'a düş
  document.querySelectorAll('.vthumb img').forEach(function (img) {
    img.addEventListener('error', function () {
      if (img.src.indexOf('maxresdefault') > -1) img.src = img.src.replace('maxresdefault', 'hqdefault');
    });
    img.addEventListener('load', function () {
      if (img.naturalWidth === 120) img.src = img.src.replace('maxresdefault', 'hqdefault');
    });
  });
})();
