# Plan rozwoju portalu – 36 miesięcy

Horyzont: grudzień 2026 – grudzień 2029. Plan zakłada rozwój etapowy, uzależniony od uzupełnienia danych (rejestr) i budżetu.

## Etap 0 – Start (miesiące 0–3)

**Cel:** publiczne uruchomienie serwisu z prawdziwymi danymi.

- uzupełnienie pozycji P1 z rejestru danych (dane rejestrowe, kontakt, polityki, organy, statut)
- rozstrzygnięcie kwestii patrona (Ezechiel/Wacław Długosz) i publikacja zweryfikowanej sylwetki
- domena fundacjadlugosza.eu, hosting, HTTPS, kopie zapasowe, monitoring
- CMS w trybie GitHub, szkolenie 2–3 redaktorów (2 h)
- Search Console, Bing, sitemap; profil Google Business
- formularze i newsletter w pełni działające (SMTP)

**Miernik:** serwis online, 0 komunikatów „w przygotowaniu” na stronach kontaktu i dokumentów.

## Etap 1 – Fundamenty treści (miesiące 3–12)

- biografia patrona z przypisami, oś czasu ≥ 25 zweryfikowanych wpisów
- historia Starych Gardzienic, ≥ 10 miejsc na mapie dziedzictwa ze współrzędnymi
- archiwum cyfrowe: pierwsze 100 obiektów z pełnymi metadanymi; uzyskanie zgód na skan monografii, OCR
- archiwum społeczne: procedura przyjęcia materiałów, pierwsze 20 relacji
- galeria ≥ 50 zdjęć z prawami, 5 par „dawniej i dziś”
- płatności online (operator, darowizny cykliczne), 1,5 % po uzyskaniu statusu OPP
- analityka po zgodzie (Matomo/Plausible), kwartalny raport odwiedzin
- wersja angielska: strona główna + patron + o fundacji + archiwum (hreflang rozszerzony)
- audyt dostępności z udziałem użytkowników (min. 3 osoby z niepełnosprawnościami)

**Miernik:** ≥ 24 aktualności, 100 obiektów, 200 subskrybentów newslettera.

## Etap 2 – Pogłębienie (miesiące 12–24)

- **Asystent AI (RAG)** na zweryfikowanym korpusie: biografia, oś czasu, archiwum, FAQ; odpowiedzi z cytowaniem źródeł, bez generowania faktów poza korpusem; jasne oznaczenie „odpowiedź wygenerowana”
- pełnotekstowe wyszukiwanie w OCR dokumentów archiwum (indeks Pagefind rozszerzony lub Meilisearch)
- IIIF/Mirador dla przeglądania skanów wysokiej rozdzielczości, eksport metadanych (Dublin Core, schema.org) i API publiczne archiwum
- mapa historyczna: nakładki map archiwalnych (WIG, Mapa Kwatermistrzostwa) z suwakiem przezroczystości
- drzewa genealogiczne rodzin regionu (za zgodą, GEDCOM → wizualizacja)
- program edukacyjny: pakiety dla szkół, ścieżka „młody archiwista”
- cykliczne wydarzenia online (webinary) z nagraniami w serwisie
- Wikidata/Wikipedia: utworzenie lub uzupełnienie haseł o patronie i miejscowości (zgodnie z zasadami encyklopedyczności)

**Miernik:** 500 obiektów, 50 relacji, asystent odpowiada na 80 % pytań testowych z cytowaniem.

## Etap 3 – Sieć i trwałość (miesiące 24–36)

- współpraca z archiwami państwowymi i muzeami: wymiana metadanych, linki do zasobów (szukajwarchiwach.gov.pl, Polona)
- publikacja cyfrowa: reedycja lub e-book monografii (jeśli prawa), własne wydawnictwa z ISBN/DOI
- aplikacja terenowa (PWA) „Szlak dziedzictwa” – trasy, audioprzewodnik, QR w terenie
- wolontariat zdalny: crowdsourcing transkrypcji dokumentów (np. FromThePage lub własny moduł)
- archiwizacja długoterminowa (kopie w Archiwum Cyfrowym zewnętrznym, formaty PDF/A, TIFF)
- ewaluacja: badanie użytkowników, raport wpływu, aktualizacja strategii na kolejne 3 lata
- przegląd technologii: migracja do nowych wersji Astro/Keystatic, ocena hostingu

**Miernik:** 2000 obiektów, 10 partnerów instytucjonalnych, 5000 unikalnych użytkowników miesięcznie.

## Zasoby i budżet (orientacyjnie, rocznie)

| Pozycja | Etap 0–1 | Etap 2–3 |
| --- | --- | --- |
| Hosting, domena, kopie | 600–1200 zł | 1500–3000 zł (większe pliki, IIIF) |
| Operator płatności | prowizje | prowizje |
| Narzędzia (newsletter, analityka self-host) | 0–600 zł | 600–1500 zł |
| Asystent AI (API) | – | 1200–4000 zł |
| Digitalizacja (sprzęt jednorazowo) | 3000–8000 zł | konserwacja |
| Prace redakcyjne i rozwój | wolontariat/granty | granty (NIW, MKiDN „Kultura cyfrowa”, fundusze regionalne) |

## Ryzyka

| Ryzyko | Mitygacja |
| --- | --- |
| Brak weryfikacji biografii patrona | nie publikujemy; priorytet kwerendy w etapie 0 |
| Prawa do materiałów archiwalnych | pole „prawa” i „do pobrania” w CMS, zgody pisemne |
| Odejście jedynego administratora | dokumentacja, dwa konta administracyjne, sekrety w menedżerze haseł zarządu |
| Spam formularzy | limity, honeypot; opcja ALTCHA/Turnstile |
| Halucynacje asystenta AI | RAG tylko na korpusie, cytowania, testy regresyjne pytań |
