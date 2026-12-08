const { test, expect } = require("@playwright/test");

const PAGES = [
  "Landing/landing.html", "Product/product.html", "Price/price.html", "AboutUs/aboutus.html",
  "News/news.html", "Career/career.html", "ContactUs/contactus.html", "Login/login.html",
  "Register/register.html", "Account/account.html", "Purchase/purchase.html",
  "Legal/privacy.html", "Legal/terms.html", "Legal/warranty.html",
];

for (const path of PAGES) {
  test(`trang ${path}: tải được, có một h1, không lỗi console, có canonical`, async ({ page }) => {
    const errors = [];
    page.on("pageerror", (e) => errors.push(e.message));
    page.on("console", (m) => { if (m.type() === "error" && !/fonts\.(googleapis|gstatic)/.test(m.text())) errors.push(m.text()); });
    page.on("requestfailed", (r) => { if (!/fonts\.(googleapis|gstatic)/.test(r.url())) errors.push("failed: " + r.url()); });
    const res = await page.goto("/" + path);
    expect(res.status()).toBe(200);
    await expect(page.locator("h1")).toHaveCount(1);
    await expect(page.locator('link[rel="canonical"]')).toHaveCount(1);
    await expect(page.locator('meta[property="og:image"]')).toHaveCount(1);
    expect(errors).toEqual([]);
  });
}

test("liên kết nội bộ không bị gãy", async ({ page, request }) => {
  const seen = new Set();
  for (const path of PAGES) {
    await page.goto("/" + path);
    const hrefs = await page.$$eval("a[href]", (as) => as.map((a) => a.href));
    for (const h of hrefs) {
      const u = new URL(h);
      if (u.origin !== new URL(page.url()).origin) continue;
      const key = u.pathname;
      if (seen.has(key)) continue;
      seen.add(key);
      const r = await request.get(u.origin + key);
      expect(r.status(), `${path} -> ${key}`).toBe(200);
    }
  }
});

test("đăng ký, đăng xuất, đăng nhập sai và đúng", async ({ page }) => {
  const email = `test${Date.now()}@example.com`;
  await page.goto("/Register/register.html");
  await page.fill("#floatingName", "Người thử");
  await page.fill("#floatingEmail", email);
  await page.fill("#floatingPassword", "matkhau123");
  await page.fill("#floatingConfirmPassword", "matkhau123");
  await page.check("#flexCheckDefault");
  await page.locator("#register-form [type=submit]").click();
  await page.waitForURL(/account|Landing|landing/);

  await page.goto("/Account/account.html");
  await expect(page.locator("#userEmail")).toHaveText(email);
  await page.click("#logoutBtn");
  await page.waitForURL(/login/);

  await page.fill("#floatingInput", email);
  await page.fill("#floatingPassword", "saimatkhau");
  await page.locator("#login-form [type=submit]").click();
  await expect(page.locator("#login-help")).toContainText("chưa đúng");

  await page.fill("#floatingPassword", "matkhau123");
  await page.locator("#login-form [type=submit]").click();
  await page.waitForURL((u) => !/login/.test(u.pathname));
});

test("không còn tài khoản mẫu mật khẩu cố định", async ({ page }) => {
  await page.goto("/Login/login.html");
  await page.fill("#floatingInput", "demo@techfarm.example");
  await page.fill("#floatingPassword", "123456");
  await page.locator("#login-form [type=submit]").click();
  await expect(page.locator("#login-help")).toContainText("chưa đúng");
});

test("đặt hàng: đổi số lượng thiết bị cập nhật tổng tiền VNĐ", async ({ page }) => {
  await page.goto("/Purchase/purchase.html?item=tracegreen&item=robotnongnghiep");
  await expect(page.locator("#t-year")).toHaveText("95.000.000đ");
  await expect(page.locator("#t-once")).toHaveText("11.250.000đ");
  await page.locator("#order-lines input[type=number]").fill("2");
  await expect(page.locator("#t-once")).toHaveText("22.500.000đ");
});

test("đặt hàng: đơn trống không gửi được", async ({ page }) => {
  await page.goto("/Purchase/purchase.html");
  await page.locator("#order-form [type=submit]").click();
  await expect(page.locator("#order-help")).toContainText("Chọn ít nhất một mục");
});

test("Landing: bảng tính chi phí cộng đúng", async ({ page }) => {
  await page.goto("/Landing/landing.html");
  await page.locator('#calc input[name="svc"][data-price="95000000"]').check();
  await page.locator('#calc input[name="robot"]').fill("2");
  await expect(page.locator("#sum-year")).toHaveText("95.000.000đ");
  await expect(page.locator("#sum-once")).toHaveText("22.500.000đ");
});

test("form liên hệ báo trung thực là chưa kết nối", async ({ page }) => {
  await page.goto("/ContactUs/contactus.html");
  await page.fill("#name", "Người thử");
  await page.fill("#sdt", "0900000000");
  await page.fill("#mail", "a@example.com");
  await page.fill("#nd", "Xin chào");
  await page.locator(".contact__form [type=submit]").click();
  await expect(page.locator("#contact-help")).toContainText("chưa được kết nối");
});
