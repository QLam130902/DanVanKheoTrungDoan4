---
phase: 1
plan: 3
wave: 2
---

# Plan 1.3: Auth & Security Foundation

## Objective
Thiết lập cơ chế bảo mật stateless sử dụng Spring Security và JWT.

## Context
- backend/pom.xml
- .gsd/SPEC.md

## Tasks

<task type="auto">
  <name>Cấu hình Spring Security & JWT</name>
  <files>backend/src/main/java/com/danvankheo/security/*.java</files>
  <action>
    Triển khai SecurityConfig (FilterChain), JwtUtils (sinh/verify token), và JwtAuthenticationFilter.
    Cấu hình BCryptPasswordEncoder cho mật khẩu.
  </action>
  <verify>Gửi yêu cầu đến một endpoint được bảo vệ mà không có token, kỳ vọng nhận 401/403.</verify>
  <done>Hệ thống bảo mật hoạt động, chặn các truy cập trái phép.</done>
</task>

<task type="auto">
  <name>Triển khai API Auth (Login/Register)</name>
  <files>backend/src/main/java/com/danvankheo/controllers/AuthController.java, backend/src/main/java/com/danvankheo/services/AuthService.java</files>
  <action>
    Tạo API /api/auth/login và /api/auth/register.
    Xử lý xác thực người dùng và trả về JWT.
  </action>
  <verify>Sử dụng cURL hoặc Postman để gọi API login và nhận về JWT token.</verify>
  <done>Người dùng có thể đăng nhập và nhận token hợp lệ.</done>
</task>

## Success Criteria
- [ ] JWT được tích hợp thành công.
- [ ] API đăng nhập/đăng ký hoạt động ổn định.
