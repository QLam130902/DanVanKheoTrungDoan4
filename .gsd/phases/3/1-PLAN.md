---
phase: 3
plan: 1
wave: 1
---

# Plan 3.1: Locality Submission Module

## Objective
Cho phép người dùng nhóm Địa phương gửi yêu cầu hỗ trợ dân vận thông qua hệ thống.

## Context
- .gsd/SPEC.md
- .gsd/phases/3/RESEARCH.md
- backend/src/main/java/com/danvankheo/models/MassMobilizationRequest.java

## Tasks

<task type="auto">
  <name>Triển khai API gửi yêu cầu (POST /api/requests)</name>
  <files>backend/src/main/java/com/danvankheo/controllers/RequestController.java, backend/src/main/java/com/danvankheo/services/RequestService.java, backend/src/main/java/com/danvankheo/dto/MobilizationRequest.java</files>
  <action>
    Tạo DTO MobilizationRequest để nhận dữ liệu từ frontend.
    Triển khai Service để lưu yêu cầu mới vào Database với trạng thái mặc định là PENDING.
    Ràng buộc quyền: Chỉ nhóm LOCAL mới được tạo yêu cầu.
  </action>
  <verify>Sử dụng Postman để gửi một POST request với token của user LOCAL và kiểm tra bản ghi trong DB.</verify>
  <done>Yêu cầu mới được lưu vào bảng mobilization_requests thành công.</done>
</task>

<task type="auto">
  <name>Tạo Giao diện Form gửi yêu cầu</name>
  <files>frontend/src/pages/SubmitRequest.jsx</files>
  <action>
    Thiết kế form bao gồm: Tiêu đề, Nội dung chi tiết, Loại hình hỗ trợ.
    Tích hợp Axios để gửi dữ liệu lên Backend.
  </action>
  <verify>Nhập liệu vào form và nhấn gửi, kiểm tra thông báo thành công.</verify>
  <done>Người dùng địa phương có thể gửi yêu cầu trực tiếp từ trình duyệt.</done>
</task>

## Success Criteria
- [ ] Backend xử lý lưu trữ yêu cầu dân vận thành công.
- [ ] Giao diện form gửi yêu cầu trực quan, dễ sử dụng.
