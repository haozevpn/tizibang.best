// 滚动渐入动画
(function () {
  var els = document.querySelectorAll('.fade-up');
  if (!('IntersectionObserver' in window)) {
    els.forEach(function (e) { e.classList.add('visible') });
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12 });
  els.forEach(function (e) { io.observe(e) });
})();

// 评分条动画
(function () {
  var bars = document.querySelectorAll('.rating-fill[data-w]');
  function fill(el) {
    setTimeout(function () { el.style.width = el.getAttribute('data-w') + '%' }, 120);
  }
  if (!('IntersectionObserver' in window)) {
    bars.forEach(fill);
    return;
  }
  var io = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
      if (entry.isIntersecting) { fill(entry.target); io.unobserve(entry.target) }
    });
  }, { threshold: 0.4 });
  bars.forEach(function (b) { io.observe(b) });
})();

// FAQ 手风琴
document.addEventListener('click', function (e) {
  var q = e.target.closest('.faq-q');
  if (!q) return;
  var a = q.nextElementSibling;
  var isOpen = q.classList.contains('open');
  // 同组折叠（可保留多开：删掉这两行）
  q.parentElement.querySelectorAll('.faq-q.open').forEach(function (x) {
    x.classList.remove('open');
    x.nextElementSibling.classList.remove('open');
  });
  if (!isOpen) { q.classList.add('open'); a.classList.add('open') }
});
