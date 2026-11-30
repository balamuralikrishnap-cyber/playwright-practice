const { Given, Then, When } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

When('I proceed to checkout', async function () {
    await this.cartPage.checkout();
});

When('I enter valid customer information', async function () {
    await this.checkoutPage.enterInformation('Alex', 'Tester', '12345');
});

When('I enter checkout information with {string}, {string}, and {string}', async function (firstName, lastName, postalCode) {
    await this.checkoutPage.enterInformation(firstName, lastName, postalCode);
});

When('I continue to the checkout overview', async function () {
    await this.checkoutPage.continue();
});

Then('{string} should be displayed in the order', async function (productName) {
    expect(await this.checkoutPage.getProductNames()).toContain(productName);
});

Then('the item total should be {string}', async function (expectedTotal) {
    expect(await this.checkoutPage.getItemTotal()).toBe(Number(expectedTotal));
});

When('I continue from customer information', async function () {
    await this.page.locator(this.checkoutPage.continueButton).click();
});

Then('I should remain on the customer information page', async function () {
    await expect(this.page).toHaveURL(/\/checkout-step-one\.html$/);
});

Then('the checkout error should be {string}', async function (message) {
    expect(await this.checkoutPage.getErrorMessage()).toBe(message);
});

Then('the customer fields should retain {string}, {string}, and {string}', async function (firstName, lastName, postalCode) {
    await expect(this.page.locator(this.checkoutPage.firstName)).toHaveValue(firstName);
    await expect(this.page.locator(this.checkoutPage.lastName)).toHaveValue(lastName);
    await expect(this.page.locator(this.checkoutPage.postalCode)).toHaveValue(postalCode);
});

Then('the checkout overview should be displayed', async function () {
    await expect(this.page).toHaveURL(/\/checkout-step-two\.html$/);
    await expect(this.page.locator('.title')).toHaveText('Checkout: Overview');
});

Then('only {string} should be displayed in the order', async function (productName) {
    expect(await this.checkoutPage.getProductNames()).toEqual([productName]);
});

Then('the checkout totals should be item {string}, tax {string}, and total {string}', async function (item, tax, total) {
    expect(await this.checkoutPage.getTotals()).toEqual({ item, tax, total });
});

Then('the checkout payment should be {string}', async function (payment) {
    await expect(this.page.getByText(payment, { exact: true })).toBeVisible();
});

Then('the checkout shipping should be {string}', async function (shipping) {
    await expect(this.page.getByText(shipping, { exact: true })).toBeVisible();
});

Then('the checkout actions should include Cancel and Finish', async function () {
    await expect(this.page.locator('[data-test="cancel"]')).toBeVisible();
    await expect(this.page.locator(this.checkoutPage.finishButton)).toBeVisible();
});

Given('I record the price of {string}', async function (productName) {
    this.recordedPrices ??= {};
    this.recordedPrices[productName] = await this.inventoryPage.getProductPrice(productName);
});

Then('the recorded prices should match the cart prices', async function () {
    for (const [name, price] of Object.entries(this.recordedPrices)) {
        expect((await this.cartPage.getProductDetails(name)).price).toBe(price);
    }
});

Then('the recorded prices should match the overview prices', async function () {
    for (const [name, price] of Object.entries(this.recordedPrices)) {
        const row = this.page.locator('.cart_item').filter({ hasText: name });
        await expect(row.locator('.inventory_item_price')).toHaveText(price);
    }
});

When('I complete the order', async function () {
    await this.checkoutPage.finish();
});

Then('the order confirmation should be displayed', async function () {
    await expect(this.page).toHaveURL(/\/checkout-complete\.html$/);
    expect(await this.checkoutPage.getConfirmation()).toBe('Thank you for your order!');
});

Then('the cart should be empty', async function () {
    await expect(this.page.locator('.shopping_cart_badge')).toHaveCount(0);
});

Then('the Back Home action should be available', async function () {
    await expect(this.page.getByRole('button', { name: 'Back Home' })).toBeVisible();
});

Then('the checkout controls should no longer be displayed', async function () {
    await expect(this.page.locator(this.checkoutPage.finishButton)).toHaveCount(0);
    await expect(this.page.locator('.summary_total_label')).toHaveCount(0);
});
