import { expect, Page } from '@playwright/test';
import { baseUrl, user } from '../test-data/checkout';

export class SauceDemoLoginPage {
  constructor(private readonly page: Page) {}

  async openAndLogin() {
    await this.page.goto(baseUrl);
    await this.page.getByPlaceholder('Username').fill(user.username);
    await this.page.getByPlaceholder('Password').fill(user.password);
    await this.page.locator('[data-test="login-button"]').click();
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
    await expect(this.page.locator('[data-test="title"]')).toHaveText('Products');
  }
}
