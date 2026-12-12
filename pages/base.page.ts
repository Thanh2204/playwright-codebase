import { Locator, Page } from '@playwright/test';

export class BasePage {
  constructor(protected readonly page: Page) {}

  async open(path: string, waitUntil: 'load' | 'domcontentloaded' | 'commit' = 'domcontentloaded'): Promise<void> {
    await this.page.goto(path, { waitUntil });
  }

  getHeading(): Locator {
    return this.page.locator('h1').first();
  }

  getAdminMenuItem(name: string): Locator {
    return this.page.locator('#adminmenu .wp-menu-name', { hasText: new RegExp(`^${name}`, 'i') }).first();
  }
}
