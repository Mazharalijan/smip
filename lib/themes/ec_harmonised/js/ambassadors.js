/**
 * @file
 * Ambassadors improvements.
 */

(function ($, Drupal) {
  'use strict';

  // Utility function to remove a range of countries
  function removeCountriesInRange(selectElement, startCountry, endCountry) {
 
    if (!selectElement) return;

    let inRange = false;

    // Convert options to array to avoid live DOM mutation issues
    const options = Array.from(selectElement.options);

    options.forEach(option => {
      const countryName = option.text.trim();

      if (countryName === startCountry) {
        inRange = true;
      }

      if (inRange) {
        option.remove();
      }

      if (countryName === endCountry) {
        inRange = false;
      }
    });
  }

  Drupal.behaviors.ecAmbassador = {
    attach: function (context) {
      // Use once() to ensure code only runs once per element
      $(once('ec-ambassador-filter', '[data-drupal-selector="edit-country-value"]', context)).each(function () {
        removeCountriesInRange(this, "Albania", "United Kingdom");
      });

      $(once('ec-ambassador-horizon', '[data-drupal-selector="edit-country-horizon-europe"]', context)).each(function () {
        removeCountriesInRange(this, "Austria", "Sweden");
      });
    }
  };

})(jQuery, Drupal);
