/* Cost tool: totals the prices printed on the Giá page */
(function () {
  const form = document.getElementById('calc');
  if (!form) return;
  const year = document.getElementById('sum-year');
  const once = document.getElementById('sum-once');
  const fmt = (n) => n.toLocaleString('vi-VN') + 'đ';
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

/* Field console: twelve sample plots, a day slider and one action. All numbers are sample data. */
(function () {
  const root = document.getElementById('console');
  if (!root) return;
  const map = root.querySelector('.console__map');
  const base = [72, 68, 75, 64, 70, 78, 66, 73, 69, 62, 76, 71];   // moisture right after watering (%)
  const decay = [5, 7, 4, 8, 6, 3, 9, 5, 7, 8, 4, 6];               // % lost per day
  const names = 'ABC'.split('').flatMap((r) => [1, 2, 3, 4].map((n) => r + n));
  const THRESHOLD = 40;
  const watered = base.map(() => 0);   // day number at which each plot was last watered
  const slider = document.getElementById('day');
  const dayOut = document.getElementById('day-out');
  let selected = 3;

  const moisture = (i) => Math.max(8, Math.round(base[i] - decay[i] * Math.max(0, Number(slider.value) - watered[i])));

  const plots = names.map((n, i) => {
    const b = document.createElement('button');
    b.type = 'button'; b.className = 'plot'; b.dataset.i = i;
    b.innerHTML = '<span class="plot__name">Thửa ' + n + '</span><span class="plot__val num"></span><span class="plot__flag"></span>';
    b.addEventListener('click', () => { selected = i; paint(); });
    map.append(b);
    return b;
  });

  function paint() {
    plots.forEach((b, i) => {
      const m = moisture(i), dry = m < THRESHOLD;
      b.style.setProperty('--m', ((m - 8) / 72).toFixed(2));
      b.classList.toggle('is-dry', dry);
      b.setAttribute('aria-pressed', String(i === selected));
      b.setAttribute('aria-label', 'Thửa ' + names[i] + ' ' + m + '%, độ ẩm đất' + (dry ? ', cần tưới' : ''));
      b.querySelector('.plot__val').textContent = m + '%';
      b.querySelector('.plot__flag').textContent = dry ? 'Cần tưới' : '';
    });
    const m = moisture(selected);
    document.getElementById('c-name').textContent = 'Thửa ' + names[selected] + ', độ ẩm đất';
    document.getElementById('c-val').textContent = m + '%';
    document.getElementById('c-advice').textContent = m < THRESHOLD
      ? 'Thấp hơn ngưỡng ' + THRESHOLD + '%: nên tưới thửa này.'
      : 'Còn đủ ẩm, chưa cần tưới.';
    const dryCount = plots.filter((b) => b.classList.contains('is-dry')).length;
    document.getElementById('water').disabled = dryCount === 0;
    dayOut.textContent = slider.value;
  }

  slider.addEventListener('input', paint);
  document.getElementById('water').addEventListener('click', () => {
    plots.forEach((b, i) => { if (moisture(i) < THRESHOLD) watered[i] = Number(slider.value); });
    paint();
  });
  paint();
})();
