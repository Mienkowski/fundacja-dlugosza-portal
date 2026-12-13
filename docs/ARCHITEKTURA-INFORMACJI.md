# Architektura informacji i mapa witryny

## 1. Nawigacja główna (nagłówek)

| Pozycja | Adres | Podmenu |
| --- | --- | --- |
| Strona główna | `/` | – |
| O fundacji | `/o-fundacji` | Misja i cele, Zespół i organy, Dokumenty i sprawozdania, Pytania i odpowiedzi |
| Patron | `/ezechiel-dlugosz` | Sylwetka, Biografia, Oś czasu, Publikacje |
| Historia i dziedzictwo | `/historia-regionu` | Historia regionu, Stare Gardzienice, Mapa dziedzictwa, Dawniej i dziś |
| Działalność | `/projekty` | Projekty, Aktualności, Wydarzenia, Galeria |
| Archiwum | `/archiwum-cyfrowe` | Archiwum cyfrowe, Archiwum społeczne, Publikacje |
| Współpraca | `/wspolpraca` | Partnerzy, Wolontariat, Wesprzyj fundację |
| Kontakt | `/kontakt` | – |

Elementy stałe nagłówka: wyszukiwarka (`/szukaj`), przełącznik języka (PL/EN), ustawienia dostępności (kontrast, rozmiar tekstu), ikony mediów społecznościowych (gdy skonfigurowane), przycisk „Wesprzyj fundację”.

## 2. Pełna lista adresów

### Strony główne i instytucjonalne
| Adres | Treść | Źródło danych |
| --- | --- | --- |
| `/` | strona główna | singleton Strona główna, kolekcje |
| `/en` | wersja angielska (landing) | statyczna |
| `/o-fundacji` | misja, cele, wartości, liczby | strony/o-fundacji, ustawienia |
| `/o-fundacji/zespol` | zarząd, rada, zespół, wolontariusze | zespol |
| `/o-fundacji/pytania-i-odpowiedzi` | FAQ (+ FAQPage JSON-LD) | faq |
| `/dokumenty-fundacji` | dane rejestrowe, organy, statut, sprawozdania | ustawienia, zespol, dokumenty |
| `/kontakt` | dane kontaktowe, mapa, formularz | ustawienia |

### Patron i historia
| Adres | Treść |
| --- | --- |
| `/ezechiel-dlugosz` | sylwetka patrona, oś czasu w skrócie, publikacje |
| `/ezechiel-dlugosz/biografia` | biografia (strony/biografia) |
| `/os-czasu` | interaktywna oś czasu z filtrami ścieżek |
| `/historia-regionu` | historia regionu |
| `/historia/stare-gardzienice` | miejscowość patrona |
| `/historia/dawniej-i-dzis` | porównania zdjęć (suwak) |
| `/mapa-dziedzictwa`, `/mapa-dziedzictwa/[id]` | mapa i karty miejsc |

### Działalność
| Adres | Treść |
| --- | --- |
| `/projekty`, `/projekty/[id]` | projekty z filtrami statusu i kategorii |
| `/aktualnosci`, `/aktualnosci/[id]`, `/aktualnosci/kategoria/[kat]`, `/aktualnosci/rss.xml` | aktualności |
| `/wydarzenia`, `/wydarzenia/[id]`, `/wydarzenia/archiwum`, `/wydarzenia/[id].ics`, `/wydarzenia/kalendarz.ics` | kalendarz wydarzeń |
| `/galeria` | galeria z lightboxem i filtrami |

### Archiwum
| Adres | Treść |
| --- | --- |
| `/archiwum-cyfrowe`, `/archiwum-cyfrowe/[id]` | wyszukiwanie po dacie, autorze, miejscu, osobie, słowie kluczowym, typie; karty z metadanymi, prawami i cytowaniem |
| `/archiwum-spoleczne` | społeczne archiwum pamięci – zasady i formularz zgłoszenia |
| `/publikacje`, `/publikacje/[id]` | publikacje fundacji i o patronie |

### Współpraca i wsparcie
| Adres | Treść |
| --- | --- |
| `/wspolpraca` | formy współpracy, partnerzy (za zgodą), formularz propozycji |
| `/wolontariat` | obszary wolontariatu, formularz |
| `/wesprzyj-fundacje` | darowizny (kwoty, cykliczność, cel), przelew, 1,5 % (gdy OPP), inne formy |

### Techniczne i prawne
| Adres | Treść |
| --- | --- |
| `/szukaj` | wyszukiwarka Pagefind |
| `/mapa-witryny` | mapa witryny dla użytkowników |
| `/polityka-prywatnosci`, `/polityka-cookies`, `/deklaracja-dostepnosci`, `/regulamin-archiwum-spolecznego` | strony prawne (kolekcja strony) |
| `/dziekujemy?typ=…` | potwierdzenie wysłania formularza (noindex) |
| `/404` | strona błędu |
| `/robots.txt`, `/sitemap-index.xml`, `/site.webmanifest` | pliki techniczne |
| `/api/formularz`, `/api/newsletter` | API formularzy |
| `/keystatic` | panel CMS (wyłączony publicznie) |

## 3. Stopka (mega footer)

Kolumny: Fundacja (O fundacji, Zespół, Dokumenty, FAQ, Kontakt), Historia (Patron, Biografia, Oś czasu, Historia regionu, Mapa dziedzictwa, Archiwum), Informacje (Aktualności, Wydarzenia, Projekty, Publikacje, Galeria, Wolontariat, Współpraca, Wesprzyj), Prawne (Polityka prywatności, Cookies, Deklaracja dostępności, Regulamin archiwum, Mapa witryny) + dane kontaktowe i rejestrowe (gdy uzupełnione), newsletter, ustawienia prywatności.

## 4. Zasady adresów

* Małe litery, bez polskich znaków, słowa rozdzielane myślnikiem, bez końcowego ukośnika.
* Identyfikator wpisu = nazwa pliku w CMS (slug) – zmiana po publikacji wymaga przekierowania 301 (na proxy).
* Wersja angielska pod prefiksem `/en/…`; polska bez prefiksu.
