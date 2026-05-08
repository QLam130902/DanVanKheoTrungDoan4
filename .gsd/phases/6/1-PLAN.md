---
phase: 6
plan: 1
wave: 1
---

# Plan 6.1: Post Detail View & Related Content

## Objective
Xây dựng trang xem chi tiết bài báo chuyên nghiệp, hiển thị nội dung phong phú và các bài viết liên quan.

## Context
- .gsd/SPEC.md
- .gsd/phases/6/RESEARCH.md
- frontend/src/pages/Home.jsx

## Tasks

<task type="auto">
  <name>Tạo API lấy chi tiết bài viết</name>
  <files>
    - backend/src/main/java/com/danvankheo/controllers/PostController.java
  </files>
  <action>
    - Thêm @GetMapping("/{id}") vào PostController để trả về thông tin chi tiết của một bài viết dựa trên ID.
    - Đảm bảo endpoint này permitAll().
  </action>
  <verify>curl -X GET http://localhost:8080/api/posts/1</verify>
  <done>API trả về đúng JSON của bài viết số 1.</done>
</task>

<task type="auto">
  <name>Xây dựng trang PostDetail.jsx</name>
  <files>
    - frontend/src/pages/PostDetail.jsx
    - frontend/src/App.jsx
  </files>
  <action>
    - Tạo trang PostDetail.jsx sử dụng useParams() để lấy ID.
    - Gọi API lấy dữ liệu và hiển thị tiêu đề, ngày đăng, tác giả và nội dung (sử dụng dangerouslySetInnerHTML cho content).
    - Style trang theo phong cách báo chí chính quy (Phông chữ rõ ràng, bố cục tập trung).
    - Đăng ký route /posts/:id trong App.jsx.
  </action>
  <verify>Truy cập http://localhost:5173/posts/1 trên trình duyệt.</verify>
  <done>Nội dung bài viết hiển thị đầy đủ và đẹp mắt.</done>
</task>

## Success Criteria
- [ ] Người dùng có thể xem chi tiết bất kỳ bài báo nào từ trang chủ.
- [ ] Nội dung Rich Text hiển thị đúng định dạng (bold, italic, images).
