import { test as base, expect } from '@playwright/test';
import { LoginPage } from '../pages/login.page';
import { DashboardPage } from '../pages/dashboard.page';
import { CategoryPage } from '../pages/category.page';
import { TagPage } from '../pages/tag.page';
import { PostPage } from '../pages/post.page';
import { UserPage } from '../pages/user.page';

type AppFixtures = {
  loginPage: LoginPage;
  dashboardPage: DashboardPage;
  categoryPage: CategoryPage;
  tagPage: TagPage;
  postPage: PostPage;
  userPage: UserPage;
};

export const test = base.extend<AppFixtures>({
  loginPage: async ({ page }, use) => {
    await use(new LoginPage(page));
  },
  dashboardPage: async ({ page }, use) => {
    await use(new DashboardPage(page));
  },
  categoryPage: async ({ page }, use) => {
    await use(new CategoryPage(page));
  },
  tagPage: async ({ page }, use) => {
    await use(new TagPage(page));
  },
  postPage: async ({ page }, use) => {
    await use(new PostPage(page));
  },
  userPage: async ({ page }, use) => {
    await use(new UserPage(page));
  },
});

export { expect };
