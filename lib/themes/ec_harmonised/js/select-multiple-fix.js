(function ($, Drupal) {
  'use strict';

  /**
   * Fix for duplicate select-multiple-all IDs in ECL multi-select components.
   * This script uses multiple strategies to ensure it runs at the right time.
   */
  Drupal.behaviors.eclSelectMultipleFix = {
    attach: function (context, settings) {
      
      // Function to fix duplicate IDs
      function fixDuplicateIds() {
        var selectCounter = 0;
        var processedElements = [];
        
        // Find all elements with duplicate IDs - use a more global approach
        $('input[id="select-multiple-all"]', context).each(function (index) {
          var $checkbox = $(this);
          var $container = $checkbox.closest('.ecl-select__container, .ecl-form-group, .form-item, .js-form-item');
          
          // Skip if already processed
          if ($.inArray(this, processedElements) !== -1) {
            return;
          }
          processedElements.push(this);
          
          // Generate unique ID based on the container or select element
          var uniqueId = 'ecl-select-' + selectCounter++;
          var $selectElement = $container.find('select[data-ecl-select-multiple], select[multiple]');
          
          if ($selectElement.length > 0) {
            var selectId = $selectElement.attr('id') || $selectElement.attr('name') || uniqueId;
            uniqueId = selectId.replace(/[^a-zA-Z0-9-_]/g, '-');
          }
          
          var newSelectAllId = uniqueId + '-select-all';
          
          // Update the checkbox ID
          $checkbox.attr('id', newSelectAllId);
          
          // Update any labels that reference this checkbox
          $container.find('label[for="select-multiple-all"]').each(function() {
            $(this).attr('for', newSelectAllId);
          });
          
          // Update any ARIA references globally
          $('*[aria-describedby*="select-multiple-all"]').each(function () {
            var ariaDescribedBy = $(this).attr('aria-describedby');
            if (ariaDescribedBy) {
              var newAriaDescribedBy = ariaDescribedBy.replace(/select-multiple-all/g, newSelectAllId);
              $(this).attr('aria-describedby', newAriaDescribedBy);
            }
          });
          
          $('*[aria-labelledby*="select-multiple-all"]').each(function () {
            var ariaLabelledBy = $(this).attr('aria-labelledby');
            if (ariaLabelledBy) {
              var newAriaLabelledBy = ariaLabelledBy.replace(/select-multiple-all/g, newSelectAllId);
              $(this).attr('aria-labelledby', newAriaLabelledBy);
            }
          });
          
          $('*[aria-controls*="select-multiple-all"]').each(function () {
            var ariaControls = $(this).attr('aria-controls');
            if (ariaControls) {
              var newAriaControls = ariaControls.replace(/select-multiple-all/g, newSelectAllId);
              $(this).attr('aria-controls', newAriaControls);
            }
          });
        });
        
        // Also fix "Clear all" checkboxes
        $('input[id="select-multiple-clear-all"]', context).each(function (index) {
          var $checkbox = $(this);
          var $container = $checkbox.closest('.ecl-select__container, .ecl-form-group, .form-item, .js-form-item');
          
          var uniqueId = 'ecl-select-clear-' + index;
          var $selectElement = $container.find('select[data-ecl-select-multiple], select[multiple]');
          
          if ($selectElement.length > 0) {
            var selectId = $selectElement.attr('id') || $selectElement.attr('name') || uniqueId;
            uniqueId = selectId.replace(/[^a-zA-Z0-9-_]/g, '-') + '-clear-all';
          }
          
          $checkbox.attr('id', uniqueId);
          
          $container.find('label[for="select-multiple-clear-all"]').each(function() {
            $(this).attr('for', uniqueId);
          });
        });
      }
      
      // Run immediately
      fixDuplicateIds();
      
      // Run after short delays to catch ECL initialization
      setTimeout(fixDuplicateIds, 50);
      setTimeout(fixDuplicateIds, 200);
      setTimeout(fixDuplicateIds, 500);
      setTimeout(fixDuplicateIds, 1000);
      setTimeout(fixDuplicateIds, 2000);
      
      // Also run on window load
      $(window).on('load', function() {
        setTimeout(fixDuplicateIds, 100);
      });
      
      // Monitor for dynamically added content
      if (window.MutationObserver) {
        var observer = new MutationObserver(function(mutations) {
          var shouldFix = false;
          mutations.forEach(function(mutation) {
            if (mutation.type === 'childList') {
              $(mutation.addedNodes).each(function() {
                if ($(this).find && $(this).find('input[id="select-multiple-all"]').length > 0) {
                  shouldFix = true;
                }
              });
            }
          });
          if (shouldFix) {
            setTimeout(fixDuplicateIds, 100);
          }
        });
        
        observer.observe(document.body, {
          childList: true,
          subtree: true
        });
      }
    }
  };

})(jQuery, Drupal);