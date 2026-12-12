import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export class CategoryPage extends BasePage {
  readonly nameInput: Locator;
  readonly slugInput: Locator;
  readonly descriptionInput: Locator;
  readonly submitButton: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly tableBody: Locator;

  constructor(page: Page) {
    super(page);
    this.nameInput = page.locator('#tag-name');
    this.slugInput = page.locator('#tag-slug');
    this.descriptionInput = page.locator('#tag-description');
    this.submitButton = page.locator('#submit');
    this.searchInput = page.locator('#tag-search-input');
    this.searchButton = page.locator('#search-submit');
    this.tableBody = page.locator('#the-list');
  }

  async goto(): Promise<void> {
    await this.open('/wp-admin/edit-tags.php?taxonomy=category');
  }

  async createCategory(name: string, slug?: string, description?: string): Promise<void> {
    await this.nameInput.fill(name);
    if (slug) {
      await this.slugInput.fill(slug);
    }
    if (description) {
      await this.descriptionInput.fill(description);
    }
    await this.submitButton.click();
  }

  async searchCategory(keyword: string): Promise<void> {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  getCategoryRow(name: string): Locator {
    return this.tableBody.locator('tr', { hasText: name }).first();
  }

  async deleteCategory(name: string): Promise<void> {
    const row = this.getCategoryRow(name);
    await row.hover();
    this.page.once('dialog', (dialog) => dialog.accept());
    await row.getByRole('button', { name: /Delete/i }).click();
  }
}
