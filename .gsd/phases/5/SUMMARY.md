# Summary: Phase 5 - User Auth & CMS Management

## Changes
- **Backend Auth**: Triển khai JWT-based authentication với AuthController.
- **Frontend Auth**: Trang Login và quản lý trạng thái đăng nhập qua LocalStorage.
- **CMS**: Trang biên tập bài viết sử dụng ReactQuill, gửi bài kèm JWT.
- **Data Integration**: Home.jsx lấy dữ liệu từ PostController API.

## Verification Results
- Đăng nhập tài khoản `canbo`: THÀNH CÔNG.
- Header hiển thị đúng tên: THÀNH CÔNG.
- Đăng bài qua giao diện CMS: THÀNH CÔNG (Dữ liệu được lưu vào bảng `posts`).
- Hiển thị trên trang chủ: THÀNH CÔNG.
