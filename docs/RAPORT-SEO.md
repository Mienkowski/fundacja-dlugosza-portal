# Raport SEO techniczne

Data: 13 grudnia 2026. Zakres: build produkcyjny (42 strony HTML + RSS, ICS, sitemap, robots) dla domeny `https://fundacjadlugosza.eu`.

## Wynik

| Kontrola | Wynik |
| --- | --- |
| Lighthouse SEO (`/`, `/kontakt`, `/galeria`, `/archiwum-cyfrowe`, artykuł) | **100** każda |
| Unikalne `<title>` | 42/42 |
| Unikalne `meta description` | 42/42 |
| Dokładnie jeden `<h1>` na stronie | 42/42 |
| Obrazy z atrybutem `alt` | 100 % |
| Kanoniczne adresy (`<link rel="canonical">`, bez końcowego `/`) | wszystkie strony |
| `robots.txt` | `Allow: /`, blokady `/keystatic`, `/api/`, `/dziekujemy`, wskazanie sitemap |
| `sitemap-index.xml` → `sitemap-0.xml` | 43 adresy (bez stron `noindex`, szkiców i API) |
| `noindex` | `/szukaj`, `/404`, `/dziekujemy` |
| hreflang | `/` ↔ `/en` + `x-default` (tylko realne wersje) |
| Open Graph / Twitter Card | tytuł, opis, obraz 1200×630 (domyślny lub okładka), `og:locale` |
| RSS | `/aktualnosci/rss.xml` zlinkowany w `<head>` |
| JSON-LD (poprawny JSON na wszystkich stronach) | NGO ×42, WebSite+SearchAction ×42, BreadcrumbList ×38, CollectionPage ×8, Book ×2, NewsArticle, Person, FAQPage, ImageGallery, ContactPage, DonateAction |
| Dane strukturalne z danymi niepotwierdzonymi | brak – puste pola (adres, telefon, KRS) są pomijane |
| Wydajność (czynnik rankingowy CWV) | patrz RAPORT-WYDAJNOSCI.md |
| Mobile-friendly | układ responsywny, `viewport` ustawiony, cele dotykowe ≥ 44 px |
| HTTPS/HSTS | do włączenia na serwerze (konfiguracja w dokumentacji) |

## Weryfikacja ręczna

* Adresy zgodne z zaplanowaną strukturą (tabela w ARCHITEKTURA-INFORMACJI.md): `/o-fundacji`, `/ezechiel-dlugosz`, `/ezechiel-dlugosz/biografia`, `/historia-regionu`, `/historia/stare-gardzienice`, `/projekty`, `/aktualnosci`, `/wydarzenia`, `/archiwum-cyfrowe`, `/publikacje`, `/galeria`, `/wspolpraca`, `/wolontariat`, `/wesprzyj-fundacje`, `/dokumenty-fundacji`, `/kontakt`.
* Linkowanie wewnętrzne: każda strona osiągalna z nagłówka lub stopki; okruszki na podstronach; powiązane wpisy w artykułach; mapa witryny `/mapa-witryny`.
* Treść bez JS: wszystkie teksty, listy i formularze działają bez JavaScriptu (sprawdzone przez `curl` – pełna treść w HTML).

## Ograniczenia obecnego stanu

1. **Treść** – większość stron historycznych zawiera komunikaty „w opracowaniu”; do czasu ich uzupełnienia (rejestr B) serwis nie będzie konkurował na frazy dotyczące patrona i regionu. Strony te są indeksowalne, ale krótkie – rozważyć tymczasowy `noindex` dla `/ezechiel-dlugosz/biografia` i `/historia/*`, jeśli uzupełnienie potrwa dłużej niż 2 miesiące.
2. **Dane NGO w JSON-LD** – bez adresu, telefonu, KRS i logo (do uzupełnienia w CMS; automatycznie pojawią się w danych strukturalnych).
3. **Wersja EN** – jedna strona; hreflang rozszerzyć dopiero po tłumaczeniach.
4. **Obraz OG** – domyślny graficzny; zastąpić po przyjęciu logo i zdjęcia hero.
5. **Brak Search Console** – zgłosić po wdrożeniu domeny; wtedy pierwszy raport indeksacji.

## Zalecenia po wdrożeniu (pierwsze 30 dni)

- [ ] Google Search Console + Bing Webmaster: weryfikacja domeny, zgłoszenie `sitemap-index.xml`
- [ ] Test danych strukturalnych: https://validator.schema.org i Google Rich Results Test dla `/`, artykułu, wydarzenia, FAQ
- [ ] Test Open Graph: https://developers.facebook.com/tools/debug/ i https://cards-dev.twitter.com/validator
- [ ] Sprawdzenie nagłówków bezpieczeństwa i HSTS (securityheaders.com)
- [ ] PageSpeed Insights na produkcji (mobile) – cel: wszystkie CWV „dobre”
- [ ] Google Business Profile po ustaleniu adresu siedziby
