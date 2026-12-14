/* Lessons: progress, reveals, before/after sliders, keyboard. */
(function () {
  document.documentElement.classList.add('js');
  var slides = [].slice.call(document.querySelectorAll('.s')), bar = document.querySelector('.bar i'), num = document.getElementById('num');
  var io = new IntersectionObserver(function (es) {
    es.forEach(function (e) {
      if (!e.isIntersecting) return;
      if (!e.target.classList.contains('on')) e.target.querySelectorAll('.ba').forEach(sweep);
      e.target.classList.add('on');
      var i = slides.indexOf(e.target);
      if (bar) bar.style.transform = 'scaleX(' + ((i + 1) / slides.length) + ')';
      if (num) num.textContent = (i + 1) + ' / ' + slides.length;
    });
  }, { threshold: 0.55 });
  slides.forEach(function (s) { io.observe(s); });
  var reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
  function sweep(ba) {
    if (reduce) return;
    var r = ba.querySelector('input'), keys = [[0, 100], [900, 100], [2300, 4], [3100, 4], [3900, 50]], t0 = null;
    function ease(p) { return p < .5 ? 4 * p * p * p : 1 - Math.pow(-2 * p + 2, 3) / 2; }
    function f(t) { if (t0 === null) t0 = t; var e = t - t0, v = 50;
      for (var i = 1; i < keys.length; i++) if (e <= keys[i][0]) { var a = keys[i - 1], b = keys[i], p = (e - a[0]) / (b[0] - a[0]); v = a[1] + (b[1] - a[1]) * ease(p); break; }
      if (ba.dataset.touched) return; r.value = v; ba.style.setProperty('--x', v + '%'); if (e < keys[keys.length - 1][0]) requestAnimationFrame(f); }
    requestAnimationFrame(f);
  }
  document.querySelectorAll('.ba').forEach(function (ba) {
    ba.querySelector('input').addEventListener('pointerdown', function () { ba.dataset.touched = 1; });
    ba.querySelector('input').addEventListener('keydown', function () { ba.dataset.touched = 1; });
    var r = ba.querySelector('input');
    function set() { ba.style.setProperty('--x', r.value + '%'); }
    r.addEventListener('input', set); set();
  });
  document.addEventListener('keydown', function (e) {
    if (e.target.tagName === 'INPUT') return;
    var i = slides.findIndex(function (s) { return s.getBoundingClientRect().top > -innerHeight / 2; });
    if (e.key === 'ArrowDown' || e.key === 'PageDown' || e.key === 'ArrowRight') { e.preventDefault(); (slides[i + 1] || slides[i]).scrollIntoView(); }
    if (e.key === 'ArrowUp' || e.key === 'PageUp' || e.key === 'ArrowLeft') { e.preventDefault(); (slides[i - 1] || slides[0]).scrollIntoView(); }
  });
})();
