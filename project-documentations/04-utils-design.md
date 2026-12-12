# 04. Thiết kế Utils (Utils Design)

## 1. Nguyên tắc thiết kế
Thư mục `utils/` chỉ chứa những hàm tiện ích nhỏ, độc lập, không phụ thuộc vào UI hay Playwright `Page`. Mỗi file đảm nhận đúng một trách nhiệm duy nhất để code gọn và dễ tái sử dụng.

## 2. Danh sách các file Utils

### 2.1. `utils/env.ts`
- **Mục đích:** Đọc cấu hình từ file `.env` tập trung tại một chỗ thay vì gọi `process.env` rải rác khắp dự án.
- **Nội dung chính:**
  - `ENV.baseUrl`: URL của trang web (mặc định `https://pw-practice-dev.playwrightvn.com`).
  - `ENV.username`: Tên đăng nhập WordPress.
  - `ENV.password`: Mật khẩu WordPress.
  - `requireCredentials()`: Kiểm tra và báo lỗi rõ ràng nếu người chạy quên điền `WP_USERNAME` hoặc `WP_PASSWORD` trong file `.env`.

### 2.2. `utils/random.ts`
- **Mục đích:** Tạo dữ liệu kiểm thử duy nhất cho mỗi lần chạy test, tránh lỗi trùng tên Category, Tag hoặc Post.
- **Nội dung chính:**
  - `uniqueName(prefix: string)`: Trả về chuỗi có dạng `<prefix>-<timestamp>-<random>`, ví dụ `Auto Category-1734001234-a1b2`.
  - `uniqueSlug(prefix: string)`: Trả về slug viết thường, chỉ gồm chữ, số và dấu gạch ngang, ví dụ `auto-cat-1734001234-a1b2`.

## 3. Lý do không tạo thêm nhiều file utils
- Playwright đã tích hợp sẵn cơ chế chờ thông minh (auto-wait), chụp ảnh màn hình, trace viewer và báo cáo HTML.
- Giữ `utils/` gọn nhẹ giúp dự án không bị dư thừa code (over-engineering) và người mới có thể nắm bắt ngay trong vài phút.
