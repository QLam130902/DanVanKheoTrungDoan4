---
phase: 1
plan: 2
wave: 1
---

# Plan 1.2: Database & Domain Models

## Objective
Thiết kế và triển khai cấu trúc cơ sở dữ liệu cùng các lớp Entity trong Spring Boot.

## Context
- .gsd/phases/1/RESEARCH.md
- backend/pom.xml

## Tasks

<task type="auto">
  <name>Triển khai các Entity và Repository</name>
  <files>backend/src/main/java/com/danvankheo/models/*.java, backend/src/main/java/com/danvankheo/repositories/*.java</files>
  <action>
    Tạo các lớp thực thể: User, Role, Post, Category, Request.
    Thiết lập mối quan hệ (ManyToOne, OneToMany) giữa các thực thể.
    Tạo các JpaRepository tương ứng.
  </action>
  <verify>mvn -f backend/pom.xml test-compile</verify>
  <done>Các lớp Entity và Repository được khởi tạo chính xác.</done>
</task>

<task type="auto">
  <name>Cấu hình Database Migration (Schema SQL)</name>
  <files>backend/src/main/resources/schema.sql</files>
  <action>
    Viết file SQL khởi tạo cấu trúc bảng và chèn dữ liệu mẫu cho các Role (ADMIN, OFFICER, LOCAL, USER).
  </action>
  <verify>Kiểm tra bảng trong MySQL sau khi chạy backend.</verify>
  <done>Cơ sở dữ liệu có đầy đủ các bảng và dữ liệu mẫu Role.</done>
</task>

## Success Criteria
- [ ] Database schema khớp với thiết kế trong RESEARCH.md.
- [ ] Backend có các lớp Domain sẵn sàng cho Business Logic.
