# Instrukcja administratora i redaktora

Panel zarządzania treścią (Keystatic) jest dostępny pod adresem `/keystatic` – lokalnie zawsze, na produkcji tylko gdy w konfiguracji ustawiono `KEYSTATIC_ENABLED=true` razem z trybem GitHub (logowanie kontem GitHub z dostępem do repozytorium).

## 1. Jak działa publikacja

Treści są plikami Markdown i YAML w katalogu `src/content` oraz `src/data`. Panel edytuje te pliki. Każdy zapis w trybie GitHub to **commit w repozytorium**, a serwis jest przebudowywany automatycznie (CI/CD, patrz `WDROZENIE-I-UTRZYMANIE.md`). Dzięki temu:

* pełna historia zmian i możliwość cofnięcia każdej edycji (`git revert`),
* brak bazy danych, którą można by zaatakować,
* przegląd zmian przed publikacją przez gałęzie i pull requesty.

### Role i proces akceptacji

Keystatic nie ma własnego systemu ról – role realizuje GitHub:

| Rola | Uprawnienie w GitHub | Co może |
| --- | --- | --- |
| Redaktor | zapis tylko do własnych gałęzi (ochrona gałęzi `main`) | tworzy i edytuje treści; zmiany trafiają do pull requestu |
| Moderator / redaktor naczelny | zatwierdzanie pull requestów | przegląda zmiany, akceptuje publikację (merge do `main`) |
| Administrator | pełny dostęp do repozytorium i serwera | konfiguracja, zmienne środowiskowe, kopie zapasowe |

Ochrona gałęzi `main` jest włączona (13.12.2026): wymagane jedno zatwierdzenie pull requestu, nieaktualne zatwierdzenia są odrzucane po nowych zmianach, wszystkie wątki dyskusji muszą być rozwiązane, zakaz wymuszonego pushu i usunięcia gałęzi. Reguły nie obejmują właściciela repozytorium (administratora), który może wypychać bezpośrednio – do czasu dołączenia drugiej osoby zatwierdzającej jest to konieczne, potem warto włączyć opcję „Do not allow bypassing” w ustawieniach gałęzi. W panelu Keystatic przełącznik gałęzi znajduje się w górnym pasku – redaktor pracuje na gałęzi np. `redakcja/aktualnosci-styczen`, a następnie klika „Create pull request”.

## 2. Sekcje panelu

### Redakcja
* **Aktualności** – tytuł, kategoria (fundacja, historia, projekty, wydarzenia, edukacja, publikacje, współpraca, media), data, autor, zajawka, zdjęcie główne + ALT, treść, galeria zdjęć, filmy, źródła, tagi, przełącznik „szkic”. Szkice nie są publikowane ani umieszczane w sitemap.
  * **Treść** – edytor z nagłówkami, listami, cytatami i linkami. Przycisk „Image” (ikona obrazka na pasku) wstawia zdjęcie w dowolnym miejscu tekstu; plik trafia do `public/obrazy/aktualnosci/`. Każde zdjęcie w treści musi mieć ALT.
  * **Galeria zdjęć** – lista zdjęć (pole „Dodaj”) z ALT (obowiązkowy) i podpisem; wyświetlane pod artykułem jako siatka z powiększaniem i przeglądaniem strzałkami. Zdjęcia trafiają do `src/assets/aktualnosci/` i są automatycznie optymalizowane.
  * **Filmy** – tytuł oraz link do YouTube lub Vimeo **albo** plik MP4 (do ok. 100 MB, zapisany w `public/pliki/filmy/`). Film z YouTube/Vimeo ładuje się dopiero po zgodzie czytelnika na „media zewnętrzne” lub po kliknięciu „Załaduj film”; plik MP4 odtwarza się od razu. Opcjonalnie kadr (plakat) i transkrypcja – zalecana ze względu na dostępność.
* **Wydarzenia** – data początku i końca, miejsce (nazwa, adres, online), typ, status (planowane / odwołane / zakończone), program (lista punktów godzina–tytuł), rejestracja (formularz wbudowany lub link zewnętrzny), limit miejsc. Każde wydarzenie ma automatycznie plik ICS i wpis w kalendarzu `/wydarzenia/kalendarz.ics`.
* **Projekty** – status (planowany, w realizacji, zakończony), kategoria, zakres dat, cele, rezultaty, partnerzy, finansowanie, galeria.
* **Publikacje** – autor, wydawca, rok, ISBN, seria, liczba stron, dostępność (dostępna, wyczerpana, w archiwum, online), okładka.

### Historia
* **Oś czasu** – rok lub pełna data, data sortująca, ścieżka (patron, region, Polska, fundacja), opis, źródła, **pole „zweryfikowano”**. Niezweryfikowane wpisy wyświetlają się z oznaczeniem „do weryfikacji”. Nie publikujemy dat bez źródła.
* **Archiwum cyfrowe** – sygnatura (np. FED/DOK/0001), typ (dokument, fotografia, list, mapa, nagranie, film, publikacja, obiekt), datowanie, autor, miejsce, osoby, słowa kluczowe, opis fizyczny, proweniencja, prawa (domena publiczna, CC BY, CC BY-SA, CC BY-NC, prawa zastrzeżone, do ustalenia), **„do pobrania”** – zaznaczyć wyłącznie po potwierdzeniu praw. Podgląd (obraz) i plik źródłowy.
* **Galeria** – zdjęcie, podpis, ALT (obowiązkowy), kategoria, data, autor/źródło, licencja.
* **Miejsca** – punkt na mapie dziedzictwa (nazwa, rodzaj, współrzędne, opis, zdjęcia dawniej/dziś).
* **Strony** – treści statyczne (O fundacji, patron, biografia, historia regionu, polityki). Dodanie nowej strony tworzy automatycznie adres `/<identyfikator>`.

### Fundacja
* **Zespół i organy** – imię i nazwisko, organ (zarząd, rada, fundatorzy, zespół, wolontariusze), funkcja, bio, zdjęcie, kolejność.
* **Partnerzy** – nazwa, typ, logo, link, **„zgoda na publikację”** – bez zaznaczenia partner nie pojawia się na stronie.
* **Dokumenty** – typ (statut, sprawozdanie merytoryczne, finansowe, regulamin, polityka, uchwała, oferta partnerska, inne), data, plik PDF, **„opublikowany”**.
* **Pytania i odpowiedzi** – kolejność, pytanie, odpowiedź (źródło danych strukturalnych FAQ).

### Ustawienia
* **Dane fundacji i kontakt** – nazwa, slogan, misja, adres i współrzędne, telefon, e-mail, KRS, NIP, REGON, rachunek bankowy, status OPP, media społecznościowe, rok założenia. **Pusta wartość = element ukryty na stronie** (zamiast niego komunikat „w przygotowaniu”).
* **Strona główna** – nagłówki i teksty sekcji, zdjęcie hero (katalog `src/assets/strona-glowna/`) z ALT i podpisem źródła.

## 3. Dobre praktyki redakcyjne

1. **Tekst alternatywny (ALT)** – zawsze opisowy („Okładka monografii z fotografią W. Długosza”), nie „zdjęcie”.
2. **Nagłówki** – w treści używać poziomów od `##` w dół (`#` jest tytułem strony).
3. **Lead** – jedno, dwa zdania; pojawia się w wynikach wyszukiwania i mediach społecznościowych.
4. **Źródła** – każdy artykuł historyczny ma listę źródeł; każda data na osi czasu – źródło i przełącznik weryfikacji.
5. **Zdjęcia** – maks. 2500 px dłuższego boku, JPG/WebP; serwis sam generuje warianty responsywne. Zdjęcia osób tylko ze zgodą na publikację.
6. **Pliki PDF** – nazwy bez polskich znaków i spacji (np. `statut-2026.pdf`), tekstowe (nie skany bez OCR), jeśli to możliwe.
7. **Prawa autorskie** – przed publikacją zdjęć archiwalnych ustalić licencję; w razie wątpliwości wybrać „do ustalenia” i nie zaznaczać „do pobrania”.

## 4. Zgłoszenia z formularzy i newsletter

* Zgłoszenia (kontakt, wolontariat, archiwum społeczne, partner, rejestracja na wydarzenie) są wysyłane e-mailem na `FORMS_RECIPIENT_EMAIL` **oraz** zapisywane na serwerze w `data/zgloszenia/<typ>/<data>-<id>.json` wraz z załącznikami.
* Archiwum społeczne: zgłoszenie z materiałem przechodzi moderację – opiekun archiwum kontaktuje się z darczyńcą, ustala prawa i dopiero wtedy tworzy wpis w kolekcji „Archiwum cyfrowe”.
* Newsletter: subskrybenci w `data/newsletter/subskrybenci.json`; potwierdzeni (double opt-in) mają pole `confirmedAt`. Wysyłka biuletynu odbywa się zewnętrznym narzędziem – eksport listy: wszystkie wpisy z `confirmedAt` i bez `unsubscribedAt`.
* Dane osobowe ze zgłoszeń usuwać zgodnie z okresami retencji opisanymi w polityce prywatności (sugerowane: kontakt 12 miesięcy, rekrutacja wolontariuszy 24 miesiące, archiwum społeczne – do zakończenia procedury przyjęcia).

## 5. Czynności okresowe

| Częstość | Zadanie |
| --- | --- |
| tygodniowo | przegląd `data/zgloszenia/`, odpowiedzi na kontakt, moderacja archiwum społecznego |
| miesięcznie | aktualności (min. 2), aktualizacja wydarzeń, kontrola uszkodzonych linków (Search Console) |
| kwartalnie | przegląd raportów Search Console, aktualizacja pakietów (`npm outdated`), test formularzy |
| rocznie | sprawozdania do /dokumenty-fundacji, aktualizacja deklaracji dostępności, przegląd polityki prywatności |

## 6. Najczęstsze problemy

* **Nie widzę panelu na produkcji** – sprawdź `KEYSTATIC_ENABLED=true` i konfigurację GitHub w `.env`; panel celowo nie działa w trybie `local` na serwerze.
* **Dodałem zdjęcie, a strona pokazuje błąd buildu** – zdjęcie musi być w katalogu kolekcji (`src/assets/<kolekcja>/`); sprawdź rozszerzenie (jpg, jpeg, png, webp, avif).
* **Wpis nie pojawia się na stronie** – sprawdź przełącznik „szkic” (aktualności, wydarzenia, projekty), „opublikowany” (dokumenty) lub „zgoda” (partnerzy).
* **Mapa nie wyświetla się** – w ustawieniach brak współrzędnych lub użytkownik nie wyraził zgody na treści zewnętrzne (przycisk „Pokaż mapę”).
