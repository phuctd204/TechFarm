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

/* Partner form: honest about not being connected yet */
document.querySelectorAll('form[data-endpoint]').forEach((form) => {
  const help = form.querySelector('[aria-live]');
  form.addEventListener('submit', (e) => {
    e.preventDefault();
    const bad = [...form.querySelectorAll('[required]')].find((f) => !f.checkValidity());
    form.querySelectorAll('[aria-invalid]').forEach((f) => f.removeAttribute('aria-invalid'));
    if (bad) {
      bad.setAttribute('aria-invalid', 'true');
      help.textContent = 'Kiểm tra lại ô "' + form.querySelector('label[for="' + bad.id + '"]').textContent + '".';
      bad.focus();
      return;
    }
    if (!form.dataset.endpoint) { help.textContent = 'Chưa gửi được: biểu mẫu này chưa được kết nối.'; return; }
    fetch(form.dataset.endpoint, { method: 'POST', body: new FormData(form) })
      .then((r) => { help.textContent = r.ok ? 'Đã nhận thông tin. Chúng tôi sẽ liên hệ lại.' : 'Chưa gửi được. Thử lại sau ít phút.'; })
      .catch(() => { help.textContent = 'Chưa gửi được. Thử lại sau ít phút.'; });
  });
});
