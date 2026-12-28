// Geri sayım kutuları
(function () {
  var boxes = document.querySelectorAll('[data-countdown]');
  if (!boxes.length) return;
  function pad(n) { return (n < 10 ? '0' : '') + n; }
  function tick() {
    Array.prototype.forEach.call(boxes, function (box) {
      var left = Math.max(0, Math.floor((Date.parse(box.getAttribute('data-countdown')) - Date.now()) / 1000));
      var v = { d: Math.floor(left / 86400), h: pad(Math.floor(left / 3600) % 24), m: pad(Math.floor(left / 60) % 60), s: pad(left % 60) };
      for (var k in v) box.querySelector('[data-cd="' + k + '"]').textContent = v[k];
      if (left === 0) {
        var wrap = box.parentNode, done = wrap.querySelector('.launch-done');
        if (done) { box.hidden = true; done.hidden = false; var l = wrap.querySelector('.launch-k'); if (l) l.hidden = true; }
      }
    });
  }
  tick();
  setInterval(tick, 1000);
})();
