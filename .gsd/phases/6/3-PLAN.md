---
phase: 6
plan: 3
wave: 2
---

# Plan 6.3: Comment System Implementation

## Objective
Triển khai hệ thống bình luận cho phép người dùng tương tác với bài báo.

## Context
- .gsd/phases/6/RESEARCH.md
- backend/src/main/java/com/danvankheo/models/Post.java

## Tasks

<task type="auto">
  <name>Xây dựng Backend cho Bình luận</name>
  <files>
    - backend/src/main/java/com/danvankheo/models/Comment.java
    - backend/src/main/java/com/danvankheo/repositories/CommentRepository.java
    - backend/src/main/java/com/danvankheo/controllers/CommentController.java
  </files>
  <action>
    - Tạo Entity Comment với các trường: id, content, createdAt, user (FK), post (FK).
    - Tạo Repository và Controller để xử lý POST (gửi bình luận) và GET (lấy bình luận theo bài viết).
    - Cấu hình bảo mật: GET cho phép permitAll(), POST yêu cầu authenticated().
  </action>
  <verify>Sử dụng Postman/Curl để POST thử một bình luận vào bài viết số 1.</verify>
  <done>Bình luận được lưu vào database và có thể truy vấn lại được.</done>
</task>

<task type="auto">
  <name>Giao diện Bình luận trên Frontend</name>
  <files>
    - frontend/src/pages/PostDetail.jsx
    - frontend/src/components/CommentSection.jsx
  </files>
  <action>
    - Tạo component CommentSection.jsx để hiển thị danh sách bình luận và form gửi bình luận mới.
    - Nhúng vào cuối trang PostDetail.jsx.
    - Chỉ hiển thị form gửi bình luận nếu người dùng đã đăng nhập.
  </action>
  <verify>Đăng nhập và gửi thử bình luận trên giao diện web.</verify>
  <done>Bình luận mới xuất hiện ngay lập tức sau khi gửi thành công.</done>
</task>

## Success Criteria
- [ ] Người dùng có thể thảo luận dưới mỗi bài báo.
- [ ] Hệ thống bảo mật ngăn chặn người lạ (không đăng nhập) gửi bình luận.
