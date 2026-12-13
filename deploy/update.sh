#!/usr/bin/env bash
# Aktualizacja portalu po zmianach w repozytorium (uruchamia użytkownik fundacja
# lub GitHub Actions przez SSH). Strona działa do chwili restartu (przerwa < 1 s).
set -euo pipefail
cd /srv/fundacja
git pull --ff-only
npm ci --no-audit --no-fund
npm run build
sudo /usr/bin/systemctl restart fundacja
sleep 2
curl -fsS -o /dev/null http://127.0.0.1:4321/ && echo "OK: serwis odpowiada"
