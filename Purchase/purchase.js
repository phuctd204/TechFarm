import { services } from "../services.js";
import { currentUser } from "../auth.js";

// ?item=tracegreen&item=robotnongnghiep ; thiết bị mặc định 1 cái
const ids = new URLSearchParams(location.search).getAll("item");
const lines = ids.map((id) => services.find((s) => s.id === id)).filter(Boolean)
	.filter((s, i, a) => a.indexOf(s) === i)
	.map((s) => ({ ...s, qty: 1 }));

const fmt = (n) => n.toLocaleString("vi-VN") + "đ";
const list = document.getElementById("order-lines");
const empty = document.getElementById("order-empty");
const total = document.getElementById("order-total");

function render() {
	list.replaceChildren();
	lines.forEach((l, idx) => {
		const li = document.createElement("li");
		const name = document.createElement("strong");
		name.textContent = l.name;
		const meta = document.createElement("span");
		meta.textContent = fmt(l.price) + "/" + l.unit;
		li.append(name, meta);
		if (l.kind === "device") {
			const label = document.createElement("label");
			label.className = "qty";
			label.append("Số lượng ");
			const input = document.createElement("input");
			input.type = "number"; input.min = "1"; input.max = "99"; input.value = String(l.qty);
			input.addEventListener("input", () => { l.qty = Math.min(99, Math.max(1, parseInt(input.value, 10) || 1)); sum(); });
			label.append(input);
			li.append(label);
		}
		const rm = document.createElement("button");
		rm.type = "button"; rm.className = "link link--btn"; rm.textContent = "Bỏ mục này";
		rm.addEventListener("click", () => { lines.splice(idx, 1); render(); });
		li.append(rm);
		list.append(li);
	});
	empty.hidden = lines.length > 0;
	total.hidden = lines.length === 0;
	sum();
}
function sum() {
	const y = lines.filter((l) => l.kind === "service").reduce((t, l) => t + l.price, 0);
	const o = lines.filter((l) => l.kind === "device").reduce((t, l) => t + l.price * l.qty, 0);
	document.getElementById("t-year").textContent = fmt(y);
	document.getElementById("t-once").textContent = fmt(o);
}
render();

const me = currentUser();
if (me) {
	document.getElementById("firstName").value = me.name || "";
	document.getElementById("email").value = me.email || "";
}

// Gửi: chưa có máy chủ nhận đơn nên báo thật (site.js xử lý form[data-endpoint]); thêm kiểm tra đơn trống.
document.getElementById("order-form").addEventListener("submit", (e) => {
	if (lines.length === 0) {
		e.stopImmediatePropagation(); e.preventDefault();
		document.getElementById("order-help").textContent = "Chọn ít nhất một mục từ bảng giá trước khi gửi.";
	}
}, true);

// Đưa nội dung đơn vào email gửi đi
window.TF_extraFields = () => [{
	label: "Đơn hàng",
	value: lines.map((l) => l.name + (l.kind === "device" ? " x" + l.qty : "") + " - " + fmt(l.kind === "device" ? l.price * l.qty : l.price)).join("\n")
		+ "\nDịch vụ theo năm: " + document.getElementById("t-year").textContent
		+ "\nThiết bị một lần: " + document.getElementById("t-once").textContent,
}];
