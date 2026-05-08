---
phase: 8
plan: 2
wave: 1
---

# Plan 8.2: Upload API & Security

## Objective
Tạo endpoint API an toàn để Frontend có thể tải ảnh lên.

## Context
- .gsd/phases/8/RESEARCH.md
- backend/src/main/java/com/danvankheo/controllers/MediaController.java
- backend/src/main/java/com/danvankheo/security/WebSecurityConfig.java

## Tasks

<task type="auto">
  <name>Tạo MediaController</name>
  <files>backend/src/main/java/com/danvankheo/controllers/MediaController.java</files>
  <action>
    - Tạo endpoint POST `/api/media/upload`.
    - Sử dụng @RequestParam("file") MultipartFile file.
    - Gọi CloudinaryService để upload và trả về JSON chứa URL.
  </action>
  <verify>Kiểm tra endpoint /api/media/upload có tồn tại trong code.</verify>
  <done>API upload sẵn sàng tiếp nhận dữ liệu từ Frontend.</done>
</task>

<task type="auto">
  <name>Bảo mật endpoint Media</name>
  <files>backend/src/main/java/com/danvankheo/security/WebSecurityConfig.java</files>
  <action>
    - Cấp quyền truy cập cho OFFICER và ADMIN vào endpoint `/api/media/**`.
    - Đảm bảo người dùng thường không thể upload ảnh bừa bãi.
  </action>
  <verify>Kiểm tra WebSecurityConfig có quy định quyền cho /api/media/upload.</verify>
  <done>Endpoint được bảo vệ bởi Spring Security.</done>
</task>

## Success Criteria
- [ ] API /api/media/upload hoạt động đúng thiết kế.
- [ ] Chỉ người dùng có thẩm quyền (Officer/Admin) mới có thể upload media.
