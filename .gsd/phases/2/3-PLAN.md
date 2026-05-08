---
phase: 2
plan: 3
wave: 2
---

# Plan 2.3: CMS Interface (Officer Dashboard)

## Objective
Xây dựng giao diện quản lý dành cho Cán bộ biên tập tin bài.

## Context
- .gsd/phases/2/1-PLAN.md
- frontend/package.json

## Tasks

<task type="auto">
  <name>Tạo Officer Dashboard Skeleton</name>
  <files>frontend/src/pages/OfficerDashboard.jsx, frontend/src/components/AdminSidebar.jsx</files>
  <action>
    Thiết kế trang quản lý danh sách tin bài.
    Sử dụng bảng để hiển thị các bài viết và trạng thái.
  </action>
  <verify>Truy cập vào trang dashboard hiển thị đúng danh sách tin.</verify>
  <done>Giao diện quản lý cơ bản đã sẵn sàng.</done>
</task>

<task type="auto">
  <name>Tạo Form Đăng bài với Rich Text Editor</name>
  <files>frontend/src/pages/CreatePost.jsx</files>
  <action>
    Tích hợp thư viện soạn thảo văn bản (như React-Quill).
    Kết nối form với API để tạo bài viết mới.
  </action>
  <verify>Soạn thảo và đăng thử một bài viết, kiểm tra hiển thị trên trang chủ.</verify>
  <done>Cán bộ có thể tự đăng tin bài lên hệ thống.</done>
</task>

## Success Criteria
- [ ] Cán bộ có dashboard riêng để quản lý nội dung.
- [ ] Chức năng đăng bài hỗ trợ định dạng văn bản phong phú.
