# Rejestr danych wymagających uzupełnienia lub weryfikacji

Stan na: 13 grudnia 2026. Serwis został zbudowany tak, aby **nie publikować żadnych danych fikcyjnych**. Każda pozycja poniżej jest w serwisie obsłużona komunikatem „w przygotowaniu” / „do weryfikacji” albo w ogóle ukryta, dopóki nie zostanie uzupełniona.

Legenda priorytetów: **P1** – blokuje start produkcyjny, **P2** – potrzebne w pierwszym miesiącu, **P3** – rozwój.

## A. Dane fundacji (panel CMS → Ustawienia → Dane fundacji i kontakt)

| # | Dana | Gdzie w serwisie | Źródło weryfikacji | Priorytet |
| --- | --- | --- | --- | --- |
| A1 | Pełna nazwa statutowa (przyjęto roboczo „Fundacja im. Ezechiela Długosza”) | cały serwis, JSON-LD, stopka | statut, odpis KRS | P1 |
| A2 | Adres siedziby (ulica, kod, miasto, województwo) | stopka, /kontakt, /dokumenty-fundacji, JSON-LD | odpis KRS | P1 |
| A3 | Współrzędne siedziby (lat/lng) – uruchamiają mapę na /kontakt i przycisk „Wyznacz trasę” | /kontakt | pomiar w OpenStreetMap | P2 |
| A4 | Telefon kontaktowy | stopka, /kontakt | zarząd | P1 |
| A5 | Adres e-mail fundacji (publiczny) | stopka, /kontakt, polityki | zarząd | P1 |
| A6 | KRS | /dokumenty-fundacji, /kontakt, JSON-LD, moduł 1,5% | odpis KRS | P1 |
| A7 | NIP | /dokumenty-fundacji, /kontakt | odpis KRS / CEIDG | P1 |
| A8 | REGON | /dokumenty-fundacji, /kontakt | GUS | P1 |
| A9 | Rok założenia | /o-fundacji, /dokumenty-fundacji | akt notarialny / KRS | P2 |
| A10 | Numer rachunku bankowego i nazwa banku | /wesprzyj-fundacje | umowa z bankiem | P1 |
| A11 | Status OPP – jeśli nie potwierdzony, moduł 1,5% pozostaje ukryty | /wesprzyj-fundacje | wykaz OPP (NIW) | P2 |
| A12 | Profile w mediach społecznościowych (Facebook, Instagram, LinkedIn, YouTube) | nagłówek, stopka, /kontakt | zarząd | P2 |
| A13 | Logo fundacji (obecnie monogram zastępczy w `public/logo.svg` i `src/components/Logo.astro`) | nagłówek, stopka, OG, favicon | księga znaku | P2 |

## B. Patron i historia – weryfikacja merytoryczna

| # | Kwestia | Stan w serwisie | Co trzeba zrobić | Priorytet |
| --- | --- | --- | --- | --- |
| B1 | **Rozbieżność imion: fundacja nosi imię Ezechiela Długosza, a jedyne dostępne źródło (monografia P. A. Tusińskiego „Z Gardzienic na Wiejską”) dotyczy Wacława Długosza (1892–1967).** | Oś czasu zawiera narodziny i śmierć Wacława Długosza oznaczone „do weryfikacji”; strona patrona nie podaje biografii. | Ustalić, kim był Ezechiel Długosz, jego relację do Wacława Długosza (ten sam ród? inna osoba?) i czyją biografię opisuje portal. Dostarczyć źródła. | **P1** |
| B2 | Daty życia patrona (urodzenie, śmierć), miejsca | wpisy osi czasu `verified: false` | potwierdzić w monografii lub dokumentach metrykalnych; przełączyć „zweryfikowano” w CMS | P1 |
| B3 | Biografia patrona (/ezechiel-dlugosz/biografia) | strona z komunikatem „w opracowaniu” | opracować tekst na podstawie źródeł z przypisami | P1 |
| B4 | Fotografie patrona i rodziny | brak (celowo nie użyto żadnych) | pozyskać z rodziny/archiwów wraz z prawami do publikacji | P2 |
| B5 | Lokalizacja Starych Gardzienic (gmina, powiat, współrzędne) – potrzebna do mapy dziedzictwa | brak miejsc w kolekcji „miejsca” | zweryfikować w TERYT/OSM i wprowadzić w CMS | P2 |
| B6 | Historia regionu – teksty /historia-regionu i /historia/stare-gardzienice | szkielet z komunikatami „w opracowaniu” | opracować z historykiem; każdy akapit ze źródłem | P2 |
| B7 | Zdjęcia „dawniej i dziś” | brak par | wykonać fotografie współczesne, pozyskać archiwalne z prawami | P3 |
| B8 | Prawa do publikacji skanu monografii „Z Gardzienic na Wiejską” (Wydawnictwo SYCYNA, Radom 2005) | egzemplarz w archiwum oznaczony „prawa zastrzeżone”, bez pobierania | uzyskać zgodę wydawcy i autora; dopiero potem `downloadable: true` | P2 |
| B9 | OCR skanu monografii (176 stron) – pozwoli na wyszukiwanie w treści | brak warstwy tekstowej | wykonać OCR (np. Tesseract/ABBYY) po uzyskaniu praw | P3 |

## C. Organizacja fundacji

| # | Dana | Gdzie | Priorytet |
| --- | --- | --- | --- |
| C1 | Skład zarządu, rady fundacji, fundatorzy (kolekcja „Zespół i organy”) | /o-fundacji/zespol, /dokumenty-fundacji | P1 |
| C2 | Statut (PDF) – kolekcja „Dokumenty”, typ „statut”, pole „opublikowany” | /dokumenty-fundacji | P1 |
| C3 | Sprawozdania merytoryczne i finansowe (PDF) | /dokumenty-fundacji | P2 (po pierwszym roku) |
| C4 | Oferta partnerska (PDF, typ „oferta”) – uruchamia przycisk „Pobierz ofertę partnerską” | /wspolpraca | P2 |
| C5 | Partnerzy z pisemną zgodą na publikację logo (checkbox „zgoda”) | /wspolpraca, strona główna | P3 |
| C6 | Rzeczywiste projekty i wydarzenia (przykłady w CMS mają status „szkic” i nie są publikowane) | /projekty, /wydarzenia | P2 |
| C7 | Treść polityki prywatności: nazwa administratora, adres, e-mail IOD/kontaktowy, okresy retencji | /polityka-prywatnosci | P1 (przed startem formularzy) |
| C8 | Deklaracja dostępności: dane kontaktowe koordynatora, data publikacji | /deklaracja-dostepnosci | P1 |

## D. Konfiguracja techniczna (zmienne środowiskowe, patrz `.env.example`)

| # | Element | Stan | Co zrobić | Priorytet |
| --- | --- | --- | --- | --- |
| D1 | Domena **fundacjadlugosza.eu** | wpisana jako domyślny `SITE_URL` | zarejestrować/skierować DNS, certyfikat TLS (Let's Encrypt) | P1 |
| D2 | Hosting Node.js (VPS) | wybrano VPS 13.12.2026; pliki w `deploy/` gotowe | wykupić serwer (Ubuntu 24.04), uruchomić `deploy/install.sh`, ustawić DNS | P1 |
| D3 | Repozytorium Git (GitHub) – wymagane do pracy redakcji w panelu CMS na produkcji | **zrobione 13.12.2026**: https://github.com/Mienkowski/fundacja-dlugosza-portal (publiczne) | ochrona gałęzi `main` włączona; pozostaje tryb `KEYSTATIC_STORAGE=github` na serwerze | P1 |
| D4 | Aplikacja GitHub dla Keystatic (`KEYSTATIC_GITHUB_CLIENT_ID/SECRET`, `KEYSTATIC_SECRET`) | brak | utworzyć wg https://keystatic.com/docs/github-mode | P1 |
| D5 | SMTP i `FORMS_RECIPIENT_EMAIL` – do czasu konfiguracji zgłoszenia zapisują się tylko w `data/zgloszenia/` | brak | konto pocztowe fundacji lub usługa transakcyjna | P1 |
| D6 | Operator płatności (BLIK/karty, darowizny cykliczne) – przycisk „Wpłać online” nieaktywny | brak | umowa z operatorem (np. Przelewy24, PayU, Stripe, Tpay), integracja w `/wesprzyj-fundacje` | P2 |
| D7 | Analityka (`PUBLIC_ANALYTICS_PROVIDER` = `ga4` lub `matomo`) – ładowana wyłącznie po zgodzie | brak | wybrać narzędzie; rekomendacja: Matomo/Plausible (mniej danych osobowych) | P3 |
| D8 | Google Search Console i Bing Webmaster – zgłoszenie sitemap | brak | po starcie domeny | P2 |
| D9 | Wersja angielska – obecnie jedna strona /en; hreflang tylko dla niej | częściowo | tłumaczenia kluczowych stron, dopiero wtedy rozszerzenie hreflang | P3 |
| D10 | Kopie zapasowe katalogu `data/` (zgłoszenia, newsletter) | brak | zadanie cron na serwerze | P1 |
| D11 | Asystent AI (RAG) – zaplanowany w roadmapie, nieobecny w kodzie | brak | wymaga zweryfikowanego korpusu treści i budżetu na API | P3 |

## E. Zdjęcia i multimedia

| # | Element | Stan |
| --- | --- | --- |
| E1 | Zdjęcie hero na stronie głównej (katalog `src/assets/strona-glowna/`, pole w CMS „Strona główna”) | brak – wyświetlany jest gradient zastępczy |
| E2 | Zdjęcia do galerii (poza okładką i stroną redakcyjną monografii) | brak |
| E3 | Zdjęcia zespołu | brak |
| E4 | Obraz OG (`public/og-default.png`) – wygenerowany graficznie z nazwą fundacji | do zastąpienia docelowym po przyjęciu logo |

## Procedura uzupełniania

1. Dane A, C7, C8 wpisuje osoba z zarządu w panelu CMS – żadna zmiana w kodzie nie jest potrzebna.
2. Weryfikację B prowadzi historyk/redaktor; każdy wpis osi czasu przełącza „zweryfikowano” dopiero po podaniu źródła.
3. Konfigurację D wykonuje administrator techniczny według `WDROZENIE-I-UTRZYMANIE.md`.
4. Po uzupełnieniu pozycji P1 wykonać `npm run build` i przejrzeć listę kontrolną z `WDROZENIE-I-UTRZYMANIE.md` przed startem.
