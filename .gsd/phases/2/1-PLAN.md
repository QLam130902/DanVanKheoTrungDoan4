---
phase: 2
plan: 1
wave: 1
---

# Plan 2.1: UI Layout & Theme (News Style)

## Objective
Xây dựng khung giao diện và phong cách thiết kế mang bản sắc báo quân đội (qdnd.vn).

## Context
- .gsd/SPEC.md
- .gsd/phases/2/RESEARCH.md
- frontend/package.json

## Tasks

<task type="auto">
  <name>Cấu hình Tailwind CSS & Global Styles</name>
  <files>frontend/tailwind.config.js, frontend/src/index.css</files>
  <action>
    Cấu hình bảng màu chuẩn: Đỏ quân đội (#C4122E) và Vàng (#FFD700).
    Thiết lập font chữ và các style cơ bản cho tiêu đề báo chí.
  </action>
  <verify>Chạy frontend và kiểm tra màu sắc hiển thị trên trang mẫu.</verify>
  <done>Tailwind CSS được cấu hình với các màu thương hiệu.</done>
</task>

<task type="auto">
  <name>Tạo Component Header và Footer</name>
  <files>frontend/src/components/Header.jsx, frontend/src/components/Footer.jsx, frontend/src/components/Layout.jsx</files>
  <action>
    Thiết kế Header với logo, thanh tìm kiếm và menu điều hướng danh mục.
    Thiết kế Footer với thông tin đơn vị và liên kết quan trọng.
  </action>
  <verify>Kiểm tra Header/Footer hiển thị đúng trên trang chủ.</verify>
  <done>Layout cơ bản đã sẵn sàng.</done>
</task>

<task type="auto">
  <name>Tạo trang chủ News Home</name>
  <files>frontend/src/pages/Home.jsx, frontend/src/components/NewsCard.jsx</files>
  <action>
    Thiết kế cấu trúc trang chủ: Tin tiêu điểm (Featured), Tin mới nhất và các khối chuyên mục.
    Tạo component NewsCard để hiển thị tóm tắt tin bài.
  </action>
  <verify>Trang chủ hiển thị danh sách tin bài (dữ liệu mẫu).</verify>
  <done>Trang chủ mang phong cách báo chí đã hoàn thiện phần khung.</done>
</task>

## Success Criteria
- [ ] Giao diện mang đậm phong cách báo điện tử quân đội.
- [ ] Các thành phần Layout (Header, Footer) hoạt động ổn định.
- [ ] Trang chủ hiển thị đúng bố cục tin bài.
