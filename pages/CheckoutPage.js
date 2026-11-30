const BasePage = require('./basePage');

class CheckoutPage extends BasePage {
    constructor(page) {
        super(page);
        this.firstName = '#first-name';
        this.lastName = '#last-name';
        this.postalCode = '#postal-code';
        this.continueButton = '#continue';
        this.finishButton = '#finish';
        this.summaryProductNames = '.cart_item .inventory_item_name';
        this.itemTotal = '.summary_subtotal_label';
        this.taxTotal = '.summary_tax_label';
        this.grandTotal = '.summary_total_label';
        this.completeHeader = '.complete-header';
        this.errorMessage = '[data-test="error"]';
    }

    async enterInformation(firstName, lastName, postalCode) {
        await this.type(this.firstName, firstName);
        await this.type(this.lastName, lastName);
        await this.type(this.postalCode, postalCode);
    }

    async continue() {
        await this.click(this.continueButton);
    }

    async getTotals() {
        return {
            item: (await this.getText(this.itemTotal)).replace('Item total: ', '').trim(),
            tax: (await this.getText(this.taxTotal)).replace('Tax: ', '').trim(),
            total: (await this.getText(this.grandTotal)).replace('Total: ', '').trim()
        };
    }

    async getErrorMessage() {
        return (await this.getText(this.errorMessage)).trim();
    }

    async getProductNames() {
        await this.page.locator(this.summaryProductNames).first().waitFor();
        return await this.page.locator(this.summaryProductNames).allTextContents();
    }

    async getItemTotal() {
        const text = await this.getText(this.itemTotal);
        return Number(text.replace('Item total: $', '').trim());
    }

    async finish() {
        await this.click(this.finishButton);
    }

    async getConfirmation() {
        return (await this.getText(this.completeHeader)).trim();
    }
}

module.exports = CheckoutPage;
