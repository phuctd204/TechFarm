<div align="center">

<img src="logo.svg" alt="Logo TechFarm" width="72" />

# TechFarm

**Nền tảng nông nghiệp thông minh: IoT, phần mềm truy vết nguồn gốc và AI dự báo cho người trồng.**

Đồ án môn **IE104 – Internet và Công nghệ Web** · Trường Đại học Công nghệ Thông tin (UIT – ĐHQG-HCM)

**Website:** https://techfarm.vercel.app

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript_ES_Modules-F7DF1E?logo=javascript&logoColor=black)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000?logo=vercel&logoColor=white)

</div>

---

## Giới thiệu

TechFarm giới thiệu và bán ba dịch vụ phần mềm (TraceGREEN, iOT-GREEN, BrainGREEN) cùng các thiết bị nông nghiệp (robot, hệ thống tưới, máy bay phun thuốc, quản lý đất). Người dùng xem sản phẩm, tính chi phí, đăng ký tài khoản và gửi yêu cầu đặt hàng.

> **Đây là bản mẫu.** Giá, thông tin liên hệ, tin tuyển dụng và bài viết chỉ để minh họa. Trang web chưa có máy chủ: tài khoản lưu trong trình duyệt, các form chưa gửi dữ liệu đi đâu và báo rõ điều đó cho người dùng.

## Trang và tính năng

| Trang | Nội dung |
| ----- | -------- |
| [Landing](Landing/landing.html) | Trang chủ, ba lớp giải pháp, **bảng tính chi phí** theo giá thật của trang Giá, form hợp tác |
| [Sản phẩm](Product/product.html) | Thiết bị và dịch vụ phần mềm |
| [Giá](Price/price.html) | Giá theo năm và giá thiết bị; nút đăng ký chuyển thẳng sang đặt hàng với đúng mục đã chọn |
| [Đặt hàng](Purchase/purchase.html) | Tóm tắt đơn (đổi số lượng, bỏ mục) và form liên hệ. Không thu thông tin thẻ vì chưa có cổng thanh toán |
| [Đăng ký](Register/register.html), [Đăng nhập](Login/login.html), [Tài khoản](Account/account.html) | Đăng ký, đăng nhập, xem dịch vụ, đăng xuất, xóa tài khoản (chạy trên trình duyệt, mật khẩu được băm SHA-256 kèm muối) |
| [Tin tức](News/news.html), [Việc làm](Career/career.html), [Về chúng tôi](AboutUs/aboutus.html), [Liên hệ](ContactUs/contactus.html) | Bài viết kiến thức, vị trí mẫu, giới thiệu, form liên hệ |

**Dùng thử:** đăng ký một tài khoản ngay trên trình duyệt (dữ liệu chỉ nằm trong máy bạn), rồi đăng nhập.

## Thiết kế

Thiết kế dựng bằng skill [Hallmark](https://github.com/nutlope/hallmark) theo hướng riêng cho TechFarm: nền nâu đất, vàng lúa chín làm điểm nhấn (màu lấy từ logo), font Be Vietnam Pro (hỗ trợ đầy đủ tiếng Việt).

Nhịp trang xen kẽ ba nền: nâu đất (mặc định), kem sáng (`.is-light`) và vàng lúa (`.is-gold`). Landing có "bảng điều khiển ruộng" tương tác (bấm thửa để xem độ ẩm, tưới thử), công cụ ước tính chi phí; các trang trong có banner ảnh và icon SVG cho từng thiết bị/dịch vụ.

- [tokens.css](tokens.css): màu, font, cỡ chữ, khoảng cách. Mọi trang chỉ dùng biến, không ghi màu trực tiếp.
- [base.css](base.css): reset và quy tắc nền (focus, giảm chuyển động, không tràn ngang).
- [site.css](site.css) và [site.js](site.js): thanh điều hướng, nút, form, chân trang, menu người dùng; dùng chung mọi trang.
- Mỗi trang có file CSS riêng, nhỏ, chỉ chứa phần bố cục của trang đó.

Kiểm tra bằng `sloplint` của Hallmark: không còn lỗi nặng trên cả 11 trang. Một số mục bỏ qua có ghi lý do ở dòng chú thích đầu `site.css`.

## Cấu trúc thư mục

```
.
├── Landing/ Product/ Price/ Purchase/ Register/ Login/ Account/
├── News/ Career/ AboutUs/ ContactUs/ Legal/   # mỗi trang một thư mục: HTML, CSS, JS (nếu có); Legal: bảo mật, điều khoản, bảo hành
├── assets/photos/    # ảnh Wikimedia có giấy phép mở, WebP (bản 1920px và 800px; ghi nguồn ở chân trang)
├── assets/fonts/     # Be Vietnam Pro tự lưu (woff2: latin, vietnamese), không gọi Google Fonts
├── assets/           # favicon, logo-mark, og.jpg (ảnh chia sẻ), ảnh đại diện mặc định
├── tokens.css  base.css  site.css  site.js
├── auth.js           # đăng ký, đăng nhập, phiên (localStorage)
├── services.js       # bảng giá mẫu dùng cho Tài khoản và Đặt hàng
├── api/form.js       # Vercel Function nhận biểu mẫu, gửi email qua Resend
├── 404.html  robots.txt  sitemap.xml
├── tests/  playwright.config.js  .github/workflows/test.yml   # kiểm thử tự động
├── logo.svg
└── vercel.json       # "/" chuyển tới Landing; header bảo mật (CSP...), cache ảnh
```

## Chạy trên máy

Không cần cài gì. Vì dùng ES Modules, cần mở qua một HTTP server (không mở bằng `file://`):

```bash
git clone https://github.com/phuctd204/TechFarm.git
cd TechFarm
python -m http.server 8000     # hoặc: npx serve .
```

Mở `http://localhost:8000/Landing/landing.html`.

## Triển khai

Trang tĩnh trên Vercel; `vercel.json` chuyển `/` sang `/Landing/landing.html`.

```bash
npm i -g vercel
vercel --prod
```

## Ảnh và bản quyền

Ảnh trong `assets/photos/` lấy từ Wikimedia Commons theo giấy phép mở (CC0, CC BY, CC BY-SA); tác giả được ghi ở chân từng trang dùng ảnh. Logo và ảnh đại diện thành viên (hình minh họa vẽ bằng SVG, không phải ảnh thật) là thiết kế riêng cho dự án. Chưa có ảnh sản phẩm thật: khi có, thay vào các hàng trên trang Sản phẩm và Landing.

## Thành viên nhóm

Khoa Khoa học và Kỹ thuật Thông tin, ngành CNTT Việt-Nhật.

| MSSV | Họ tên |
| ---- | ------ |
| 22521157 | Trần Dương Tấn Phước |
| 22520955 | Nguyễn Anh Hải Ngọc |
| 22521140 | Tạ Duy Phúc |

## Kiểm thử

```bash
npm install
npx playwright install chromium
npm test
```

Bộ kiểm thử Playwright (desktop và mobile) kiểm tra: mọi trang tải được, đúng một `h1`, không lỗi console, có canonical và thẻ chia sẻ; liên kết nội bộ không gãy; luồng đăng ký, đăng nhập; đặt hàng và bảng tính chi phí; form liên hệ. GitHub Actions chạy bộ này mỗi lần push.

## Giá và pháp lý

Giá hiển thị bằng VNĐ, quy đổi từ giá mẫu USD theo 1 USD = 25.000đ; sửa tại `services.js` và các trang Giá, Landing. Ba trang trong `Legal/` là văn bản mẫu, cần luật sư rà soát trước khi vận hành thật.

## Nhận biểu mẫu qua email

Năm biểu mẫu (liên hệ, đối tác ở Landing, tuyển dụng, nhận bản tin, đặt hàng) gửi tới `/api/form`, một Vercel Function chuyển nội dung thành email qua [Resend](https://resend.com). Không có cơ sở dữ liệu. Chống spam bằng ô bẫy ẩn, kiểm tra nguồn gửi (origin), giới hạn độ dài.

Cần đặt trong Vercel (Settings, Environment Variables) rồi deploy lại:

| Biến | Ý nghĩa |
| ---- | ------- |
| `RESEND_API_KEY` | Khóa API của Resend |
| `FORM_TO` | Email nhận biểu mẫu (nhiều địa chỉ cách nhau bằng dấu phẩy) |
| `FORM_FROM` | Địa chỉ gửi đã xác thực tên miền trên Resend. Bỏ trống thì dùng `onboarding@resend.dev`, chỉ gửi được tới email của chủ tài khoản Resend |

Chưa đặt biến thì biểu mẫu báo "chưa được kết nối", không giả vờ đã gửi. Kiểm thử hàm bằng `npm run test:api`.
