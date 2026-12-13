# Raport dostępności (WCAG 2.2 AA)

Data: 13 grudnia 2026. Zakres: build produkcyjny, 42 strony. Metody: audyt automatyczny Lighthouse/axe (strona główna, kontakt, galeria, archiwum, artykuł), kontrola kodu źródłowego, test ręczny w przeglądarce (klawiatura, menu mobilne, lightbox, panel dostępności, formularz). Nie przeprowadzono jeszcze testów z użytkownikami ani z czytnikiem ekranu (NVDA/VoiceOver) – zaplanowane przed startem produkcyjnym (rejestr: etap 1 roadmapy).

## Wynik automatyczny

| Strona | Lighthouse Dostępność | Uwagi |
| --- | --- | --- |
| `/` | 100 | po poprawce kontrastu etykiet złotych |
| `/kontakt` | 100 | po poprawce nazwy dostępnej przełącznika języka |
| `/galeria` | 100 | po dodaniu `href` do linku w lightboxie |
| `/archiwum-cyfrowe`, artykuł | 97 → 100 | te same komponenty |

Kontrola całego buildu: każda strona ma dokładnie jeden `<h1>`, unikalny `<title>` i `description`; wszystkie `<img>` mają atrybut `alt` (puste dla okładek dekoracyjnych obok tytułu).

## Zgodność z kryteriami (wybrane)

| Kryterium | Status | Realizacja |
| --- | --- | --- |
| 1.1.1 Treść nietekstowa | ✔ | ALT obowiązkowy w CMS (galeria, archiwum), ikony SVG `aria-hidden` |
| 1.3.1 Informacje i relacje | ✔ | semantyczne nagłówki, listy, `<nav>`, `<main>`, `<article>`, `<dl>` dla metadanych, `<fieldset>/<legend>` |
| 1.4.3 Kontrast (min.) | ✔ | złoto tekstowe zmienione na `#7a5f33` (4,7:1 na pergaminie, 6:1 na bieli); przyciski ≥ 4,5:1; tryb wysokiego kontrastu dodatkowo |
| 1.4.4 Zmiana rozmiaru tekstu | ✔ | jednostki `rem`, 3 poziomy w panelu dostępności, zoom 200 % bez utraty treści |
| 1.4.10 Dopasowanie do szerokości | ✔ | układ jednokolumnowy od 375 px, bez przewijania poziomego (test 375×812) |
| 1.4.11 Kontrast elementów nietekstowych | ✔ | obramowania pól `graphite-300` na bieli ≥ 3:1, fokus 3 px złoty |
| 1.4.12 Odstępy w tekście | ✔ | brak stałych wysokości dla tekstu |
| 1.4.13 Treść pod kursorem/fokusem | ✔ | menu rozwijane zamykane Esc, nie zasłania |
| 2.1.1 Klawiatura | ✔ | wszystkie interakcje przyciskami/linkami; lightbox `<dialog>` z pułapką fokusu i Esc; suwak dawniej/dziś to `<input type="range">` |
| 2.1.2 Brak pułapki | ✔ | dialog zwraca fokus do elementu otwierającego |
| 2.2.2 Pauza, zatrzymanie | ✔ | brak automatycznych karuzel; animacje wejścia jednorazowe, wyłączane `prefers-reduced-motion` |
| 2.4.1 Pomijanie bloków | ✔ | link „Przejdź do treści” → `<main tabindex="-1">` |
| 2.4.2 Tytuły stron | ✔ | szablon „Strona – Fundacja im. Ezechiela Długosza” |
| 2.4.3 Kolejność fokusu | ✔ | DOM = kolejność wizualna; menu mobilne zamyka się przy ucieczce fokusu |
| 2.4.4 Cel linku | ✔ | linki „Czytaj więcej” z `aria-label` rozszerzonym o tytuł wpisu |
| 2.4.6 Nagłówki i etykiety | ✔ | etykiety nad polami, `<legend>` dla grup |
| 2.4.7 Widoczny fokus | ✔ | `:focus-visible` 3 px złoty obrys z odstępem |
| 2.4.11 Fokus nie zasłonięty (2.2) | ✔ | sticky nagłówek 4,5 rem; `scroll-padding-top` ustawione |
| 2.5.3 Etykieta w nazwie | ✔ | nazwy dostępne zawierają widoczny tekst (poprawka przełącznika języka) |
| 2.5.7 Ruchy przeciągania (2.2) | ✔ | suwak dawniej/dziś obsługiwany klawiaturą; swipe w lightboxie ma przyciski |
| 2.5.8 Rozmiar celu (2.2) | ✔ | przyciski ikon 40–44 px, odstępy ≥ 24 px w menu |
| 3.1.1 Język strony | ✔ | `lang="pl"`, `/en` – `lang="en"` |
| 3.2.3 Spójna nawigacja | ✔ | ten sam nagłówek i stopka |
| 3.3.1 Identyfikacja błędu | ✔ | komunikaty inline pod polem, `aria-describedby`, fokus na pierwszym błędzie, `role="status"` dla sukcesu |
| 3.3.2 Etykiety lub instrukcje | ✔ | wymagane pola oznaczone `*` i `required`, teksty pomocnicze |
| 3.3.7 Powtarzalne wprowadzanie (2.2) | ✔ | formularze jednoetapowe |
| 3.3.8 Dostępne uwierzytelnianie (2.2) | ✔ | brak CAPTCHA; honeypot niewidoczny i niedostępny dla AT |
| 4.1.2 Nazwa, rola, wartość | ✔ | `aria-expanded`, `aria-controls`, `aria-pressed` dla filtrów, `aria-current` w okruszkach |
| 4.1.3 Komunikaty o stanie | ✔ | `aria-live` dla wyników filtrowania i formularzy |

## Funkcje wspierające

* Panel dostępności w nagłówku: rozmiar tekstu (3 poziomy), tryb wysokiego kontrastu; ustawienia zapamiętywane i przywracane przed renderem (bez migotania).
* Deklaracja dostępności pod `/deklaracja-dostepnosci` (do uzupełnienia o dane koordynatora i datę – rejestr C8).
* Formularz kontaktowy ma temat „Dostępność serwisu”.

## Do zrobienia przed startem i po nim

1. Test z czytnikiem ekranu (NVDA + Firefox, VoiceOver + Safari) – zwłaszcza oś czasu, filtry archiwum, lightbox.
2. Test z użytkownikami z niepełnosprawnościami (min. 3 osoby) – etap 1 roadmapy.
3. Dokumenty PDF publikowane w `/dokumenty-fundacji` muszą być dostępne (tekstowe, z tagami); skany bez OCR oznaczać w opisie.
4. Materiały wideo (galeria, wydarzenia) – napisy i transkrypcje.
5. Przy wdrożeniu mapy (Leaflet) – alternatywa tekstowa (lista miejsc) jest już na stronie; sprawdzić obsługę klawiatury w markerach.
6. Aktualizować deklarację dostępności co roku (termin ustawowy: do 31 marca).
