---
phase: 15
plan: 1
wave: 1
---

# Plan 15.1: Sticky Top-bar cho Header

## Objective
Làm cho thanh điều hướng (top-bar) dính ở trên đầu màn hình khi cuộn trang, trong khi phần logo vẫn cuộn đi. Điều này đạt được bằng cách đảm bảo thanh `nav` là một sibling trực tiếp của các nội dung chính trong Layout, thay vì bị giới hạn bởi một thẻ `header` cha có chiều cao hạn chế.

## Context
- frontend/src/components/Header.jsx

## Tasks

<task type="auto">
  <name>Điều chỉnh cấu trúc Header để hỗ trợ Sticky</name>
  <files>frontend/src/components/Header.jsx</files>
  <action>
    - Thay thế thẻ `<header className="w-full">` bằng một `Fragment` (`<>...</>`) hoặc một `div` không giới hạn luồng của phần sticky.
    - Việc sử dụng `Fragment` sẽ làm cho thẻ `nav` trở thành sibling trực tiếp của thẻ `main` trong `Layout.jsx` (thông qua `Header`), giúp thuộc tính `sticky` hoạt động trên toàn bộ chiều dài của trang.
    - Đảm bảo thanh `nav` vẫn giữ nguyên các class `sticky top-0 z-50`.
  </action>
  <verify>grep -E "sticky|nav" frontend/src/components/Header.jsx</verify>
  <done>Thanh nav có thể dính trên đầu màn hình khi cuộn qua phần logo.</done>
</task>

## Success Criteria
- [ ] Phần Logo cuộn đi khi người dùng cuộn xuống.
- [ ] Thanh Top-bar (màu đỏ) dính chặt ở trên đầu màn hình ngay khi Logo biến mất.
- [ ] Các menu và dropdown trên thanh Top-bar vẫn hoạt động bình thường.
