<?php

namespace Drupal\smip_hub_objectives\Plugin\Field\FieldFormatter;

use Drupal\Core\Entity\EntityStorageInterface;
use Drupal\Core\Field\FieldDefinitionInterface;
use Drupal\Core\Field\FieldItemListInterface;
use Drupal\Core\Field\FormatterBase;
use Symfony\Component\DependencyInjection\ContainerInterface;

/**
 * Plugin implementation of the 'Hub Objectives' formatter.
 *
 * @FieldFormatter(
 *  id = "smip_hub_objectives_formatter",
 *  label = @Translation("Objectives"),
 *  field_types = {
 *   "string_long"
 *  }
 * )
 */
class ObjectivesFieldFormatter extends FormatterBase {

  /**
   * Taxonomy term storage.
   *
   * @var \Drupal\taxonomy\TermStorage
   */
  protected $taxonomyTermStorage;

  /**
   * Constructs a HubObjectives formatter.
   *
   * @param string $plugin_id
   *   The plugin_id for the formatter.
   * @param mixed $plugin_definition
   *   The plugin implementation definition.
   * @param \Drupal\Core\Field\FieldDefinitionInterface $field_definition
   *   The definition of the field to which the formatter is associated.
   * @param array $settings
   *   The formatter settings.
   * @param string $label
   *   The formatter label display setting.
   * @param string $view_mode
   *   The view mode.
   * @param array $third_party_settings
   *   Any third party settings.
   * @param \Drupal\Core\Entity\EntityStorageInterface $term_storage
   *   The Taxonomy Term storage.
   */
  public function __construct(
    $plugin_id,
    $plugin_definition,
    FieldDefinitionInterface $field_definition,
    array $settings,
    $label,
    $view_mode,
    array $third_party_settings,
    EntityStorageInterface $term_storage,
  ) {
    parent::__construct($plugin_id, $plugin_definition, $field_definition, $settings, $label, $view_mode, $third_party_settings);
    $this->taxonomyTermStorage = $term_storage;
  }

  /**
   * {@inheritdoc}
   */
  public static function create(ContainerInterface $container, array $configuration, $plugin_id, $plugin_definition) {
    return new static(
      $plugin_id,
      $plugin_definition,
      $configuration['field_definition'],
      $configuration['settings'],
      $configuration['label'],
      $configuration['view_mode'],
      $configuration['third_party_settings'],
      $container->get('entity_type.manager')->getStorage('taxonomy_term')
    );
  }

  /**
   * {@inheritdoc}
   */
  public function viewElements(FieldItemListInterface $items, $langcode) {
    // Load the data from the text field and extract array from JSON.
    $json_field_data = $items->getValue();
    $field_data = !empty($json_field_data) ? json_decode($json_field_data[0]['value'], TRUE) : [];

    // Set up the relationship between field names and their taxonomy vocabs.
    $field_to_vid_mapping = [
      'field_hub_main_objectives' => 'hub_objective',
      'field_hub_operational_objectives' => 'hub_objective_operational',
      'field_hub_mission_hotspots' => 'hub_objective_hotspot',
      'field_hub_dimensions' => 'hub_objective_dimensions',
    ];

    $vid = $field_to_vid_mapping[$items->getName()];
    $all_terms = $this->taxonomyTermStorage->loadTree($vid, $parent = 0, $max_depth = NULL, $load_entities = FALSE);
    $elements = [];
    foreach ($all_terms as $item) {
      $term = $this->taxonomyTermStorage->load($item->tid);
      $icon_item = [];

      // Add term icon if available.
      if (isset($term->field_objective_icon) && $term->field_objective_icon[0]) {
        $icon_item_attributes = $term->field_objective_icon[0]->getValue();
        $icon_item_attributes['class'][] = 'hub-objectives__icon';
        $icon_item = [
          '#theme' => 'image_formatter',
          '#item' => $term->field_objective_icon,
          '#item_attributes' => $icon_item_attributes,
          '#image_style' => 'objective_icon',
        ];
      }
      $elements[] = [
        'status' => !empty($field_data) ? $field_data[$items->getName() . '_state_' . $item->tid] : 0,
        'title' => $item->name,
        'icon' => $icon_item,
      ];
    }

    return [
      '#theme' => 'smip_hub_objectives',
      '#vocabulary' => $vid,
      '#items' => $elements,
      '#label' => $items->getFieldDefinition()->getLabel(),
    ];
  }

}
