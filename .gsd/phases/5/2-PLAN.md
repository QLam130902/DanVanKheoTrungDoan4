---
phase: 5
plan: 2
wave: 1
---

# Plan 5.2: Frontend - Authentication & Login

## Objective
Xây dựng giao diện đăng nhập và quản lý phiên làm việc của người dùng trên Frontend.

## Context
- frontend/src/App.jsx
- frontend/package.json (axios)

## Tasks

<task type="auto">
  <name>Triển khai AuthService và Login Page</name>
  <files>frontend/src/services/auth.service.js, frontend/src/pages/Login.jsx</files>
  <action>
    - Viết auth.service.js để gọi API signin và lưu JWT vào localStorage.
    - Xây dựng giao diện trang Login với phong cách quân đội (dùng tông màu đã tinh chỉnh ở Phase 4).
    - Thêm form validation cơ bản.
  </action>
  <verify>Kiểm tra xem sau khi login, thông tin user có được lưu vào LocalStorage không.</verify>
  <done>Người dùng có thể đăng nhập từ giao diện web.</done>
</task>

<task type="auto">
  <name>Cấu hình Router bảo mật</name>
  <files>frontend/src/App.jsx</files>
  <action>
    - Thêm route /login.
    - Cập nhật Header để hiển thị tên người dùng và nút Đăng xuất khi đã đăng nhập.
  </action>
  <verify>Đăng nhập -> Tên 'Quản trị viên' hoặc 'Cán bộ' hiện lên Header.</verify>
  <done>Giao diện phản ứng đúng với trạng thái đăng nhập.</done>
</task>

## Success Criteria
- [ ] Trang /login hoạt động mượt mà.
- [ ] Header hiển thị thông tin User sau khi login thành công.
