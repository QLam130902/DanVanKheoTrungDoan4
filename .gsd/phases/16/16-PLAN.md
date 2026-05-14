---
phase: 16
plan: 1
wave: 1
---

# Plan 16.1: Tối ưu khoảng cách Top và Responsive Header

## Objective
Tinh chỉnh khoảng cách phía trên của trang chi tiết bài viết và tối ưu hóa hiển thị logo trên thiết bị di động (mobile) để đảm bảo giao diện cân đối và chuyên nghiệp.

## Context
- frontend/src/components/Layout.jsx
- frontend/src/components/Header.jsx
- frontend/src/pages/PostDetail.jsx

## Tasks

<task type="auto">
  <name>Giảm khoảng cách Top toàn cục và tinh chỉnh PostDetail</name>
  <files>frontend/src/components/Layout.jsx, frontend/src/pages/PostDetail.jsx</files>
  <action>
    - Trong `Layout.jsx`, thay đổi class `py-8` của thẻ `main` thành `pb-8 pt-0`. Điều này loại bỏ khoảng đệm phía trên mặc định, cho phép các trang con tự kiểm soát khoảng cách của mình.
    - Trong `PostDetail.jsx`, đảm bảo phần `pt-2` (hoặc giá trị tương đương) được áp dụng chính xác cho container chính để đạt được khoảng cách mong muốn là 2 đơn vị.
  </action>
  <verify>grep "pt-0" frontend/src/components/Layout.jsx</verify>
  <done>Khoảng cách phía trên của PostDetail được giảm xuống mức tối thiểu (2 đơn vị).</done>
</task>

<task type="auto">
  <name>Tối ưu Responsive Logo trên Header</name>
  <files>frontend/src/components/Header.jsx</files>
  <action>
    - Trong `Header.jsx`, tìm thẻ `Link` bao quanh logo.
    - Thay đổi class `w-[50%] md:w-[50%]` thành `w-full md:w-[50%]`. Điều này làm cho logo chiếm trọn chiều ngang trên mobile và giữ nguyên 50% trên desktop.
  </action>
  <verify>grep "w-full md:w-\[50%\]" frontend/src/components/Header.jsx</verify>
  <done>Logo hiển thị 100% chiều ngang trên thiết bị di động.</done>
</task>

## Success Criteria
- [ ] Khoảng cách phía trên của PostDetail gọn gàng hơn (mức 2).
- [ ] Logo Header hiển thị to rõ, chiếm hết chiều ngang trên mobile.
- [ ] Giao diện desktop không bị ảnh hưởng tiêu cực.
