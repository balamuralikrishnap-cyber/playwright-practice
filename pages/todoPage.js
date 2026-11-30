const BasePage = require('./basePage');
const TodoPageLocators = require('./todoPageLocators');

class TodoPage extends BasePage {
    constructor(page) {
        super(page);
        this.locators = new TodoPageLocators();
    }

    async open() {
        await this.navigate(this.locators.url);
        await this.page.evaluate(() => localStorage.clear());
        await this.page.reload();
    }

    async addTodo(text) {
        await this.type(this.locators.newTodoInput, text);
        await this.page.locator(this.locators.newTodoInput).press('Enter');
    }

    async selectTodo(text) {
        const todo = this.page.locator(this.locators.todoItems).filter({ hasText: text });
        await todo.locator(this.locators.todoCheckbox).check();
    }

    async isTodoStruckOut(text) {
        const label = this.page
            .locator(this.locators.todoItems)
            .filter({ hasText: text })
            .locator(this.locators.todoLabel);

        return await label.evaluate((element) =>
            getComputedStyle(element).textDecorationLine === 'line-through'
        );
    }

    async getRemainingItemCount() {
        return (await this.getText(this.locators.remainingItemCount)).trim();
    }
}

module.exports = TodoPage;
