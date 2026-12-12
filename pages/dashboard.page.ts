import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class DashboardPage extends BasePage {
  readonly heading: Locator;
  readonly screenOptionsButton: Locator;
  readonly screenOptionsPanel: Locator;
  readonly quickDraftTitleInput: Locator;
  readonly quickDraftContentInput: Locator;
  readonly saveDraftButton: Locator;
  readonly quickDraftList: Locator;

  constructor(page: Page) {
    super(page);
    this.heading = page.getByRole('heading', { name: 'Dashboard', exact: true });
    this.screenOptionsButton = page.locator('#show-settings-link');
    this.screenOptionsPanel = page.locator('#screen-options-wrap');
    this.quickDraftTitleInput = page.locator('#title');
    this.quickDraftContentInput = page.locator('#content');
    this.saveDraftButton = page.locator('#save-post');
    this.quickDraftList = page.locator('#dashboard_quick_press .drafts');
  }

  async goto(): Promise<void> {
    // Dashboard tải nhiều widget nên dùng waitUntil: 'commit' rồi chờ tiêu đề hiển thị
    await this.open('/wp-admin/index.php', 'commit');
    await this.heading.waitFor({ state: 'visible' });
  }

  async openScreenOptions(): Promise<void> {
    const isExpanded = await this.screenOptionsButton.getAttribute('aria-expanded');
    if (isExpanded !== 'true') {
      await this.screenOptionsButton.click();
      await this.screenOptionsPanel.waitFor({ state: 'visible' });
    }
  }

  async setWidgetVisible(checkboxId: string, visible: boolean): Promise<void> {
    await this.openScreenOptions();
    const checkbox = this.page.locator(`#${checkboxId}`);
    if (visible) {
      await checkbox.check();
    } else {
      await checkbox.uncheck();
    }
  }

  getWidget(widgetId: string): Locator {
    return this.page.locator(`#${widgetId}`);
  }

  async createQuickDraft(title: string, content: string): Promise<void> {
    await this.quickDraftTitleInput.fill(title);
    await this.quickDraftContentInput.fill(content);
    await this.saveDraftButton.click();
  }
}
