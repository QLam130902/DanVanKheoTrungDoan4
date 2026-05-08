---
phase: 7
plan: 3
wave: 2
---

# Plan 7.3: Tính năng Preview và Tối ưu hóa Điều hướng

## Objective
Hoàn thiện tính năng Xem trước (Preview) bài viết trong trang soạn thảo và đồng bộ hóa hệ thống điều hướng (Navbar/Sidebar) để thuận tiện cho việc chuyển đổi giữa các view Quản trị và Trang chủ.

## Context
- frontend/src/pages/CreatePost.jsx
- frontend/src/pages/EditPost.jsx (Cần tạo)
- frontend/src/components/Navbar.jsx
- frontend/src/components/Sidebar.jsx (Cần tạo cho trang Quản trị)

## Tasks

<task type="auto">
  <name>Triển khai tính năng Preview trong Editor</name>
  <files>
    frontend/src/pages/CreatePost.jsx,
    frontend/src/pages/EditPost.jsx
  </files>
  <action>
    - Thêm chế độ "Preview Mode" trong trang soạn thảo (sử dụng Modal hoặc Tab).
    - Render nội dung HTML từ Editor vào giao diện giả lập trang chi tiết bài viết để người dùng kiểm tra định dạng/ảnh trước khi đăng.
    - Tạo trang EditPost.jsx dựa trên CreatePost.jsx nhưng hỗ trợ load dữ liệu cũ để sửa.
  </action>
  <verify>Mở trang Tạo bài viết, nhập nội dung và nhấn nút Preview.</verify>
  <done>Người dùng có thể thấy trước bài viết hiển thị như thế nào trên trang chủ.</done>
</task>

<task type="auto">
  <name>Xây dựng Sidebar và Đồng bộ Navbar</name>
  <files>
    frontend/src/components/Sidebar.jsx,
    frontend/src/components/Navbar.jsx,
    frontend/src/components/Layout.jsx
  </files>
  <action>
    - Tạo Sidebar dành riêng cho các trang Dashboard (Officer/Admin) để chứa các menu quản trị nhanh.
    - Cập nhật Navbar để hiển thị nút "Quay lại Trang chủ" khi đang ở Dashboard và ngược lại.
    - Tối ưu hóa UI để Sidebar tự động ẩn/hiện trên mobile.
  </action>
  <verify>Chuyển đổi giữa Trang chủ và Dashboard, kiểm tra các liên kết điều hướng.</verify>
  <done>Hệ thống điều hướng chuyên nghiệp, giúp người dùng quản trị dễ dàng thao tác.</done>
</task>

## Success Criteria
- [ ] Tính năng Preview hiển thị đúng định dạng Rich Text và hình ảnh Base64.
- [ ] Trang Chỉnh sửa bài viết (Edit) hoạt động tốt với dữ liệu từ DB.
- [ ] Sidebar giúp chuyển đổi nhanh giữa các mục quản lý bài viết, người dùng, danh mục.
