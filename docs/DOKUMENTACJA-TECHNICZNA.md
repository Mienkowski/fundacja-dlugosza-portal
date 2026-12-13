# Dokumentacja techniczna

## 1. Architektura

```
przeglądarka ──► Node.js (dist/server/entry.mjs, adapter @astrojs/node)
                 ├─ strony prerenderowane (HTML + zasoby z dist/client)
                 ├─ /api/formularz, /api/newsletter, /dziekujemy  (na żądanie)
                 └─ /keystatic, /api/keystatic (tylko gdy KEYSTATIC_ENABLED=true)
treści ──► src/content/*.md|yaml, src/data/*.yaml  (Keystatic ↔ Git)
zgłoszenia ──► data/zgloszenia, data/newsletter  (poza repozytorium)
```

* **Astro 7** w trybie domyślnym `static` z wybranymi trasami `prerender = false`. Wynik: ~45 statycznych stron HTML + minimalny serwer dla API.
* **Brak bazy danych.** Treści są wersjonowane w Git; zgłoszenia zapisywane do plików JSON (łatwa migracja do bazy w przyszłości).
* **React** jest używany wyłącznie przez panel Keystatic; strony publiczne nie ładują Reacta.
* **Skrypty klienckie** to małe moduły `<script>` w komponentach Astro (progressive enhancement: serwis działa bez JavaScriptu, poza galerią-lightboxem i mapą).

## 2. Wymagania

* Node.js ≥ 20.x (zalecane 22 LTS), npm ≥ 10.
* Pakiety natywne: `sharp` (optymalizacja obrazów) – instaluje się automatycznie na Linux x64/arm64, Windows, macOS.

## 3. Konfiguracja

| Plik | Rola |
| --- | --- |
| `astro.config.mjs` | adres `site` (z `SITE_URL`), adapter node, integracje (react, keystatic warunkowo, sitemap), i18n (pl domyślny, en), Tailwind przez Vite |
| `keystatic.config.ts` | definicje kolekcji/singletonów CMS i układ panelu |
| `src/content.config.ts` | schematy Zod kolekcji treści (walidacja na buildzie) |
| `src/middleware.ts` | nagłówki bezpieczeństwa i CSP |
| `src/styles/global.css` | tokeny projektowe (`@theme`), komponenty CSS, tryby dostępności |
| `tsconfig.json` | TypeScript strict, alias `@/*` |
| `.env` | zmienne środowiskowe (wzór: `.env.example`) |

### Zmienne środowiskowe

| Zmienna | Wymagana | Opis |
| --- | --- | --- |
| `SITE_URL` | tak | adres kanoniczny, np. `https://fundacjadlugosza.eu` |
| `KEYSTATIC_ENABLED` | nie | `true` włącza panel CMS na produkcji |
| `KEYSTATIC_STORAGE`, `PUBLIC_KEYSTATIC_STORAGE` | nie | `local` (dev) lub `github`; wersja `PUBLIC_` jest widoczna w przeglądarce (panel) i musi mieć tę samą wartość |
| `KEYSTATIC_GITHUB_REPO`, `PUBLIC_KEYSTATIC_GITHUB_REPO`, `KEYSTATIC_GITHUB_CLIENT_ID`, `KEYSTATIC_GITHUB_CLIENT_SECRET`, `KEYSTATIC_SECRET` | dla github | konfiguracja aplikacji GitHub |
| `FORMS_RECIPIENT_EMAIL` | tak (prod) | adres odbiorcy zgłoszeń |
| `SMTP_HOST`, `SMTP_PORT`, `SMTP_USER`, `SMTP_PASS` | tak (prod) | wysyłka e-mail; bez `SMTP_HOST` e-maile nie są wysyłane, zgłoszenia tylko zapisywane |
| `PAYMENTS_PROVIDER`, `PAYMENTS_PUBLIC_KEY` | nie | po ustawieniu aktywuje przycisk płatności online (integracja do dopisania w `wesprzyj-fundacje.astro`) |
| `PUBLIC_ANALYTICS_PROVIDER`, `PUBLIC_ANALYTICS_ID` | nie | `ga4` lub `matomo`; ładowane po zgodzie na statystyki |

## 4. Model treści

| Kolekcja | Ścieżka | Format | Kluczowe pola |
| --- | --- | --- | --- |
| aktualnosci | `src/content/aktualnosci/*.md` | md + frontmatter | title, category, date, author, excerpt, cover, gallery[{image,alt,caption}], videos[{title,url,file,poster,transcript}], sources[], tags[], draft |
| wydarzenia | `src/content/wydarzenia/*.md` | md | start, end, location{}, type, status, program[], registration, externalUrl, capacity, draft |
| projekty | `src/content/projekty/*.md` | md | status, category, start, end, goals[], results[], partners[], funding, gallery[], draft |
| publikacje | `src/content/publikacje/*.md` | md | author, publisher, year, isbn, series, pages, availability, cover |
| osCzasu | `src/content/os-czasu/*.md` | md | year, date, sortDate, track, verified, sources[], image |
| archiwum | `src/content/archiwum/*.md` | md | signature, type, date, dateText, author, place, people[], keywords[], rights, downloadable, image, file, relatedPublication |
| galeria | `src/content/galeria/*.yaml` | yaml | image, alt, caption, category, date, credit, license |
| miejsca | `src/content/miejsca/*.md` | md | kind, lat, lng, before/after, images[] |
| strony | `src/content/strony/*.md` | md | title, lead, cover, updated |
| zespol | `src/content/zespol/*.yaml` | yaml | organ, role, bio, photo, order |
| partnerzy | `src/content/partnerzy/*.yaml` | yaml | type, logo, url, consent |
| dokumenty | `src/content/dokumenty/*.yaml` | yaml | type, date, file, published |
| faq | `src/content/faq/*.md` | md (treść = odpowiedź) | question, order |
| ustawienia (singleton) | `src/data/ustawienia.yaml` | yaml | dane fundacji – czytane przez `src/lib/cms.ts` |
| stronaGlowna (singleton) | `src/data/strona-glowna.yaml` | yaml | teksty hero i sekcji |

Obrazy kolekcji trafiają do `src/assets/<kolekcja>/` i są przetwarzane przez `astro:assets` (WebP, srcset, lazy-loading). Pliki do pobrania – do `public/pliki/<kolekcja>/`.

## 5. Trasy

Pełna lista w `docs/ARCHITEKTURA-INFORMACJI.md`. Trasy dynamiczne:

| Plik | Generuje |
| --- | --- |
| `pages/aktualnosci/[id].astro`, `kategoria/[kat].astro`, `rss.xml.ts` | artykuły, kategorie, RSS |
| `pages/wydarzenia/[id].astro`, `[id].ics.ts`, `kalendarz.ics.ts` | wydarzenia, pliki ICS |
| `pages/projekty/[id].astro`, `publikacje/[id].astro`, `archiwum-cyfrowe/[id].astro`, `mapa-dziedzictwa/[id].astro` | karty obiektów |
| `pages/[strona].astro` | strony z kolekcji „strony” bez własnego pliku (polityki, regulaminy) |
| `pages/api/formularz.ts` (POST) | wspólny odbiór formularzy; pole `typ` ∈ kontakt, wolontariat, archiwum-spoleczne, partner, wydarzenie |
| `pages/api/newsletter.ts` (POST/GET) | zapis, potwierdzenie (`?potwierdz=token`), rezygnacja (`?rezygnacja=token`) |
| `pages/robots.txt.ts` | robots z linkiem do sitemap |

## 6. Formularze – przepływ

1. HTML `<form method="post" action="/api/formularz">` działa bez JS (odpowiedź: przekierowanie 303 na `/dziekujemy?typ=…` lub z powrotem z `?blad=`).
2. Z JS (`FormEnhance.astro`) – walidacja po stronie klienta, `fetch` z nagłówkiem `Accept: application/json`, komunikat inline, fokus na błędzie.
3. Serwer (`src/lib/forms.ts`): limit 8 zgłoszeń / 10 min / IP, honeypot (`firma`) + minimalny czas wypełnienia 2,5 s, walidacja pól, kontrola załączników (typ MIME, rozmiar ≤ 15 MB, maks. 5 plików), zapis JSON, e-mail do administratora i potwierdzenie do zgłaszającego.
4. Newsletter – double opt-in: token losowy 32 bajty, link potwierdzający ważny do kliknięcia, rezygnacja jednym kliknięciem.

## 7. SEO i dane strukturalne

`src/layouts/Base.astro` generuje: title (szablon `Strona – Fundacja`), description, canonical (bez końcowego `/`), robots, hreflang (gdy przekazano `alternates`), Open Graph + Twitter Card, RSS, manifest. JSON-LD (`src/lib/seo.ts`): `NGO` (dane z ustawień, tylko wypełnione pola), `WebSite` + `SearchAction`, `BreadcrumbList`, `NewsArticle`, `Event`, `Person`, `FAQPage`, `CreativeWork/Book/Photograph`, `CollectionPage`, `ContactPage`, `DonateAction`. Sitemap z `@astrojs/sitemap` (wykluczone `/keystatic`, `/api/*`; strony `noindex` nie trafiają do indeksu wyszukiwarki wewnętrznej).

## 8. Dostępność

* Tryb wysokiego kontrastu i rozmiar tekstu (panel w nagłówku) – atrybuty `data-contrast`, `data-textsize` na `<html>`, zapamiętane w `localStorage`, przywracane przed renderem (brak migotania).
* Link „Przejdź do treści”, `<main id="tresc" tabindex="-1">`, widoczny fokus (złoty obrys 3 px), `prefers-reduced-motion` wyłącza animacje.
* Komponenty z ARIA: menu rozwijane (`aria-expanded`, `aria-controls`), lightbox na `<dialog>` z pułapką fokusu, oś czasu i filtry jako przyciski `aria-pressed`, komunikaty formularzy `role="status"`/`aria-live`.

## 9. Wydajność

Fonty self-hosted (variable, `font-display: swap`), obrazy WebP z `srcset` i `sizes`, `loading="lazy"` poza hero, brak zewnętrznych skryptów przed zgodą, HTML kompresowany, CSS Tailwind w jednym pliku (tylko użyte klasy), Leaflet i Pagefind ładowane dynamicznie dopiero po interakcji.

## 10. Rozwój

```powershell
npm run dev          # http://localhost:4321, panel /keystatic
npm run check        # kontrola typów
npm run build        # pełny build + indeks Pagefind
npm run preview      # podgląd dist
```

Dodanie nowej kolekcji: 1) definicja w `keystatic.config.ts`, 2) schemat w `src/content.config.ts`, 3) strony w `src/pages/`, 4) etykiety w `src/lib/site.ts`.
