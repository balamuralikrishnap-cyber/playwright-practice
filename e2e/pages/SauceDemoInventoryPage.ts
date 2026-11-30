import { expect, Locator, Page } from '@playwright/test';

export class SauceDemoInventoryPage {
  constructor(private readonly page: Page) {}

  product(name: string): Locator {
    return this.page.locator('.inventory_item').filter({ hasText: name });
  }

  async add(id: string) {
    await this.page.locator(`[data-test="add-to-cart-${id}"]`).click();
  }

  async expectCartCount(count: number) {
    await expect(this.page.locator('[data-test="shopping-cart-badge"]')).toHaveText(String(count));
  }

  async openCart() {
    await this.page.locator('[data-test="shopping-cart-link"]').click();
  }

  async price(name: string) {
    return (await this.product(name).locator('[data-test="inventory-item-price"]').textContent())!.trim();
  }
}
