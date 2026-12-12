# 06. Quy ước viết code (Coding Convention Design)

## 1. Quy ước đặt tên file
Sử dụng định dạng **kebab-case** (chữ thường, nối bằng dấu gạch ngang) kèm hậu tố thể hiện vai trò:

| Loại file | Quy ước | Ví dụ |
|---|---|---|
| Page Object | `<tên-trang>.page.ts` | `login.page.ts`, `category.page.ts` |
| Fixture | `<tên>.fixture.ts` | `app.fixture.ts` |
| Utility | `<tên>.ts` | `env.ts`, `random.ts` |
| Test file | `<tính-năng>.spec.ts` | `login.spec.ts`, `post.spec.ts` |
| Setup file | `<tên>.setup.ts` | `auth.setup.ts` |

## 2. Quy ước đặt tên trong TypeScript
- **Class / Type / Interface:** `PascalCase` (ví dụ: `LoginPage`, `AppFixtures`).
- **Biến / Hàm / Phương thức:** `camelCase` (ví dụ: `createCategory`, `uniqueName`).
- **Hằng số cấu hình:** `UPPER_SNAKE_CASE` hoặc object `ENV` (ví dụ: `AUTH_FILE`, `ENV.baseUrl`).
- **Locator:** Khai báo `readonly` và đặt tên thể hiện rõ thành phần UI (ví dụ: `usernameInput`, `submitButton`, `errorMessage`).

## 3. Quy ước viết Test Case
- Nhóm các test cùng chức năng bằng `test.describe(...)`.
- Tên test rõ ràng, nêu rõ hành động và kết quả mong đợi.
- Viết theo cấu trúc **Arrange – Act – Assert** (Chuẩn bị – Thao tác – Kiểm tra):

```ts
test('tạo chuyên mục mới thành công', async ({ categoryPage }) => {
  // Arrange
  const name = uniqueName('Category');

  // Act
  await categoryPage.goto();
  await categoryPage.createCategory(name);

  // Assert
  await expect(categoryPage.getCategoryRow(name)).toBeVisible();
});
```

- **Không dùng** `page.waitForTimeout(...)`. Luôn dùng web-first assertions (`expect(...).toBeVisible()`, `toHaveURL()`, `toContainText()`).
- **Không hardcode** mật khẩu hay thông tin nhạy cảm trong code; luôn đọc từ `.env`.

## 4. Quy ước Git
- Tuyệt đối **không commit** file `.env`, `node_modules/`, `playwright-report/`, `test-results/`, `playwright/.auth/`.
- Commit message ngắn gọn, rõ ràng theo format: `<type>: <mô tả ngắn>`, ví dụ:
  - `docs: add project documentation files`
  - `feat: implement page objects and fixtures`
  - `test: add login and category test suites`
