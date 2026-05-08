---
phase: 3
plan: 2
wave: 1
---

# Plan 3.2: Officer Processing Module

## Objective
Cho phép Cán bộ xem và xử lý các yêu cầu hỗ trợ từ Địa phương.

## Context
- backend/src/main/java/com/danvankheo/controllers/RequestController.java
- frontend/src/pages/OfficerDashboard.jsx

## Tasks

<task type="auto">
  <name>Triển khai API xử lý yêu cầu (PUT /api/requests/{id}/status)</name>
  <files>backend/src/main/java/com/danvankheo/controllers/RequestController.java, backend/src/main/java/com/danvankheo/services/RequestService.java</files>
  <action>
    Tạo API cho phép Cán bộ cập nhật trạng thái (APPROVED, REJECTED, COMPLETED) và thêm phản hồi.
    Ràng buộc quyền: Chỉ nhóm OFFICER hoặc ADMIN mới được cập nhật trạng thái.
  </action>
  <verify>Sử dụng token OFFICER để cập nhật trạng thái một yêu cầu và kiểm tra sự thay đổi trong DB.</verify>
  <done>Trạng thái yêu cầu được cập nhật chính xác kèm phản hồi của Cán bộ.</done>
</task>

<task type="auto">
  <name>Giao diện Quản lý yêu cầu dân vận cho Cán bộ</name>
  <files>frontend/src/pages/ManageRequests.jsx</files>
  <action>
    Tạo bảng danh sách các yêu cầu PENDING.
    Thêm nút thao tác: Phê duyệt / Từ chối cho từng yêu cầu.
  </action>
  <verify>Truy cập trang quản lý yêu cầu và thực hiện phê duyệt thử một yêu cầu.</verify>
  <done>Cán bộ có thể quản lý danh sách yêu cầu tập trung.</done>
</task>

## Success Criteria
- [ ] Quy trình phê duyệt/từ chối yêu cầu hoạt động trơn tru.
- [ ] Backend kiểm soát quyền cập nhật trạng thái chặt chẽ.
