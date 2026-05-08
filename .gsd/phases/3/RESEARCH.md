# RESEARCH.md — Phase 3: Digital Mass Mobilization (Dân vận khéo)

## Workflow Analysis
1. **Khởi tạo (Địa phương)**: 
   - User thuộc nhóm LOCAL đăng nhập.
   - Điền form: Tiêu đề, Nội dung chi tiết, Loại hình hỗ trợ (Vệ sinh môi trường, Sửa chữa nhà cửa, Tập huấn...).
   - Upload file đính kèm (văn bản đề xuất - nếu có).
2. **Tiếp nhận (Cán bộ)**:
   - Cán bộ (OFFICER) nhận được thông báo/danh sách yêu cầu PENDING.
   - Xem chi tiết và quyết định:
     - **Phê duyệt (APPROVED)**: Chuyển sang trạng thái thực hiện.
     - **Từ chối (REJECTED)**: Kèm lý do phản hồi.
3. **Thực hiện & Hoàn thành**:
   - Sau khi thực hiện xong, Cán bộ cập nhật trạng thái **COMPLETED** và đính kèm kết quả/hình ảnh.

## API Endpoints (Backend)
- `POST /api/requests`: Gửi yêu cầu mới.
- `GET /api/requests`: Danh sách yêu cầu (LOCAL xem của mình, OFFICER xem tất cả).
- `GET /api/requests/{id}`: Xem chi tiết yêu cầu.
- `PUT /api/requests/{id}/status`: Cập nhật trạng thái (OFFICER).

## Frontend Components
- `RequestForm`: Form gửi yêu cầu cho Địa phương.
- `RequestList`: Danh sách yêu cầu với bộ lọc trạng thái.
- `RequestDetail`: Trang xem chi tiết và xử lý yêu cầu.
- `StatusBadge`: Component hiển thị trạng thái (Màu sắc theo PENDING, APPROVED...).
