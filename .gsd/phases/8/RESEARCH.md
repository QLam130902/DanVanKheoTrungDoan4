# Research: Cloudinary Media Integration (Phase 8)

## Overview
Tích hợp Cloudinary để thay thế cơ chế lưu trữ ảnh Base64 trong Database. Mục tiêu là giảm tải cho DB MySQL và tối ưu hóa hiệu suất hiển thị hình ảnh.

## Technical Stack
- **Backend**: Cloudinary Java SDK (`cloudinary-http45`).
- **Frontend**: Standard HTML5 File API + Axios Multipart Form Data.
- **Storage Strategy**: Server-side upload.

## Implementation Details

### 1. Backend Dependency
```xml
<dependency>
    <groupId>com.cloudinary</groupId>
    <artifactId>cloudinary-http45</artifactId>
    <version>1.39.0</version>
</dependency>
```

### 2. Configuration
Cần các biến môi trường:
- `CLOUDINARY_CLOUD_NAME`
- `CLOUDINARY_API_KEY`
- `CLOUDINARY_API_SECRET`

### 3. Workflow
1. User chọn file ảnh tại Frontend.
2. Frontend gửi `MultipartFile` tới Backend endpoint `/api/media/upload`.
3. Backend upload lên Cloudinary, nhận về `secure_url`.
4. Backend trả về URL cho Frontend.
5. Frontend sử dụng URL này để gán vào trường `thumbnailUrl` của Post.

## Advantages
- **Performance**: CDN của Cloudinary giúp tải ảnh nhanh hơn.
- **Storage**: Giảm dung lượng DB đáng kể (từ vài MB/bài viết xuống còn vài KB).
- **Scalability**: Dễ dàng mở rộng và quản lý media tập trung.
