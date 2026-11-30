@saucedemo @login
Feature: SauceDemo login

  Background:
    Given I open the SauceDemo application

  @positive @authentication @smoke
  Scenario: Standard user can login
    When I login with username "standard_user" and password "secret_sauce"
    Then I should be on the inventory page
    And the Products page should be displayed

  @negative @locked-user @authentication
  Scenario: Locked user cannot login
    When I login with username "locked_out_user" and password "secret_sauce"
    Then an appropriate login error should be displayed
    And I should remain on the login page

  @negative @invalid-credentials @authentication
  Scenario Outline: Invalid credentials are rejected
    When I login with username "<username>" and password "<password>"
    Then an appropriate login error should be displayed
    And I should remain on the login page

    Examples:
      | username      | password     |
      | standard_user | wrong_secret |
      | unknown_user  | secret_sauce |
