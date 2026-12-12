import { test as setup, expect } from '../fixtures/app.fixture';
import { AUTH_FILE } from '../playwright.config';
import { requireCredentials } from '../utils/env';

setup('đăng nhập và lưu phiên làm việc (storageState)', async ({ page, loginPage }) => {
  const { username, password } = requireCredentials();

  await loginPage.goto();
  await loginPage.login(username, password);

  await expect(page).toHaveURL(/\/wp-admin/);
  await page.context().storageState({ path: AUTH_FILE });
});
