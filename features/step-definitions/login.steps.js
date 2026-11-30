const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('I open the SauceDemo application', async function () {
    await this.loginPage.open();
});

Given('I login with username {string} and password {string}', async function (username, password) {
    await this.loginPage.login(username, password);
});

Then('I should be on the inventory page', async function () {
    await expect(this.page).toHaveURL(/\/inventory\.html$/);
});

Then('the Products page should be displayed', async function () {
    expect(await this.inventoryPage.isDisplayed()).toBe(true);
});

Then('an appropriate login error should be displayed', async function () {
    await expect(this.page.locator(this.loginPage.errorMessage)).toContainText(
        /locked out|do not match any user/
    );
});

Then('I should remain on the login page', async function () {
    await expect(this.page).toHaveURL('https://www.saucedemo.com/');
});
