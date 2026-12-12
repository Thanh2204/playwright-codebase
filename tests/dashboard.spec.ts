import { test, expect } from '../fixtures/app.fixture';
import { uniqueName } from '../utils/random';

test.describe('Dashboard', () => {
  test('hiển thị trang Dashboard và mở được Screen Options', async ({ dashboardPage }) => {
    await dashboardPage.goto();
    await dashboardPage.openScreenOptions();

    await expect(dashboardPage.heading).toBeVisible();
    await expect(dashboardPage.screenOptionsPanel).toBeVisible();
  });

  test('ẩn và hiện lại widget At a Glance trên Dashboard', async ({ dashboardPage }) => {
    const widget = dashboardPage.getWidget('dashboard_right_now');

    await dashboardPage.goto();

    // Ẩn widget
    await dashboardPage.setWidgetVisible('dashboard_right_now-hide', false);
    await expect(widget).toBeHidden();

    // Hiện lại widget để giữ nguyên trạng thái ban đầu
    await dashboardPage.setWidgetVisible('dashboard_right_now-hide', true);
    await expect(widget).toBeVisible();
  });

  test('tạo bài nháp nhanh bằng Quick Draft', async ({ dashboardPage }) => {
    const draftTitle = uniqueName('Quick Draft');

    await dashboardPage.goto();
    await dashboardPage.setWidgetVisible('dashboard_quick_press-hide', true);
    await dashboardPage.createQuickDraft(draftTitle, 'Nội dung bài nháp tạo tự động bằng Playwright.');

    await expect(dashboardPage.quickDraftList).toContainText(draftTitle);
  });
});
