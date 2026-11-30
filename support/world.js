const { setWorldConstructor, World } = require('@cucumber/cucumber');
const LoginPage = require('../pages/SauceLoginPage');
const InventoryPage = require('../pages/InventoryPage');
const CartPage = require('../pages/CartPage');
const CheckoutPage = require('../pages/CheckoutPage');
const TodoPage = require('../pages/todoPage');

class SauceDemoWorld extends World {
    initialize(page) {
        this.page = page;
        this.loginPage = new LoginPage(page);
        this.inventoryPage = new InventoryPage(page);
        this.cartPage = new CartPage(page);
        this.checkoutPage = new CheckoutPage(page);
        this.todoPage = new TodoPage(page);
    }
}

setWorldConstructor(SauceDemoWorld);
