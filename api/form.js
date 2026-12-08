// Nhận biểu mẫu từ website và gửi email qua Resend.
// Biến môi trường (đặt trong Vercel > Settings > Environment Variables):
//   RESEND_API_KEY  khóa API của Resend (bắt buộc)
//   FORM_TO         email nhận biểu mẫu, có thể nhiều địa chỉ cách nhau bằng dấu phẩy (bắt buộc)
//   FORM_FROM       người gửi đã xác thực trên Resend; mặc định onboarding@resend.dev (chỉ gửi được tới chủ tài khoản Resend)
const FORMS = {
  contact: "Liên hệ",
  partner: "Đăng ký đối tác",
  career: "Ứng tuyển",
  news: "Nhận bản tin",
  order: "Đặt hàng",
};
const MAX_FIELDS = 20;
const MAX_VALUE = 3000;

const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const clean = (s, n) => String(s ?? "").replace(/[\u0000-\u0008\u000b\u000c\u000e-\u001f]/g, "").trim().slice(0, n);

module.exports = async function handler(req, res) {
  res.setHeader("Cache-Control", "no-store");
  if (req.method !== "POST") { res.setHeader("Allow", "POST"); return res.status(405).json({ error: "method" }); }

  const origin = req.headers.origin;
  if (origin) {
    let host = "";
    try { host = new URL(origin).host; } catch { /* để trống */ }
    if (host !== req.headers.host) return res.status(403).json({ error: "origin" });
  }

  const key = process.env.RESEND_API_KEY;
  const to = (process.env.FORM_TO || "").split(",").map((s) => s.trim()).filter(Boolean);
  if (!key || to.length === 0) return res.status(503).json({ error: "not_configured" });

  const body = typeof req.body === "string" ? safeJson(req.body) : req.body;
  if (!body || typeof body !== "object") return res.status(400).json({ error: "body" });
  if (clean(body.website, 100)) return res.status(200).json({ ok: true }); // ô bẫy bot: giả vờ thành công

  const kind = FORMS[body.form];
  if (!kind) return res.status(400).json({ error: "form" });
  const fields = (Array.isArray(body.fields) ? body.fields : []).slice(0, MAX_FIELDS)
    .map((f) => ({ label: clean(f && f.label, 80), value: clean(f && f.value, MAX_VALUE) }))
    .filter((f) => f.label && f.value);
  if (fields.length === 0) return res.status(400).json({ error: "empty" });

  const replyTo = (fields.find((f) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.value)) || {}).value;
  const rows = fields.map((f) => `<tr><td style="padding:6px 12px 6px 0;color:#555;vertical-align:top">${esc(f.label)}</td><td style="padding:6px 0;white-space:pre-wrap">${esc(f.value)}</td></tr>`).join("");
  const html = `<h2 style="font-family:sans-serif">${esc(kind)} từ website TechFarm</h2><table style="font-family:sans-serif;font-size:15px">${rows}</table>`;
  const text = fields.map((f) => `${f.label}: ${f.value}`).join("\n");

  try {
    const r = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        from: `TechFarm <${process.env.FORM_FROM || "onboarding@resend.dev"}>`,
        to,
        subject: `[TechFarm] ${kind}`,
        html,
        text,
        ...(replyTo ? { reply_to: replyTo } : {}),
      }),
    });
    if (!r.ok) return res.status(502).json({ error: "mail" });
    return res.status(200).json({ ok: true });
  } catch {
    return res.status(502).json({ error: "mail" });
  }
};

function safeJson(s) { try { return JSON.parse(s); } catch { return null; } }
