(function (Drupal, $) {
  Drupal.behaviors.externalLinksNewTab = {
    attach: function (context, settings) {
      // Get the current host
      const currentHost = window.location.host;
      // Find all <a> tags in the context (excluding already processed ones)
      $('a[href]:not(.external-link-processed)', context).each(function () {
        const linkHost = this.host;

        // If link is external
        if (linkHost && linkHost !== currentHost) {
          $(this)
            .attr('target', '_blank')     // Open in new tab
            .attr('rel', 'noopener noreferrer') // Security best practice
            .addClass('external-link-processed'); // Mark as processed
        }
      });
    }
  };
})(Drupal, jQuery);

(function (Drupal) {
  Drupal.behaviors.eventsFilterReset = {
    attach: function (context, settings) {
      // Wait for the Webtool ms-events filter to load
      const checkFilter = setInterval(function () {
        const filterActions = document.querySelector('.ms-filter-actions');
        const applyBtn = document.getElementById('ms-applyFilters');

        if (filterActions && applyBtn && !document.getElementById('ms-resetFilters')) {
          // Create Reset button
          const resetBtn = document.createElement('button');
          resetBtn.type = 'button';
          resetBtn.id = 'ms-resetFilters';
          resetBtn.className = 'ecl-button ecl-button--secondary';
          resetBtn.textContent = 'Reset';
          resetBtn.style.marginLeft = '16px';

          // Add click handler - clear all filter inputs
          resetBtn.addEventListener('click', function () {
            // Reset search input
            const searchInput = document.getElementById('ms-search');
            if (searchInput) searchInput.value = '';

            // Reset type select
            const typeSelect = document.getElementById('ms-type');
            if (typeSelect) typeSelect.selectedIndex = 0;

            // Reset from date
            const fromDate = document.getElementById('ms-fromDate');
            if (fromDate) fromDate.value = '';

            // Reset country select
            const countrySelect = document.getElementById('ms-country');
            if (countrySelect) countrySelect.selectedIndex = 0;

            // Trigger apply to refresh results
            if (applyBtn) applyBtn.click();
          });

          // Insert Reset button after Apply button
          filterActions.appendChild(resetBtn);

          // Stop checking once button is added
          clearInterval(checkFilter);
        }
      }, 500); // Check every 500ms until filter loads

      // Stop after 10 seconds to avoid infinite loop
      setTimeout(function () {
        clearInterval(checkFilter);
      }, 10000);
    }
  };
})(Drupal);

(function (Drupal) {
  Drupal.behaviors.eventsFilterReset = {
    attach: function (context, settings) {
      const checkFilter = setInterval(function () {
        const filterActions = document.querySelector('.ms-filter-actions');
        const applyBtn = document.getElementById('ms-applyFilters');

        if (filterActions && applyBtn && !document.getElementById('ms-resetFilters')) {

          // Create Reset button
          const resetBtn = document.createElement('button');
          resetBtn.type = 'button';
          resetBtn.id = 'ms-resetFilters';
          resetBtn.className = 'ecl-button ecl-button--secondary';
          resetBtn.textContent = 'Reset';
          resetBtn.style.marginLeft = '16px';

          resetBtn.addEventListener('click', function () {
            // Reset all text inputs
            document.querySelectorAll('.ms-filter input[type="text"]').forEach(function(input) {
              input.value = '';
            });

            // Reset all date inputs
            document.querySelectorAll('.ms-filter input[type="date"]').forEach(function(input) {
              input.value = '';
            });

            // Reset all select dropdowns
            document.querySelectorAll('.ms-filter select').forEach(function(select) {
              select.selectedIndex = 0;
              // Trigger change event so map/components update
              select.dispatchEvent(new Event('change', { bubbles: true }));
            });

            // Reset search specifically
            const searchInput = document.getElementById('ms-search');
            if (searchInput) {
              searchInput.value = '';
              searchInput.dispatchEvent(new Event('input', { bubbles: true }));
              searchInput.dispatchEvent(new Event('change', { bubbles: true }));
            }

            // Reset from date specifically
            const fromDate = document.getElementById('ms-fromDate');
            if (fromDate) {
              fromDate.value = '';
              fromDate.dispatchEvent(new Event('change', { bubbles: true }));
            }

            // Reset type select
            const typeSelect = document.getElementById('ms-type');
            if (typeSelect) {
              typeSelect.selectedIndex = 0;
              typeSelect.dispatchEvent(new Event('change', { bubbles: true }));
            }

            // Reset country select
            const countrySelect = document.getElementById('ms-country');
            if (countrySelect) {
              countrySelect.selectedIndex = 0;
              countrySelect.dispatchEvent(new Event('change', { bubbles: true }));
            }

            // Trigger all possible events that webtools might listen to
            document.querySelectorAll('.ms-filter input, .ms-filter select').forEach(function(el) {
              ['change', 'input', 'keyup'].forEach(function(eventType) {
                el.dispatchEvent(new Event(eventType, { bubbles: true }));
              });
            });

            // Finally click Apply to refresh everything including map
            setTimeout(function() {
              if (applyBtn) {
                applyBtn.click();
              }
            }, 100);
          });

          // Insert after Apply button
          filterActions.appendChild(resetBtn);
          clearInterval(checkFilter);
        }
      }, 500);

      // Stop after 10 seconds
      setTimeout(function () {
        clearInterval(checkFilter);
      }, 10000);
    }
  };
})(Drupal);

(function (Drupal) {
  Drupal.behaviors.eventsMapFix = {
    attach: function (context, settings) {
      const checkFilter = setInterval(function () {
        const applyBtn = document.getElementById('ms-applyFilters');
        const mapContainer = document.querySelector('.wt-map.leaflet-container');

        if (applyBtn && mapContainer && !applyBtn.classList.contains('map-fix-attached')) {
          applyBtn.classList.add('map-fix-attached');

          applyBtn.addEventListener('click', function () {
            setTimeout(function () {
              // Click the built-in Webtools map reset button
              // to re-center and reinitialize the map
              const wtResetBtn = document.getElementById('wt-button-home');
              if (wtResetBtn) {
                wtResetBtn.click();
              }

              // Also trigger Leaflet resize
              window.dispatchEvent(new Event('resize'));

              // Find Leaflet map instance and invalidate size
              if (window.L) {
                const mapEl = document.querySelector('.wt-map.leaflet-container');
                if (mapEl && mapEl._leaflet_id) {
                  const leafletMap = window.L.maps && window.L.maps[mapEl._leaflet_id];
                  if (leafletMap) {
                    leafletMap.invalidateSize();
                  }
                }
              }
            }, 500);
          });

          clearInterval(checkFilter);
        }
      }, 500);

      // Also fix Reset button to reset map too
      const checkReset = setInterval(function () {
        const resetBtn = document.getElementById('ms-resetFilters');
        const applyBtn = document.getElementById('ms-applyFilters');

        if (resetBtn && !resetBtn.classList.contains('reset-fix-attached')) {
          resetBtn.classList.add('reset-fix-attached');

          resetBtn.addEventListener('click', function () {
            // Reset all filter inputs
            document.querySelectorAll('.ms-filter input[type="text"]').forEach(function(input) {
              input.value = '';
              input.dispatchEvent(new Event('input', { bubbles: true }));
            });

            document.querySelectorAll('.ms-filter input[type="date"]').forEach(function(input) {
              input.value = '';
              input.dispatchEvent(new Event('change', { bubbles: true }));
            });

            document.querySelectorAll('.ms-filter select').forEach(function(select) {
              select.selectedIndex = 0;
              select.dispatchEvent(new Event('change', { bubbles: true }));
            });

            // Click Apply to refresh list
            setTimeout(function () {
              if (applyBtn) applyBtn.click();

              // Reset map to home position
              setTimeout(function () {
                const wtResetBtn = document.getElementById('wt-button-home');
                if (wtResetBtn) wtResetBtn.click();
              }, 300);
            }, 100);
          });

          clearInterval(checkReset);
        }
      }, 500);

      setTimeout(function () {
        clearInterval(checkFilter);
        clearInterval(checkReset);
      }, 10000);
    }
  };
})(Drupal);
