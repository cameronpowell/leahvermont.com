// Small helpers for the static archive: slideshow arrows/dots and the Courses menu.
document.querySelectorAll('.carousel').forEach(function (c) {
  var track = c.querySelector('.track');
  var slides = track.children;
  var dots = c.querySelector('.dots');
  var n = slides.length;
  if (n < 2) { c.querySelectorAll('.nav, .dots').forEach(function (e) { e.remove(); }); return; }
  function index() { return Math.round(track.scrollLeft / track.clientWidth); }
  function go(i) { i = (i + n) % n; track.scrollTo({ left: i * track.clientWidth }); }
  for (var i = 0; i < n; i++) {
    var b = document.createElement('button');
    b.setAttribute('aria-label', 'Slide ' + (i + 1));
    b.addEventListener('click', (function (k) { return function () { go(k); }; })(i));
    dots.appendChild(b);
  }
  function mark() { var k = index(); [].forEach.call(dots.children, function (d, j) { d.setAttribute('aria-current', j === k ? 'true' : 'false'); }); }
  track.addEventListener('scroll', function () { window.requestAnimationFrame(mark); });
  mark();
  c.querySelector('.prev').addEventListener('click', function () { go(index() - 1); });
  c.querySelector('.next').addEventListener('click', function () { go(index() + 1); });
  var ms = parseInt(c.getAttribute('data-autoplay'), 10);
  if (ms > 0 && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    var paused = false;
    c.addEventListener('mouseenter', function () { paused = true; });
    c.addEventListener('mouseleave', function () { paused = false; });
    setInterval(function () { if (!paused && !document.hidden) go(index() + 1); }, ms);
  }
});
document.querySelectorAll('.sub-toggle').forEach(function (t) {
  t.addEventListener('click', function () {
    var li = t.parentNode; var open = li.classList.toggle('open');
    t.setAttribute('aria-expanded', open ? 'true' : 'false');
  });
});
document.addEventListener('click', function (e) {
  document.querySelectorAll('.has-sub.open').forEach(function (li) {
    if (!li.contains(e.target)) { li.classList.remove('open'); li.querySelector('.sub-toggle').setAttribute('aria-expanded', 'false'); }
  });
});
