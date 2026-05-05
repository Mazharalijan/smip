<?php

namespace Drupal\smip_hub_objectives\Plugin\views\filter;

use Drupal\views\Attribute\ViewsFilter;
use Drupal\views\Plugin\views\filter\StringFilter;
use Drupal\views\Views;

/**
 * Filter handler which allows searching by mission specific objectives.
 *
 * @ingroup views_filter_handlers
 */
#[ViewsFilter("mission_specific_objectives")]
class MissionSpecificObjectivesFilter extends StringFilter {

  /**
   * {@inheritdoc}
   */
  public function query() {
    if ($this->view->id() === 'mission_hub') {
      $expression = '';

      if (is_array($this->value)) {
        $this->value = reset($this->value);
      }

      $mso_tid = (int) $this->value;

      if (!empty($mso_tid)) {
        $configuration = [
          'type' => 'INNER',
          'table' => 'node__field_hub_main_objectives',
          'field' => 'entity_id',
          'left_table' => 'node_field_data',
          'left_field' => 'nid',
          'operator' => '=',
        ];
        $join = Views::pluginManager('join')->createInstance('standard', $configuration);
        $this->query->addRelationship('node__field_hub_main_objectives', $join, 'node_field_data');

        $partially_targeted = '%"field_hub_main_objectives_state_' . $mso_tid . '":"1%';
        $fully_targeted = '%"field_hub_main_objectives_state_' . $mso_tid . '":"2%';

        $expression = "node__field_hub_main_objectives.field_hub_main_objectives_value LIKE '{$partially_targeted}'";
        $expression .= " OR node__field_hub_main_objectives.field_hub_main_objectives_value LIKE '{$fully_targeted}'";
      }

      $info = $this->operators();
      if (!empty($info[$this->operator]['method'])) {
        $this->{$info[$this->operator]['method']}($expression);
      }
    }
  }

  /**
   * {@inheritdoc}
   */
  public function opEqual($expression) {
    $this->query->addWhereExpression($this->options['group'], "$expression");
  }

}
