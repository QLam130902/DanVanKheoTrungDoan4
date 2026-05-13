---
phase: 14
plan: 1
wave: 1
---

# Plan 14.1: Tối ưu hiển thị ảnh bìa và tiêu đề tiêu điểm

## Objective
Loại bỏ hiệu ứng làm tối ảnh bìa trong trang chi tiết bài viết và thêm một lớp nền bán trong suốt bao quanh tiêu đề để đảm bảo chữ vẫn nổi bật trên nền ảnh sáng gốc.

## Context
- frontend/src/pages/PostDetail.jsx

## Tasks

<task type="auto">
  <name>Chỉnh sửa Layout Ảnh bìa PostDetail</name>
  <files>frontend/src/pages/PostDetail.jsx</files>
  <action>
    - Tại phần hiển thị ảnh bìa (`PostDetail.jsx` khoảng dòng 91-100):
    - Xóa class `opacity-90` khỏi thẻ `img`.
    - Thay thế class `bg-gradient-to-t from-black/90 via-black/40 to-transparent` của div overlay bằng các class layout thuần túy (ví dụ: giữ nguyên `flex flex-col justify-end p-6 md:p-10`).
    - Bao bọc thẻ `h1` bằng một `div` hoặc thêm vào chính `h1` các class: `bg-black/40 backdrop-blur-md p-6 rounded-2xl max-w-[90%] w-fit`. Điều này tạo ra một "hộp chứa" bán trong suốt chỉ cho phần text.
  </action>
  <verify>grep "backdrop-blur-md" frontend/src/pages/PostDetail.jsx</verify>
  <done>Ảnh bìa sáng gốc và tiêu đề có lớp nền bán trong suốt bao quanh.</done>
</task>

## Success Criteria
- [ ] Ảnh bìa hiển thị đúng độ sáng gốc (không bị đè gradient toàn bộ).
- [ ] Tiêu đề có lớp nền tối bán trong suốt để dễ đọc.
- [ ] Giao diện vẫn đảm bảo tính thẩm mỹ và hiện đại.
