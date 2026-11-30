const BasePage = require('./basePage');

class CartPage extends BasePage {
    constructor(page) {
        super(page);
        this.cartItems = '.cart_item';
        this.checkoutButton = '#checkout';
    }

    product(productName) {
        return this.page.locator(this.cartItems).filter({ hasText: productName });
    }

    async containsProduct(productName) {
        return await this.product(productName).isVisible();
    }

    async getProductNames() {
        await this.page.locator(this.cartItems).first().waitFor();
        return await this.page.locator('.cart_item .inventory_item_name').allTextContents();
    }

    async getProductDetails(productName) {
        const item = this.product(productName);
        await item.waitFor();
        return {
            quantity: (await item.locator('.cart_quantity').textContent()).trim(),
            price: (await item.locator('.inventory_item_price').textContent()).trim()
        };
    }

    async removeProduct(productName) {
        await this.product(productName).getByRole('button', { name: 'Remove' }).click();
    }

    async checkout() {
        await this.click(this.checkoutButton);
    }
}

module.exports = CartPage;
