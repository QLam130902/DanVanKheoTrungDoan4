# ROADMAP.md

> **Current Phase**: `Phase 4: Admin Dashboard & Polish`
> **Milestone**: v1.0 - Minimum Viable Product (MVP)

## Must-Haves (from SPEC)
- [ ] Giao diện báo điện tử (Hương quân đội)
- [ ] Form gửi yêu cầu hỗ trợ cho Địa phương
- [ ] Dashboard quản lý bài đăng cho Cán bộ
- [ ] Hệ thống phân quyền 4 nhóm người dùng

## Phases

### Phase 1: Foundation & Architecture
**Status**: ✅ Complete
**Objective**: Khởi tạo cấu trúc Backend & Frontend, thiết lập Database và bảo mật.
- Khởi tạo Spring Boot (Java 17) & React (Vite).
- Thiết kế Database Schema (Users, Roles, Posts, Requests).
- Cấu hình Spring Security & JWT.

### Phase 2: Core Features - News & CMS
**Status**: ✅ Complete
**Objective**: Xây dựng giao diện báo chí và hệ thống quản lý tin bài.
- Giao diện trang chủ phong cách qdnd.vn.
- Chức năng đăng bài, sửa bài cho Cán bộ.
- Chức năng xem tin, bình luận cho Người dùng.

### Phase 3: Digital Mass Mobilization (Dân vận khéo)
**Status**: ✅ Complete
**Objective**: Xử lý quy trình gửi và nhận yêu cầu hỗ trợ dân vận.
- Module cho Địa phương: Gửi yêu cầu, theo dõi trạng thái.
- Module cho Cán bộ: Phê duyệt yêu cầu, phản hồi.

### Phase 4: Admin Dashboard & Polish
**Status**: ✅ Complete
**Objective**: Quản trị toàn diện hệ thống và tối ưu hóa UI/UX.
- Dashboard cho Admin quản lý User.
- Tối ưu SEO & Responsive.
- Kiểm thử và đóng gói triển khai.

---

### Phase 5: Hệ thống Xác thực & Quản lý bài viết (CMS)
**Status**: ✅ Complete
**Objective**: Triển khai chức năng Đăng nhập bảo mật và hệ thống đăng bài báo thực tế cho Cán bộ.
**Depends on**: Phase 4

**Tasks**:
- [ ] Triển khai JWT Authentication cho Cán bộ.
- [ ] Xây dựng API và Form đăng bài (với Rich Text Editor).
- [ ] Cập nhật trang chủ để lấy dữ liệu bài viết từ Database.

**Verification**:
- Đăng nhập thành công với tài khoản Cán bộ.
- Bài viết mới đăng xuất hiện đúng vị trí trên trang chủ.

#### Danh sách tài khoản mẫu (Mật khẩu: `123456`)
| Username | Role | Email |
|----------|------|-------|
| `admin` | ROLE_ADMIN | admin@gmail.com |
| `canbo` | ROLE_OFFICER | canbo@gmail.com |
| `diaphuong` | ROLE_LOCAL | diaphuong@gmail.com |
| `user` | ROLE_USER | user@gmail.com |



---

### Phase 6: News Experience, Dynamic Navigation & Interaction
**Status**: ✅ Completed
**Objective**: Ho�n thi?n tr?i nghi?m d?c b�o chi ti?t, di?u hu?ng th�ng minh theo vai tr� v� h? th?ng b�nh lu?n.
**Depends on**: Phase 5

**Tasks**:
- [ ] X�y d?ng trang PostDetail.jsx (Hi?n th? n?i dung Rich Text, B�i vi?t li�n quan, Tin m?i nh?t).
- [ ] T�ch h?p h? th?ng B�nh lu?n (Comment) du?i m?i b�i vi?t.
- [ ] C?p nh?t Navbar d?ng: Hi?n th? n�t 'G?i y�u c?u' cho �?a phuong, n�t 'Qu?n tr?' cho C�n b?/Admin.

**Verification**:
- �?c du?c d?y d? n?i dung b�i b�o khi click t? trang ch?.
- Navbar hi?n th? d�ng ch?c nang theo t?ng Role sau khi dang nh?p.
- B�nh lu?n hi?n th? d�ng du?i b�i vi?t.


---

### Phase 7: Comprehensive CMS & Admin Management Dashboard
**Status**: ? Not Started
**Objective**: X�y d?ng trung t�m qu?n tr? tin b�i (CMS) v� dashboard to�n di?n cho Admin.
**Depends on**: Phase 6

**Tasks**:
- [ ] X�y d?ng Dashboard qu?n l� b�i vi?t cho C�n b? (Danh s�ch, S?a, X�a, Luu nh�p/C�ng khai).
- [ ] Trang Qu?n tr? t?i cao (Admin): Qu?n l� User v� Danh m?c (Category) b�i vi?t.
- [ ] Tri?n khai ch?c nang Preview (Xem tru?c) b�i vi?t tru?c khi xu?t b?n.

**Verification**:
- C�n b? c� th? ch?nh s?a ho?c ?n b�i vi?t d� dang.
- Admin c� th? th�m m?i ho?c x�a c�c chuy�n m?c b�o ch�.
- Admin qu?n l� du?c danh s�ch t�i kho?n ngu?i d�ng.


---

### Phase 8: Cloudinary Media Integration
**Status**: ? Not Started
**Objective**: T�ch h?p Cloudinary d? qu?n l� h�nh ?nh chuy�n nghi?p, t?i uu h�a hi?u su?t v� dung lu?ng Database.
**Depends on**: Phase 7

**Tasks**:
- [ ] TBD (run /plan 8 to create)

**Verification**:
- TBD
