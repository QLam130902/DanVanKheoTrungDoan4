---
phase: 8
plan: 1
wave: 1
---

# Plan 8.1: Backend Infrastructure

## Objective
Thiết lập hạ tầng cần thiết để kết nối Spring Boot với Cloudinary.

## Context
- .gsd/SPEC.md
- backend/pom.xml
- backend/src/main/resources/application.properties

## Tasks

<task type="auto">
  <name>Thêm dependency Cloudinary</name>
  <files>backend/pom.xml</files>
  <action>
    Thêm dependency `cloudinary-http45` vào file pom.xml.
  </action>
  <verify>Chạy .\mvnw dependency:tree | Select-String cloudinary</verify>
  <done>Dependency Cloudinary xuất hiện trong danh sách quản lý của Maven.</done>
</task>

<task type="auto">
  <name>Cấu hình Cloudinary Bean</name>
  <files>
    backend/src/main/java/com/danvankheo/config/CloudinaryConfig.java
    backend/src/main/resources/application.properties
  </files>
  <action>
    - Tạo class CloudinaryConfig để đăng ký Bean Cloudinary.
    - Thêm các placeholder cho Cloudinary credentials trong application.properties.
  </action>
  <verify>Kiểm tra file CloudinaryConfig.java tồn tại và có các annotation @Configuration, @Bean.</verify>
  <done>Bean Cloudinary sẵn sàng để Dependency Injection.</done>
</task>

<task type="auto">
  <name>Xây dựng CloudinaryService</name>
  <files>backend/src/main/java/com/danvankheo/services/CloudinaryService.java</files>
  <action>
    Triển khai phương thức upload(MultipartFile file) trả về URL ảnh từ Cloudinary.
  </action>
  <verify>Kiểm tra code logic của CloudinaryService.</verify>
  <done>Service có khả năng upload file lên Cloudinary.</done>
</task>

## Success Criteria
- [ ] Dependency Cloudinary được cài đặt thành công.
- [ ] Cấu hình kết nối Cloudinary hoàn tất.
- [ ] CloudinaryService sẵn sàng hoạt động.
