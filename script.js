// 51Game — FAQ + mobile nav + Rating widget
document.addEventListener('click', function (e) {
  var q = e.target.closest('.faq-q');
  if (q) { q.parentElement.classList.toggle('open'); }
  if (e.target.closest('.menu-toggle')) {
    document.querySelector('.main-nav').classList.toggle('open');
  }
});

// Rating widget — persists user vote in localStorage and animates the average
(function () {
  function fmt(n) { return n.toLocaleString('en-IN'); }
  document.querySelectorAll('.rating-widget').forEach(function (w) {
    var stars = w.querySelectorAll('.star');
    var avgEl = w.querySelector('.r-avg');
    var cntEl = w.querySelector('.r-count');
    var key = '51game_rating_' + location.pathname;
    var voted = localStorage.getItem(key);
    var baseAvg = 4.9, baseCount = 1332683;

    function paint(n) {
      stars.forEach(function (s, i) {
        s.classList.toggle('active', i < n);
      });
    }
    function hover(n) {
      stars.forEach(function (s, i) {
        s.classList.toggle('hover', i < n);
      });
    }
    if (voted) paint(parseInt(voted, 10));

    stars.forEach(function (s) {
      s.addEventListener('mouseenter', function () { hover(+s.dataset.v); });
      s.addEventListener('mouseleave', function () { hover(0); });
      s.addEventListener('click', function () {
        var v = +s.dataset.v;
        if (voted) return;
        localStorage.setItem(key, v);
        voted = v;
        paint(v);
        var newCount = baseCount + 1;
        var newAvg = ((baseAvg * baseCount) + v) / newCount;
        avgEl.textContent = newAvg.toFixed(1);
        cntEl.textContent = fmt(newCount);
      });
    });
  });
})();
