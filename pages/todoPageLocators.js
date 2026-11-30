class TodoPageLocators {
    constructor() {
        this.url = 'https://demo.playwright.dev/todomvc/';
        this.newTodoInput = 'input.new-todo';
        this.todoItems = '.todo-list li';
        this.todoCheckbox = 'input[type="checkbox"]';
        this.todoLabel = 'label';
        this.remainingItemCount = '.todo-count';
    }
}

module.exports = TodoPageLocators;
