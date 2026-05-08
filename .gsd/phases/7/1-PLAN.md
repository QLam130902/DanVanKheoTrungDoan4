---
phase: 7
plan: 1
wave: 1
---

# Plan 7.1: Dashboard Quản lý Bài viết cho Cán bộ

## Objective
Xây dựng giao diện Dashboard cho Cán bộ (OFFICER) để quản lý danh sách bài viết cá nhân, cho phép thực hiện các thao tác Sửa, Xóa và quản lý trạng thái hiển thị (Draft/Published).

## Context
- .gsd/SPEC.md
- .gsd/ARCHITECTURE.md
- frontend/src/pages/OfficerDashboard.jsx (Cần nâng cấp)
- backend/src/main/java/com/danvankheo/controllers/PostController.java
- backend/src/main/java/com/danvankheo/services/PostService.java

## Tasks

<task type="auto">
  <name>Nâng cấp Backend API cho Dashboard Cán bộ</name>
  <files>
    backend/src/main/java/com/danvankheo/controllers/PostController.java,
    backend/src/main/java/com/danvankheo/services/PostService.java,
    backend/src/main/java/com/danvankheo/repositories/PostRepository.java
  </files>
  <action>
    - Bổ sung endpoint GET /api/posts/my-posts để lấy danh sách bài viết của chính người dùng đang đăng nhập.
    - Bổ sung endpoint PUT /api/posts/{id} để cập nhật nội dung bài viết.
    - Bổ sung endpoint DELETE /api/posts/{id} để xóa bài viết.
    - Đảm bảo kiểm tra quyền sở hữu (chỉ cho phép sửa/xóa bài của chính mình hoặc nếu là ADMIN).
  </action>
  <verify>mvn test (hoặc kiểm tra curl endpoint mới)</verify>
  <done>Các endpoint CRUD bài viết hoạt động đúng phân quyền.</done>
</task>

<task type="auto">
  <name>Hoàn thiện giao diện OfficerDashboard.jsx</name>
  <files>
    frontend/src/pages/OfficerDashboard.jsx,
    frontend/src/services/post.service.js
  </files>
  <action>
    - Cập nhật post.service.js để hỗ trợ các hàm: getMyPosts(), updatePost(), deletePost().
    - Thiết kế bảng (Table) hiển thị danh sách bài viết với các cột: Tiêu đề, Chuyên mục, Ngày tạo, Trạng thái (Draft/Published).
    - Thêm các nút chức năng: Sửa (Điều hướng sang trang Edit), Xóa (Có confirm), Đổi trạng thái (Toggle Publish).
  </action>
  <verify>Chạy npm run dev và kiểm tra giao diện Dashboard Cán bộ.</verify>
  <done>Cán bộ có thể xem và quản lý danh sách bài viết của mình một cách trực quan.</done>
</task>

## Success Criteria
- [ ] Cán bộ lấy được danh sách bài viết cá nhân.
- [ ] Chức năng Xóa bài viết hoạt động với cảnh báo xác nhận.
- [ ] Trạng thái bài viết được cập nhật ngay lập tức trên UI sau khi thay đổi.
