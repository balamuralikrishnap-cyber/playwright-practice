// spec: specs/saucedemo-checkout-test-plan.md
// seed: e2e/seed.spec.ts

import { expect, test } from '@playwright/test';
import { SauceDemoCartPage } from './pages/SauceDemoCartPage';
import { SauceDemoCheckoutPage } from './pages/SauceDemoCheckoutPage';
import { SauceDemoInventoryPage } from './pages/SauceDemoInventoryPage';
import { SauceDemoLoginPage } from './pages/SauceDemoLoginPage';
import { checkoutInformationErrors, customer, products, totals } from './test-data/checkout';

test.describe('Checkout Workflow', () => {
  test.beforeEach(async ({ page }) => {
    await new SauceDemoLoginPage(page).openAndLogin();
  });

  test('Successful checkout with a single product', async ({ page }) => {
    const inventory = new SauceDemoInventoryPage(page);
    const cart = new SauceDemoCartPage(page);
    const checkout = new SauceDemoCheckoutPage(page);

    await inventory.add(products.backpack.id);
    await inventory.expectCartCount(1);
    await inventory.openCart();
    await cart.expectProduct(products.backpack.name, '1', products.backpack.price);
    await cart.expectProductCount(1);
    await cart.checkout();
    await checkout.enterCustomer(customer);
    await checkout.continueToOverview();
    await checkout.expectOverview();
    await cart.expectProduct(products.backpack.name, '1', products.backpack.price);
    await checkout.expectTotals(totals.single);
    await checkout.expectPaymentAndShipping();
    await checkout.finish();
    await checkout.expectCompletion();
  });

  test('Checkout with multiple products', async ({ page }) => {
    const inventory = new SauceDemoInventoryPage(page);
    const cart = new SauceDemoCartPage(page);
    const checkout = new SauceDemoCheckoutPage(page);

    await inventory.add(products.backpack.id);
    await inventory.add(products.bikeLight.id);
    await inventory.expectCartCount(2);
    await inventory.openCart();
    await cart.expectProductCount(2);
    await cart.expectProduct(products.backpack.name, '1', products.backpack.price);
    await cart.expectProduct(products.bikeLight.name, '1', products.bikeLight.price);
    await cart.checkout();
    await checkout.enterCustomer(customer);
    await checkout.continueToOverview();
    await cart.expectProduct(products.backpack.name, '1', products.backpack.price);
    await cart.expectProduct(products.bikeLight.name, '1', products.bikeLight.price);
    await checkout.expectTotals(totals.multiple);
  });

  test('Remove a product before checkout', async ({ page }) => {
    const inventory = new SauceDemoInventoryPage(page);
    const cart = new SauceDemoCartPage(page);
    const checkout = new SauceDemoCheckoutPage(page);

    await inventory.add(products.backpack.id);
    await inventory.add(products.bikeLight.id);
    await inventory.expectCartCount(2);
    await inventory.openCart();
    await cart.remove(products.bikeLight.name);
    await inventory.expectCartCount(1);
    await cart.expectProduct(products.backpack.name, '1', products.backpack.price);
    await cart.checkout();
    await checkout.enterCustomer(customer);
    await checkout.continueToOverview();
    await cart.expectProductCount(1);
    await cart.expectProduct(products.backpack.name, '1', products.backpack.price);
    await checkout.expectTotals(totals.single);
  });

  for (const scenario of checkoutInformationErrors) {
    test(scenario.title, async ({ page }) => {
      const inventory = new SauceDemoInventoryPage(page);
      const cart = new SauceDemoCartPage(page);
      const checkout = new SauceDemoCheckoutPage(page);

      await inventory.add(products.backpack.id);
      await inventory.openCart();
      await cart.checkout();
      await checkout.enterCustomer(scenario.customer);
      await checkout.submitInvalidCustomer();
      await checkout.expectCustomerError(scenario.customer, scenario.error);
    });
  }

  test('Validate checkout overview contents', async ({ page }) => {
    const inventory = new SauceDemoInventoryPage(page);
    const cart = new SauceDemoCartPage(page);
    const checkout = new SauceDemoCheckoutPage(page);

    await inventory.add(products.backpack.id);
    await inventory.add(products.bikeLight.id);
    await inventory.openCart();
    await cart.checkout();
    await checkout.enterCustomer(customer);
    await checkout.continueToOverview();
    await checkout.expectOverview();
    await inventory.expectCartCount(2);
    await cart.expectProduct(products.backpack.name, '1', products.backpack.price);
    await cart.expectProduct(products.bikeLight.name, '1', products.bikeLight.price);
    await checkout.expectPaymentAndShipping();
    await checkout.expectTotals(totals.multiple);
    await checkout.expectOverviewActions();
  });

  test('Validate product prices through overview', async ({ page }) => {
    const inventory = new SauceDemoInventoryPage(page);
    const cart = new SauceDemoCartPage(page);
    const checkout = new SauceDemoCheckoutPage(page);
    const backpackPrice = await inventory.price(products.backpack.name);
    const bikeLightPrice = await inventory.price(products.bikeLight.name);

    expect(backpackPrice).toBe(products.backpack.price);
    expect(bikeLightPrice).toBe(products.bikeLight.price);
    await inventory.add(products.backpack.id);
    await inventory.add(products.bikeLight.id);
    await inventory.openCart();
    await cart.expectProduct(products.backpack.name, '1', backpackPrice);
    await cart.expectProduct(products.bikeLight.name, '1', bikeLightPrice);
    await cart.checkout();
    await checkout.enterCustomer(customer);
    await checkout.continueToOverview();
    await cart.expectProduct(products.backpack.name, '1', backpackPrice);
    await cart.expectProduct(products.bikeLight.name, '1', bikeLightPrice);
    for (const amount of [backpackPrice, bikeLightPrice, ...Object.values(totals.multiple)]) {
      expect(amount).toMatch(/^\$\d+\.\d{2}$/);
    }
    expect(Number(backpackPrice.slice(1)) + Number(bikeLightPrice.slice(1))).toBe(39.98);
    await checkout.expectTotals(totals.multiple);
  });

  test('Complete checkout and validate order confirmation', async ({ page }) => {
    const inventory = new SauceDemoInventoryPage(page);
    const cart = new SauceDemoCartPage(page);
    const checkout = new SauceDemoCheckoutPage(page);

    await inventory.add(products.backpack.id);
    await inventory.openCart();
    await cart.checkout();
    await checkout.enterCustomer(customer);
    await checkout.continueToOverview();
    await checkout.finish();
    await checkout.expectCompletion();
  });
});
