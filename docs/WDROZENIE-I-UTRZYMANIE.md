# Wdrożenie i utrzymanie

Domena produkcyjna: **fundacjadlugosza.eu** (z przekierowaniem `www.fundacjadlugosza.eu` → bez `www`).

## 1. Warianty hostingu

| Wariant | Kiedy | Uwagi |
| --- | --- | --- |
| **VPS (Linux, Node 22, Nginx/Caddy)** – rekomendowany | pełna kontrola, formularze i zapis zgłoszeń na dysku, niski koszt (ok. 20–40 zł/mies.) | wymaga administratora; opis poniżej |
| PaaS z obsługą Node (Render, Railway, Fly.io) | brak administratora | katalog `data/` wymaga trwałego wolumenu; e-mail przez SMTP zewnętrzny |
| Hosting statyczny (Netlify, Vercel, Cloudflare Pages) | gdyby zrezygnować z własnego API | wymagałoby zamiany adaptera i przeniesienia formularzy do funkcji serverless; obecna konfiguracja tego nie zakłada |

## 2. Wdrożenie na VPS – krok po kroku

Gotowe pliki są w katalogu `deploy/`: `install.sh` (pierwsza instalacja), `update.sh` (aktualizacja), `fundacja.service` (systemd), `Caddyfile` (proxy + HTTPS). Workflow `.github/workflows/deploy.yml` uruchamia `update.sh` po każdej zmianie na `main`.

1. **Serwer**: VPS z Ubuntu 24.04 LTS (min. 1 vCPU, 2 GB RAM, 20 GB dysku), dostęp root przez SSH. Adres IP serwera zapisać – będzie potrzebny do DNS.
2. **Instalacja** (jako root, jedno polecenie):
   ```bash
   curl -fsSL https://raw.githubusercontent.com/Mienkowski/fundacja-dlugosza-portal/main/deploy/install.sh | bash
   ```
   Skrypt instaluje Node 22 i Caddy, tworzy użytkownika `fundacja`, klonuje repozytorium do `/srv/fundacja`, buduje serwis, rejestruje usługę systemd, konfiguruje Caddy i zaporę (porty 22, 80, 443). Można go uruchamiać wielokrotnie.
3. **Konfiguracja**: uzupełnić `/srv/fundacja/.env` (co najmniej `SITE_URL`, `FORMS_RECIPIENT_EMAIL`, dane SMTP), a potem `sudo systemctl restart fundacja`.
4. **DNS** (w panelu rejestratora domeny): rekord `A` dla `fundacjadlugosza.eu` → IP serwera, rekord `CNAME` dla `www` → `fundacjadlugosza.eu`. Po propagacji (zwykle do godziny, maks. 24 h) Caddy sam pobierze certyfikat; `https://fundacjadlugosza.eu` zacznie odpowiadać bez dalszych kroków.
5. **Automatyczne wdrożenie z GitHub**:
   * na serwerze: `sudo -u fundacja ssh-keygen -t ed25519 -N "" -f /home/fundacja/.ssh/deploy` i dopisać zawartość `deploy.pub` do `/home/fundacja/.ssh/authorized_keys`;
   * w repozytorium (Settings → Secrets and variables → Actions): sekret `DEPLOY_HOST` = IP serwera, sekret `DEPLOY_SSH_KEY` = zawartość pliku prywatnego `deploy`, zmienna (Variables) `DEPLOY_ENABLED` = `true`;
   * od tej chwili każda zmiana na `main` (także zapis w panelu CMS w trybie GitHub) trafia na serwer w ok. 1–2 minuty. Workflow `Kontrola` buduje każdy pull request i blokuje zmiany, które psują build.
6. **Ręczna aktualizacja** (gdyby workflow był wyłączony): `sudo -u fundacja bash /srv/fundacja/deploy/update.sh`.
7. **Diagnostyka**: `systemctl status fundacja`, `journalctl -u fundacja -n 100`, `systemctl status caddy`, log dostępu w `/var/log/caddy/fundacja.log`.

Nagłówki bezpieczeństwa są ustawiane w Caddy, bo adapter Node serwuje strony prerenderowane z pominięciem middleware Astro (CSP dla stron statycznych jest dodatkowo w `<meta http-equiv>`). Usługa działa z ograniczeniami systemd (`ProtectSystem=strict`, zapis tylko do `data/`).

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
