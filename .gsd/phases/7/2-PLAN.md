---
phase: 7
plan: 2
wave: 1
---

# Plan 7.2: Dashboard Quản trị Hệ thống (Admin Only)

## Objective
Xây dựng trung tâm quản trị dành riêng cho ADMIN để quản lý danh sách người dùng (duyệt/khóa tài khoản) và quản lý danh mục tin bài (Category).

## Context
- .gsd/SPEC.md
- backend/src/main/java/com/danvankheo/controllers/AdminController.java (Cần tạo)
- backend/src/main/java/com/danvankheo/controllers/CategoryController.java
- frontend/src/pages/AdminDashboard.jsx (Cần tạo)

## Tasks

<task type="auto">
  <name>Xây dựng API Quản trị cho Admin</name>
  <files>
    backend/src/main/java/com/danvankheo/controllers/AdminController.java,
    backend/src/main/java/com/danvankheo/services/UserService.java,
    backend/src/main/java/com/danvankheo/controllers/CategoryController.java
  </action>
  <action>
    - Tạo AdminController với các endpoint: GET /api/admin/users (liệt kê user), PUT /api/admin/users/{id}/role (thay đổi quyền).
    - Cập nhật CategoryController để cho phép Admin thêm/sửa/xóa danh mục.
    - Đảm bảo tất cả endpoint trong AdminController đều được bảo vệ bởi @PreAuthorize("hasRole('ADMIN')").
  </action>
  <verify>Kiểm tra phân quyền Admin trên các endpoint mới.</verify>
  <done>Admin có thể truy xuất và thao tác trên dữ liệu người dùng/danh mục qua API.</done>
</task>

<task type="auto">
  <name>Xây dựng giao diện AdminDashboard.jsx</name>
  <files>
    frontend/src/pages/AdminDashboard.jsx,
    frontend/src/App.jsx
  </files>
  <action>
    - Tạo trang AdminDashboard.jsx với cấu trúc Tab: [Quản lý Người dùng] và [Quản lý Danh mục].
    - Tích hợp bảng hiển thị và các nút thao tác CRUD cho từng tab.
    - Cấu hình Route /admin-dashboard trong App.jsx với kiểm tra quyền Admin.
  </action>
  <verify>Đăng nhập bằng tài khoản Admin và truy cập /admin-dashboard.</verify>
  <done>Giao diện quản trị toàn diện dành cho Admin hoạt động ổn định.</done>
</task>

## Success Criteria
- [ ] Admin có thể xem danh sách tất cả tài khoản trong hệ thống.
- [ ] Admin có thể thêm mới hoặc xóa các chuyên mục bài viết.
- [ ] Người dùng không có quyền Admin bị chặn truy cập vào Dashboard này.
