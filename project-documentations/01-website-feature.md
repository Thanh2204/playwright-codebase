# 01. Phân tích tính năng Website (Website Features)

## 1. Thông tin chung
- **Website kiểm thử:** WordPress Admin – Playwright Practice Dev
- **URL:** `https://pw-practice-dev.playwrightvn.com/wp-admin`
- **Công cụ sử dụng:** Playwright + TypeScript

## 2. Các nhóm tính năng chính của Website

| Nhóm tính năng | Chức năng chính | Phạm vi trong dự án |
|---|---|---|
| **Login (Đăng nhập)** | Hiển thị form, đăng nhập thành công, báo lỗi khi sai thông tin | Đã triển khai |
| **Dashboard (Bảng tin)** | Xem tổng quan, bật/tắt widget qua Screen Options, tạo nhanh bài nháp (Quick Draft) | Đã triển khai |
| **Posts (Bài viết)** | Xem danh sách, tìm kiếm, tạo bài viết mới (Block Editor), xóa bài viết | Đã triển khai |
| **Categories (Chuyên mục)** | Xem danh sách, thêm mới, tìm kiếm, xóa chuyên mục | Đã triển khai |
| **Tags (Thẻ)** | Xem danh sách, thêm mới, tìm kiếm, xóa thẻ | Đã triển khai |
| **Users (Người dùng & Phân quyền)** | Tạo user mới, tìm kiếm, chỉnh sửa thông tin/role, xóa user, đăng nhập kiểm tra quyền theo role (`Subscriber`, `Author`) | Đã triển khai |
| **Media / Pages / Comments / Settings** | Quản lý tệp phương tiện, trang tĩnh, bình luận, cài đặt hệ thống | Chưa triển khai (mở rộng sau) |

## 3. Các lưu ý quan trọng khi viết Automation Test

### 3.1. Xác thực (Authentication)
- Hầu hết trang trong `/wp-admin` đều yêu cầu đăng nhập. Nếu test nào cũng đăng nhập lại qua UI sẽ tốn nhiều thời gian và dễ bị lỗi mạng.
- **Giải pháp:** Dùng `auth.setup.ts` đăng nhập 1 lần duy nhất và lưu phiên vào `playwright/.auth/admin.json` (`storageState`). Các test khác dùng lại phiên này. Riêng `login.spec.ts` sẽ chạy ở trạng thái chưa đăng nhập.

### 3.2. Tốc độ tải trang & AJAX
- Một số trang WordPress Admin (như Dashboard, Block Editor khi tạo Post) tải nhiều tài nguyên (CSS/JS/AJAX) nên có thể chậm hơn bình thường.
- **Giải pháp:**
  - Dùng cơ chế auto-waiting của Playwright (`expect(locator).toBeVisible()`) thay vì dùng `waitForTimeout` cứng.
  - Tăng timeout hợp lý trong `playwright.config.ts` (ví dụ `timeout: 45_000` cho mỗi test).
  - Với các thao tác AJAX như thêm Category/Tag (không reload trang), chờ phần tử mới xuất hiện trong bảng danh sách thay vì chờ điều hướng trang.

### 3.3. Block Editor (Gutenberg) khi tạo bài viết
- Khi mở trang **Add New Post**, WordPress thường hiện popup chào mừng (*Welcome to the block editor*).
- **Giải pháp:** Kiểm tra nếu modal chào mừng xuất hiện thì đóng trước khi nhập tiêu đề/nội dung.

### 3.4. Tài khoản dùng chung & Trùng dữ liệu
- Nhiều test hoặc nhiều người học có thể dùng chung môi trường/tài khoản, dẫn đến xung đột dữ liệu (ví dụ tạo Category trùng tên hoặc cùng thay đổi trạng thái Screen Options).
- **Giải pháp:**
  - Sinh tên dữ liệu duy nhất (gắn timestamp + chuỗi ngẫu nhiên) bằng `utils/random.ts`.
  - Cấu hình `workers: 1` để các test chạy tuần tự, tránh đụng độ trạng thái giao diện (như bật/tắt widget trên Dashboard).
  - Sau khi tạo dữ liệu (Category/Tag), có hàm hỗ trợ dọn dẹp (cleanup) hoặc giữ dữ liệu gọn gàng.
