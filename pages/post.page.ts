import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class PostPage extends BasePage {
  readonly addNewButton: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly tableBody: Locator;

  constructor(page: Page) {
    super(page);
    this.addNewButton = page.locator('.page-title-action');
    this.searchInput = page.locator('#post-search-input');
    this.searchButton = page.locator('#search-submit');
    this.tableBody = page.locator('#the-list');
  }

  async goto(): Promise<void> {
    await this.open('/wp-admin/edit.php');
  }

  async openNewPost(): Promise<void> {
    await this.open('/wp-admin/post-new.php', 'domcontentloaded');
    await this.dismissWelcomeModalIfVisible();
  }

  async dismissWelcomeModalIfVisible(): Promise<void> {
    const welcomeCloseButton = this.page.getByRole('dialog').getByRole('button', { name: 'Close' });
    try {
      await welcomeCloseButton.waitFor({ state: 'visible', timeout: 2000 });
      await welcomeCloseButton.click();
    } catch {
      // Không có popup chào mừng thì bỏ qua
    }
  }

  async createDraftPost(title: string): Promise<void> {
    const editorFrame = this.page.frameLocator('iframe[name="editor-canvas"]');
    const titleInput = editorFrame.getByRole('textbox', { name: /Add title/i });

    await titleInput.fill(title);
    await this.page.getByRole('button', { name: /Save draft/i }).click();
    await this.page.getByRole('button', { name: 'Saved', exact: true }).waitFor({ state: 'visible' });
  }

  async searchPost(keyword: string): Promise<void> {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  getPostRow(title: string): Locator {
    return this.tableBody.locator('tr', { hasText: title }).first();
  }
}
