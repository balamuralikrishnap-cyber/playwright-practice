const { Then, When } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

When('I add {string} and {string} to the cart', async function (firstProduct, secondProduct) {
    this.selectedProducts = [firstProduct, secondProduct];
    await this.inventoryPage.addProduct(firstProduct);
    await this.inventoryPage.addProduct(secondProduct);
});

When('I add {string} to the cart', async function (productName) {
    this.selectedProducts = [productName];
    await this.inventoryPage.addProduct(productName);
});

Then('the cart badge should show {string}', async function (count) {
    expect(await this.inventoryPage.getCartCount()).toBe(Number(count));
});

When('I open the shopping cart', async function () {
    await this.inventoryPage.openCart();
});

Then('the cart should contain {string} and {string}', async function (firstProduct, secondProduct) {
    const names = await this.cartPage.getProductNames();
    expect(names).toEqual(expect.arrayContaining([firstProduct, secondProduct]));
});

Then('{string} should have quantity {string} and price {string}', async function (productName, quantity, price) {
    const details = await this.cartPage.getProductDetails(productName);
    expect(details).toEqual({ quantity, price });
});

Then('both selected products should appear in the cart', async function () {
    const names = await this.cartPage.getProductNames();
    expect(names).toEqual(expect.arrayContaining(this.selectedProducts));
});

When('I remove {string} from the cart', async function (productName) {
    await this.cartPage.removeProduct(productName);
});

Then('{string} should not be in the cart', async function (productName) {
    expect(await this.cartPage.containsProduct(productName)).toBe(false);
});

Then('{string} should remain in the cart', async function (productName) {
    expect(await this.cartPage.containsProduct(productName)).toBe(true);
});
