---
phase: 1
plan: 1
wave: 1
---

# Plan 1.1: Project Skeleton & Environment

## Objective
Khởi tạo cấu trúc thư mục cho cả Backend và Frontend, thiết lập môi trường cơ sở dữ liệu với Docker.

## Context
- .gsd/SPEC.md
- .gsd/phases/1/RESEARCH.md

## Tasks

<task type="auto">
  <name>Khởi tạo Backend Spring Boot</name>
  <files>backend/pom.xml, backend/src/main/resources/application.yml</files>
  <action>
    Tạo cấu trúc thư mục 'backend' và khởi tạo dự án Maven với Spring Boot 3.4.3.
    Thêm các dependency: web, jpa, mysql, security, lombok, validation.
  </action>
  <verify>mvn -f backend/pom.xml clean compile</verify>
  <done>Backend có thể compile thành công.</done>
</task>

<task type="auto">
  <name>Khởi tạo Frontend React Vite</name>
  <files>frontend/package.json, frontend/index.html</files>
  <action>
    Sử dụng 'npm create vite@latest' để tạo thư mục 'frontend' với template React.
    Cài đặt Tailwind CSS và cấu hình cơ bản.
  </action>
  <verify>cd frontend && npm install && npm run build</verify>
  <done>Frontend có thể build thành công.</done>
</task>

<task type="auto">
  <name>Thiết lập Docker Compose cho MySQL</name>
  <files>docker-compose.yml</files>
  <action>
    Tạo file docker-compose.yml để chạy MySQL 8.0 cho môi trường phát triển local.
  </action>
  <verify>docker compose up -d</verify>
  <done>Container MySQL chạy thành công và có thể kết nối.</done>
</task>

## Success Criteria
- [ ] Cấu trúc thư mục dự án được thiết lập (backend/, frontend/).
- [ ] Backend và Frontend đều có thể build/compile cơ bản.
- [ ] Cơ sở dữ liệu sẵn sàng hoạt động.
