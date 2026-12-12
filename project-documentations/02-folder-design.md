# 02. Thiết kế cấu trúc thư mục (Folder Design)

## 1. Triết lý thiết kế
Cấu trúc thư mục được thiết kế theo tiêu chí **phẳng, rõ ràng, dễ hiểu**:
- Hạn chế lồng quá nhiều cấp thư mục không cần thiết.
- Nhìn vào tên thư mục là biết ngay file nằm ở đâu và dùng để làm gì.
- Tách biệt rõ giữa: **tài liệu**, **mô hình trang (POM)**, **tiện ích**, **fixture**, và **kịch bản test**.

## 2. Cây thư mục dự án

```text
playwright-codebase/
├── project-documentations/         # Tài liệu phân tích & thiết kế dự án
│   ├── 01-website-feature.md
│   ├── 02-folder-design.md
│   ├── 03-pom-design.md
│   ├── 04-utils-design.md
│   ├── 05-fixture-design.md
│   └── 06-coding-convention-design.md
├── pages/                          # Page Object Model (POM)
│   ├── base.page.ts                # Class cha chứa hàm dùng chung
│   ├── login.page.ts               # Trang đăng nhập
│   ├── dashboard.page.ts           # Trang Dashboard & Quick Draft
│   ├── post.page.ts                # Quản lý bài viết (Posts)
│   ├── category.page.ts            # Quản lý chuyên mục (Categories)
│   ├── tag.page.ts                 # Quản lý thẻ (Tags)
│   └── user.page.ts                # Quản lý người dùng (Users)
├── fixtures/                       # Playwright Custom Fixtures
│   └── app.fixture.ts              # Khởi tạo sẵn các Page Object
├── utils/                          # Các hàm tiện ích dùng chung
│   ├── env.ts                      # Đọc biến môi trường từ .env
│   └── random.ts                   # Tạo dữ liệu test ngẫu nhiên/duy nhất
├── tests/                          # Chứa toàn bộ file test
│   ├── auth.setup.ts               # Setup đăng nhập lưu storageState
│   ├── login.spec.ts               # Test chức năng đăng nhập
│   ├── dashboard.spec.ts           # Test Dashboard & Quick Draft
│   ├── category.spec.ts            # Test Categories
│   ├── tag.spec.ts                 # Test Tags
│   ├── post.spec.ts                # Test Posts
│   └── user.spec.ts                # Test Users & phân quyền theo Role
├── .env                            # Lưu thông tin tài khoản (KHÔNG push lên Git)
├── .env.example                    # File mẫu biến môi trường (push lên Git)
├── .gitignore                      # Danh sách file/thư mục Git bỏ qua
├── package.json                    # Khai báo thư viện và scripts chạy test
├── playwright.config.ts            # Cấu hình Playwright
├── tsconfig.json                   # Cấu hình TypeScript
└── README.md                       # Tài liệu tổng quan và hướng dẫn sử dụng
```

## 3. Giải thích nhanh từng thư mục

| Thư mục | Vai trò |
|---|---|
| `project-documentations/` | Lưu trữ toàn bộ tư duy thiết kế trước khi code. |
| `pages/` | Đóng gói locator và thao tác của từng màn hình theo mô hình POM. |
| `fixtures/` | Tự động khởi tạo và truyền các Page Object vào test case. |
| `utils/` | Các hàm hỗ trợ độc lập (đọc `.env`, tạo chuỗi unique). |
| `tests/` | Chỉ chứa kịch bản test và các câu lệnh `expect` kiểm tra kết quả. |
