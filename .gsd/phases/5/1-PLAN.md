---
phase: 5
plan: 1
wave: 1
---

# Plan 5.1: Backend - Authentication API

## Objective
Hoàn thiện các endpoint đăng nhập để Cán bộ có thể lấy được JWT Token.

## Context
- .gsd/SPEC.md
- backend/src/main/java/com/danvankheo/security/WebSecurityConfig.java
- backend/src/main/java/com/danvankheo/models/User.java

## Tasks

<task type="auto">
  <name>Tạo DTO cho Authentication</name>
  <files>backend/src/main/java/com/danvankheo/dto/LoginRequest.java, backend/src/main/java/com/danvankheo/dto/JwtResponse.java</files>
  <action>
    - Tạo LoginRequest (username, password).
    - Tạo JwtResponse (token, id, username, email, roles).
  </action>
  <verify>Kiểm tra các file DTO đã được tạo đúng cấu trúc.</verify>
  <done>Có đầy đủ các lớp truyền tải dữ liệu cho Auth.</done>
</task>

<task type="auto">
  <name>Triển khai AuthController</name>
  <files>backend/src/main/java/com/danvankheo/controllers/AuthController.java</files>
  <action>
    - Viết endpoint /api/auth/signin (POST).
    - Sử dụng AuthenticationManager để xác thực username/password.
    - Trả về JwtResponse chứa token nếu thành công.
  </action>
  <verify>Sử dụng Curl hoặc Postman để test login với tài khoản 'canbo' và mật khẩu '123456'.</verify>
  <done>Endpoint /api/auth/signin hoạt động và trả về JWT hợp lệ.</done>
</task>

## Success Criteria
- [ ] Login thành công trả về HTTP 200 và JWT Token.
- [ ] Login sai trả về HTTP 401.
