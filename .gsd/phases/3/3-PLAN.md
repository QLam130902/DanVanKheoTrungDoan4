---
phase: 3
plan: 3
wave: 2
---

# Plan 3.3: Request History & Tracking

## Objective
Cho phép Địa phương theo dõi lịch sử và tiến độ của các yêu cầu đã gửi.

## Context
- frontend/src/pages/SubmitRequest.jsx
- backend/src/main/java/com/danvankheo/controllers/RequestController.java

## Tasks

<task type="auto">
  <name>Giao diện Lịch sử yêu cầu cho Địa phương</name>
  <files>frontend/src/pages/LocalityHistory.jsx</files>
  <action>
    Tạo trang hiển thị danh sách các yêu cầu mà user LOCAL hiện tại đã gửi.
    Hiển thị trạng thái màu sắc tương ứng (Vàng: Chờ, Xanh: Đã duyệt, Đỏ: Từ chối).
  </action>
  <verify>Đăng nhập bằng user LOCAL và kiểm tra danh sách yêu cầu cá nhân.</verify>
  <done>Địa phương có thể tự theo dõi tiến độ các đề xuất của mình.</done>
</task>

<task type="auto">
  <name>Trang chi tiết Yêu cầu (Request Details)</name>
  <files>frontend/src/pages/RequestDetails.jsx</files>
  <action>
    Thiết kế trang xem chi tiết toàn bộ nội dung yêu cầu, tiến độ và phản hồi từ đơn vị.
  </action>
  <verify>Nhấn vào một yêu cầu từ danh sách và kiểm tra thông tin chi tiết hiển thị đầy đủ.</verify>
  <done>Thông tin yêu cầu được hiển thị minh bạch cho cả hai phía.</done>
</task>

## Success Criteria
- [ ] Tính minh bạch của quy trình dân vận được đảm bảo.
- [ ] Người dùng dễ dàng tra cứu lại lịch sử tương tác.
