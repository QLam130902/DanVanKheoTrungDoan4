---
phase: 10
plan: 1
wave: 1
---

# Plan 10.1: Tinh chỉnh Typography và Hiển thị Hình ảnh

## Objective
Cập nhật font chữ nội dung bài báo sang "Be Vietnam Pro" để đồng bộ với hệ thống và tối ưu hóa hiển thị hình ảnh (đầy chiều rộng, không móp méo) trong trang chi tiết bài viết.

## Context
- .gsd/ROADMAP.md
- frontend/src/components/TiptapEditor.css
- frontend/src/index.css

## Tasks

<task type="auto">
  <name>Cập nhật Typography và Image Styling</name>
  <files>
    <file>frontend/src/components/TiptapEditor.css</file>
  </files>
  <action>
    1. Thay thế font-family 'Merriweather', 'Georgia', serif thành 'Be Vietnam Pro', sans-serif trong các class .tiptap-content và .article-content.
    2. Cập nhật CSS cho hình ảnh (.article-content img và .article-content figure img) để đảm bảo width: 100% và height: auto (giữ tỉ lệ cạnh huyền).
    3. Đảm bảo text-align: justify vẫn được duy trì cho nội dung bài báo.
  </action>
  <verify>Kiểm tra nội dung file frontend/src/components/TiptapEditor.css xem đã đổi font và cấu hình ảnh chưa.</verify>
  <done>
    - font-family trong .tiptap-content và .article-content là 'Be Vietnam Pro'.
    - Tất cả ảnh trong .article-content có width: 100% và height: auto.
  </done>
</task>

<task type="checkpoint:human-verify">
  <name>Kiểm tra giao diện thực tế</name>
  <files>
    <file>frontend/src/pages/PostDetail.jsx</file>
  </files>
  <action>
    Truy cập một bài viết bất kỳ trên trình duyệt để xác nhận:
    1. Font chữ đã chuyển sang Be Vietnam Pro.
    2. Các ảnh trong nội dung lấp đầy chiều rộng khung và không bị méo.
  </action>
  <verify>Người dùng xác nhận giao diện đẹp và đúng yêu cầu.</verify>
  <done>Giao diện hiển thị đúng như mong đợi của người dùng.</done>
</task>

## Success Criteria
- [ ] Nội dung bài viết sử dụng font Be Vietnam Pro đồng bộ với toàn hệ thống.
- [ ] Hình ảnh trong bài viết hiển thị chuyên nghiệp, lấp đầy chiều rộng mà không bị biến dạng.
