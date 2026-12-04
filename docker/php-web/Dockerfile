FROM php:8.6.0-apache-trixie

# PHP Core Extensions
# @see https://hub.docker.com/_/php
# pdo はデフォルトでインストール済み
# dom はデフォルトでインストール済み
# xml はデフォルトでインストール済み
RUN set -x \
    # TimeZoneの設定 \
    && ln -sf /usr/share/zoneinfo/Asia/Tokyo /etc/localtime \
    && apt-get update -o Acquire::Check-Valid-Until=false || apt-get update \
    && apt-get install -y --no-install-recommends \
        # CLI用 mysql コマンド \
        default-mysql-client \
        # Golden Master Test 前後のデータリセットで必要 \
        git \
        # gd関数で必要 \
        libfreetype6-dev \
        libjpeg62-turbo-dev \
        libpng-dev \
        libzip-dev \
        # intl で必要 \
        libicu-dev \
        # mbstring で必要 \
        libonig-dev \
        # intl xml関数で必要 \
        libxml2-dev \
        libsqlite3-dev \
        # pie (Xdebugビルド) で必要 \
        libtool \
        # composer installで必要 \
        unzip \
    && docker-php-ext-configure gd --with-freetype --with-jpeg \
    && docker-php-ext-install -j"$(nproc)" \
        # composer-require-checker ^4.18 で必要 \
        bcmath \
        gd \
        # composer-require-checker ^4.18 で必要 \
        intl \
        mbstring \
        mysqli \
        pdo_mysql \
        pdo_sqlite \
        # smarty/smarty のinstallで必要
        zip \
    && apt-get clean \
    && rm -rf /var/lib/apt/lists/*

# Xdebug のインストールと有効化
# NOTE: Xdebug 3.6 の安定版リリース後は :^3.6@alpha を外す
RUN --mount=type=bind,from=ghcr.io/php/pie:bin,source=/pie,target=/usr/local/bin/pie \
    set -x \
    && pie install xdebug/xdebug:^3.6@alpha \
    && echo "xdebug.start_with_request = yes" > /usr/local/etc/php/conf.d/99-xdebug.ini

COPY *.sed /root/

RUN set -x \
    && cp /usr/local/etc/php/php.ini-development /usr/local/etc/php/php.ini \
    && sed -ri --file=/root/php_ini.sed /usr/local/etc/php/php.ini

# Composer の最新公式イメージからバイナリだけをコピーする
COPY --from=composer:2.11.3 /usr/bin/composer /usr/local/bin/composer

COPY entrypoint.sh /usr/local/bin/entrypoint.sh
RUN set -eux \
    && chmod +x /usr/local/bin/entrypoint.sh

# WORKDIR、ENTRYPOINT、CMDの順序がお作法
WORKDIR /var/www/html

ENTRYPOINT ["/usr/local/bin/entrypoint.sh"]
CMD ["apache2-foreground"]
