---
phase: 13
plan: fix-sidebar-overflow
wave: 1
gap_closure: true
---

# Fix Plan: Sidebar Title Overflow

## Problem
Class `line-clamp-3` và `overflow-hidden` không đủ để cắt bỏ hoàn toàn dòng thứ 4 trong một số trường hợp do sự tính toán chiều cao dòng (`leading-snug`) của trình duyệt. Điều này để lại các "vết" của dòng tiếp theo ở phía dưới tiêu đề.

## Tasks

<task type="auto">
  <name>Áp dụng giải pháp CSS triệt để cho Sidebar</name>
  <files>frontend/src/pages/PostDetail.jsx</files>
  <action>
    - Chuyển từ `line-clamp-3` sang `line-clamp-2`. Điều này vừa giúp sidebar gọn gàng hơn, vừa giảm thiểu nguy cơ rò rỉ dòng tiếp theo do box sidebar khá hẹp.
    - Đồng thời, thêm style `max-height` cố định cho thẻ `h4` để đảm bảo trình duyệt cắt bỏ mọi pixel thừa.
    - Sử dụng class `leading-5` thay cho `leading-snug` để có chiều cao dòng ổn định (1.25rem = 20px).
    - Đặt `max-h-[40px]` (tương đương 2 dòng * 20px).
  </action>
  <verify>grep "line-clamp-2" frontend/src/pages/PostDetail.jsx</verify>
  <done>Thẻ h4 tiêu đề sidebar sử dụng `line-clamp-2`, `leading-5` và `max-h-[40px]`.</done>
</task>

## Success Criteria
- [ ] Tiêu đề hiển thị tối đa 2 dòng sạch sẽ.
- [ ] Không còn dấu vết của các dòng bên dưới peeking qua.
