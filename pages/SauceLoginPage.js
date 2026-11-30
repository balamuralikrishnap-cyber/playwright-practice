const BasePage = require('./basePage');

class SauceLoginPage extends BasePage {
    constructor(page) {
        super(page);
        this.url = 'https://www.saucedemo.com/';
        this.usernameInput = '#user-name';
        this.passwordInput = '#password';
        this.loginButton = '#login-button';
        this.errorMessage = '[data-test="error"]';
    }

    async open() {
        await this.navigate(this.url);
    }

    async login(username, password) {
        await this.type(this.usernameInput, username);
        await this.type(this.passwordInput, password);
        await this.click(this.loginButton);
    }

    async getErrorMessage() {
        return (await this.getText(this.errorMessage)).trim();
    }
}

module.exports = SauceLoginPage;
