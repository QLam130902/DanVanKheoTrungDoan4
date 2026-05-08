---
phase: 2
plan: 2
wave: 1
---

# Plan 2.2: News API Implementation

## Objective
Triển khai các API nghiệp vụ để quản lý danh mục và bài viết.

## Context
- backend/pom.xml
- backend/src/main/java/com/danvankheo/models/*.java

## Tasks

<task type="auto">
  <name>Triển khai Category API</name>
  <files>backend/src/main/java/com/danvankheo/controllers/CategoryController.java, backend/src/main/java/com/danvankheo/services/CategoryService.java</files>
  <action>
    Tạo API lấy danh sách danh mục và quản lý danh mục (CRUD).
  </action>
  <verify>GET /api/categories trả về danh sách danh mục.</verify>
  <done>API Category hoạt động.</done>
</task>

<task type="auto">
  <name>Triển khai Post API (News)</name>
  <files>backend/src/main/java/com/danvankheo/controllers/PostController.java, backend/src/main/java/com/danvankheo/services/PostService.java, backend/src/main/java/com/danvankheo/dto/PostRequest.java</files>
  <action>
    Triển khai CRUD cho bài viết.
    Hỗ trợ phân trang và lọc theo danh mục.
    Tích hợp kiểm tra quyền (chỉ OFFICER/ADMIN mới được đăng/sửa).
  </action>
  <verify>Sử dụng Postman để tạo bài viết mới và kiểm tra trong DB.</verify>
  <done>API Post hoạt động với đầy đủ tính năng CRUD và phân quyền.</done>
</task>

## Success Criteria
- [ ] Backend có khả năng lưu trữ và cung cấp tin bài.
- [ ] Hệ thống phân quyền được áp dụng đúng cho API đăng bài.
