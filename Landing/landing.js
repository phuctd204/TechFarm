/* Cost tool: totals the prices printed on the Giá page */
(function () {
  const form = document.getElementById('calc');
  if (!form) return;
  const year = document.getElementById('sum-year');
  const once = document.getElementById('sum-once');
  const fmt = (n) => n.toLocaleString('vi-VN') + '$';
  const update = () => {
    let y = 0, o = 0;
    form.querySelectorAll('input[type="checkbox"]:checked').forEach((c) => { y += Number(c.dataset.price); });
    form.querySelectorAll('input[type="number"]').forEach((n) => {
      const q = Math.min(99, Math.max(0, parseInt(n.value, 10) || 0));
      o += q * Number(n.dataset.price);
    });
    year.textContent = fmt(y);
    once.textContent = fmt(o);
  };
  form.addEventListener('input', update);
  form.addEventListener('change', update);
  form.addEventListener('submit', (e) => e.preventDefault());
  update();
})();

/* One reveal for the layers; content is visible if this never runs */
(function () {
  const items = document.querySelectorAll('.layer');
  if (!('IntersectionObserver' in window) || window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
    items.forEach((i) => i.classList.add('is-in'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } });
  }, { threshold: 0.15 });
  items.forEach((i) => io.observe(i));
})();
