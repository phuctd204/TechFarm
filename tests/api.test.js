const test = require("node:test");
const assert = require("node:assert/strict");
const handler = require("../api/form.js");

function call({ method = "POST", body, headers = { host: "techfarm.test" } } = {}) {
  return new Promise((resolve) => {
    const res = {
      code: 200, hdr: {},
      setHeader(k, v) { this.hdr[k] = v; },
      status(c) { this.code = c; return this; },
      json(o) { resolve({ code: this.code, body: o, hdr: this.hdr }); },
    };
    handler({ method, body, headers }, res);
  });
}
const ok = { form: "contact", website: "", fields: [{ label: "Họ tên", value: "An" }, { label: "Email", value: "an@example.com" }, { label: "Nội dung", value: "<b>Xin chào</b>" }] };

test.beforeEach(() => { process.env.RESEND_API_KEY = "k"; process.env.FORM_TO = "a@x.com, b@x.com"; delete process.env.FORM_FROM; });

test("chỉ nhận POST", async () => { assert.equal((await call({ method: "GET" })).code, 405); });
test("chưa cấu hình thì 503 not_configured", async () => {
  delete process.env.RESEND_API_KEY;
  const r = await call({ body: ok }); assert.equal(r.code, 503); assert.equal(r.body.error, "not_configured");
});
test("từ chối origin lạ", async () => {
  assert.equal((await call({ body: ok, headers: { host: "techfarm.test", origin: "https://evil.example" } })).code, 403);
});
test("form không hợp lệ hoặc rỗng bị từ chối", async () => {
  assert.equal((await call({ body: { ...ok, form: "x" } })).code, 400);
  assert.equal((await call({ body: { form: "contact", fields: [] } })).code, 400);
});
test("ô bẫy bot có nội dung thì không gửi mail", async () => {
  let called = false; global.fetch = async () => { called = true; return { ok: true }; };
  const r = await call({ body: { ...ok, website: "spam" } });
  assert.equal(r.code, 200); assert.equal(called, false);
});
test("gửi mail thành công: người nhận, reply_to, thoát HTML", async () => {
  let sent;
  global.fetch = async (url, init) => { sent = { url, init, body: JSON.parse(init.body) }; return { ok: true }; };
  const r = await call({ body: ok, headers: { host: "techfarm.test", origin: "https://techfarm.test" } });
  assert.equal(r.code, 200);
  assert.equal(sent.url, "https://api.resend.com/emails");
  assert.deepEqual(sent.body.to, ["a@x.com", "b@x.com"]);
  assert.equal(sent.body.reply_to, "an@example.com");
  assert.match(sent.body.html, /&lt;b&gt;Xin chào&lt;\/b&gt;/);
  assert.ok(!sent.body.html.includes("<b>Xin"));
  assert.equal(sent.init.headers.Authorization, "Bearer k");
});
test("Resend lỗi thì trả 502", async () => {
  global.fetch = async () => ({ ok: false });
  assert.equal((await call({ body: ok })).code, 502);
});
