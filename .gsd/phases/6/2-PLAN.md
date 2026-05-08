---
phase: 6
plan: 2
wave: 1
---

# Plan 6.2: Dynamic Navbar & Role-based Navigation

## Objective
Cập nhật thanh điều hướng để hiển thị các chức năng phù hợp với từng loại tài khoản người dùng.

## Context
- .gsd/SPEC.md
- frontend/src/components/Layout.jsx (hoặc Navbar.jsx)

## Tasks

<task type="auto">
  <name>Phân quyền hiển thị Navbar</name>
  <files>
    - frontend/src/components/Navbar.jsx
  </files>
  <action>
    - Sử dụng AuthService.getCurrentUser() để kiểm tra Role của người dùng hiện tại.
    - Nếu là ROLE_LOCAL: Hiển thị thêm nút "Gửi hỗ trợ dân vận" (liên kết tới /submit-request).
    - Nếu là ROLE_OFFICER hoặc ROLE_ADMIN: Hiển thị thêm nút "Quản trị tin bài" (liên kết tới /admin/posts).
    - Đảm bảo các nút này có style đồng nhất với Navbar hiện tại.
  </action>
  <verify>Đăng nhập bằng tài khoản 'canbo' và kiểm tra sự xuất hiện của nút Quản trị.</verify>
  <done>Navbar thay đổi linh hoạt theo vai trò người dùng sau khi đăng nhập.</done>
</task>

## Success Criteria
- [ ] Người dùng không cần tìm đường dẫn thủ công để vào trang chức năng của mình.
- [ ] Logic hiển thị hoạt động ngay lập tức sau khi đăng nhập.
