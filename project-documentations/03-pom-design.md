# 03. Thiết kế Page Object Model (POM Design)

## 1. Mục tiêu của POM
- Tách biệt logic thao tác giao diện (locator, click, fill) khỏi kịch bản kiểm thử (`tests/`).
- Khi giao diện thay đổi locator, chỉ cần sửa đúng 1 chỗ trong `pages/`.
- Giúp file test đọc tự nhiên như mô tả hành vi người dùng.

## 2. Kiến trúc kế thừa đơn giản

Dự án dùng một lớp cha duy nhất là `BasePage` và các lớp con đại diện cho từng màn hình:

```text
BasePage (pages/base.page.ts)
 ├── LoginPage (pages/login.page.ts)
 ├── DashboardPage (pages/dashboard.page.ts)
 ├── PostPage (pages/post.page.ts)
 ├── CategoryPage (pages/category.page.ts)
 ├── TagPage (pages/tag.page.ts)
 └── UserPage (pages/user.page.ts)
```

### Vai trò của `BasePage`
Chứa các thuộc tính và phương thức tối thiểu dùng chung cho mọi trang WordPress Admin:
- `readonly page: Page`
- `open(path: string)`: mở đường dẫn tương đối theo `baseURL`.
- `getHeading()`: lấy tiêu đề `<h1>` của trang hiện tại.

> **Lưu ý:** Không nhồi nhét quá nhiều hàm vào `BasePage` để tránh lớp cha trở nên cồng kềnh, khó bảo trì.

## 3. Chi tiết các Page Object

| Page Object | Đường dẫn trang | Hành động chính |
|---|---|---|
| `LoginPage` | `/wp-login.php` | `goto()`, `login(username, password)`, lấy thông báo lỗi |
| `DashboardPage` | `/wp-admin/index.php` | `goto()`, mở/đóng Screen Options, bật/tắt widget, tạo Quick Draft |
| `CategoryPage` | `/wp-admin/edit-tags.php?taxonomy=category` | `goto()`, `createCategory()`, `searchCategory()`, `deleteCategory()` |
| `TagPage` | `/wp-admin/edit-tags.php?taxonomy=post_tag` | `goto()`, `createTag()`, `searchTag()`, `deleteTag()` |
| `PostPage` | `/wp-admin/edit.php` | `goto()`, `openNewPost()`, `createDraftPost()`, `searchPost()` |
| `UserPage` | `/wp-admin/users.php` | `goto()`, `createUser()`, `searchUser()`, `openEditUser()`, `updateUser()`, `deleteUser()` |

## 4. Nguyên tắc viết POM sạch (Clean POM)
1. **Khai báo Locator rõ ràng ở đầu class** (dùng `readonly` và khởi tạo trong `constructor`).
2. **Ưu tiên locator bền vững:** `getByRole`, `getByLabel`, hoặc `#id` chuẩn của WordPress (`#user_login`, `#tag-name`, `#submit`). Hạn chế tối đa XPath dài hoặc CSS phụ thuộc cấu trúc DOM sâu.
3. **Không đặt assertion nghiệp vụ bên trong POM:** Các hàm trong POM chỉ thực hiện thao tác hoặc trả về `Locator` để file `*.spec.ts` thực hiện `expect(...)`.
4. **Mỗi hàm làm một việc rõ ràng:** Tên hàm bắt đầu bằng động từ (`goto`, `login`, `createCategory`, `searchTag`).
