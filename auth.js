// Xác thực chạy hoàn toàn trên trình duyệt (bản mẫu, chưa có máy chủ).
// Mật khẩu của tài khoản đăng ký được băm SHA-256 kèm muối trước khi lưu.
import { user as demoUser } from "./user.js";

const USERS_KEY = "techfarmUsers";
const AVATAR = "../user-avatar.png";

const toHex = (buf) => [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, "0")).join("");
export async function hash(password, salt) {
    const data = new TextEncoder().encode(salt + ":" + password);
    return toHex(await crypto.subtle.digest("SHA-256", data));
}
const readUsers = () => { try { return JSON.parse(localStorage.getItem(USERS_KEY)) || []; } catch { return []; } };
const writeUsers = (list) => localStorage.setItem(USERS_KEY, JSON.stringify(list));

export function currentUser() {
    try { return JSON.parse(localStorage.getItem("user")); } catch { return null; }
}
function startSession(u) {
    localStorage.setItem("user", JSON.stringify({ name: u.name, email: u.email, services: u.services || [] }));
    localStorage.setItem("avatar", AVATAR);
}
export function logout() {
    localStorage.removeItem("user");
    localStorage.removeItem("avatar");
}

export async function register({ name, email, password }) {
    const key = email.trim().toLowerCase();
    if (key === demoUser.email || readUsers().some((u) => u.email === key)) return { ok: false, error: "Email này đã có tài khoản." };
    const salt = crypto.randomUUID();
    const rec = { name: name.trim(), email: key, salt, hash: await hash(password, salt), services: [] };
    writeUsers([...readUsers(), rec]);
    startSession(rec);
    return { ok: true };
}

export async function login(email, password) {
    const key = email.trim().toLowerCase();
    if (key === demoUser.email && password === demoUser.password) { startSession(demoUser); return { ok: true }; }
    const rec = readUsers().find((u) => u.email === key);
    if (rec && (await hash(password, rec.salt)) === rec.hash) { startSession(rec); return { ok: true }; }
    return { ok: false, error: "Email hoặc mật khẩu chưa đúng." };
}

export function deleteAccount() {
    const me = currentUser();
    if (me) writeUsers(readUsers().filter((u) => u.email !== me.email));
    logout();
}
