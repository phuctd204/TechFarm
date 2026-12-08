/* Menu toggle (small screens) */
(function () {
  const toggle = document.querySelector('.nav__toggle');
  const menu = document.getElementById('navbar-Nav');
  if (!toggle || !menu) return;
  const mq = window.matchMedia('(max-width: 60rem)');
  const sync = () => {
    if (mq.matches) { menu.hidden = toggle.getAttribute('aria-expanded') !== 'true'; }
    else { menu.hidden = false; }
  };
  toggle.addEventListener('click', () => {
    const open = toggle.getAttribute('aria-expanded') === 'true';
    toggle.setAttribute('aria-expanded', String(!open));
    sync();
  });
  mq.addEventListener('change', sync);
  sync();
})();

/* Signed-in state: same storage keys as before ('user', 'avatar') */
document.addEventListener('DOMContentLoaded', function () {
  const user = JSON.parse(localStorage.getItem('user'));
  const avatar = localStorage.getItem('avatar');
  if (user && avatar) {
    const authButtons = document.getElementById('auth-buttons');
    authButtons.innerHTML = `
      <div class="user">
        <button type="button" class="user__btn" id="avatarDropdown" aria-haspopup="true" aria-expanded="false" aria-label="Menu tài khoản">
          <img alt="" width="40" height="40">
        </button>
        <ul class="user__menu" id="userMenu" hidden>
          <li><a href="../Account/account.html">Tài khoản</a></li>
          <li><a href="../Purchase/purchase.html">Thanh toán</a></li>
          <li><hr></li>
          <li><a href="#" id="menuLogout">Đăng xuất</a></li>
        </ul>
      </div>
    `;
    authButtons.querySelector('.user__btn img').src = avatar;
    const btn = document.getElementById('avatarDropdown');
    const menu = document.getElementById('userMenu');
    const setOpen = (open) => { menu.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', () => setOpen(menu.hidden));
    document.addEventListener('click', (e) => { if (!e.target.closest('.user')) setOpen(false); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { setOpen(false); btn.focus(); } });
    document.getElementById('menuLogout').addEventListener('click', function (e) {
      e.preventDefault();
      localStorage.removeItem('user');
      localStorage.removeItem('avatar');
      window.location.href = '../Landing/landing.html';
    });
  }
});

/* Biểu mẫu: gửi tới /api/form (Vercel Function) khi đã cấu hình; nếu chưa thì báo thật */
document.querySelectorAll('form[data-endpoint]').forEach((form) => {
  const help = form.querySelector('[aria-live]');
  const say = (t) => { help.textContent = t; };

  // Ô bẫy bot: người dùng không thấy, bot tự điền
  const trap = document.createElement('input');
  trap.type = 'text'; trap.name = 'website'; trap.tabIndex = -1; trap.autocomplete = 'off';
  trap.setAttribute('aria-hidden', 'true');
  trap.style.cssText = 'position:absolute;left:-9999px;width:1px;height:1px;opacity:0';
  form.append(trap);

  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = [...form.querySelectorAll('[required]')].find((f) => !f.checkValidity());
    form.querySelectorAll('[aria-invalid]').forEach((f) => f.removeAttribute('aria-invalid'));
    if (bad) {
      bad.setAttribute('aria-invalid', 'true');
      const lab = form.querySelector('label[for="' + bad.id + '"]');
      say('Kiểm tra lại ô "' + (lab ? lab.textContent : bad.name) + '".');
      bad.focus();
      return;
    }
    if (!form.dataset.endpoint) { say('Chưa gửi được: biểu mẫu này chưa được kết nối.'); return; }

    const fields = [];
    form.querySelectorAll('input, select, textarea').forEach((el) => {
      if (el === trap || el.type === 'password' || el.type === 'submit' || el.type === 'button') return;
      if ((el.type === 'checkbox' || el.type === 'radio') && !el.checked) return;
      const lab = el.id && form.querySelector('label[for="' + el.id + '"]');
      const label = (lab ? lab.textContent : el.name || '').replace(/\s*\*\s*$/, '').trim();
      const value = el.tagName === 'SELECT' ? el.options[el.selectedIndex].text : el.value;
      if (label && value) fields.push({ label, value });
    });
    if (typeof window.TF_extraFields === 'function') fields.push(...window.TF_extraFields());

    const btn = form.querySelector('[type="submit"]');
    if (btn) btn.disabled = true;
    say('Đang gửi...');
    fetch(form.dataset.endpoint, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ form: form.dataset.form, website: trap.value, fields }),
    })
      .then(async (r) => {
        if (r.ok) { say('Đã nhận thông tin. Chúng tôi sẽ liên hệ lại.'); form.reset(); return; }
        const j = await r.json().catch(() => ({}));
        say(j.error === 'not_configured' ? 'Chưa gửi được: biểu mẫu này chưa được kết nối.' : 'Chưa gửi được. Thử lại sau ít phút.');
      })
      .catch(() => say('Chưa gửi được. Thử lại sau ít phút.'))
      .finally(() => { if (btn) btn.disabled = false; });
  });
});
