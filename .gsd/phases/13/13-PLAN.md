---
phase: 13
plan: 1
wave: 1
---

# Plan 13.1: Sửa lỗi hiển thị tiêu đề Sidebar (PostDetail)

## Objective
Khắc phục lỗi hiển thị tiêu đề bị "thừa" một phần nội dung ở phía dưới trong các danh sách sidebar của trang chi tiết bài viết. Sử dụng `overflow-hidden` kết hợp với `line-clamp` để đảm bảo nội dung không bị rò rỉ ra ngoài khung quy định.

## Context
- frontend/src/pages/PostDetail.jsx

## Tasks

<task type="auto">
  <name>Fix overflow tiêu đề Sidebar</name>
  <files>frontend/src/pages/PostDetail.jsx</files>
  <action>
    - Tìm đến các thẻ `h4` hiển thị tiêu đề bài viết trong sidebar (cả phần "Tin mới nhất" và "Tin xem nhiều").
    - Thêm class `overflow-hidden` vào thẻ `h4` để đảm bảo `line-clamp-3` hoạt động triệt để và không để lộ phần đỉnh của dòng thứ 4.
  </action>
  <verify>grep "overflow-hidden" frontend/src/pages/PostDetail.jsx</verify>
  <done>Thẻ h4 chứa tiêu đề trong sidebar có class `overflow-hidden` và `line-clamp-3`.</done>
</task>

## Success Criteria
- [ ] Tiêu đề trong sidebar không còn bị hiển thị thừa nội dung ở phía dưới.
- [ ] Line-clamp 3 dòng vẫn hoạt động bình thường với dấu ba chấm.
