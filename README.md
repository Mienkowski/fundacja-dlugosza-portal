# Portal Fundacji im. Ezechiela Długosza

Serwis internetowy fundacji: dziedzictwo regionu, patron, archiwum cyfrowe, aktualności, wydarzenia, współpraca i wsparcie.
Domena produkcyjna: **https://fundacjadlugosza.eu**.

## Stos technologiczny

| Warstwa | Technologia |
| --- | --- |
| Framework | Astro 7 (TypeScript, tryb hybrydowy: strony statyczne + API na żądanie) |
| Serwer | adapter `@astrojs/node` (standalone) – Node.js 20+ |
| Style | Tailwind CSS 4, fonty self-hosted (Cormorant Garamond, Source Sans 3) |
| CMS | Keystatic (treści w plikach Markdown/YAML w repozytorium, panel `/keystatic`) |
| Wyszukiwarka | Pagefind (indeks statyczny budowany po `astro build`) |
| Mapy | Leaflet + OpenStreetMap (ładowane po zgodzie użytkownika) |
| Formularze | własne API (`/api/formularz`, `/api/newsletter`), honeypot, limit zgłoszeń, zapis do `data/` i e-mail (SMTP) |

## Szybki start

```powershell
npm install
copy .env.example .env
npm run dev
```

* Serwis: http://localhost:4321
* Panel CMS: http://localhost:4321/keystatic (w trybie deweloperskim zawsze włączony)

## Skrypty

| Polecenie | Opis |
| --- | --- |
| `npm run dev` | serwer deweloperski z panelem CMS |
| `npm run build` | kontrola typów, build produkcyjny, indeks wyszukiwarki |
| `npm run build:fast` | build bez kontroli typów (brak indeksu Pagefind) |
| `npm run preview` | podgląd buildu |
| `npm start` | uruchomienie serwera produkcyjnego z `dist/server/entry.mjs` |
| `npm run check` | tylko kontrola typów i składni Astro |

## Struktura katalogów

```
src/
  pages/            trasy serwisu (PL) + /en + /api
  layouts/Base.astro  szablon główny (meta, JSON-LD, nagłówek, stopka, zgody)
  components/       komponenty UI (nagłówek, galeria, oś czasu, mapa, formularze…)
  content/          treści redakcyjne (Markdown/YAML) zarządzane przez Keystatic
  data/             ustawienia fundacji i strony głównej (YAML)
  assets/           obrazy optymalizowane przez Astro
  lib/              logika: SEO/JSON-LD, formularze, ICS, nawigacja, CMS
  styles/global.css tokeny projektowe i style globalne
public/             pliki statyczne (favicon, manifest, pliki do pobrania)
data/               zgłoszenia z formularzy i newsletter (poza repozytorium)
docs/               dokumentacja projektu
keystatic.config.ts konfiguracja CMS (kolekcje, pola, panel)
```

## Dokumentacja

* [docs/REJESTR-DANYCH.md](docs/REJESTR-DANYCH.md) – dane wymagające uzupełnienia lub weryfikacji **(zacznij tutaj)**
* [docs/INSTRUKCJA-ADMINISTRATORA.md](docs/INSTRUKCJA-ADMINISTRATORA.md) – obsługa panelu CMS i publikacja treści
* [docs/DOKUMENTACJA-TECHNICZNA.md](docs/DOKUMENTACJA-TECHNICZNA.md) – architektura, model danych, API
* [docs/WDROZENIE-I-UTRZYMANIE.md](docs/WDROZENIE-I-UTRZYMANIE.md) – hosting, domena, kopie zapasowe, aktualizacje
* [docs/BEZPIECZENSTWO.md](docs/BEZPIECZENSTWO.md) – polityka bezpieczeństwa i ochrony danych
* [docs/ARCHITEKTURA-INFORMACJI.md](docs/ARCHITEKTURA-INFORMACJI.md) – mapa witryny i nawigacja
* [docs/STRATEGIA-SEO-GEO-AEO.md](docs/STRATEGIA-SEO-GEO-AEO.md) – widoczność w wyszukiwarkach i systemach AI
* [docs/STRATEGIA-TRESCI.md](docs/STRATEGIA-TRESCI.md) – plan redakcyjny na 12 miesięcy, pomysły na artykuły
* [docs/PLAN-ROZWOJU-36-MIESIECY.md](docs/PLAN-ROZWOJU-36-MIESIECY.md) – mapa drogowa
* [docs/RAPORT-DOSTEPNOSCI.md](docs/RAPORT-DOSTEPNOSCI.md), [docs/RAPORT-WYDAJNOSCI.md](docs/RAPORT-WYDAJNOSCI.md), [docs/RAPORT-SEO.md](docs/RAPORT-SEO.md) – raporty z testów

## Zasady redakcyjne

1. Nie publikujemy niezweryfikowanych faktów, dat, cytatów ani fotografii. Każde wydarzenie na osi czasu ma pole „zweryfikowano” i źródła.
2. Dane kontaktowe, rejestrowe, skład organów i numer rachunku pojawiają się na stronie dopiero po wpisaniu ich w panelu CMS.
3. Logotypy partnerów publikujemy wyłącznie po zaznaczeniu zgody w karcie partnera.
4. Zgłoszenia z formularzy i archiwum społecznego przechodzą moderację przed publikacją.
