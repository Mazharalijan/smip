/**
 * @file
 * JS for Projects listing.
 */
 (function (Drupal) {
  Drupal.behaviors.projectFilter = {
    attach: function (context)  {
      // Hide filter lists based on screen width.
      const w = document.documentElement.clientWidth || window.innerWidth;
      const group_filter = document.getElementById('edit-group-id--2--wrapper');
      const category_filter = document.getElementById('edit-category-id--2--wrapper');

      if (w < 768) {
        if (group_filter && category_filter) {
          // Create the visual indicator that this can be expanded.
          let svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
          svg.classList.add('ecl-icon', 'ecl-icon--xs', 'ecl-icon--rotate-180', 'ecl-icon--none');
          svg.setAttribute('focusable', 'false');
          svg.setAttribute('aria-hidden', 'true');

          let svg_use = document.createElementNS('http://www.w3.org/2000/svg', 'use');
          svg_use.setAttributeNS('http://www.w3.org/1999/xlink', 'xlink:href', '/themes/custom/ec_harmonised/assets/icons.148a2e16.svg#corner-arrow');

          svg.appendChild(svg_use);

          let chevron = document.createElement('span');
          chevron.classList.add('project-filter');
          chevron.appendChild(svg);

          // Add visual indicator to labels of collapsed items.
          if (!group_filter.classList.contains('js-run-once')) {
            group_filter.querySelector('legend').appendChild(chevron.cloneNode(true));
            group_filter.setAttribute('tabindex', 0);
            group_filter.setAttribute('role', 'button');
            group_filter.querySelector('.fieldset-wrapper').style.display = 'none';

            group_filter.classList.add('js-run-once');
          }

          if (!category_filter.classList.contains('js-run-once')) {
            category_filter.querySelector('legend').appendChild(chevron.cloneNode(true));
            category_filter.setAttribute('tabindex', 0);
            category_filter.setAttribute('role', 'button');
            category_filter.querySelector('.fieldset-wrapper').style.display = 'none';

            category_filter.classList.add('js-run-once');
          }

          // Add event listener to toggle visibility state of filters.
          ['click', 'keyup'].forEach(event => {
            group_filter.addEventListener(event, function (e) {
              if (event == 'click' || (event == 'keyup' && e.key == 'Enter')) {
                this.querySelector('.fieldset-wrapper').style.display = this.querySelector('.fieldset-wrapper').style.display == 'none' ? '' : 'none';
                this.querySelector('.ecl-icon').classList.toggle('ecl-icon--rotate-180');
              }
            });
            category_filter.addEventListener(event, function (e) {
              if (event == 'click' || (event == 'keyup' && e.key == 'Enter')) {
                this.querySelector('.fieldset-wrapper').style.display = this.querySelector('.fieldset-wrapper').style.display == 'none' ? '' : 'none';
                this.querySelector('.ecl-icon').classList.toggle('ecl-icon--rotate-180');
              }
            });
          });
        }
      }
    }
  }
})(Drupal);