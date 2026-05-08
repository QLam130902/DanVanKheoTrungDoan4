---
phase: 8
plan: 3
wave: 2
---

# Plan 8.3: Frontend Integration

## Objective
Nâng cấp giao diện soạn thảo để hỗ trợ người dùng tải ảnh từ máy tính.

## Context
- frontend/src/pages/CreatePost.jsx
- frontend/src/pages/EditPost.jsx
- frontend/src/services/post.service.js

## Tasks

<task type="auto">
  <name>Thêm Media Service</name>
  <files>frontend/src/services/media.service.js</files>
  <action>
    Tạo service mới để gọi API `/api/media/upload` bằng Axios với `multipart/form-data`.
  </action>
  <verify>Kiểm tra file media.service.js có phương thức uploadImage.</verify>
  <done>Frontend có khả năng giao tiếp với API upload.</done>
</task>

<task type="auto">
  <name>Nâng cấp giao diện Editor</name>
  <files>
    frontend/src/pages/CreatePost.jsx
    frontend/src/pages/EditPost.jsx
  </files>
  <action>
    - Thay thế ô nhập URL ảnh bằng bộ chọn file (Input type="file").
    - Thực hiện upload ngay khi chọn file hoặc khi nhấn lưu.
    - Hiển thị loading khi đang tải ảnh lên Cloudinary.
  </action>
  <verify>Kiểm tra giao diện có input file và logic handleImageUpload.</verify>
  <done>Người dùng có thể chọn ảnh từ máy tính để làm ảnh bìa bài viết.</done>
</task>

## Success Criteria
- [ ] Giao diện soạn thảo hỗ trợ tải ảnh trực tiếp.
- [ ] Ảnh sau khi tải lên hiển thị đúng trong bài viết.
- [ ] Quy trình upload mượt mà, có thông báo trạng thái.
