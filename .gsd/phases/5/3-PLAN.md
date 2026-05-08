---
phase: 5
plan: 3
wave: 2
---

# Plan 5.3: CMS - News Management Dashboard

## Objective
Cho phép Cán bộ đăng bài viết thực tế với trình soạn thảo văn bản và hiển thị lên trang chủ.

## Context
- frontend/src/pages/CreatePost.jsx
- backend/src/main/java/com/danvankheo/controllers/PostController.java

## Tasks

<task type="auto">
  <name>Xây dựng Form đăng bài với Rich Text Editor</name>
  <files>frontend/src/pages/CreatePost.jsx</files>
  <action>
    - Tích hợp react-quill làm trình soạn thảo.
    - Gửi request POST /api/posts đính kèm JWT Token trong Header.
    - Redirect về trang chủ sau khi đăng bài thành công.
  </action>
  <verify>Đăng một bài viết mới và kiểm tra xem có lưu được vào Database không.</verify>
  <done>Cán bộ có thể tự đăng bài viết mới.</done>
</task>

<task type="auto">
  <name>Hiển thị bài viết thực tế từ Database</name>
  <files>frontend/src/pages/Home.jsx</files>
  <action>
    - Thay thế mock data bằng việc gọi API GET /api/posts.
    - Đảm bảo các bài viết mới nhất luôn hiện lên trên cùng.
  </action>
  <verify>Trang chủ hiển thị đúng bài viết vừa được đăng thay vì bài mẫu.</verify>
  <done>Hệ thống hoạt động với dữ liệu thực tế 100%.</done>
</task>

## Success Criteria
- [ ] Cán bộ đăng được bài viết có định dạng (bold, italic, images...).
- [ ] Trang chủ tự động cập nhật bài mới nhất.
