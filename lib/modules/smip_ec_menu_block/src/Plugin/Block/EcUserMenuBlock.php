<?php

namespace Drupal\smip_ec_menu_block\Plugin\Block;

use Drupal\Core\Block\BlockBase;
use Drupal\Core\Plugin\ContainerFactoryPluginInterface;
use Drupal\Core\Session\AccountProxyInterface;
use Drupal\Core\Url;
use Symfony\Component\DependencyInjection\ContainerInterface;

/**
 * Provides the user menu.
 *
 * @Block(
 *   id = "ec_user_menu_block",
 *   admin_label = @Translation("User menu block")
 * )
 */
class EcUserMenuBlock extends BlockBase implements ContainerFactoryPluginInterface {

  /**
   * The account.
   *
   * @var \Drupal\Core\Session\AccountProxyInterface
   */
  protected $account;

  /**
   * {@inheritdoc}
   */
  public static function create(ContainerInterface $container, array $configuration, $plugin_id, $plugin_definition) {
    return new static(
      $configuration,
      $plugin_id,
      $plugin_definition,
      $container->get('current_user')
    );
  }

  /**
   * {@inheritdoc}
   */
  public function __construct(array $configuration, $plugin_id, $plugin_definition, AccountProxyInterface $account) {
    parent::__construct($configuration, $plugin_id, $plugin_definition);
    $this->account = $account;
  }

  /**
   * {@inheritdoc}
   */
  public function build() {

    $anon_links = [
      [
        'text' => 'Join',
        'url' => Url::fromUri('internal:/node/6123'),
      ],
      [
        'text' => 'Log in',
        'url' => Url::fromRoute('user.login'),
      ],
    ];

    $auth_links = [
      [
        'text' => 'My account',
        'url' => Url::fromRoute('user.page'),
      ],
      [
        'text' => 'Log out',
        'url' => Url::fromRoute('user.logout'),
      ],
    ];

    $logged_in = $this->account->isAuthenticated();

    return [
      '#theme' => 'ec_user_menu_block',
      '#links' => $logged_in ? $auth_links : $anon_links,
    ];
  }

}
