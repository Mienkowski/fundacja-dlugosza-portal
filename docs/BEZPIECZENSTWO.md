# Polityka bezpieczeństwa serwisu

## 1. Zasady ogólne

* Minimalna powierzchnia ataku: serwis jest w większości statyczny, bez bazy danych i bez logowania użytkowników publicznych.
* Panel CMS działa na produkcji tylko w trybie GitHub (uwierzytelnianie GitHub OAuth) i tylko gdy jest jawnie włączony.
* Sekrety wyłącznie w zmiennych środowiskowych (`.env` jest w `.gitignore`).
* Zależności z zamrożonymi wersjami (`package-lock.json`); audyt `npm audit` co kwartał i po każdej aktualizacji.

## 2. Nagłówki HTTP (`src/middleware.ts`)

| Nagłówek | Wartość |
| --- | --- |
| Content-Security-Policy | `default-src 'self'`; skrypty i style własne (+ `'unsafe-inline'` dla małych skryptów Astro i Tailwind); obrazy `self data: blob: https://*.tile.openstreetmap.org`; `connect-src` własny + OSM + dostawca analityki po zgodzie; `frame-ancestors 'none'`; `base-uri 'self'`; `form-action 'self'`; `object-src 'none'` |
| Strict-Transport-Security | `max-age=63072000; includeSubDomains; preload` (po uruchomieniu HTTPS) |
| X-Content-Type-Options | `nosniff` |
| X-Frame-Options | `DENY` |
| Referrer-Policy | `strict-origin-when-cross-origin` |
| Permissions-Policy | kamera, mikrofon, geolokalizacja, płatności wyłączone |
| Cross-Origin-Opener-Policy | `same-origin` |

CSP jest pomijana dla `/keystatic` i `/api/keystatic` (panel wymaga własnych reguł). **Uwaga:** adapter Node serwuje strony prerenderowane bez przechodzenia przez middleware, dlatego nagłówki z aplikacji otrzymują tylko trasy dynamiczne (`/api/*`, `/dziekujemy`). Strony statyczne mają CSP w `<meta http-equiv>` (`src/lib/csp.ts`), a pozostałe nagłówki musi dodać reverse proxy – konfiguracja Caddy w `WDROZENIE-I-UTRZYMANIE.md`. Przy włączaniu analityki lub operatora płatności dopisać ich domeny do CSP.

## 3. Formularze

* Honeypot (ukryte pole `firma`) + znacznik czasu – zgłoszenia wysłane szybciej niż 2,5 s od wyrenderowania są odrzucane.
* Limit 8 zgłoszeń na 10 minut z jednego adresu IP (pamięć procesu; przy wielu instancjach zastąpić magazynem współdzielonym, np. Redis).
* Walidacja po stronie serwera (długości pól, format e-mail, wymagane zgody) – walidacja kliencka jest tylko wygodą.
* Załączniki: biała lista MIME (JPEG, PNG, WebP, TIFF, PDF, MP3, WAV, MP4), maks. 15 MB każdy, 5 na zgłoszenie; nazwy plików są zastępowane identyfikatorami; pliki zapisywane poza katalogiem publicznym (`data/zgloszenia`) i nigdy nie serwowane bezpośrednio.
* Zalecane dodatkowo przed startem: skanowanie antywirusowe załączników (ClamAV) w zadaniu serwera i limit rozmiaru żądania w reverse proxy (`client_max_body_size 80m`).
* Brak CAPTCHA innej firmy ze względu na prywatność; w razie wzrostu spamu rozważyć self-hosted ALTCHA lub Cloudflare Turnstile (po aktualizacji polityki prywatności i CSP).

## 4. Ochrona danych osobowych (RODO)

* Administrator: fundacja (dane do uzupełnienia w rejestrze). Podstawy: zgoda (formularze, newsletter), uzasadniony interes (bezpieczeństwo, statystyki po zgodzie).
* Newsletter – double opt-in, link rezygnacji w każdej wiadomości, rejestr zgód (`data/newsletter/subskrybenci.json` z datami).
* Zgłoszenia zapisywane z adresem IP i User-Agent wyłącznie dla celów bezpieczeństwa (retencja ≤ 12 miesięcy; dane IP można anonimizować po 30 dniach).
* Analityka i mapy wyłącznie po zgodzie (baner `CookieConsent.astro`, zgoda w `localStorage`, bez cookies przed zgodą). Zmiana decyzji: przycisk „Ustawienia prywatności” w stopce.
* Prawo do usunięcia: usunięcie pliku zgłoszenia i wpisu z listy newslettera; procedura w `INSTRUKCJA-ADMINISTRATORA.md`.
* Archiwum społeczne: materiały z danymi osób trzecich publikowane dopiero po ocenie moderatora i zgodach (regulamin `/regulamin-archiwum-spolecznego`).

## 5. Serwer i wdrożenie

* HTTPS wymuszony (przekierowanie 301 z HTTP, HSTS), TLS 1.2+, certyfikaty Let's Encrypt z automatycznym odnawianiem.
* Proces Node bez uprawnień root, za reverse proxy (Nginx/Caddy), limity połączeń i rozmiaru żądań na proxy.
* Dostęp SSH tylko kluczem, aktualizacje systemu automatyczne (unattended-upgrades), zapora: 22/80/443.
* Kopie zapasowe `data/` codziennie (szyfrowane, poza serwerem), treści – w Git.
* Logi serwera bez treści formularzy; rotacja 14 dni.

## 6. CMS i repozytorium

* Ochrona gałęzi `main`: wymagane przeglądy, blokada wymuszonych pushy.
* Uwierzytelnianie dwuskładnikowe dla wszystkich kont GitHub z dostępem.
* Sekrety aplikacji GitHub (Keystatic) rotowane raz w roku lub po odejściu administratora.
* Dependabot/Renovate dla aktualizacji zależności.

## 7. Reagowanie na incydenty

1. Wyłączyć formularze (zmienna środowiskowa lub przekierowanie na proxy) / panel CMS (`KEYSTATIC_ENABLED=false`).
2. Zabezpieczyć logi, ocenić zakres (jakie dane, ile osób).
3. Jeśli naruszenie dotyczy danych osobowych – zgłoszenie do UODO w 72 godziny, powiadomienie osób, gdy ryzyko jest wysokie.
4. Rotacja sekretów, aktualizacja zależności, wpis w rejestrze incydentów.

## 8. Lista kontrolna przed startem

- [ ] `.env` na serwerze bez wartości testowych, `KEYSTATIC_STORAGE=github`
- [ ] HTTPS + HSTS działa, test https://securityheaders.com i https://observatory.mozilla.org
- [ ] Test formularzy: poprawne zgłoszenie, honeypot, limit, zbyt duży plik
- [ ] Polityka prywatności i cookies uzupełnione o dane administratora
- [ ] Kopie zapasowe `data/` skonfigurowane i przetestowane (odtworzenie)
- [ ] `npm audit` bez podatności wysokich/krytycznych
