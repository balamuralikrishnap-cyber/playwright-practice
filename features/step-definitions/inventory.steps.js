const { Then, When } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

When('I sort products by {string}', async function (option) {
    await this.inventoryPage.sortBy(option);
});

Then('the products should be sorted by ascending price', async function () {
    const prices = await this.inventoryPage.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

Then('the displayed prices should be ascending', async function () {
    const prices = await this.inventoryPage.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => a - b));
});

Then('the products should be sorted by descending price', async function () {
    const prices = await this.inventoryPage.getPrices();
    expect(prices).toEqual([...prices].sort((a, b) => b - a));
});

Then('the product inventory should be displayed', async function () {
    expect(await this.inventoryPage.isDisplayed()).toBe(true);
});
