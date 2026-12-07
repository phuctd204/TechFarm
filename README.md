<div align="center">

<img src="logo.svg" alt="TechFarm logo" width="90" />

# TechFarm

**Nền tảng nông nghiệp thông minh — IoT, AI và tưới tiêu tự động cho nhà nông hiện đại.**

Đồ án môn **IE104 – Internet và Công nghệ Web** · Trường Đại học Công nghệ Thông tin (UIT – ĐHQG-HCM)

![HTML5](https://img.shields.io/badge/HTML5-E34F26?logo=html5&logoColor=white)
![CSS3](https://img.shields.io/badge/CSS3-1572B6?logo=css3&logoColor=white)
![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?logo=javascript&logoColor=black)
![Bootstrap](https://img.shields.io/badge/Bootstrap_5-7952B3?logo=bootstrap&logoColor=white)
![Vercel](https://img.shields.io/badge/Deploy-Vercel-000?logo=vercel&logoColor=white)

</div>

---

## Giới thiệu

TechFarm là website giới thiệu và bán dịch vụ công nghệ cho nông nghiệp. Người dùng có thể tìm hiểu giải pháp, xem bảng giá, đăng ký tài khoản, đặt mua dịch vụ và quản lý các dịch vụ đã mua.

## Tính năng chính

- **Landing page** giới thiệu giải pháp: trồng trọt, chăn nuôi, thủy hải sản, AI trong nông nghiệp, cùng khu vực đối tác.
- **Sản phẩm & Bảng giá** cho các gói dịch vụ IoT Monitoring, AI Analytics, Smart Irrigation.
- **Tài khoản**: đăng ký, đăng nhập, trang quản lý tài khoản và dịch vụ đã mua.
- **Mua dịch vụ**: luồng thanh toán/đặt mua.
- **Nội dung**: Tin tức, Tuyển dụng, Về chúng tôi, Liên hệ.
- Giao diện **responsive** dựa trên Bootstrap 5.

## Công nghệ

| Thành phần | Chi tiết |
| ---------- | -------- |
| Ngôn ngữ | HTML5, CSS3, JavaScript (ES Modules) |
| Framework / thư viện | Bootstrap 5.3, Bootstrap Icons, jQuery |
| Dữ liệu | Dữ liệu mẫu trong `services.js`, `user.js` (không có backend) |
| Triển khai | Vercel (static hosting) |

## Cấu trúc thư mục

Mỗi trang nằm trong một thư mục riêng, gồm file HTML, CSS, JS (nếu có) và ảnh.

```
.
├── Landing/      # Trang chủ
├── Product/      # Sản phẩm
├── Price/        # Bảng giá
├── Purchase/     # Mua dịch vụ
├── Login/        # Đăng nhập
├── Register/     # Đăng ký
├── Account/      # Quản lý tài khoản
├── News/         # Tin tức
├── Career/       # Tuyển dụng
├── AboutUs/      # Về chúng tôi
├── ContactUs/    # Liên hệ
├── services.js   # Dữ liệu dịch vụ mẫu
├── user.js       # Dữ liệu người dùng mẫu
├── logo.svg
├── ColorTemplate.jpg   # Bảng màu thiết kế
└── vercel.json   # Cấu hình redirect "/" → trang Landing
```

## Chạy trên máy

Dự án là web tĩnh, không cần cài đặt phụ thuộc. Do dùng ES Modules nên cần chạy qua một HTTP server (không mở trực tiếp bằng `file://`):

```bash
git clone https://github.com/phuctd204/TechFarm.git
cd TechFarm

# chọn một trong các cách
npx serve .
# hoặc
python -m http.server 8000
```

Mở trình duyệt tại `http://localhost:3000` (serve) hoặc `http://localhost:8000` (python); trang chủ ở `/Landing/landing.html`.

## Triển khai

Website được deploy lên **Vercel** dưới dạng static site. File `vercel.json` chuyển đường dẫn `/` sang `/Landing/landing.html`.

```bash
npm i -g vercel
vercel --prod
```

## Thành viên nhóm

Khoa Khoa học và Kỹ thuật Thông tin — ngành CNTT Việt-Nhật.

| MSSV | Họ tên |
| ---- | ------ |
| 22521157 | Trần Dương Tấn Phước |
| 22520955 | Nguyễn Anh Hải Ngọc |
| 22521140 | Tạ Duy Phúc |

## Ghi chú

Đây là sản phẩm học tập; thông tin tài khoản trong `user.js` chỉ là dữ liệu mẫu, không phải dữ liệu thật.
