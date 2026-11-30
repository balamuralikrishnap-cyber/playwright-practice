import { expect, Locator, Page } from '@playwright/test';

export class SauceDemoCartPage {
  constructor(private readonly page: Page) {}

  product(name: string): Locator {
    return this.page.locator('[data-test="inventory-item"]').filter({ hasText: name });
  }

  async expectProduct(name: string, quantity: string, price: string) {
    const row = this.product(name);
    await expect(row.locator('[data-test="item-quantity"]')).toHaveText(quantity);
    await expect(row.locator('[data-test="inventory-item-price"]')).toHaveText(price);
  }

  async expectProductCount(count: number) {
    await expect(this.page.locator('[data-test="inventory-item"]')).toHaveCount(count);
  }

  async remove(name: string) {
    await this.product(name).getByRole('button', { name: 'Remove' }).click();
    await expect(this.product(name)).toHaveCount(0);
  }

  async checkout() {
    await this.page.locator('[data-test="checkout"]').click();
  }
}
