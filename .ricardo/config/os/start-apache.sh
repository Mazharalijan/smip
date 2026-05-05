#!/bin/bash

# Give a few seconds for memcache to be started first
sleep 5

cd /app

# Don't run drush deploy on local dev. It'll blow away work in progress.
# Running on harwell-dev is fine.

if [ "dev" != "$APP_ENV" ]; then
   # This is the commands run by "drush deploy", (https://www.drush.org/12.x/deploycommand/) modified to import config
   # twice, as we use config_split. As the split is config, the first time deploys changes to the split, and the second
   # deploys the changes in the split. If there aren't any changes to the split, this is slow and unnecessary, but won't
   # do any harm. See https://github.com/drush-ops/drush/issues/2449
   drush -y updatedb --no-cache-clear
   drush -y cache:rebuild
   drush -y config:import
   drush -y config:import
   drush -y cache:rebuild
   drush -y deploy:hook

   # Disable modules required by EC on acceptance and production.
   drush -y pm:uninstall cas cas_attributes monolog
fi

exec /usr/sbin/httpd -DFOREGROUND
