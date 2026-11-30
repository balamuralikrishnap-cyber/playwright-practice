@saucedemo @checkout
Feature: SauceDemo checkout

  Background:
    Given I open the SauceDemo application
    And I login with username "standard_user" and password "secret_sauce"
    And the product inventory should be displayed

  @checkout-success @single-product @smoke
  Scenario: Successfully checkout a single product
    When I add "Sauce Labs Backpack" to the cart
    Then the cart badge should show "1"
    When I open the shopping cart
    Then "Sauce Labs Backpack" should have quantity "1" and price "$29.99"
    When I proceed to checkout
    And I enter valid customer information
    And I continue to the checkout overview
    Then the checkout overview should be displayed
    And "Sauce Labs Backpack" should be displayed in the order
    And the checkout totals should be item "$29.99", tax "$2.40", and total "$32.39"
    When I complete the order
    Then the order confirmation should be displayed

  @multiple-products @smoke
  Scenario: Checkout multiple products
    When I add "Sauce Labs Backpack" and "Sauce Labs Bike Light" to the cart
    Then the cart badge should show "2"
    When I open the shopping cart
    Then the cart should contain "Sauce Labs Backpack" and "Sauce Labs Bike Light"
    And "Sauce Labs Backpack" should have quantity "1" and price "$29.99"
    And "Sauce Labs Bike Light" should have quantity "1" and price "$9.99"
    When I proceed to checkout
    And I enter valid customer information
    And I continue to the checkout overview
    Then the cart should contain "Sauce Labs Backpack" and "Sauce Labs Bike Light"
    And the checkout totals should be item "$39.98", tax "$3.20", and total "$43.18"

  @cart-removal @smoke
  Scenario: Remove a product before checkout
    When I add "Sauce Labs Backpack" and "Sauce Labs Bike Light" to the cart
    And I open the shopping cart
    And I remove "Sauce Labs Bike Light" from the cart
    Then "Sauce Labs Bike Light" should not be in the cart
    And the cart badge should show "1"
    And "Sauce Labs Backpack" should have quantity "1" and price "$29.99"
    When I proceed to checkout
    And I enter valid customer information
    And I continue to the checkout overview
    Then only "Sauce Labs Backpack" should be displayed in the order
    And the checkout totals should be item "$29.99", tax "$2.40", and total "$32.39"

  @required-fields @negative
  Scenario Outline: Reject checkout when a required field is missing
    When I add "Sauce Labs Backpack" to the cart
    And I open the shopping cart
    And I proceed to checkout
    And I enter checkout information with "<first name>", "<last name>", and "<postal code>"
    And I continue from customer information
    Then I should remain on the customer information page
    And the checkout error should be "<error>"
    And the customer fields should retain "<first name>", "<last name>", and "<postal code>"

    Examples:
      | first name | last name | postal code | error                        |
      |            | Tester    | 12345       | Error: First Name is required |
      | Alex       |           | 12345       | Error: Last Name is required  |
      | Alex       | Tester    |             | Error: Postal Code is required |

  @checkout-overview
  Scenario: Validate checkout overview contents
    When I add "Sauce Labs Backpack" and "Sauce Labs Bike Light" to the cart
    And I open the shopping cart
    And I proceed to checkout
    And I enter valid customer information
    And I continue to the checkout overview
    Then the checkout overview should be displayed
    And the cart badge should show "2"
    And "Sauce Labs Backpack" should have quantity "1" and price "$29.99"
    And "Sauce Labs Bike Light" should have quantity "1" and price "$9.99"
    And the checkout payment should be "SauceCard #31337"
    And the checkout shipping should be "Free Pony Express Delivery!"
    And the checkout totals should be item "$39.98", tax "$3.20", and total "$43.18"
    And the checkout actions should include Cancel and Finish

  @price-validation
  Scenario: Validate product prices through checkout overview
    Given I record the price of "Sauce Labs Backpack"
    And I record the price of "Sauce Labs Bike Light"
    When I add "Sauce Labs Backpack" and "Sauce Labs Bike Light" to the cart
    And I open the shopping cart
    Then the recorded prices should match the cart prices
    When I proceed to checkout
    And I enter valid customer information
    And I continue to the checkout overview
    Then the recorded prices should match the overview prices
    And the checkout totals should be item "$39.98", tax "$3.20", and total "$43.18"

  @order-completion @smoke
  Scenario: Validate order completion
    When I add "Sauce Labs Backpack" to the cart
    And I open the shopping cart
    And I proceed to checkout
    And I enter valid customer information
    And I continue to the checkout overview
    And I complete the order
    Then the order confirmation should be displayed
    And the cart should be empty
    And the Back Home action should be available
    And the checkout controls should no longer be displayed
