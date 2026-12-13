# Wdrożenie i utrzymanie

Domena produkcyjna: **fundacjadlugosza.eu** (z przekierowaniem `www.fundacjadlugosza.eu` → bez `www`).

## 1. Warianty hostingu

| Wariant | Kiedy | Uwagi |
| --- | --- | --- |
| **VPS (Linux, Node 22, Nginx/Caddy)** – rekomendowany | pełna kontrola, formularze i zapis zgłoszeń na dysku, niski koszt (ok. 20–40 zł/mies.) | wymaga administratora; opis poniżej |
| PaaS z obsługą Node (Render, Railway, Fly.io) | brak administratora | katalog `data/` wymaga trwałego wolumenu; e-mail przez SMTP zewnętrzny |
| Hosting statyczny (Netlify, Vercel, Cloudflare Pages) | gdyby zrezygnować z własnego API | wymagałoby zamiany adaptera i przeniesienia formularzy do funkcji serverless; obecna konfiguracja tego nie zakłada |

## 2. Wdrożenie na VPS – krok po kroku

1. **Repozytorium**: `git init`, pierwszy commit, repozytorium na GitHub (prywatne lub publiczne – treści i tak są publiczne). Dodać sekrety środowiska w ustawieniach repozytorium, jeśli używany jest CI.
2. **Serwer**: Ubuntu 24.04 LTS, użytkownik `fundacja`, Node 22 (NodeSource lub `fnm`), `git`, Caddy (automatyczny HTTPS) albo Nginx + certbot.
3. **Kod**:
   ```bash
   git clone <repo> /srv/fundacja && cd /srv/fundacja
   cp .env.example .env   # uzupełnić wartości produkcyjne
   npm ci
   npm run build          # astro check + build + pagefind
   ```
4. **Usługa systemd** (`/etc/systemd/system/fundacja.service`):
   ```ini
   [Service]
   User=fundacja
   WorkingDirectory=/srv/fundacja
   EnvironmentFile=/srv/fundacja/.env
   Environment=HOST=127.0.0.1 PORT=4321
   ExecStart=/usr/bin/node dist/server/entry.mjs
   Restart=always
   [Install]
   WantedBy=multi-user.target
   ```
5. **Reverse proxy** (Caddyfile):
   ```
   fundacjadlugosza.eu {
     encode zstd gzip
     header {
       Strict-Transport-Security "max-age=63072000; includeSubDomains; preload"
       X-Content-Type-Options "nosniff"
       X-Frame-Options "SAMEORIGIN"
       Referrer-Policy "strict-origin-when-cross-origin"
       Permissions-Policy "camera=(), microphone=(), geolocation=(), payment=()"
       -Server
     }
     reverse_proxy 127.0.0.1:4321
     request_body { max_size 80MB }
   }
   www.fundacjadlugosza.eu {
     redir https://fundacjadlugosza.eu{uri} permanent
   }
   ```
   Nagłówki bezpieczeństwa na proxy są konieczne: adapter Node serwuje strony prerenderowane z pominięciem middleware Astro, więc z aplikacji dostają je tylko trasy dynamiczne (CSP dla stron statycznych jest dodatkowo w `<meta http-equiv>`). Pliki statyczne z `dist/client` serwuje adapter Node; przy dużym ruchu można je serwować bezpośrednio z proxy (`root * /srv/fundacja/dist/client`, `try_files`), z nagłówkiem `Cache-Control: public, max-age=31536000, immutable` dla `/_astro/*`.
6. **DNS**: rekord A/AAAA `fundacjadlugosza.eu` → IP serwera, CNAME `www` → `fundacjadlugosza.eu`. Opcjonalnie rekordy SPF/DKIM/DMARC dla poczty fundacji (wysyłka potwierdzeń z formularzy).
7. **Automatyczne wdrożenie** po zmianach w CMS (GitHub Actions → SSH):
   ```yaml
   on: { push: { branches: [main] } }
   jobs:
     deploy:
       runs-on: ubuntu-latest
       steps:
         - uses: appleboy/ssh-action@v1
           with:
             host: ${{ secrets.HOST }}
             username: fundacja
             key: ${{ secrets.SSH_KEY }}
             script: cd /srv/fundacja && git pull --ff-only && npm ci && npm run build && sudo systemctl restart fundacja
   ```
   Build trwa kilkadziesiąt sekund; strona pozostaje dostępna do momentu restartu (przerwa < 1 s).

## 3. Panel CMS na produkcji (tryb GitHub)

1. Utworzyć aplikację GitHub wg https://keystatic.com/docs/github-mode (callback: `https://fundacjadlugosza.eu/api/keystatic/github/oauth/callback`).
2. W `.env`: `KEYSTATIC_ENABLED=true`, `KEYSTATIC_STORAGE=github`, `PUBLIC_KEYSTATIC_STORAGE=github`, `KEYSTATIC_GITHUB_REPO=org/repo`, `PUBLIC_KEYSTATIC_GITHUB_REPO=org/repo`, identyfikatory aplikacji, `KEYSTATIC_SECRET` (losowe 32+ znaki).
3. Redaktorzy otrzymują dostęp do repozytorium (uprawnienie *write*), logują się kontem GitHub pod `/keystatic`.
4. Alternatywa bez konfiguracji na serwerze: redaktorzy pracują lokalnie (`npm run dev`, panel w trybie local) i wypychają zmiany do Git – mniej wygodne, ale wystarczające na początek.

## 4. Kopie zapasowe

| Co | Jak | Jak często |
| --- | --- | --- |
| Treści, konfiguracja, kod | repozytorium Git (GitHub) + lokalny klon | przy każdej zmianie |
| `data/zgloszenia`, `data/newsletter` | `rsync`/`restic` na magazyn zewnętrzny (szyfrowany) | codziennie, retencja 90 dni |
| `.env` | kopia w menedżerze haseł zarządu | przy zmianie |
| Oryginały skanów (archiwum cyfrowe) | dysk sieciowy fundacji + kopia offline | po każdej sesji digitalizacji |

Test odtworzenia kopii – raz na pół roku.

## 5. Aktualizacje

* Co miesiąc: `npm outdated`, aktualizacja poprawek (`npm update`), `npm audit`, `npm run build`, test w przeglądarce.
* Co pół roku: większe wersje Astro/Keystatic/Tailwind według ich przewodników migracji; najpierw na gałęzi, potem `main`.
* Node LTS – podążać za bieżącym LTS.

## 6. Monitoring

* Dostępność: zewnętrzny monitor (UptimeRobot, Better Stack) co 5 min na `/` i `/api/newsletter` (GET bez tokenu powinien zwrócić 400/405, nie 500).
* Błędy serwera: `journalctl -u fundacja`, opcjonalnie Sentry (po dopisaniu do CSP).
* Wydajność: PageSpeed Insights / Lighthouse raz na kwartał, Core Web Vitals w Search Console.
* Miejsce na dysku i kopie – alert przy 80 % zajętości.

## 7. Lista kontrolna startu produkcyjnego

- [ ] Rejestr danych: wszystkie pozycje P1 uzupełnione
- [ ] `SITE_URL=https://fundacjadlugosza.eu`, build bez błędów, `npm start` działa lokalnie
- [ ] DNS i HTTPS, przekierowania www → bez www, HTTP → HTTPS
- [ ] Formularze wysyłają e-mail na skrzynkę fundacji (test każdego typu)
- [ ] Newsletter: zapis → e-mail → potwierdzenie → rezygnacja
- [ ] Sitemap zgłoszony w Google Search Console i Bing Webmaster Tools
- [ ] Baner zgód: bez zgody brak żądań do domen zewnętrznych (karta Sieć w DevTools)
- [ ] Kopie zapasowe i monitoring działają
- [ ] Deklaracja dostępności i polityki opublikowane z danymi fundacji
