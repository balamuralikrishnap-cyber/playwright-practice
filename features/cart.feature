@saucedemo @cart
Feature: SauceDemo cart

  Background:
    Given I open the SauceDemo application
    And I login with username "standard_user" and password "secret_sauce"

  @cart-consistency @smoke
  Scenario: Cart maintains selected products
    When I add "Sauce Labs Backpack" and "Sauce Labs Bike Light" to the cart
    Then the cart badge should show "2"
    When I open the shopping cart
    Then the cart should contain "Sauce Labs Backpack" and "Sauce Labs Bike Light"
    When I remove "Sauce Labs Bike Light" from the cart
    Then "Sauce Labs Bike Light" should not be in the cart
    And "Sauce Labs Backpack" should remain in the cart
