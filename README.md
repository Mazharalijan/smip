# Soil Mission Implementation Platform (SMIP)

The Soil Mission's Drupal website, hosted on Open Europa, utilising an iteration of our ec_harmonised base theme.

Project confluence page: https://tools.ricardo-aea.com/confluence/pages/viewpage.action?pageId=54264080.

## Environments

| Environment | Link                                          |
|-------------|-----------------------------------------------|
| Dev         | https://soil-mip.dev.rcdo.co.uk               |
| Acceptance  | https://agri-smp.acc.fpfis.tech.ec.europa.eu  |
| Pre-prod    | https://agri-smp.prd.fpfis.tech.ec.europa.eu  |
| Prod        | TBC                                           |

## Local set up

- What actually happens, especially with regards files that are copied / moved / deleted?
- Instructions on setting up local settings file, local services file, etc.

### Composer

`composer install` (or `ddev composer install` if you don't have composer v2 running locally) should grab all the files that you need, including core and contributed modules.

### DDEV

`ddev start` should get your build up and running, allowing for the DB to be imported.

> See https://tools.ricardo-aea.com/confluence/pages/viewpage.action?pageId=54264080 for some useful commands and more information on ddev.

### Database

Information on where to grab a DB dump from is on the Confluence page linked above.

### Local settings stuff

This site uses `settings.override.php` for any local settings.

Seeing as this is hosted on OpenEuropa, we only need to be concerned with local and Harwell Dev environments.

## Development

### Composer

Please use composer for all package management.

> **Please note:** all contributed modules need to be on the approved list provided by the EC: https://webgate.ec.europa.eu/fpfis/qa/package-reviews. You will need an EU Login account to view this page.

It is possible to have modules added to this list by request.

`composer test` will allow you to check the codebase for discrepancies before pushing your branch to assist with it passing CI.

### Git

Branch from and create MRs back to the `develop` branch. Once your feature branch is merged, the CI tools will deploy to the dev site.

> ~~**Please note:** the final development build step will fail unless the version is incremented in `.ricardo/chart/soil-mip/Chart.yaml`.~~
>
> It is no longer necessary to increment the Chart file for develop builds to succeed.

### Front end

No front end build tools are being used, it's just plain ol' CSS, JS and Twig with some preprocess thrown in for good measure.

We are implementing the EC's styleguide, which can be found here: https://ec.europa.eu/component-library/ec/.

This consists of a combination of templates and preprocess functions.

Seeing as we're importing provided CSS and JS, all that needs to happen in most cases is to structure the HTML in such a way that it follows their guidelines, including classes applied.

Please adhere to the above styleguide in most circumstances.

## Deployment to UAT and Production

Please see https://tools.ricardo-aea.com/confluence/pages/viewpage.action?pageId=35061854 for information.
