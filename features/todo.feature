@todomvc @todo
Feature: Complete a TodoMVC item

  @add-todo @complete-todo @smoke
  Scenario: Add and complete a todo item
    Given I open the TodoMVC application
    When I add the todo "test"
    And I select the todo "test"
    Then the todo "test" should be struck out
    And the remaining item count should be "0 items left"
