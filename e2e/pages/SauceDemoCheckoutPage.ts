import { expect, Page } from '@playwright/test';

type Customer = { firstName: string; lastName: string; postalCode: string };
type Totals = { item: string; tax: string; total: string };

export class SauceDemoCheckoutPage {
  constructor(private readonly page: Page) {}

  async enterCustomer(customer: Customer) {
    await this.page.locator('[data-test="firstName"]').fill(customer.firstName);
    await this.page.locator('[data-test="lastName"]').fill(customer.lastName);
    await this.page.locator('[data-test="postalCode"]').fill(customer.postalCode);
  }

  async continueToOverview() {
    await this.page.locator('[data-test="continue"]').click();
    await expect(this.page).toHaveURL(/\/checkout-step-two\.html$/);
  }

  async submitInvalidCustomer() {
    await this.page.locator('[data-test="continue"]').click();
    await expect(this.page).toHaveURL(/\/checkout-step-one\.html$/);
  }

  async expectCustomerError(customer: Customer, message: string) {
    await expect(this.page.locator('[data-test="error"]')).toHaveText(message);
    await expect(this.page.locator('[data-test="firstName"]')).toHaveValue(customer.firstName);
    await expect(this.page.locator('[data-test="lastName"]')).toHaveValue(customer.lastName);
    await expect(this.page.locator('[data-test="postalCode"]')).toHaveValue(customer.postalCode);
    await expect(this.page.locator('[data-test="title"]')).toHaveText('Checkout: Your Information');
  }

  async expectOverview() {
    await expect(this.page.locator('[data-test="title"]')).toHaveText('Checkout: Overview');
  }

  async expectTotals(totals: Totals) {
    await expect(this.page.locator('[data-test="subtotal-label"]')).toHaveText(`Item total: ${totals.item}`);
    await expect(this.page.locator('[data-test="tax-label"]')).toHaveText(`Tax: ${totals.tax}`);
    await expect(this.page.locator('[data-test="total-label"]')).toHaveText(`Total: ${totals.total}`);
  }

  async expectPaymentAndShipping() {
    await expect(this.page.getByText('SauceCard #31337', { exact: true })).toBeVisible();
    await expect(this.page.getByText('Free Pony Express Delivery!', { exact: true })).toBeVisible();
  }

  async expectOverviewActions() {
    await expect(this.page.locator('[data-test="cancel"]')).toBeVisible();
    await expect(this.page.locator('[data-test="finish"]')).toBeVisible();
    await expect(this.page.locator('[data-test="firstName"]')).toHaveCount(0);
  }

  async finish() {
    await this.page.locator('[data-test="finish"]').click();
  }

  async expectCompletion() {
    await expect(this.page).toHaveURL(/\/checkout-complete\.html$/);
    await expect(this.page.locator('[data-test="title"]')).toHaveText('Checkout: Complete!');
    await expect(this.page.getByRole('heading', { name: 'Thank you for your order!' })).toBeVisible();
    await expect(this.page.getByText('Your order has been dispatched, and will arrive just as fast as the pony can get there!')).toBeVisible();
    await expect(this.page.locator('[data-test="pony-express"]')).toBeVisible();
    await expect(this.page.locator('[data-test="shopping-cart-badge"]')).toHaveCount(0);
    await expect(this.page.locator('[data-test="back-to-products"]')).toBeVisible();
    await expect(this.page.getByRole('button', { name: 'Generate PDF order' })).toBeVisible();
    await expect(this.page.locator('[data-test="inventory-item"]')).toHaveCount(0);
    await expect(this.page.locator('[data-test="finish"]')).toHaveCount(0);
    await expect(this.page.locator('[data-test="cancel"]')).toHaveCount(0);
    await expect(this.page.locator('[data-test="total-label"]')).toHaveCount(0);
  }
}
