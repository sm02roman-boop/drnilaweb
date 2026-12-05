#!/bin/sh
# Builds the site as static files and packs them into dr-nila-cpanel.zip, ready to extract into public_html.
set -e
cd "$(dirname "$0")/.."
rm -rf out dr-nila-cpanel.zip
STATIC_EXPORT=1 npx next build
cp deploy/htaccess out/.htaccess
(cd out && zip -qr ../dr-nila-cpanel.zip . -x '*.DS_Store')
echo "Ready: dr-nila-cpanel.zip ($(du -h dr-nila-cpanel.zip | cut -f1))"
