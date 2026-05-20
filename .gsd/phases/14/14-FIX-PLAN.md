---
phase: 14
plan: fix-featured-compact
wave: 1
gap_closure: true
---

# Fix Plan: Compact Featured Title

## Problem
Hộp nền và kích thước chữ tiêu đề tiêu điểm hiện tại quá lớn, che khuất nhiều diện tích của ảnh bìa. Cần thu gọn lại để giữ được vẻ đẹp của ảnh gốc mà vẫn đảm bảo tính dễ đọc.

## Tasks

<task type="auto">
  <name>Tinh chỉnh Layout Tiêu đề PostDetail</name>
  <files>frontend/src/pages/PostDetail.jsx</files>
  <action>
    - Giảm kích thước chữ của `h1` xuống `text-xl md:text-3xl`.
    - Thêm `text-justify` vào `h1`.
    - Thu nhỏ padding của hộp nền xuống `p-4` và `rounded-xl`.
    - Giảm `max-w-[90%]` xuống `max-w-[70%]` để tiết kiệm không gian ngang.
    - Thêm `mb-2` hoặc tương tự để hộp nền nằm gọn ở góc dưới.
  </action>
  <verify>grep "text-xl md:text-3xl" frontend/src/pages/PostDetail.jsx</verify>
  <done>Tiêu đề nhỏ gọn hơn, căn lề đều và hộp nền ôm sát chữ.</done>
</task>

## Success Criteria
- [ ] Tiêu đề chiếm ít diện tích ảnh bìa hơn đáng kể.
- [ ] Chữ được căn lề đều hai bên (justify).
- [ ] Ảnh bìa gốc hiện ra rõ nét hơn.
