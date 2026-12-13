#!/usr/bin/env bash
# Pierwsza instalacja portalu na świeżym Ubuntu 24.04 (uruchamiać jako root):
#   curl -fsSL https://raw.githubusercontent.com/Mienkowski/fundacja-dlugosza-portal/main/deploy/install.sh | bash
# Skrypt jest idempotentny – można go uruchomić ponownie.
set -euo pipefail

REPO="https://github.com/Mienkowski/fundacja-dlugosza-portal.git"
APP_DIR=/srv/fundacja
APP_USER=fundacja

echo "== Pakiety systemowe"
apt-get update -qq
apt-get install -y -qq curl git ufw debian-keyring debian-archive-keyring apt-transport-https ca-certificates

echo "== Node.js 22"
if ! command -v node >/dev/null || [[ "$(node -v)" != v22* ]]; then
  curl -fsSL https://deb.nodesource.com/setup_22.x | bash -
  apt-get install -y -qq nodejs
fi
node -v

echo "== Caddy"
if ! command -v caddy >/dev/null; then
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/gpg.key' | gpg --dearmor -o /usr/share/keyrings/caddy-stable-archive-keyring.gpg
  curl -1sLf 'https://dl.cloudsmith.io/public/caddy/stable/debian.deb.txt' > /etc/apt/sources.list.d/caddy-stable.list
  apt-get update -qq && apt-get install -y -qq caddy
fi

echo "== Użytkownik i katalog"
id -u "$APP_USER" >/dev/null 2>&1 || useradd --system --create-home --shell /bin/bash "$APP_USER"
mkdir -p "$APP_DIR"
chown "$APP_USER:$APP_USER" "$APP_DIR"

echo "== Kod"
if [[ -d "$APP_DIR/.git" ]]; then
  sudo -u "$APP_USER" git -C "$APP_DIR" pull --ff-only
else
  sudo -u "$APP_USER" git clone "$REPO" "$APP_DIR"
fi
if [[ ! -f "$APP_DIR/.env" ]]; then
  sudo -u "$APP_USER" cp "$APP_DIR/.env.example" "$APP_DIR/.env"
  echo "   -> utworzono $APP_DIR/.env z szablonu; uzupełnij wartości przed startem"
fi
sudo -u "$APP_USER" mkdir -p "$APP_DIR/data"

echo "== Build"
sudo -u "$APP_USER" bash -c "cd $APP_DIR && npm ci --no-audit --no-fund && npm run build"

echo "== systemd + Caddy"
install -m 644 "$APP_DIR/deploy/fundacja.service" /etc/systemd/system/fundacja.service
install -m 644 "$APP_DIR/deploy/Caddyfile" /etc/caddy/Caddyfile
mkdir -p /var/log/caddy && chown caddy:caddy /var/log/caddy
systemctl daemon-reload
systemctl enable --now fundacja
systemctl restart fundacja
caddy validate --config /etc/caddy/Caddyfile
systemctl enable --now caddy
systemctl reload caddy

echo "== Zapora"
ufw allow OpenSSH >/dev/null
ufw allow 80/tcp >/dev/null
ufw allow 443/tcp >/dev/null
ufw --force enable >/dev/null

echo "== Sudo bez hasła tylko dla restartu usługi (potrzebne do automatycznego wdrożenia)"
cat > /etc/sudoers.d/fundacja-deploy <<'SUDO'
fundacja ALL=(root) NOPASSWD: /usr/bin/systemctl restart fundacja
SUDO
chmod 440 /etc/sudoers.d/fundacja-deploy

echo
echo "Gotowe. Sprawdź: systemctl status fundacja --no-pager; curl -I http://127.0.0.1:4321/"
echo "Po ustawieniu DNS strona będzie pod https://fundacjadlugosza.eu"
