<?php

namespace Drupal\smip_core\Plugin\Block;

use Drupal\Component\Serialization\Json;
use Drupal\Core\Block\BlockBase;
use Drupal\Core\Plugin\ContainerFactoryPluginInterface;
use Drupal\Core\Routing\RouteMatchInterface;
use Drupal\node\NodeInterface;
use Symfony\Component\DependencyInjection\ContainerInterface;

/**
 * Provides the user menu.
 *
 * @Block(
 *   id = "smip_etranslation",
 *   admin_label = @Translation("eTranslation block")
 * )
 *
 * Parameters are available here: https://webgate.ec.europa.eu/fpfis/wikis/pages/viewpage.action?spaceKey=webtools&title=eTranslation+component
 */
class SmipETranslation extends BlockBase implements ContainerFactoryPluginInterface {

  /**
   * The current route match.
   *
   * @var \Drupal\Core\Routing\RouteMatchInterface
   */
  protected $routeMatch;

  /**
   * {@inheritdoc}
   */
  public static function create(ContainerInterface $container, array $configuration, $plugin_id, $plugin_definition) {
    return new static(
      $configuration,
      $plugin_id,
      $plugin_definition,
      $container->get('current_route_match')
    );
  }

  /**
   * {@inheritdoc}
   */
  public function __construct(array $configuration, $plugin_id, $plugin_definition, RouteMatchInterface $route_match) {
    parent::__construct($configuration, $plugin_id, $plugin_definition);
    $this->routeMatch = $route_match;
  }

  /**
   * {@inheritdoc}
   */
  public function build() {
    $options = [
      "service" => "etrans",
      "languages" => [
        "exclude" => [],
      ],
      "renderAs" => [
        "icon" => TRUE,
        "link" => TRUE,
        "button" => FALSE,
      ],
      "renderTo" => "etranslate-block",
      "hidden" => FALSE,
      "config" => [
        "live" => TRUE,
      ],
    ];

    $node = $this->routeMatch->getParameter('node');
    if ($node instanceof NodeInterface) {
      // Get this node's language code.
      $node_lang = $node->language()->getId();
      // Do not use it if undefined or not applicable.
      if (!in_array($node_lang, ['und', 'zxx'])) {
        $options['languages']['source'] = $node_lang;
        $options['languages']['exclude'] = [$node_lang];
      }
    }

    $json = Json::encode($options);

    return [
      '#template' => 'etranslate_block',
      '#markup' => '<script type="application/json">' . $json . '</script>',
      '#allowed_tags' => ['script'],
    ];
  }

}
