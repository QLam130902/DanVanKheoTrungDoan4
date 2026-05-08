# SPEC.md — Project Specification: Dân vận khéo điện tử

> **Status**: `FINALIZED`

## Vision
Xây dựng một hệ thống "Dân vận khéo điện tử" chuyên nghiệp cho **Trung đoàn bộ binh 4, Sư đoàn bộ binh 5** (Khẩu hiệu: *"Kiên cường bám trụ, lẫy lừng chiến công"*). Hệ thống mô phỏng giao diện báo điện tử (qdnd.vn), nhằm kết nối trực tuyến giữa Địa phương và Đơn vị, đồng thời là kênh truyền thông chính thống cho các hoạt động dân vận tại cơ sở.

## Goals
1. **Số hóa quy trình**: Chuyển đổi việc gửi đề xuất, yêu cầu hỗ trợ dân vận từ thủ công sang trực tuyến.
2. **Kênh truyền thông chuyên biệt**: Cho phép đăng tải và quản lý các bài viết về hoạt động dân vận mà các trang báo lớn không thể bao phủ hết.
3. **Tương tác đa chiều**: Tạo không gian cho người dân, chiến sĩ chia sẻ, bình luận và lan tỏa các mô hình "Dân vận khéo".

## Users & Roles
- **Địa phương**: Gửi yêu cầu hỗ trợ, theo dõi tiến độ xử lý.
- **Cán bộ (Quản lý nghiệp vụ)**: Tiếp nhận yêu cầu, phê duyệt, gửi văn bản phối hợp và biên tập bài viết.
- **Người dùng (Thân nhân, chiến sĩ, nhân dân)**: Đọc tin tức, tương tác (like, comment, share).
- **Admin**: Quản trị hệ thống, quản lý tài khoản và phân quyền.

## Constraints
- **Công nghệ Frontend**: React 18.3.1.
- **Công nghệ Backend**: Java 17, Spring Boot 3.4.3.
- **Cơ sở dữ liệu**: MySQL (Connector J 9.2.0).
- **Giao diện**: Phải mang phong cách báo điện tử quân đội (trang nghiêm, rõ ràng, tin cậy).

## Success Criteria
- [ ] Địa phương có thể gửi yêu cầu hỗ trợ thành công qua form điện tử.
- [ ] Cán bộ có thể quản lý và xuất bản bài báo với giao diện chuyên nghiệp.
- [ ] Hệ thống phân quyền hoạt động chính xác giữa 4 nhóm đối tượng.
- [ ] Giao diện đáp ứng tốt trên cả máy tính và thiết bị di động.
