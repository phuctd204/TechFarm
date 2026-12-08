import { currentUser, logout, deleteAccount } from "../auth.js";
import { services } from "../services.js";

const me = currentUser();
const view = document.getElementById("account-view");
const guest = document.getElementById("account-guest");

if (!me) {
	guest.hidden = false;
} else {
	view.hidden = false;
	document.getElementById("userName").textContent = me.name;
	document.getElementById("userEmail").textContent = me.email;

	const list = document.getElementById("servicesList");
	const owned = (me.services || []).map((n) => services.find((s) => s.name === n)).filter(Boolean);
	owned.forEach((s) => {
		const li = document.createElement("li");
		const strong = document.createElement("strong");
		strong.textContent = s.name;
		const span = document.createElement("span");
		span.textContent = "Thời hạn: " + s.time;
		li.append(strong, span);
		list.append(li);
	});
	document.getElementById("servicesEmpty").hidden = owned.length > 0;

	document.getElementById("logoutBtn").addEventListener("click", () => {
		logout();
		window.location.href = "../Login/login.html";
	});
	document.getElementById("deleteAccountBtn").addEventListener("click", () => {
		if (!window.confirm("Xóa tài khoản này khỏi trình duyệt? Thao tác không hoàn tác được.")) return;
		deleteAccount();
		window.location.href = "../Landing/landing.html";
	});
}
