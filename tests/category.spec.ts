import { test, expect } from '../fixtures/app.fixture';
import { uniqueName, uniqueSlug } from '../utils/random';

test.describe('Categories', () => {
  test('tạo mới, tìm kiếm và xóa chuyên mục thành công', async ({ categoryPage }) => {
    const name = uniqueName('Auto Category');
    const slug = uniqueSlug('auto-cat');

    await categoryPage.goto();
    await categoryPage.createCategory(name, slug, 'Chuyên mục tạo tự động bởi Playwright');

    // Kiểm tra chuyên mục vừa tạo hiển thị trong bảng
    await expect(categoryPage.getCategoryRow(name)).toBeVisible();

    // Tìm kiếm lại chuyên mục
    await categoryPage.searchCategory(name);
    await expect(categoryPage.getCategoryRow(name)).toBeVisible();

    // Dọn dẹp dữ liệu test sau khi chạy xong
    await categoryPage.deleteCategory(name);
    await expect(categoryPage.getCategoryRow(name)).toBeHidden();
  });
});
