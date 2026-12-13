import { Locator, Page } from '@playwright/test';
import { BasePage } from './base.page';

export type UserRole = 'subscriber' | 'contributor' | 'author' | 'editor' | 'administrator';

export interface CreateUserInput {
  username: string;
  email: string;
  password: string;
  role: UserRole;
  firstName?: string;
  lastName?: string;
}

export interface UpdateUserInput {
  firstName?: string;
  lastName?: string;
  role?: UserRole;
}

export class UserPage extends BasePage {
  readonly usernameInput: Locator;
  readonly emailInput: Locator;
  readonly firstNameInput: Locator;
  readonly lastNameInput: Locator;
  readonly passwordInput: Locator;
  readonly roleSelect: Locator;
  readonly createUserButton: Locator;
  readonly updateUserButton: Locator;
  readonly searchInput: Locator;
  readonly searchButton: Locator;
  readonly tableBody: Locator;
  readonly updateNotice: Locator;

  constructor(page: Page) {
    super(page);
    this.usernameInput = page.locator('#user_login');
    this.emailInput = page.locator('#email');
    this.firstNameInput = page.locator('#first_name');
    this.lastNameInput = page.locator('#last_name');
    this.passwordInput = page.locator('#pass1');
    this.roleSelect = page.locator('#role');
    this.createUserButton = page.locator('#createusersub');
    this.updateUserButton = page.locator('#submit');
    this.searchInput = page.locator('#user-search-input');
    this.searchButton = page.locator('#search-submit');
    this.tableBody = page.locator('#the-list');
    this.updateNotice = page.locator('#message, .notice-success').first();
  }

  async goto(): Promise<void> {
    await this.open('/wp-admin/users.php');
  }

  async gotoAddNew(): Promise<void> {
    await this.open('/wp-admin/user-new.php');
  }

  async createUser(input: CreateUserInput): Promise<void> {
    await this.gotoAddNew();
    await this.usernameInput.fill(input.username);
    await this.emailInput.fill(input.email);

    if (input.firstName) {
      await this.firstNameInput.fill(input.firstName);
    }
    if (input.lastName) {
      await this.lastNameInput.fill(input.lastName);
    }

    // Điền mật khẩu mạnh vào ô #pass1
    await this.passwordInput.fill(input.password);
    await this.roleSelect.selectOption(input.role);
    await this.createUserButton.click();
    await this.page.waitForURL(/\/wp-admin\/users\.php/);
  }

  async searchUser(keyword: string): Promise<void> {
    await this.searchInput.fill(keyword);
    await this.searchButton.click();
  }

  getUserRow(username: string): Locator {
    return this.tableBody.locator('tr', { hasText: username }).first();
  }

  async openEditUser(username: string): Promise<void> {
    const row = this.getUserRow(username);
    await row.hover();
    await row.getByRole('link', { name: /^Edit$/i }).click();
    await this.page.waitForURL(/\/wp-admin\/user-edit\.php/);
  }

  async updateUser(input: UpdateUserInput): Promise<void> {
    if (input.firstName !== undefined) {
      await this.firstNameInput.fill(input.firstName);
    }
    if (input.lastName !== undefined) {
      await this.lastNameInput.fill(input.lastName);
    }
    if (input.role) {
      await this.roleSelect.selectOption(input.role);
    }
    await this.updateUserButton.click();
    await this.updateNotice.waitFor({ state: 'visible' });
  }

  async deleteUser(username: string): Promise<void> {
    await this.goto();
    await this.searchUser(username);

    const row = this.getUserRow(username);
    await row.hover();
    await row.locator('.delete a').click();

    // Chờ chuyển hẳn sang trang Confirm Deletion của WordPress
    await this.page.waitForURL(/action=delete/);
    const confirmSubmit = this.page.locator('#submit');
    await confirmSubmit.waitFor({ state: 'visible' });

    const deleteAllContentOption = this.page.locator('#delete_option0');
    if (await deleteAllContentOption.isVisible()) {
      await deleteAllContentOption.check();
    }
    await confirmSubmit.click();
    await this.page.waitForURL(
      (url) => url.pathname.endsWith('/wp-admin/users.php') && !url.searchParams.has('action')
    );
  }
}
