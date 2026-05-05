/**
 * @file
 * Cluster tabs behavior.
 */

(function (Drupal) {
  'use strict';

  /**
   * Initialize cluster tabs functionality.
   */
  Drupal.behaviors.clusterTabs = {
    attach: function (context) {
      const tabs = context.querySelectorAll('.cluster-tabs__tab');
      const contents = context.querySelectorAll('.cluster-tabs__content');

      // Only proceed if tabs exist on this page.
      if (tabs.length === 0) {
        return;
      }

      tabs.forEach(function (tab) {
        // Use once() to prevent duplicate event listeners.
        if (tab.classList.contains('cluster-tabs-processed')) {
          return;
        }
        tab.classList.add('cluster-tabs-processed');

        tab.addEventListener('click', function () {
          const targetId = this.getAttribute('data-tab');

          // Remove active class from all tabs and contents.
          tabs.forEach(function (t) {
            t.classList.remove('cluster-tabs__tab--active');
          });
          contents.forEach(function (c) {
            c.classList.remove('cluster-tabs__content--active');
          });

          // Add active class to clicked tab and corresponding content.
          this.classList.add('cluster-tabs__tab--active');
          const targetContent = document.getElementById(targetId);
          if (targetContent) {
            targetContent.classList.add('cluster-tabs__content--active');
          }
        });
      });
    }
  };

})(Drupal);
