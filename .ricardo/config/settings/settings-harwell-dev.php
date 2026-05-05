<?php

/**
 * @var array $databases
 * @var array $settings
 * @var array $config
 */

use \Symfony\Component\HttpFoundation\Request;

$databases['default']['default'] = array (
  'database' => 'soilmip',
  'username' => 'soilmip',
  'password' => 'soilmip',
  'prefix' => '',
  'host' => 'mariadb-dev.databases.svc.cluster.local',
  'port' => '3306',
  'driver' => 'mysql',
  'init_commands' => [
    'isolation_level' => 'SET SESSION TRANSACTION ISOLATION LEVEL READ COMMITTED',
  ],
);

# Set up memcache
$settings['memcache']['servers'] = ['localhost:11211' => 'default'];
$settings['memcache']['bins'] = ['default' => 'default'];

# Make memcache the default cache backend.
# This can't be set until the module's enabled.
$settings['cache']['default'] = 'cache.backend.memcache';

$settings['file_private_path'] = '/app/data/private_files';
$settings['file_temp_path'] = '/app/data/temp_files';

unset($config['system.site']['mail']);

// Reverse Proxy Configuration:
$settings['reverse_proxy'] = TRUE;
$settings['reverse_proxy_addresses'] = ['10.0.0.0/8'];
$settings['reverse_proxy_trusted_headers'] = Request::HEADER_X_FORWARDED_FOR | Request::HEADER_X_FORWARDED_HOST | Request::HEADER_X_FORWARDED_PORT | Request::HEADER_X_FORWARDED_PROTO | Request::HEADER_FORWARDED;

// Trusted host configuration.
$settings['trusted_host_patterns'] = [
  '^.+\.rcdo\.co\.uk$'
];
