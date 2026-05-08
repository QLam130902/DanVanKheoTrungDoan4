# Research: News Experience & Interaction

## 1. Dynamic Navigation
- **Approach:** Sử dụng Hook `useAuth` (hoặc trực tiếp từ `AuthService.getCurrentUser()`) trong component `Navbar.jsx`.
- **Logic:**
    - `ROLE_USER`: Thấy menu cơ bản.
    - `ROLE_LOCAL`: Thấy nút "Gửi yêu cầu dân vận".
    - `ROLE_OFFICER` / `ROLE_ADMIN`: Thấy nút "Quản trị hệ thống".

## 2. Post Detail View
- **Endpoint:** `GET /api/posts/{id}`.
- **Frontend:** Sử dụng `useParams` từ `react-router-dom` để lấy ID và gọi API. Hiển thị nội dung bằng `dangerouslySetInnerHTML` (do dữ liệu từ Quill là HTML).

## 3. Comment System
- **Database Schema:**
    - `id` (Long, PK)
    - `content` (Text)
    - `post_id` (FK to posts)
    - `user_id` (FK to users)
    - `created_at` (Timestamp)
- **API:**
    - `POST /api/comments`: Gửi bình luận (cần Auth).
    - `GET /api/posts/{id}/comments`: Lấy danh sách bình luận công khai.
