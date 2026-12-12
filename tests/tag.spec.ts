import { test, expect } from '../fixtures/app.fixture';
import { uniqueName, uniqueSlug } from '../utils/random';

test.describe('Tags', () => {
  test('tạo mới, tìm kiếm và xóa thẻ thành công', async ({ tagPage }) => {
    const name = uniqueName('Auto Tag');
    const slug = uniqueSlug('auto-tag');

    await tagPage.goto();
    await tagPage.createTag(name, slug, 'Thẻ tạo tự động bởi Playwright');

    // Kiểm tra thẻ vừa tạo hiển thị trong bảng
    await expect(tagPage.getTagRow(name)).toBeVisible();

    // Tìm kiếm lại thẻ
    await tagPage.searchTag(name);
    await expect(tagPage.getTagRow(name)).toBeVisible();

    // Dọn dẹp dữ liệu test sau khi chạy xong
    await tagPage.deleteTag(name);
    await expect(tagPage.getTagRow(name)).toBeHidden();
  });
});
