const BasePage = require('./basePage');

class InventoryPage extends BasePage {
    constructor(page) {
        super(page);
        this.title = '.title';
        this.sortSelect = '.product_sort_container';
        this.productItems = '.inventory_item';
        this.productPrices = '.inventory_item_price';
        this.cartBadge = '.shopping_cart_badge';
        this.cartLink = '.shopping_cart_link';
    }

    async isDisplayed() {
        const title = this.page.locator(this.title);
        await title.waitFor();
        return (await title.textContent()).trim() === 'Products';
    }

    async sortBy(option) {
        await this.page.locator(this.sortSelect).selectOption({ label: option });
    }

    async getPrices() {
        const prices = await this.page.locator(this.productPrices).allTextContents();
        return prices.map((price) => Number(price.replace('$', '')));
    }

    product(productName) {
        return this.page.locator(this.productItems).filter({ hasText: productName });
    }

    async addProduct(productName) {
        await this.product(productName).getByRole('button', { name: 'Add to cart' }).click();
    }

    async getCartCount() {
        const badge = this.page.locator(this.cartBadge);
        return await badge.isVisible() ? Number(await badge.textContent()) : 0;
    }

    async getProductPrice(productName) {
        return (await this.product(productName).locator('.inventory_item_price').textContent()).trim();
    }

    async openCart() {
        await this.click(this.cartLink);
    }
}

module.exports = InventoryPage;
