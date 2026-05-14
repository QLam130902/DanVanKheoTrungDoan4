# Lộ trình dự án Dân vận khéo (Trung đoàn 4)

Dưới đây là các giai đoạn phát triển chính để hoàn thiện hệ thống Cổng thông tin Dân vận khéo điện tử.

---

### Phase 1: Nền tảng và Xác thực (Authentication)
**Status**: ✅ Completed
**Objective**: Xây dựng hệ thống đăng nhập bảo mật và phân quyền cơ bản.
**Depends on**: None

**Tasks**:
- [x] Thiết lập Project React & Spring Boot.
- [x] Cấu hình Spring Security + JWT.
- [x] Xây dựng trang Đăng nhập (Login) với Role-based Navigation.

---

### Phase 2: Hệ thống Gửi yêu cầu hỗ trợ (Support Request System)
**Status**: ✅ Completed
**Objective**: Cho phép địa phương gửi các yêu cầu phối hợp dân vận lên đơn vị.
**Depends on**: Phase 1

---

### Phase 3: Quản lý Yêu cầu (Officer Request Management)
**Status**: ✅ Completed
**Objective**: Cán bộ có thể xem, phản hồi và cập nhật trạng thái yêu cầu.
**Depends on**: Phase 2

---

### Phase 4: Landing Page & Bản sắc Đơn vị (Unit Identity)
**Status**: ✅ Completed
**Objective**: Xây dựng trang chủ mang bản sắc quân đội, hiển thị thông tin truyền thống.
**Depends on**: Phase 1

---

### Phase 5: Tin tức CMS (News & CMS Foundation)
**Status**: ✅ Completed
**Objective**: Thiết lập cơ sở dữ liệu cho bài viết và danh mục tin tức.
**Depends on**: Phase 3

---

### Phase 6: News Experience, Dynamic Navigation & Interaction
**Status**: ✅ Completed
**Objective**: Hoàn thiện trải nghiệm đọc báo chi tiết, điều hướng thông minh theo vai trò và hệ thống bình luận.
**Depends on**: Phase 5

**Tasks**:
- [x] Xây dựng trang PostDetail.jsx (Hiển thị nội dung Rich Text, Bài viết liên quan, Tin mới nhất).
- [x] Tích hợp hệ thống Bình luận (Comment) dưới mỗi bài viết.
- [x] Cập nhật Navbar động: Hiển thị nút 'Gửi yêu cầu' cho Địa phương, nút 'Quản trị' cho Cán bộ/Admin.

**Verification**:
- Đọc được đầy đủ nội dung bài báo khi click từ trang chủ.
- Navbar hiển thị đúng chức năng theo từng Role sau khi đăng nhập.
- Bình luận hiển thị đúng dưới bài viết.

---

### Phase 7: Comprehensive CMS & Admin Management Dashboard
**Status**: ✅ Completed
**Objective**: Xây dựng trung tâm quản trị tin bài (CMS) và dashboard toàn diện cho Admin.
**Depends on**: Phase 6

**Tasks**:
- [x] Xây dựng Dashboard quản lý bài viết cho Cán bộ (Danh sách, Sửa, Xóa, Lưu nháp/Công khai).
- [x] Trang Quản trị tối cao (Admin): Quản lý User và Danh mục (Category) bài viết.
- [x] Triển khai chức năng Preview (Xem trước) bài viết trước khi xuất bản.

**Verification**:
- Cán bộ có thể chỉnh sửa hoặc ẩn bài viết đã đăng.
- Admin có thể thêm mới hoặc xóa các chuyên mục báo chí.
- Admin quản lý được danh sách tài khoản người dùng.

---

### Phase 8: Cloudinary Media Integration
**Status**: ✅ Complete
**Objective**: Tích hợp Cloudinary để quản lý hình ảnh chuyên nghiệp, tối ưu hóa hiệu suất và dung lượng Database.
**Depends on**: Phase 7

**Tasks**:
- [x] Thiết lập Cloudinary Service và Config trong Spring Boot Backend.
- [x] Tạo MediaController với endpoint /api/media/upload được bảo mật.
- [x] Nâng cấp trang CreatePost và EditPost hỗ trợ tải ảnh trực tiếp lên Cloudinary.

**Verification**:
- Ảnh được tải lên và lưu trữ thành công trên Cloudinary CDN.
- Cơ sở dữ liệu chỉ lưu trữ URL thay vì dữ liệu ảnh nhị phân/Base64.
- Chỉ người dùng có thẩm quyền mới có thể upload ảnh.

---

### Phase 9: Nâng cấp trải nghiệm đọc bài báo (PostDetail UX Enhancement)
**Status**: ✅ Completed
**Objective**: Cải thiện toàn diện giao diện và trải nghiệm đọc tin tức tại trang `/posts/:postId`, từ định dạng metadata, thông tin tác giả thực tế, đến khả năng hiển thị ảnh trong bài viết chuẩn báo chí.
**Depends on**: Phase 8

---

### Phase 10: Tối ưu hiển thị nội dung và Hình ảnh (Content & Media Polishing)
**Status**: ✅ Completed
**Objective**: Tinh chỉnh Typography (font Be Vietnam Pro) và đảm bảo hình ảnh hiển thị lấp đầy chiều rộng, giữ nguyên tỉ lệ (aspect ratio) để tăng tính thẩm mỹ và chuyên nghiệp.
**Depends on**: Phase 9

**Tasks**:
- [x] **[Frontend CSS]** Cập nhật toàn bộ bài viết sang font "Be Vietnam Pro".
- [x] **[Frontend CSS]** Cấu hình ảnh trong nội dung bài báo lấp đầy 100% chiều rộng khung nội dung, giữ nguyên tỉ lệ cạnh huyền (không bóp méo).

**Verification**:
- Toàn bộ nội dung bài báo hiển thị font "Be Vietnam Pro".
- Ảnh trong bài báo luôn rộng bằng khung chứa (100% width) và không bị méo.

---

### Phase 11: Tối ưu hiển thị nội dung và Hình ảnh (Client-side)
**Status**: ✅ Completed
**Objective**: Tối ưu giao diện cho nhóm người không đăng nhập (độc giả): thêm Logo lớn ở Header, ẩn Menu thành 3 gạch khi đăng nhập, đổi màu Footer, thêm nút Scroll-to-top, và cải tiến toàn diện layout trang chi tiết bài báo (Post Detail) với Sidebar (Tin xem nhiều, Tin mới).
**Depends on**: Phase 10

**Tasks**:
- [x] **[Header]** Thay thế khối tên đơn vị bằng hình ảnh logo từ `logo-header.png`.
- [x] **[Header]** Chuyển đổi các nút chức năng của người dùng đã đăng nhập thành Dropdown Menu (3 gạch ngang) với các tùy chọn: Thêm bài viết, Trang quản trị, Đăng xuất.
- [x] **[Footer]** Đổi màu nền Footer đồng bộ với Header (`bg-red-700`).
- [x] **[Layout]** Thêm nút mũi tên Scroll-to-top ở góc phải màn hình.
- [x] **[PostDetail]** Đưa tiêu đề bài báo đè lên ảnh bìa với lớp phủ tối (gradient).
- [x] **[PostDetail]** Tái cấu trúc layout: Phần bài báo chiếm 3/4 chiều ngang, Sidebar chiếm 1/4.
- [x] **[PostDetail]** Hiển thị đoạn tóm tắt bài báo (trường `summary`) ở đầu nội dung chính, in đậm, tiền tố "(TRUNG ĐOÀN 4 ONLINE) - ".
- [x] **[PostDetail]** Phát triển giao diện Sidebar hiển thị danh sách "Tin xem nhiều" và "Tin mới" (sử dụng danh sách bài viết mới nhất cho cả 2 để mô phỏng).

**Verification**:
- Giao diện Header mới hiển thị đúng logo, không bị bể. Menu Dropdown hoạt động mượt mà.
- Footer đổi màu hợp lý, chữ không bị chìm.
- Post Detail có layout 2 cột rõ ràng, tiêu đề hiển thị đẹp trên ảnh bìa. Đoạn tóm tắt được hiển thị chính xác.

---

### Phase 12: Cập nhật định dạng ngày giờ chuẩn GMT+7
**Status**: ✅ Complete
**Objective**: Điều chỉnh hiển thị ngày giờ trên header và các vị trí khác (như chi tiết bài báo) sang chuẩn múi giờ GMT+7, với định dạng "Thứ [X], DD/MM/YYYY | HH:mm GMT+7".
**Depends on**: Phase 11

**Tasks**:
- [ ] TBD (run /plan 12 to create)

**Verification**:
- TBD

---

### Phase 13: Sửa lỗi hiển thị tiêu đề Sidebar (PostDetail)
**Status**: ✅ Complete
**Objective**: Khắc phục lỗi hiển thị tiêu đề tin bài bị "thừa" nội dung ở phía dưới khi tiêu đề quá dài trong các box "Tin mới nhất" và "Tin xem nhiều" ở trang chi tiết.
**Depends on**: Phase 12

**Tasks**:
- [ ] TBD (run /plan 13 to create)

**Verification**:
- TBD

---

### Phase 14: Tối ưu hiển thị ảnh bìa và tiêu đề tiêu điểm
**Status**: ✅ Complete
**Objective**: Loại bỏ lớp phủ tối màu trên ảnh bìa để giữ nguyên độ sáng gốc, đồng thời thêm lớp nền bán trong suốt riêng cho phần chữ để đảm bảo tính dễ đọc và thẩm mỹ.
**Depends on**: Phase 13

**Tasks**:
- [ ] TBD (run /plan 14 to create)

**Verification**:
- TBD

---

### Phase 15: Sticky Top-bar cho Header
**Status**: ✅ Complete
**Objective**: Làm cho thanh top-bar (navigation) của Header luôn dính ở trên đầu màn hình khi người dùng cuộn xuống, đảm bảo khả năng truy cập menu nhanh chóng mà không làm ảnh hưởng đến phần Logo.
**Depends on**: Phase 14

**Tasks**:
- [ ] TBD (run /plan 15 to create)

**Verification**:
- TBD

---

### Phase 16: Tối ưu khoảng cách Top và Responsive Header
**Status**: ✅ Complete
**Objective**: Kiểm tra và giảm khoảng cách đệm phía trên (padding-top) của trang chi tiết bài viết từ mức 8 xuống mức 2 để tối ưu không gian hiển thị.
**Depends on**: Phase 15

**Tasks**:
- [ ] TBD (run /plan 16 to create)

**Verification**:
- TBD
