<?php

namespace Drupal\smip_taxonomy_table_widget\Plugin\Field\FieldFormatter;

use Drupal\Core\Entity\EntityStorageInterface;
use Drupal\Core\Field\FieldDefinitionInterface;
use Drupal\Core\Field\FieldItemListInterface;
use Drupal\Core\Field\Plugin\Field\FieldFormatter\EntityReferenceFormatterBase;
use Symfony\Component\DependencyInjection\ContainerInterface;

/**
 * Plugin implementation of the 'Taxonomy Term' formatter.
 *
 * @FieldFormatter(
 *  id = "taxonomy_table_widget",
 *  label = @Translation("Taxonomy Table Widget"),
 *  field_types = {
 *   "entity_reference"
 *  }
 * )
 */
class TaxonomyTableWidget extends EntityReferenceFormatterBase {

  /**
   * The image style entity storage.
   *
   * @var \Drupal\taxonomy\TermStorage
   */
  protected $taxonomyTermStorage;

  /**
   * The vocabulary name.
   *
   * @var string
   */
  protected $vocabularyName;

  /**
   * Constructs a TaxonomyTableWidget object.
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
    $handler_settings = $field_definition->getSetting('handler_settings');
    $this->vocabularyName = reset($handler_settings['target_bundles']);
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
    $elements = [];
    $all_terms = $this->taxonomyTermStorage->loadTree($this->vocabularyName, $parent = 0, $max_depth = NULL, $load_entities = FALSE);
    $active_terms = [];
    foreach ($items as $item) {
      $active_terms[] = $item->getValue()['target_id'];
    }
    foreach ($all_terms as $item) {
      $term = $this->taxonomyTermStorage->load($item->tid);
      $icon_item = [];

      // Add term icon if available.
      if (isset($term->field_objective_icon) && $term->field_objective_icon[0]) {
        $icon_item_attributes = $term->field_objective_icon[0]->getValue();
        $icon_item_attributes['class'][] = 'taxonomy-table__icon';
        $icon_item = [
          '#theme' => 'image_formatter',
          '#item' => $term->field_objective_icon,
          '#item_attributes' => $icon_item_attributes,
          '#image_style' => 'objective_icon',
        ];
      }
      $elements[] = [
        'active' => in_array($item->tid, $active_terms),
        'title' => $item->name,
        'icon' => $icon_item,
      ];
    }

    return [
      '#theme' => 'taxonomy_table_widget',
      '#vocabulary' => $this->vocabularyName,
      '#items' => $elements,
      '#label' => $items->getFieldDefinition()->getLabel(),
      '#active_count' => count($active_terms),
    ];
  }

}
