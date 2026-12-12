import { test, expect } from '../fixtures/app.fixture';
import { BasePage } from '../pages/base.page';
import { LoginPage } from '../pages/login.page';
import { uniqueSlug } from '../utils/random';

const TEST_USER_PASSWORD = 'PwTest@2026!Strong';

test.describe('Users & Role Permissions', () => {
  test('tạo mới, tìm kiếm, chỉnh sửa thông tin và xóa user thành công', async ({ userPage }) => {
    const username = uniqueSlug('user');
    const email = `${username}@example.com`;

    try {
      // 1. Tạo user mới với role Subscriber
      await userPage.createUser({
        username,
        email,
        password: TEST_USER_PASSWORD,
        role: 'subscriber',
        firstName: 'Auto',
        lastName: 'Tester',
      });

      // 2. Tìm kiếm và xác nhận user vừa tạo có trong danh sách
      await userPage.searchUser(username);
      const userRow = userPage.getUserRow(username);
      await expect(userRow).toBeVisible();
      await expect(userRow).toContainText('Subscriber');

      // 3. Chỉnh sửa First Name, Last Name và đổi Role sang Author
      await userPage.openEditUser(username);
      await userPage.updateUser({
        firstName: 'Updated',
        lastName: 'Author',
        role: 'author',
      });
      await expect(userPage.updateNotice).toContainText(/User updated/i);

      // 4. Kiểm tra lại trên danh sách Users đã cập nhật role Author
      await userPage.goto();
      await userPage.searchUser(username);
      await expect(userPage.getUserRow(username)).toContainText('Author');
    } finally {
      // Dọn dẹp user sau khi test
      await userPage.deleteUser(username);
    }
  });

  test('đăng nhập bằng user role Subscriber chỉ thấy quyền cơ bản (Dashboard, Profile)', async ({
    browser,
    userPage,
  }) => {
    const username = uniqueSlug('sub');
    const email = `${username}@example.com`;

    await userPage.createUser({
      username,
      email,
      password: TEST_USER_PASSWORD,
      role: 'subscriber',
    });

    // Mở phiên trình duyệt mới chưa đăng nhập để login bằng user vừa tạo
    const userContext = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    const userBrowserPage = await userContext.newPage();

    try {
      const loginPage = new LoginPage(userBrowserPage);
      const adminPage = new BasePage(userBrowserPage);

      await loginPage.goto();
      await loginPage.login(username, TEST_USER_PASSWORD);
      await expect(userBrowserPage).toHaveURL(/\/wp-admin/);

      // Subscriber chỉ được thấy Dashboard và Profile
      await expect(adminPage.getAdminMenuItem('Dashboard')).toBeVisible();
      await expect(adminPage.getAdminMenuItem('Profile')).toBeVisible();

      // Không được thấy các mục quản trị nội dung / hệ thống
      await expect(adminPage.getAdminMenuItem('Posts')).toBeHidden();
      await expect(adminPage.getAdminMenuItem('Users')).toBeHidden();
      await expect(adminPage.getAdminMenuItem('Settings')).toBeHidden();
      await expect(adminPage.getAdminMenuItem('Plugins')).toBeHidden();
    } finally {
      await userContext.close();
      await userPage.deleteUser(username);
    }
  });

  test('đăng nhập bằng user role Author thấy quyền quản lý bài viết nhưng không thấy quyền quản trị hệ thống', async ({
    browser,
    userPage,
  }) => {
    const username = uniqueSlug('author');
    const email = `${username}@example.com`;

    await userPage.createUser({
      username,
      email,
      password: TEST_USER_PASSWORD,
      role: 'author',
    });

    const userContext = await browser.newContext({ storageState: { cookies: [], origins: [] } });
    const userBrowserPage = await userContext.newPage();

    try {
      const loginPage = new LoginPage(userBrowserPage);
      const adminPage = new BasePage(userBrowserPage);

      await loginPage.goto();
      await loginPage.login(username, TEST_USER_PASSWORD);
      await expect(userBrowserPage).toHaveURL(/\/wp-admin/);

      // Author được thấy các menu làm nội dung
      await expect(adminPage.getAdminMenuItem('Dashboard')).toBeVisible();
      await expect(adminPage.getAdminMenuItem('Posts')).toBeVisible();
      await expect(adminPage.getAdminMenuItem('Media')).toBeVisible();
      await expect(adminPage.getAdminMenuItem('Comments')).toBeVisible();
      await expect(adminPage.getAdminMenuItem('Profile')).toBeVisible();

      // Author không được thấy các menu quản trị hệ thống
      await expect(adminPage.getAdminMenuItem('Users')).toBeHidden();
      await expect(adminPage.getAdminMenuItem('Settings')).toBeHidden();
      await expect(adminPage.getAdminMenuItem('Plugins')).toBeHidden();
    } finally {
      await userContext.close();
      await userPage.deleteUser(username);
    }
  });
});
