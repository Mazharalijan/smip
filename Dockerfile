FROM nexus.rcdo.co.uk:9555/devops/ricardo-alpine-drupal:3.0.1

ENV \
    COMPOSER_ALLOW_SUPERUSER="1" \
    COMPOSER_HOME="/tmp/composer" \
    COMPOSER_MEMORY_LIMIT=-1

USER root

WORKDIR /app

COPY . /app
COPY ./.ricardo/docker/startup-scripts /app/docker/startup-scripts
COPY ./.ricardo/config/os/start-apache.sh /app/bin/start-apache.sh

RUN set -xe \
    && useradd -d /app -u 1000 app \
    && mkdir -p ${COMPOSER_HOME} \
    && composer install --no-interaction --no-ansi --prefer-dist --no-scripts --no-cache \
    && ./vendor/bin/run toolkit:build-dev \
    && composer build \
    && rm -rf /var/cache/apk/* ${COMPOSER_HOME} /root/.cache \
    && chmod -R 755 web config

CMD ["/app/docker/startup-scripts/init-first.sh"]
