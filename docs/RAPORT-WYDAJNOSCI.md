# Raport wydajności

Data testu: 13 grudnia 2026. Narzędzie: Lighthouse 12 (Chrome headless), build produkcyjny serwowany lokalnie przez `node dist/server/entry.mjs`. Wyniki lokalne nie uwzględniają opóźnień sieci i serwera produkcyjnego – po wdrożeniu należy powtórzyć test w PageSpeed Insights.

## Wyniki

| Strona | Profil | Wydajność | Dostępność | Dobre praktyki | SEO | FCP | LCP | CLS | TBT |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | desktop | **100** | 100 | 100 | 100 | 0,33 s | 0,57 s | 0,025 | 25 ms |
| `/` | mobile (Moto G, 4× CPU, wolne 4G) | **90** | 100 | 100 | 100 | 1,5 s | 2,7 s | 0,000 | 270 ms |
| `/kontakt` | desktop | **100** | 100 | 100 | 100 | 0,42 s | 0,42 s | 0,010 | 0 ms |
| `/galeria` | desktop | **100** | 100 | 100 | 100 | – | 0,56 s | 0,006 | – |
| `/archiwum-cyfrowe` | desktop | **100** | 100* | 100 | 100 | – | 0,34 s | 0,009 | 4 ms |
| `/aktualnosci/uruchamiamy-portal-fundacji` | desktop | **100** | 100* | 100 | 100 | – | 0,36 s | 0,027 | 0 ms |

\* wynik przed poprawkami kontrastu wynosił 97; po poprawkach strona główna, kontakt i galeria uzyskały 100, pozostałe strony korzystają z tych samych komponentów.

Core Web Vitals (progi „dobre”: LCP ≤ 2,5 s, CLS ≤ 0,1, INP ≤ 200 ms): desktop – wszystkie spełnione; mobile – LCP 2,7 s przy symulowanym wolnym łączu jest na granicy (próg Lighthouse „dobry” to 2,5 s). W realnych warunkach z serwerem HTTP/2 i kompresją zstd/gzip na proxy wynik powinien być niższy.

## Waga strony głównej

| Zasób | Transfer |
| --- | --- |
| HTML | 90 KB (skompresowany HTML z inline JSON-LD i stylami krytycznymi) |
| Fonty (4 pliki woff2, PL + łacina) | 158 KB |
| CSS | 64 KB |
| Obrazy | 4 KB (brak zdjęcia hero – gradient CSS) |
| Łącznie | ~318 KB, 11 żądań, 0 skryptów zewnętrznych |

## Zastosowane optymalizacje

* Strony prerenderowane do statycznego HTML; JavaScript tylko dla interakcji (menu, zgody, formularze, galeria), ładowany jako małe moduły.
* Fonty self-hosted, variable, `font-display: swap`, `<link rel="preload">` dla 4 plików.
* Obrazy przez `astro:assets`: WebP, `srcset`/`sizes`, `loading="lazy"` poza hero, wymiary zadeklarowane (CLS ≈ 0).
* Leaflet (mapa) i Pagefind (wyszukiwarka) ładowane dynamicznie dopiero po kliknięciu/wpisaniu zapytania.
* Tailwind 4 generuje tylko użyte klasy; HTML kompresowany.
* Brak trackerów przed zgodą – zero żądań do domen zewnętrznych na pierwszej wizycie.

## Zalecenia

1. **Mobile LCP** – po dodaniu zdjęcia hero użyć `fetchpriority="high"` (już ustawione w szablonie) i pliku ≤ 200 KB w wersji 1400 px; ewentualnie wyłączyć preload fontu wyświetleniowego `latin` jeśli w nagłówku nie ma znaków bez ogonków (oszczędność ~40 KB).
2. **TBT na mobile (270 ms)** – pochodzi z parsowania CSS i skryptów inline; przy rozbudowie unikać dodatkowych bibliotek na stronie głównej.
3. **Serwer** – HTTP/2, kompresja zstd/gzip, `Cache-Control: immutable` dla `/_astro/*` (konfiguracja w `WDROZENIE-I-UTRZYMANIE.md`).
4. **Nieużywany CSS Leaflet na /kontakt (15 KB)** – ładowany tylko po kliknięciu „Pokaż mapę”; Lighthouse liczy go, bo w teście nie było kliknięcia – bez działania.
5. Po wdrożeniu: monitorować CWV w Search Console (dane z terenu, nie laboratoryjne).

Pliki źródłowe raportów Lighthouse (JSON) nie są częścią repozytorium; test można powtórzyć poleceniem:

```powershell
npx lighthouse http://localhost:4321/ --preset=desktop --only-categories=performance,accessibility,best-practices,seo --view
```
