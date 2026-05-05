@api
Feature: User authentication
  In order to protect the integrity of the website
  As a product owner
  I want to make sure users with various roles can only access pages they are authorized to

  Scenario Outline: Anonymous user can access public pages
    Given I am not logged in
    # By visiting the path an access check is done automatically.
    Then I visit "<path>"

    Examples:
      | path          |
      | user/login    |
      | user/password |
      | user/register |

  Scenario Outline: Anonymous user cannot access restricted pages
    Given I am not logged in
    When I go to "<path>"
    Then I should get an access denied error

    Examples:
      | path                |
      | admin               |
      | admin/appearance    |
      | admin/config        |
      | admin/content       |
      | admin/people        |
      | admin/structure     |
      # To do: the 'node/' path should be disabled on most Drupal sites.
      # | node              |
      # This test covered below, as this site allows anonymous users to create
      # content. Test against a couple of content types that they shouldn't
      # have access to instead.
      | node/add/basic_page |
      | node/add/news       |
      | user/1              |

  Scenario Outline: Anonymous users are able to create events
    Given I am not logged in
    When I visit "<path>"
    Then I should get a 200 HTTP response
    And I should see the text "Create Event"

    Examples:
      | path           |
      | node/add       |
      | node/add/event |
