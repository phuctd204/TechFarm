import { register } from "../auth.js";

const form = document.getElementById("register-form");
const help = document.getElementById("register-help");
const fail = (field, msg) => { field.setAttribute("aria-invalid", "true"); help.textContent = msg; field.focus(); };

form.addEventListener("submit", async (event) => {
	event.preventDefault();
	form.querySelectorAll("[aria-invalid]").forEach((f) => f.removeAttribute("aria-invalid"));
	const { name, email, password, confirm } = form.elements;
	const agree = document.getElementById("flexCheckDefault");
	if (!name.value.trim()) return fail(name, "Nhập họ tên.");
	if (!email.checkValidity()) return fail(email, "Nhập email dạng ten@example.com.");
	if (password.value.length < 8) return fail(password, "Mật khẩu cần từ 8 ký tự.");
	if (password.value !== confirm.value) return fail(confirm, "Mật khẩu nhập lại chưa khớp.");
	if (!agree.checked) return fail(agree, "Cần đồng ý với điều khoản dịch vụ để tạo tài khoản.");
	const res = await register({ name: name.value, email: email.value, password: password.value });
	if (!res.ok) return fail(email, res.error);
	window.location.href = "../Landing/landing.html";
});
