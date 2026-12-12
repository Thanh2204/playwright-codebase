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
    await this.open('/wp-admin/post-new.php', 'commit');
    await this.dismissWelcomeModalIfVisible();
  }

  async dismissWelcomeModalIfVisible(): Promise<void> {
    const closeModalButton = this.page.getByRole('button', { name: /Close/i });
    if (await closeModalButton.isVisible({ timeout: 3000 }).catch(() => false)) {
      await closeModalButton.click();
    }
  }

  async createDraftPost(title: string): Promise<void> {
    const editorFrame = this.page.frameLocator('iframe[name="editor-canvas"]');
    const iframeTitle = editorFrame.getByRole('textbox', { name: /Add title/i });
    const directTitle = this.page.getByRole('textbox', { name: /Add title/i });

    if (await iframeTitle.isVisible({ timeout: 5000 }).catch(() => false)) {
      await iframeTitle.fill(title);
    } else {
      await directTitle.fill(title);
    }

    await this.page.getByRole('button', { name: /Save draft/i }).click();
    await this.page.getByText(/Saved/i).waitFor({ state: 'visible' });
  }

  async searchPost(keyword: string): Promise<void> {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  getPostRow(title: string): Locator {
    return this.tableBody.locator('tr', { hasText: title }).first();
  }
}
