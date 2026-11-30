@saucedemo @inventory
Feature: SauceDemo product inventory

  Background:
    Given I open the SauceDemo application
    And I login with username "standard_user" and password "secret_sauce"

  @sorting @ascending @smoke
  Scenario: Products can be sorted by ascending price
    When I sort products by "Price (low to high)"
    Then the products should be sorted by ascending price

  @sorting @descending
  Scenario: Products can be sorted by descending price
    When I sort products by "Price (high to low)"
    Then the products should be sorted by descending price
