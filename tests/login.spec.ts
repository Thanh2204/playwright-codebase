import { test, expect } from '../fixtures/app.fixture';
import { requireCredentials } from '../utils/env';

test.describe('Login', () => {
  test('hiển thị đầy đủ các trường trên form đăng nhập', async ({ loginPage }) => {
    await loginPage.goto();

    await expect(loginPage.usernameInput).toBeVisible();
    await expect(loginPage.passwordInput).toBeVisible();
    await expect(loginPage.rememberMeCheckbox).toBeVisible();
    await expect(loginPage.loginButton).toBeVisible();
  });

  test('báo lỗi khi đăng nhập sai tài khoản hoặc mật khẩu', async ({ loginPage }) => {
    await loginPage.goto();
    await loginPage.login('invalid_user_demo', 'wrong_password_123');

    await expect(loginPage.errorMessage).toBeVisible();
  });

  test('đăng nhập thành công với tài khoản hợp lệ', async ({ page, loginPage }) => {
    const { username, password } = requireCredentials();

    await loginPage.goto();
    await loginPage.login(username, password);

    await expect(page).toHaveURL(/\/wp-admin/);
  });
});
