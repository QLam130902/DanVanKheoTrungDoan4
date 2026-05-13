---
phase: 12
plan: 1
wave: 1
---

# Plan 12.1: Cập nhật định dạng ngày giờ chuẩn GMT+7

## Objective
Tạo một tiện ích chung để định dạng ngày giờ theo cấu trúc `Thứ Tư, 13/05/2026 | 08:59 GMT+7` và áp dụng trên toàn bộ các component ở giao diện người dùng (Header, PostDetail, Home, v.v.). Điều này giúp đồng bộ hóa thời gian trên toàn hệ thống và hiển thị chuyên nghiệp hơn.

## Context
- .gsd/SPEC.md
- frontend/src/components/Header.jsx
- frontend/src/pages/PostDetail.jsx
- frontend/src/pages/Home.jsx
- frontend/src/pages/OfficerDashboard.jsx
- frontend/src/components/CommentSection.jsx

## Tasks

<task type="auto">
  <name>Tạo tiện ích định dạng ngày giờ</name>
  <files>frontend/src/utils/dateFormatter.js</files>
  <action>
    - Tạo file mới `dateFormatter.js`.
    - Viết hàm `formatDateTimeVN(dateStr)` hoặc lấy ngày hiện tại nếu không truyền tham số.
    - Hàm cần chuyển đổi thời gian sang múi giờ VN (nếu cần thiết) và định dạng đúng theo yêu cầu: "Thứ [X], DD/MM/YYYY | HH:mm GMT+7". Chú ý viết hoa chữ cái đầu tiên của thứ (ví dụ: "Thứ Tư", không phải "Thứ tư").
    - Export hàm này.
  </action>
  <verify>cat frontend/src/utils/dateFormatter.js</verify>
  <done>Có hàm `formatDateTimeVN` hoàn chỉnh và xử lý đúng định dạng yêu cầu.</done>
</task>

<task type="auto">
  <name>Cập nhật Header và PostDetail</name>
  <files>
    frontend/src/components/Header.jsx
    frontend/src/pages/PostDetail.jsx
  </files>
  <action>
    - Trong `Header.jsx`: Xóa code lấy ngày mặc định của JS, import `formatDateTimeVN` và gọi hàm (không đối số) để hiển thị giờ hiện tại.
    - Trong `PostDetail.jsx`: Xóa hàm `formatDateVN` hiện tại, import `formatDateTimeVN` từ `utils/dateFormatter.js` và áp dụng cho `post.createdAt`.
  </action>
  <verify>grep "formatDateTimeVN" frontend/src/components/Header.jsx frontend/src/pages/PostDetail.jsx</verify>
  <done>Header và PostDetail hiển thị đúng chuẩn "Thứ Tư, 13/05/2026 | 08:59 GMT+7".</done>
</task>

<task type="auto">
  <name>Cập nhật Home, OfficerDashboard, và CommentSection</name>
  <files>
    frontend/src/pages/Home.jsx
    frontend/src/pages/OfficerDashboard.jsx
    frontend/src/components/CommentSection.jsx
  </files>
  <action>
    - Import và sử dụng `formatDateTimeVN` thay cho `new Date().toLocaleDateString()` hoặc `toLocaleString()` hiện tại.
    - Áp dụng vào phần ngày đăng bài của tin tức, tin nổi bật, bảng quản lý và thời gian bình luận.
  </action>
  <verify>grep "formatDateTimeVN" frontend/src/pages/Home.jsx frontend/src/pages/OfficerDashboard.jsx frontend/src/components/CommentSection.jsx</verify>
  <done>Tất cả các module đều sử dụng tiện ích mới, không còn dùng hàm Date() gốc để render UI.</done>
</task>

## Success Criteria
- [ ] Hàm tiện ích `dateFormatter.js` hoạt động chính xác.
- [ ] Header hiển thị thời gian hiện tại đúng yêu cầu.
- [ ] Chi tiết bài báo, trang chủ, dashboard, bình luận hiển thị đúng chuẩn GMT+7.
