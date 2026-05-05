/**
 * @file
 * ECL Auto Init behavior.
 */
 (function (ECL, Drupal) {

  Drupal.behaviors.eventsSlider = {
    attach: function () {
        // Initialize Tiny Slider.
      var eventsslider = tns({
        container: '.tns-slider--events',
        items: 1,
        controlsPosition: 'bottom',
        navPosition: 'bottom',
        controls: true,
        autoplay: true,
        autoplayButton: false,
        responsive: {
          768: {
            edgePadding: 20,
            gutter: 20,
            items: 2
          }
        }
      });
    }
  };

  Drupal.behaviors.resourcesSlider = {
    attach: function () {
      // Initialize Tiny Slider.
      var resourceslider = tns({
        container: '.tns-slider--resources .view-resources',
        items: 1,
        controlsPosition: 'bottom',
        navPosition: 'bottom',
        controls: true,
        autoplay: true,
        autoplayButton: false,
        responsive: {
          768: {
            edgePadding: 20,
            gutter: 20,
            items: 2
          },
          900: {
            items: 3 }
        }
      });
    }
  };



  Drupal.behaviors.eclAutoInit = {
    attach: function () {
      setTimeout(() => {
        ECL.autoInit();
      }, 100);
    }
  };

  Drupal.behaviors.erscButtons = {
    attach: function (context) {
      const weight_buttons = context.querySelectorAll('.tabledrag-toggle-weight');
      weight_buttons.forEach((e) => {
        e.classList.add('ecl-button');
        e.classList.add('ecl-button--secondary');
      });
    }
  }

  Drupal.behaviors.erscSocialMedia = {
    attach: function (context) {
      const social_media_block = context.querySelector('.ecl-social-media-follow');
      const other_block = context.querySelector('#block-joinandmakeadifference');
      const paragraph_selector = '.paragraph--type--_-column-layout';
      const css_padding = '4rem';
      let parent_paragraph;
      let social_media_block_height = 0;
      if (social_media_block) {
        social_media_block_height = social_media_block.offsetHeight;
      }
      let other_block_height;

      let resize_block = Drupal.debounce(function() {
        if (social_media_block) {
          parent_paragraph = social_media_block.closest(paragraph_selector);
        }
        // Check if they're both in the same 2 col layout.
        if (parent_paragraph && other_block && parent_paragraph.contains(other_block)) {
          let other_block_child = other_block.querySelector('.how-to-join__content');
          other_block_height = other_block_child.offsetHeight;
          // Only resize social media block if it's smaller.
          if (other_block_height >= social_media_block_height) {
            // Height of other block minus this block's 2px border, minus padding.
            social_media_block.style.height = 'calc(' + other_block_height + 'px - 2px - ' + css_padding + ')';
          }
        }
      }, 250);

      resize_block();
      window.addEventListener('resize', resize_block);
    }
  }
})(ECL, Drupal);
