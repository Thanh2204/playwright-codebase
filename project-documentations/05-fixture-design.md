# 05. Thiết kế Fixture (Fixture Design)

## 1. Tại sao cần Fixture?
Nếu không có fixture, mỗi test case sẽ phải tự lặp lại đoạn code khởi tạo Page Object:

```ts
// Lặp lại ở mọi test
const categoryPage = new CategoryPage(page);
```

Với Custom Fixture của Playwright, các Page Object được khởi tạo sẵn và truyền thẳng vào tham số của test:

```ts
test('tạo chuyên mục mới', async ({ categoryPage }) => {
  await categoryPage.goto();
  // ...
});
```

## 2. Thiết kế `fixtures/app.fixture.ts`

File `fixtures/app.fixture.ts` mở rộng `test` gốc của `@playwright/test` và cung cấp các fixture sau:

| Fixture | Kiểu dữ liệu | Mô tả |
|---|---|---|
| `loginPage` | `LoginPage` | Thao tác với màn hình đăng nhập |
| `dashboardPage` | `DashboardPage` | Thao tác với màn hình Dashboard & Quick Draft |
| `categoryPage` | `CategoryPage` | Thao tác với màn hình Categories |
| `tagPage` | `TagPage` | Thao tác với màn hình Tags |
| `postPage` | `PostPage` | Thao tác với màn hình Posts |
| `userPage` | `UserPage` | Thao tác với màn hình Users |

Đồng thời file cũng re-export `expect` để các file test chỉ cần import gọn từ một nguồn duy nhất:

```ts
import { test, expect } from '../fixtures/app.fixture';
```

## 3. Kết hợp với Authentication Setup (`tests/auth.setup.ts`)
- Trong `playwright.config.ts`, chia làm 2 nhóm project:
  1. `setup`: Chạy `tests/auth.setup.ts` để đăng nhập 1 lần và lưu cookie/session vào `playwright/.auth/admin.json`.
  2. `chromium`: Phụ thuộc vào `setup` và tự động nạp `storageState: 'playwright/.auth/admin.json'` cho các test cần đăng nhập.
- Riêng file `tests/login.spec.ts` cấu hình `test.use({ storageState: { cookies: [], origins: [] } })` để kiểm thử các tình huống đăng nhập từ trạng thái chưa đăng nhập.
