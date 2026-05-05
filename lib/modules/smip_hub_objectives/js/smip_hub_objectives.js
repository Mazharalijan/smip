(function ($, Drupal, drupalSettings) {
  Drupal.behaviors.smiObjectivesCustomization = {
    attach: function (context, settings) {

      // Wait for the map to be ready and then call the update function
      $(document).ready(function () {
        
        setTimeout(function () {

          $('.form-item-funding-programme-target-id input[type="checkbox"]:not([id*="select-multiple-all"]):not([id*="select-all"])').each(function () {
            // Extract the ID of the checkbox input.
            var checkboxId = $(this).attr('id');
            // Check for specific field identifiers in the checkbox ID.
            var fieldName;
            var fieldSelector;
           
            fieldName = 'funding_programme';
            fieldSelector = 'edit-funding-programme';
            

              // Access the attributes for the specific field name.
              var attributes = settings.smip_hub_objectives.optionsAttributes[fieldName];
              
              // Extract the term ID from the checkbox ID.
              var termId = checkboxId.replace(`${fieldSelector}-`, '');  // Using backticks here for template literals

              
            if (termId.startsWith('select-multiple-')) {
                termId = termId.replace('select-multiple-', '');
            }
              
              // Check if this term ID has a class in the attributes.
            if (termId && attributes && attributes[termId] && attributes[termId]['data-term-class']) {
                // Add the term class to the corresponding checkbox label text.
              $(this).next('label').addClass(attributes[termId]['data-term-class']);
              $(this).siblings().find('.ecl-checkbox__box').addClass(attributes[termId]['data-term-class']);
              $(this).siblings().find('.ecl-checkbox__label').attr('parent-id', attributes[termId]['data-parent-id']);
              $(this).siblings('label').contents().filter(function () {
                return this.nodeType === 3;
              }).each(function () {
                this.nodeValue = this.nodeValue.replace(/^-+/, '');
              });

              } 
            
          });

        }, 1000);
      });
    }
  };
})(jQuery, Drupal, drupalSettings);
