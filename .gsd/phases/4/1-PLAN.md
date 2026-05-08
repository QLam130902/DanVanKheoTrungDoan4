---
phase: 4
plan: 1
wave: 1
---

# Plan 4.1: UI/UX Refinement (Fonts & Colors)

## Objective
Tối ưu hóa hiển thị tiếng Việt bằng font Be Vietnam Pro và điều chỉnh hệ thống màu sắc sang tông Xanh lá quân đội (#454B1B) kết hợp thanh tiêu đề trắng.

## Context
- .gsd/SPEC.md
- frontend/src/index.css
- frontend/src/components/Header.jsx
- frontend/src/components/NewsCard.jsx

## Tasks

<task type="auto">
  <name>Cập nhật Font và Hệ màu trong index.css</name>
  <files>frontend/src/index.css</files>
  <action>
    - Import font "Be Vietnam Pro" từ Google Fonts.
    - Cập nhật biến --font-sans và --font-serif sử dụng "Be Vietnam Pro".
    - Thay đổi giá trị --color-army-dark thành #454B1B (Xanh lá quân đội).
    - Thêm biến --color-army-black: #1A1A1A (nếu vẫn cần màu đen nhẹ).
  </action>
  <verify>Kiểm tra nội dung file index.css có chứa @import và mã màu mới.</verify>
  <done>Font mới và màu xanh lá quân đội được định nghĩa trong hệ thống CSS.</done>
</task>

<task type="auto">
  <name>Điều chỉnh Header và các thành phần màu sắc</name>
  <files>
    frontend/src/components/Header.jsx
    frontend/src/components/NewsCard.jsx
  </files>
  <action>
    - Trong Header.jsx: Thay đổi Top Bar từ "bg-army-dark text-white" thành "bg-white text-army-dark border-b border-gray-100".
    - Đảm bảo các liên kết "Đăng nhập", "Liên hệ" trong Top Bar hiển thị rõ trên nền trắng.
    - Kiểm tra NewsCard.jsx và các thành phần khác để thay thế màu đen thuần bằng army-dark (Xanh lá mới).
  </action>
  <verify>Mở giao diện localhost:5173 và kiểm tra màu thanh Top-bar.</verify>
  <done>Thanh Top-bar màu trắng, các thành phần màu đen đã chuyển sang màu xanh lá quân đội.</done>
</task>

## Success Criteria
- [ ] Chữ "cầu", "khắp" và các ký tự tiếng Việt hiển thị mượt mà, không bị nhảy dấu.
- [ ] Thanh trên cùng có nền trắng, chữ xanh lá quân đội.
- [ ] Tổng thể giao diện mang đậm bản sắc quân đội với tông xanh đặc trưng.
