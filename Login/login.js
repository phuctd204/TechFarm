import { login } from "../auth.js";

const form = document.getElementById("login-form");
const help = document.getElementById("login-help");
form.addEventListener("submit", async (event) => {
	event.preventDefault();
	const email = form.elements.email;
	const password = form.elements.password;
	form.querySelectorAll("[aria-invalid]").forEach((f) => f.removeAttribute("aria-invalid"));
	const bad = [email, password].find((f) => !f.checkValidity());
	if (bad) {
		bad.setAttribute("aria-invalid", "true");
		help.textContent = bad === email ? "Nhập email dạng ten@example.com." : "Nhập mật khẩu.";
		bad.focus();
		return;
	}
	const res = await login(email.value, password.value);
	if (!res.ok) { help.textContent = res.error; password.setAttribute("aria-invalid", "true"); password.focus(); return; }
	window.location.href = "../Landing/landing.html";
});
