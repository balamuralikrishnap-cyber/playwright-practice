const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('I open the TodoMVC application', async function () {
    await this.todoPage.open();
});

When('I add the todo {string}', async function (text) {
    await this.todoPage.addTodo(text);
});

When('I select the todo {string}', async function (text) {
    await this.todoPage.selectTodo(text);
});

Then('the todo {string} should be struck out', async function (text) {
    expect(await this.todoPage.isTodoStruckOut(text)).toBe(true);
});

Then('the remaining item count should be {string}', async function (count) {
    expect(await this.todoPage.getRemainingItemCount()).toBe(count);
});
