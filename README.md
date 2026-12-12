# Playwright Codebase - WordPress Admin Automation

Dự án xây dựng bộ khung Automation Testing bằng **Playwright + TypeScript** cho trang quản trị WordPress:
- **URL:** `https://pw-practice-dev.playwrightvn.com/wp-admin`
- **Tiêu chí thiết kế:** Đơn giản, gọn gàng (clean code), dễ đọc và dễ mở rộng.

---

## 1. Tài liệu thiết kế dự án (Project Documentations)

Toàn bộ quá trình phân tích và thiết kế codebase được ghi chép chi tiết tại thư mục `project-documentations/`:

1. [01 - Phân tích tính năng Website & Lưu ý khi test](./project-documentations/01-website-feature.md)
2. [02 - Thiết kế cấu trúc thư mục](./project-documentations/02-folder-design.md)
3. [03 - Thiết kế Page Object Model (POM)](./project-documentations/03-pom-design.md)
4. [04 - Thiết kế Utils](./project-documentations/04-utils-design.md)
5. [05 - Thiết kế Fixture & Authentication](./project-documentations/05-fixture-design.md)
6. [06 - Quy ước viết code (Coding Convention)](./project-documentations/06-coding-convention-design.md)

---

## 2. Cấu trúc thư mục chính

- [`pages/`](./pages) – Các Page Object Model (`BasePage`, `LoginPage`, `DashboardPage`, `CategoryPage`, `TagPage`, `PostPage`, `UserPage`).
- [`fixtures/`](./fixtures) – Custom Fixture khởi tạo sẵn các Page Object (`app.fixture.ts`).
- [`utils/`](./utils) – Các hàm tiện ích (`env.ts`, `random.ts`).
- [`tests/`](./tests) – Các bộ test case theo tính năng (`auth.setup.ts`, `login.spec.ts`, `dashboard.spec.ts`, `category.spec.ts`, `tag.spec.ts`, `post.spec.ts`, `user.spec.ts`).

---

## 3. Hướng dẫn cài đặt và chạy test

### Bước 1: Cài đặt thư viện & trình duyệt Playwright
```bash
npm install
npx playwright install chromium
```

### Bước 2: Cấu hình biến môi trường
Tạo file `.env` từ file mẫu `.env.example` và điền tài khoản WordPress của bạn:
```bash
cp .env.example .env
```

Nội dung file `.env`:
```env
BASE_URL=https://pw-practice-dev.playwrightvn.com
WP_USERNAME=your_username
WP_PASSWORD=your_password
```

> Lưu ý: File `.env` đã được đưa vào `.gitignore` để không bị đẩy lên GitHub.

### Bước 3: Chạy test
```bash
# Chạy toàn bộ test (headless)
npm test

# Chạy test có hiển thị trình duyệt
npm run test:headed

# Mở Playwright UI Mode
npm run test:ui

# Chỉ chạy nhóm test Login
npm run test:login

# Xem báo cáo HTML sau khi chạy
npm run report
```
