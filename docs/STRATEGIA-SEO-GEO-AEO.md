# Strategia SEO, GEO i AEO

Cel: serwis **fundacjadlugosza.eu** ma być pierwszym i najbardziej wiarygodnym źródłem informacji o patronie, Starych Gardzienicach i działalności fundacji – zarówno w wyszukiwarkach, jak i w odpowiedziach generowanych przez systemy AI. Nie obiecujemy pozycji; budujemy warunki, w których są osiągalne.

## 1. Fundament techniczny (wdrożony)

| Element | Realizacja |
| --- | --- |
| Adresy | krótkie, bez polskich znaków, bez końcowego `/`, kanoniczne |
| Meta | unikalny `title` i `description` dla każdej strony, szablon „Tytuł – Fundacja im. Ezechiela Długosza” |
| Sitemap/robots | `/sitemap-index.xml` generowany przy buildzie; `robots.txt` blokuje `/keystatic`, `/api/`, `/dziekujemy` |
| Hreflang | tylko dla istniejącej pary PL/EN (`/` ↔ `/en`); rozszerzany wraz z tłumaczeniami |
| Open Graph / Twitter | obraz domyślny 1200×630 lub okładka wpisu |
| Dane strukturalne | `NGO`, `WebSite`+`SearchAction`, `BreadcrumbList`, `NewsArticle`, `Event`, `Person`, `FAQPage`, `CreativeWork/Book/Photograph`, `CollectionPage`, `ContactPage`, `DonateAction` – wyłącznie z danych zweryfikowanych i wypełnionych |
| RSS | `/aktualnosci/rss.xml` |
| Wydajność | strony statyczne, obrazy WebP responsywne, fonty własne, brak skryptów zewnętrznych przed zgodą |
| Dostępność | WCAG 2.2 AA jako warunek jakości treści (nagłówki, ALT, kontrast) |

## 2. Architektura słów kluczowych

| Klaster | Przykładowe frazy | Strona docelowa |
| --- | --- | --- |
| Marka | fundacja im. Ezechiela Długosza, fundacja Długosza | `/`, `/o-fundacji` |
| Patron | Ezechiel Długosz, Wacław Długosz Gardzienice, Długosz poseł, „Z Gardzienic na Wiejską” | `/ezechiel-dlugosz`, `/ezechiel-dlugosz/biografia`, `/publikacje/z-gardzienic-na-wiejska` |
| Miejsce | Stare Gardzienice historia, Gardzienice zabytki, historia gminy … (po weryfikacji lokalizacji) | `/historia/stare-gardzienice`, `/mapa-dziedzictwa` |
| Dziedzictwo | archiwum cyfrowe regionu, stare zdjęcia …, ruch ludowy historia lokalna | `/archiwum-cyfrowe`, `/historia-regionu` |
| Działania | wolontariat historia, digitalizacja dokumentów fundacja, lekcje historii lokalnej | `/wolontariat`, `/projekty` |
| Wsparcie | darowizna fundacja historyczna, 1,5 % podatku (po uzyskaniu OPP) | `/wesprzyj-fundacje` |

Uwaga: frazy dotyczące patrona wymagają uprzedniego rozstrzygnięcia kwestii Ezechiel/Wacław (rejestr danych B1) – do tego czasu nie tworzymy treści pozycjonujących na nazwisko.

## 3. GEO – optymalizacja pod wyszukiwarki generatywne

Systemy AI (Google AI Overviews, ChatGPT Search, Perplexity, Bing Copilot) cytują źródła, które są: jednoznaczne, strukturalne, datowane i spójne w wielu miejscach.

1. **Jedno źródło prawdy** – dane fundacji w jednym miejscu (ustawienia CMS) zasilają stopkę, kontakt, dokumenty i JSON-LD; żadnych rozbieżności między stronami.
2. **Encje** – patron (`Person`), fundacja (`NGO`), miejsca (`Place`), publikacje (`Book`) z identyfikatorami `@id` i powiązaniami (`sameAs` do Wikidata/VIAF – do dodania, gdy rekordy istnieją lub zostaną utworzone).
3. **Fakty w formie cytowalnej** – krótkie, datowane zdania z przypisem („Monografia *Z Gardzienic na Wiejską* ukazała się w 2005 r. w Radomiu [1]”), oś czasu z oznaczeniem weryfikacji.
4. **Strony odpowiedzi** – FAQ z `FAQPage`, sekcje „W skrócie” na początku artykułów, definicje w pierwszym akapicie.
5. **Aktualność** – daty publikacji i modyfikacji w `NewsArticle`, `dateModified` na stronach treściowych.
6. **Obecność poza serwisem** – spójny opis fundacji w Wikipedii/Wikidata (gdy fundacja spełni kryteria), KRS, bazach NGO (ngo.pl), Google Business Profile; linki z instytucji partnerskich i samorządu.
7. **Dostępność dla robotów AI** – `robots.txt` nie blokuje GPTBot/ClaudeBot/PerplexityBot (decyzja zarządu; obecnie domyślnie dozwolone), treści w HTML bez wymogu JS.

## 4. AEO – optymalizacja pod odpowiedzi

* Każdy artykuł historyczny odpowiada na jedno pytanie w tytule lub nagłówku H2 („Kim był …?”, „Kiedy powstały …?”).
* Tabele dla danych porównawczych (daty, liczby mieszkańców, zmiany nazw).
* Listy kroków w poradnikach (jak przekazać pamiątkę, jak zostać wolontariuszem) – kandydaci do fragmentów rozszerzonych.
* FAQ aktualizowane kwartalnie na podstawie pytań z formularza kontaktowego.
* Wewnętrzna wyszukiwarka (Pagefind) – analiza zapytań użytkowników (po dodaniu analityki) jako źródło nowych tematów.

## 5. Lokalnie

* Google Business Profile i Bing Places dla siedziby (po ustaleniu adresu), kategoria „Fundacja”/„Organizacja non-profit”.
* Spójny NAP (nazwa, adres, telefon) w serwisie, KRS, ngo.pl, mapach.
* Strony miejsc (`/mapa-dziedzictwa/[id]`) z `Place` i współrzędnymi – pozycjonowanie na nazwy miejscowości i obiektów.

## 6. Linki i partnerstwa

* Partnerzy instytucjonalni (muzea, biblioteki, uczelnie, gmina) – wzajemne linkowanie przy wspólnych projektach.
* Publikacje naukowe i popularnonaukowe cytujące archiwum (DOI dla większych opracowań – rozważyć Zenodo).
* Media lokalne – informacje prasowe przy wydarzeniach (sekcja „Media” w aktualnościach).

## 7. Pomiar

| Wskaźnik | Narzędzie | Cel po 12 mies. |
| --- | --- | --- |
| Zaindeksowane strony | Search Console | 100 % stron z sitemap |
| Kliknięcia/wyświetlenia organiczne | Search Console | wzrost m/m |
| Frazy brandowe na pozycji 1 | Search Console | wszystkie |
| Core Web Vitals | Search Console / PSI | wszystkie URL „dobre” |
| Cytowania w odpowiedziach AI | ręczny test 10 pytań kwartalnie | serwis wśród źródeł dla pytań o patrona |
| Zapisy do newslettera | `data/newsletter` | wg celów zarządu |

## 8. Czego nie robimy

* Nie kupujemy linków, nie publikujemy treści generowanych masowo bez redakcji.
* Nie używamy hreflang dla języków bez realnych tłumaczeń.
* Nie publikujemy danych strukturalnych z informacjami niepotwierdzonymi (puste pola są pomijane).
* Nie ładujemy skryptów śledzących przed zgodą.
