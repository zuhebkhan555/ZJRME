#!/usr/bin/env bash
# Miraya Events website on an Ubuntu VPS: nginx serving the "live" branch of github.com/zuhebkhan555/ZJRME.
# Usage (as root):  curl -fsSL https://raw.githubusercontent.com/zuhebkhan555/ZJRME/main/deploy/vps-setup.sh | bash
# With HTTPS, once the domain's A record points at this server:  ... | bash -s mirayaevents.com
# Later updates:  miraya-update
set -euo pipefail
DOMAIN="${1:-}"
[ "$(id -u)" = 0 ] || { echo "Run as root."; exit 1; }

if ss -ltnp 2>/dev/null | grep -E ':80 ' | grep -vq nginx; then
  echo "Port 80 is already used by another program:"; ss -ltnp | grep -E ':80 '; echo "Stopped without changing anything."; exit 1
fi

export DEBIAN_FRONTEND=noninteractive
apt-get update -y
apt-get install -y nginx curl tar

cat > /usr/local/bin/miraya-update <<'EOF'
#!/usr/bin/env bash
set -euo pipefail
TMP=$(mktemp -d)
curl -fsSL https://codeload.github.com/zuhebkhan555/ZJRME/tar.gz/refs/heads/live | tar xz -C "$TMP"
SRC=$(find "$TMP" -mindepth 1 -maxdepth 1 -type d | head -1)
[ -f "$SRC/index.html" ] || { echo "Download did not contain index.html"; exit 1; }
rm -rf /var/www/mirayaevents.new && cp -r "$SRC" /var/www/mirayaevents.new
rm -rf /var/www/mirayaevents.old
[ -d /var/www/mirayaevents ] && mv /var/www/mirayaevents /var/www/mirayaevents.old
mv /var/www/mirayaevents.new /var/www/mirayaevents
chmod -R a+rX /var/www/mirayaevents
rm -rf "$TMP"
echo "Miraya Events website updated."
EOF
chmod +x /usr/local/bin/miraya-update
miraya-update

NAMES="_"; [ -n "$DOMAIN" ] && NAMES="$DOMAIN www.$DOMAIN"
cat > /etc/nginx/sites-available/mirayaevents <<EOF
server {
  listen 80 default_server;
  listen [::]:80 default_server;
  server_name $NAMES;
  root /var/www/mirayaevents;
  index index.html;
  location / { try_files \$uri \$uri/ /index.html; }
  location /assets/ { expires 1y; add_header Cache-Control "public, immutable"; }
  location ~* \.(png|jpg|jpeg|webp|svg|ico)$ { expires 30d; }
  location ~ /\.ht { deny all; }
  gzip on; gzip_types text/css application/javascript application/json image/svg+xml;
}
EOF
rm -f /etc/nginx/sites-enabled/default
ln -sf /etc/nginx/sites-available/mirayaevents /etc/nginx/sites-enabled/mirayaevents
nginx -t && systemctl enable --now nginx && systemctl reload nginx

if command -v ufw >/dev/null && ufw status | grep -q "Status: active"; then ufw allow 'Nginx Full'; fi

if [ -n "$DOMAIN" ]; then
  apt-get install -y certbot python3-certbot-nginx
  certbot --nginx -d "$DOMAIN" -d "www.$DOMAIN" --non-interactive --agree-tos --register-unsafely-without-email --redirect \
    || echo "HTTPS not set up yet: point $DOMAIN and www.$DOMAIN at this server's IP, then run this script again with the domain."
fi
echo "Done. Open http://$(curl -fsS4 --max-time 5 ifconfig.me 2>/dev/null || hostname -I | awk '{print $1}')/ ${DOMAIN:+or https://$DOMAIN/}"
