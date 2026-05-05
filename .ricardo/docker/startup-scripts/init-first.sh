#!/bin/bash

## This runs post-build and every time the container starts up.

cd /app

# Default app env to dev.
if [ -z "$APP_ENV" ];
then
    APP_ENV="dev"
fi

# Copy the env-specific file to be the one we use.
cp -f ".ricardo/config/settings/settings-$APP_ENV.php" web/sites/default/settings.override.php

mkdir -p /run/php-fpm /app/data
/bin/sed -i 's/^Listen .*/Listen 8080/' /etc/apache2/httpd.conf
/bin/sed -i 's/#LoadModule rewrite_module/LoadModule rewrite_module/' /etc/apache2/httpd.conf
/bin/rm -f /etc/apache2/conf.d/userdir.conf
/bin/cp /app/.ricardo/config/os/httpd-vhost.conf /etc/apache2/conf.d/vhost.conf

# Create the files directories in /app/data, which is on ceph.
mkdir -p /app/data/{public_files,private_files,temp_files}
chown app:app /app/data /app/data/{public_files,private_files,temp_files}
chmod 0755 /app/data /app/data/{public_files,private_files,temp_files}

# Ensure there's nothing at web/sites/default/files so we can create a symlink there correctly.
rmdir web/sites/default/files
rmdir web/sites/default/private_files

# Link the public filesystem in.
ln -s /app/data/public_files web/sites/default/files

# Set the site directory and everything in it not to be writable, except the files dir.
chmod 0755 web/sites/default
chmod 0644 web/sites/default/*
chmod 0755 web/sites/default/files

exec /usr/bin/supervisord -c /etc/supervisord.conf
