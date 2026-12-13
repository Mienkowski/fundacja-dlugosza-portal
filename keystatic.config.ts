/**
 * Konfiguracja panelu CMS (Keystatic).
 *
 * Każda kolekcja odpowiada folderowi w src/content/<kolekcja>/ i jest
 * odczytywana przez Astro w src/content.config.ts (schemat Zod musi być zgodny
 * z polami zdefiniowanymi tutaj). Pojedyncze strony konfiguracyjne (singletons)
 * są odczytywane przez Keystatic Reader (src/lib/cms.ts).
 */
import { config, fields, collection, singleton } from '@keystatic/core';

// Konfiguracja jest wykonywana także w przeglądarce (panel), dlatego używamy
// import.meta.env, a nie process.env. Zmienne PUBLIC_* są dostępne po obu stronach.
const env = (import.meta as unknown as { env?: Record<string, string | undefined> }).env ?? {};
const githubRepo = env.PUBLIC_KEYSTATIC_GITHUB_REPO ?? env.KEYSTATIC_GITHUB_REPO;
const storage =
  (env.PUBLIC_KEYSTATIC_STORAGE ?? env.KEYSTATIC_STORAGE) === 'github' && githubRepo
    ? {
        kind: 'github' as const,
        repo: githubRepo as `${string}/${string}`,
      }
    : { kind: 'local' as const };

/** Pole treści w Markdown (plik .md – zgodny z Astro). */
const tresc = (label = 'Treść', folder = 'tresc') =>
  fields.markdoc({
    label,
    extension: 'md',
    options: {
      image: {
        directory: `public/obrazy/${folder}`,
        publicPath: `/obrazy/${folder}/`,
      },
    },
  });

/** Obraz zapisywany w src/assets, aby Astro mógł go zoptymalizować. */
const obraz = (label: string, folder: string, isRequired = false) =>
  fields.image({
    label,
    directory: `src/assets/${folder}`,
    publicPath: `../../assets/${folder}/`,
    validation: { isRequired },
  });

const seo = fields.object(
  {
    title: fields.text({
      label: 'Tytuł SEO (Title)',
      description: 'Opcjonalnie. Domyślnie używany jest tytuł wpisu. Zalecane do 60 znaków.',
    }),
    description: fields.text({
      label: 'Opis SEO (Meta Description)',
      description: 'Zalecane 120–160 znaków.',
      multiline: true,
    }),
    noindex: fields.checkbox({ label: 'Nie indeksuj tej strony', defaultValue: false }),
  },
  { label: 'SEO', layout: [12, 12, 12] },
);

const zrodla = fields.array(
  fields.object({
    opis: fields.text({ label: 'Opis źródła', validation: { isRequired: true } }),
    url: fields.url({ label: 'Adres URL (opcjonalnie)' }),
  }),
  { label: 'Źródła informacji', itemLabel: (p) => p.fields.opis.value || 'Źródło' },
);

export default config({
  storage,
  locale: 'pl-PL',
  ui: {
    brand: { name: 'Fundacja im. Ezechiela Długosza' },
    navigation: {
      Redakcja: ['aktualnosci', 'wydarzenia', 'projekty', 'publikacje'],
      Historia: ['osCzasu', 'archiwum', 'galeria', 'miejsca'],
      Fundacja: ['strony', 'zespol', 'partnerzy', 'dokumenty', 'faq'],
      Ustawienia: ['ustawienia', 'stronaGlowna'],
    },
  },
  collections: {
    aktualnosci: collection({
      label: 'Aktualności',
      slugField: 'title',
      path: 'src/content/aktualnosci/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      columns: ['date', 'category', 'draft'],
      schema: {
        title: fields.slug({ name: { label: 'Tytuł', validation: { isRequired: true } } }),
        date: fields.date({ label: 'Data publikacji', validation: { isRequired: true } }),
        updated: fields.date({ label: 'Data aktualizacji' }),
        author: fields.text({ label: 'Autor', defaultValue: 'Redakcja Fundacji' }),
        category: fields.select({
          label: 'Kategoria',
          options: [
            { label: 'Aktualności fundacji', value: 'fundacja' },
            { label: 'Historia i dziedzictwo', value: 'historia' },
            { label: 'Edukacja', value: 'edukacja' },
            { label: 'Wydarzenia', value: 'wydarzenia' },
            { label: 'Projekty', value: 'projekty' },
            { label: 'Współpraca', value: 'wspolpraca' },
            { label: 'Publikacje', value: 'publikacje' },
            { label: 'Media o nas', value: 'media' },
          ],
          defaultValue: 'fundacja',
        }),
        excerpt: fields.text({
          label: 'Zajawka',
          description: 'Krótki opis wyświetlany na listach i w udostępnieniach (do 200 znaków).',
          multiline: true,
          validation: { isRequired: true },
        }),
        cover: obraz('Zdjęcie główne', 'aktualnosci'),
        coverAlt: fields.text({ label: 'Opis alternatywny zdjęcia (ALT)' }),
        tags: fields.array(fields.text({ label: 'Tag' }), { label: 'Tagi', itemLabel: (p) => p.value }),
        gallery: fields.array(
          fields.object({
            image: obraz('Zdjęcie', 'aktualnosci', true),
            alt: fields.text({ label: 'Opis alternatywny (ALT)', validation: { isRequired: true } }),
            caption: fields.text({ label: 'Podpis / autor zdjęcia' }),
          }),
          { label: 'Galeria zdjęć', description: 'Zdjęcia wyświetlane pod treścią artykułu, z powiększaniem.', itemLabel: (p) => p.fields.alt.value || 'Zdjęcie' },
        ),
        videos: fields.array(
          fields.object({
            title: fields.text({ label: 'Tytuł filmu', validation: { isRequired: true } }),
            url: fields.url({ label: 'Link do filmu (YouTube lub Vimeo)', description: 'Film ładuje się dopiero po zgodzie czytelnika na media zewnętrzne.' }),
            file: fields.file({
              label: 'Plik wideo MP4 (zamiast linku)',
              description: 'Maks. ok. 100 MB; dłuższe materiały lepiej umieścić w YouTube.',
              directory: 'public/pliki/filmy',
              publicPath: '/pliki/filmy/',
            }),
            poster: obraz('Kadr / plakat (opcjonalnie)', 'aktualnosci'),
            transcript: fields.text({ label: 'Transkrypcja lub opis dla osób niesłyszących', multiline: true }),
          }),
          { label: 'Filmy', itemLabel: (p) => p.fields.title.value || 'Film' },
        ),
        sources: zrodla,
        draft: fields.checkbox({ label: 'Szkic (nie publikuj)', defaultValue: false }),
        seo,
        content: tresc('Treść artykułu', 'aktualnosci'),
      },
    }),

    wydarzenia: collection({
      label: 'Wydarzenia',
      slugField: 'title',
      path: 'src/content/wydarzenia/*',
      format: { contentField: 'content' },
      columns: ['start', 'type'],
      schema: {
        title: fields.slug({ name: { label: 'Nazwa wydarzenia', validation: { isRequired: true } } }),
        type: fields.select({
          label: 'Rodzaj',
          options: [
            { label: 'Konferencja', value: 'konferencja' },
            { label: 'Spotkanie', value: 'spotkanie' },
            { label: 'Wystawa', value: 'wystawa' },
            { label: 'Warsztaty', value: 'warsztaty' },
            { label: 'Wykład', value: 'wyklad' },
            { label: 'Uroczystość', value: 'uroczystosc' },
            { label: 'Rocznica historyczna', value: 'rocznica' },
            { label: 'Inicjatywa lokalna', value: 'lokalne' },
          ],
          defaultValue: 'spotkanie',
        }),
        start: fields.datetime({ label: 'Początek', validation: { isRequired: true } }),
        end: fields.datetime({ label: 'Koniec' }),
        location: fields.object(
          {
            name: fields.text({ label: 'Nazwa miejsca' }),
            address: fields.text({ label: 'Adres' }),
            online: fields.checkbox({ label: 'Wydarzenie online', defaultValue: false }),
            url: fields.url({ label: 'Link do transmisji / miejsca' }),
          },
          { label: 'Miejsce' },
        ),
        excerpt: fields.text({ label: 'Zajawka', multiline: true, validation: { isRequired: true } }),
        cover: obraz('Zdjęcie', 'wydarzenia'),
        coverAlt: fields.text({ label: 'Opis alternatywny zdjęcia (ALT)' }),
        program: fields.array(
          fields.object({
            time: fields.text({ label: 'Godzina' }),
            title: fields.text({ label: 'Punkt programu', validation: { isRequired: true } }),
          }),
          { label: 'Program', itemLabel: (p) => `${p.fields.time.value} ${p.fields.title.value}`.trim() },
        ),
        registrationUrl: fields.url({ label: 'Link do rejestracji' }),
        organizer: fields.text({ label: 'Organizator', defaultValue: 'Fundacja im. Ezechiela Długosza' }),
        draft: fields.checkbox({ label: 'Szkic (nie publikuj)', defaultValue: false }),
        seo,
        content: tresc('Opis wydarzenia', 'wydarzenia'),
      },
    }),

    projekty: collection({
      label: 'Projekty',
      slugField: 'title',
      path: 'src/content/projekty/*',
      format: { contentField: 'content' },
      columns: ['status', 'category'],
      schema: {
        title: fields.slug({ name: { label: 'Nazwa projektu', validation: { isRequired: true } } }),
        status: fields.select({
          label: 'Status',
          options: [
            { label: 'Planowany', value: 'planowany' },
            { label: 'W realizacji', value: 'w-realizacji' },
            { label: 'Zakończony', value: 'zakonczony' },
          ],
          defaultValue: 'planowany',
        }),
        category: fields.select({
          label: 'Kategoria',
          options: [
            { label: 'Digitalizacja i archiwum', value: 'archiwum' },
            { label: 'Edukacja', value: 'edukacja' },
            { label: 'Publikacje', value: 'publikacje' },
            { label: 'Wydarzenia i upamiętnienia', value: 'wydarzenia' },
            { label: 'Badania historyczne', value: 'badania' },
            { label: 'Dziedzictwo materialne', value: 'dziedzictwo' },
            { label: 'Technologie', value: 'technologie' },
          ],
          defaultValue: 'archiwum',
        }),
        summary: fields.text({ label: 'Streszczenie', multiline: true, validation: { isRequired: true } }),
        start: fields.date({ label: 'Data rozpoczęcia' }),
        end: fields.date({ label: 'Data zakończenia (planowana lub faktyczna)' }),
        goals: fields.array(fields.text({ label: 'Cel' }), { label: 'Cele', itemLabel: (p) => p.value }),
        results: fields.array(fields.text({ label: 'Rezultat' }), { label: 'Rezultaty', itemLabel: (p) => p.value }),
        partners: fields.array(fields.relationship({ label: 'Partner', collection: 'partnerzy' }), {
          label: 'Partnerzy',
          itemLabel: (p) => p.value ?? 'Partner',
        }),
        funding: fields.text({
          label: 'Źródła finansowania',
          description: 'Podaj tylko informacje publiczne.',
          multiline: true,
        }),
        cover: obraz('Zdjęcie główne', 'projekty'),
        coverAlt: fields.text({ label: 'Opis alternatywny zdjęcia (ALT)' }),
        draft: fields.checkbox({ label: 'Szkic (nie publikuj)', defaultValue: false }),
        seo,
        content: tresc('Opis projektu', 'projekty'),
      },
    }),

    publikacje: collection({
      label: 'Publikacje',
      slugField: 'title',
      path: 'src/content/publikacje/*',
      format: { contentField: 'content' },
      columns: ['year', 'authors'],
      schema: {
        title: fields.slug({ name: { label: 'Tytuł', validation: { isRequired: true } } }),
        subtitle: fields.text({ label: 'Podtytuł' }),
        authors: fields.text({ label: 'Autorzy', validation: { isRequired: true } }),
        year: fields.integer({ label: 'Rok wydania' }),
        publisher: fields.text({ label: 'Wydawca' }),
        place: fields.text({ label: 'Miejsce wydania' }),
        series: fields.text({ label: 'Seria wydawnicza' }),
        isbn: fields.text({ label: 'ISBN' }),
        pages: fields.integer({ label: 'Liczba stron' }),
        cover: obraz('Okładka', 'publikacje'),
        kind: fields.select({
          label: 'Rodzaj',
          options: [
            { label: 'Książka / monografia', value: 'ksiazka' },
            { label: 'Artykuł naukowy', value: 'artykul' },
            { label: 'Broszura', value: 'broszura' },
            { label: 'Wydawnictwo fundacji', value: 'fundacja' },
          ],
          defaultValue: 'ksiazka',
        }),
        availability: fields.select({
          label: 'Dostępność',
          options: [
            { label: 'Do pobrania (plik)', value: 'plik' },
            { label: 'W archiwum cyfrowym', value: 'archiwum' },
            { label: 'Tylko opis bibliograficzny', value: 'opis' },
          ],
          defaultValue: 'opis',
        }),
        file: fields.file({
          label: 'Plik publikacji (PDF)',
          directory: 'public/pliki/publikacje',
          publicPath: '/pliki/publikacje/',
        }),
        rights: fields.text({ label: 'Prawa autorskie / licencja', multiline: true }),
        seo,
        content: tresc('Opis / nota wydawnicza', 'publikacje'),
      },
    }),

    osCzasu: collection({
      label: 'Oś czasu',
      slugField: 'title',
      path: 'src/content/os-czasu/*',
      format: { contentField: 'content' },
      columns: ['sortDate', 'track', 'verified'],
      schema: {
        title: fields.slug({ name: { label: 'Tytuł wydarzenia', validation: { isRequired: true } } }),
        dateLabel: fields.text({
          label: 'Data (wyświetlana)',
          description: 'Np. „1892”, „wiosna 1920”, „12 marca 1945”.',
          validation: { isRequired: true },
        }),
        sortDate: fields.date({ label: 'Data do sortowania', validation: { isRequired: true } }),
        track: fields.select({
          label: 'Ścieżka',
          options: [
            { label: 'Patron', value: 'patron' },
            { label: 'Region', value: 'region' },
            { label: 'Fundacja', value: 'fundacja' },
            { label: 'Kontekst historyczny', value: 'kontekst' },
          ],
          defaultValue: 'patron',
        }),
        image: obraz('Ilustracja', 'os-czasu'),
        imageAlt: fields.text({ label: 'Opis alternatywny ilustracji (ALT)' }),
        source: fields.text({ label: 'Źródło informacji', multiline: true }),
        verified: fields.checkbox({
          label: 'Zweryfikowane merytorycznie',
          description: 'Niezweryfikowane wpisy są oznaczane na stronie jako wymagające potwierdzenia.',
          defaultValue: false,
        }),
        content: tresc('Opis', 'os-czasu'),
      },
    }),

    archiwum: collection({
      label: 'Archiwum cyfrowe',
      slugField: 'title',
      path: 'src/content/archiwum/*',
      format: { contentField: 'content' },
      columns: ['signature', 'type', 'dateLabel', 'rights'],
      schema: {
        title: fields.slug({ name: { label: 'Tytuł zasobu', validation: { isRequired: true } } }),
        signature: fields.text({
          label: 'Sygnatura',
          description: 'Unikalny identyfikator, np. FED/DOK/0001.',
          validation: { isRequired: true },
        }),
        type: fields.select({
          label: 'Rodzaj zasobu',
          options: [
            { label: 'Dokument', value: 'dokument' },
            { label: 'Fotografia', value: 'fotografia' },
            { label: 'Rękopis', value: 'rekopis' },
            { label: 'Korespondencja', value: 'korespondencja' },
            { label: 'Publikacja', value: 'publikacja' },
            { label: 'Artykuł naukowy', value: 'artykul' },
            { label: 'Mapa', value: 'mapa' },
            { label: 'Nagranie audio', value: 'audio' },
            { label: 'Materiał filmowy', value: 'wideo' },
            { label: 'Relacja świadka', value: 'relacja' },
          ],
          defaultValue: 'dokument',
        }),
        dateLabel: fields.text({ label: 'Datowanie (wyświetlane)', description: 'Np. „ok. 1930”, „1945-05-12”.' }),
        sortDate: fields.date({ label: 'Data do sortowania' }),
        author: fields.text({ label: 'Autor / wytwórca' }),
        place: fields.text({ label: 'Miejscowość' }),
        persons: fields.array(fields.text({ label: 'Osoba' }), { label: 'Osoby', itemLabel: (p) => p.value }),
        keywords: fields.array(fields.text({ label: 'Słowo kluczowe' }), {
          label: 'Słowa kluczowe',
          itemLabel: (p) => p.value,
        }),
        provenance: fields.text({ label: 'Pochodzenie (proweniencja)', multiline: true }),
        rights: fields.select({
          label: 'Prawa do wykorzystania',
          options: [
            { label: 'Domena publiczna', value: 'domena-publiczna' },
            { label: 'CC BY 4.0', value: 'cc-by' },
            { label: 'CC BY-SA 4.0', value: 'cc-by-sa' },
            { label: 'CC BY-NC 4.0', value: 'cc-by-nc' },
            { label: 'Wszelkie prawa zastrzeżone', value: 'zastrzezone' },
            { label: 'Do ustalenia', value: 'do-ustalenia' },
          ],
          defaultValue: 'do-ustalenia',
        }),
        downloadable: fields.checkbox({ label: 'Zezwól na pobieranie pliku', defaultValue: false }),
        image: obraz('Podgląd (obraz)', 'archiwum'),
        imageAlt: fields.text({ label: 'Opis alternatywny obrazu (ALT)' }),
        file: fields.file({
          label: 'Plik (PDF, audio, wideo)',
          directory: 'public/pliki/archiwum',
          publicPath: '/pliki/archiwum/',
        }),
        transcript: fields.text({ label: 'Transkrypcja (dla audio/wideo)', multiline: true }),
        relatedPublication: fields.relationship({ label: 'Powiązana publikacja', collection: 'publikacje' }),
        content: tresc('Opis zasobu', 'archiwum'),
      },
    }),

    galeria: collection({
      label: 'Galeria',
      slugField: 'title',
      path: 'src/content/galeria/*',
      format: { data: 'yaml' },
      columns: ['category', 'dateLabel'],
      schema: {
        title: fields.slug({ name: { label: 'Tytuł', validation: { isRequired: true } } }),
        category: fields.select({
          label: 'Kategoria',
          options: [
            { label: 'Fotografie historyczne', value: 'historyczne' },
            { label: 'Dokumenty archiwalne', value: 'dokumenty' },
            { label: 'Wydarzenia', value: 'wydarzenia' },
            { label: 'Ludzie fundacji', value: 'ludzie' },
            { label: 'Projekty', value: 'projekty' },
            { label: 'Dziedzictwo regionu', value: 'region' },
            { label: 'Materiały filmowe', value: 'film' },
          ],
          defaultValue: 'historyczne',
        }),
        image: obraz('Zdjęcie', 'galeria', true),
        alt: fields.text({ label: 'Opis alternatywny (ALT)', validation: { isRequired: true } }),
        caption: fields.text({ label: 'Podpis', multiline: true }),
        dateLabel: fields.text({ label: 'Datowanie' }),
        author: fields.text({ label: 'Autor fotografii' }),
        rights: fields.text({ label: 'Prawa autorskie' }),
        videoUrl: fields.url({ label: 'Link do materiału filmowego (dla kategorii Materiały filmowe)' }),
        before: obraz('Zdjęcie „dawniej” (do porównania)', 'galeria'),
        after: obraz('Zdjęcie „dziś” (do porównania)', 'galeria'),
      },
    }),

    miejsca: collection({
      label: 'Mapa dziedzictwa',
      slugField: 'name',
      path: 'src/content/miejsca/*',
      format: { contentField: 'content' },
      columns: ['kind', 'verified'],
      schema: {
        name: fields.slug({ name: { label: 'Nazwa miejsca', validation: { isRequired: true } } }),
        kind: fields.select({
          label: 'Rodzaj',
          options: [
            { label: 'Miejscowość', value: 'miejscowosc' },
            { label: 'Zabytek', value: 'zabytek' },
            { label: 'Miejsce pamięci', value: 'pamiec' },
            { label: 'Budynek', value: 'budynek' },
            { label: 'Miejsce wydarzenia historycznego', value: 'wydarzenie' },
            { label: 'Cmentarz', value: 'cmentarz' },
          ],
          defaultValue: 'miejscowosc',
        }),
        lat: fields.number({ label: 'Szerokość geograficzna (lat)', validation: { isRequired: true } }),
        lng: fields.number({ label: 'Długość geograficzna (lng)', validation: { isRequired: true } }),
        period: fields.text({ label: 'Okres / datowanie' }),
        image: obraz('Zdjęcie', 'miejsca'),
        imageAlt: fields.text({ label: 'Opis alternatywny (ALT)' }),
        source: fields.text({ label: 'Źródło', multiline: true }),
        verified: fields.checkbox({ label: 'Zweryfikowane merytorycznie', defaultValue: false }),
        content: tresc('Opis', 'miejsca'),
      },
    }),

    strony: collection({
      label: 'Strony treściowe',
      slugField: 'title',
      path: 'src/content/strony/*',
      format: { contentField: 'content' },
      entryLayout: 'content',
      schema: {
        title: fields.slug({ name: { label: 'Tytuł strony', validation: { isRequired: true } } }),
        lead: fields.text({ label: 'Wprowadzenie (lead)', multiline: true }),
        cover: obraz('Obraz nagłówkowy', 'strony'),
        coverAlt: fields.text({ label: 'Opis alternatywny (ALT)' }),
        updated: fields.date({ label: 'Data ostatniej aktualizacji' }),
        seo,
        content: tresc('Treść', 'strony'),
      },
    }),

    zespol: collection({
      label: 'Zespół i organy fundacji',
      slugField: 'name',
      path: 'src/content/zespol/*',
      format: { data: 'yaml' },
      columns: ['organ', 'role'],
      schema: {
        name: fields.slug({ name: { label: 'Imię i nazwisko', validation: { isRequired: true } } }),
        role: fields.text({ label: 'Funkcja', validation: { isRequired: true } }),
        organ: fields.select({
          label: 'Organ',
          options: [
            { label: 'Zarząd', value: 'zarzad' },
            { label: 'Rada fundacji', value: 'rada' },
            { label: 'Fundatorzy', value: 'fundatorzy' },
            { label: 'Zespół', value: 'zespol' },
            { label: 'Rada naukowa', value: 'rada-naukowa' },
          ],
          defaultValue: 'zarzad',
        }),
        bio: fields.text({ label: 'Krótki biogram', multiline: true }),
        photo: obraz('Zdjęcie', 'zespol'),
        order: fields.integer({ label: 'Kolejność', defaultValue: 10 }),
      },
    }),

    partnerzy: collection({
      label: 'Partnerzy',
      slugField: 'name',
      path: 'src/content/partnerzy/*',
      format: { data: 'yaml' },
      columns: ['type', 'consent'],
      schema: {
        name: fields.slug({ name: { label: 'Nazwa', validation: { isRequired: true } } }),
        type: fields.select({
          label: 'Rodzaj',
          options: [
            { label: 'Instytucja publiczna', value: 'publiczna' },
            { label: 'Uczelnia', value: 'uczelnia' },
            { label: 'Organizacja pozarządowa', value: 'ngo' },
            { label: 'Instytucja kultury', value: 'kultura' },
            { label: 'Przedsiębiorstwo', value: 'firma' },
            { label: 'Sponsor', value: 'sponsor' },
            { label: 'Patron medialny', value: 'media' },
          ],
          defaultValue: 'kultura',
        }),
        logo: obraz('Logotyp', 'partnerzy'),
        url: fields.url({ label: 'Strona WWW' }),
        description: fields.text({ label: 'Opis współpracy', multiline: true }),
        consent: fields.checkbox({
          label: 'Uzyskano zgodę na publikację logotypu i nazwy',
          description: 'Partnerzy bez zgody nie są wyświetlani na stronie.',
          defaultValue: false,
        }),
      },
    }),

    dokumenty: collection({
      label: 'Dokumenty fundacji',
      slugField: 'title',
      path: 'src/content/dokumenty/*',
      format: { data: 'yaml' },
      columns: ['type', 'date', 'published'],
      schema: {
        title: fields.slug({ name: { label: 'Nazwa dokumentu', validation: { isRequired: true } } }),
        type: fields.select({
          label: 'Rodzaj',
          options: [
            { label: 'Statut', value: 'statut' },
            { label: 'Sprawozdanie merytoryczne', value: 'sprawozdanie-merytoryczne' },
            { label: 'Sprawozdanie finansowe', value: 'sprawozdanie-finansowe' },
            { label: 'Regulamin', value: 'regulamin' },
            { label: 'Polityka', value: 'polityka' },
            { label: 'Oferta partnerska', value: 'oferta' },
            { label: 'Inne', value: 'inne' },
          ],
          defaultValue: 'inne',
        }),
        date: fields.date({ label: 'Data dokumentu' }),
        file: fields.file({
          label: 'Plik (PDF)',
          directory: 'public/pliki/dokumenty',
          publicPath: '/pliki/dokumenty/',
        }),
        description: fields.text({ label: 'Opis', multiline: true }),
        published: fields.checkbox({
          label: 'Zweryfikowany i przeznaczony do publikacji',
          defaultValue: false,
        }),
      },
    }),

    faq: collection({
      label: 'Pytania i odpowiedzi',
      slugField: 'question',
      path: 'src/content/faq/*',
      format: { contentField: 'answer' },
      columns: ['topic', 'order'],
      schema: {
        question: fields.slug({ name: { label: 'Pytanie', validation: { isRequired: true } } }),
        topic: fields.select({
          label: 'Temat',
          options: [
            { label: 'Fundacja', value: 'fundacja' },
            { label: 'Patron', value: 'patron' },
            { label: 'Archiwum i materiały', value: 'archiwum' },
            { label: 'Wsparcie i darowizny', value: 'wsparcie' },
            { label: 'Wolontariat i współpraca', value: 'wspolpraca' },
          ],
          defaultValue: 'fundacja',
        }),
        order: fields.integer({ label: 'Kolejność', defaultValue: 10 }),
        answer: tresc('Odpowiedź', 'faq'),
      },
    }),
  },

  singletons: {
    ustawienia: singleton({
      label: 'Dane fundacji i kontakt',
      path: 'src/data/ustawienia',
      format: { data: 'yaml' },
      schema: {
        name: fields.text({ label: 'Pełna nazwa fundacji', validation: { isRequired: true } }),
        shortName: fields.text({ label: 'Nazwa skrócona' }),
        slogan: fields.text({ label: 'Hasło przewodnie' }),
        missionShort: fields.text({ label: 'Skrócony opis misji (stopka, SEO)', multiline: true }),
        address: fields.object(
          {
            street: fields.text({ label: 'Ulica i numer' }),
            postalCode: fields.text({ label: 'Kod pocztowy' }),
            city: fields.text({ label: 'Miejscowość' }),
            region: fields.text({ label: 'Województwo' }),
            lat: fields.number({ label: 'Szerokość geograficzna' }),
            lng: fields.number({ label: 'Długość geograficzna' }),
          },
          { label: 'Adres siedziby' },
        ),
        phone: fields.text({ label: 'Telefon' }),
        email: fields.text({ label: 'E-mail' }),
        krs: fields.text({ label: 'KRS' }),
        nip: fields.text({ label: 'NIP' }),
        regon: fields.text({ label: 'REGON' }),
        bankAccount: fields.text({ label: 'Numer rachunku bankowego (darowizny)' }),
        bankName: fields.text({ label: 'Nazwa banku' }),
        oppStatus: fields.checkbox({
          label: 'Fundacja ma status OPP (uprawnienie do 1,5% podatku)',
          description: 'Moduł 1,5% jest widoczny tylko po zaznaczeniu tej opcji.',
          defaultValue: false,
        }),
        social: fields.object(
          {
            facebook: fields.url({ label: 'Facebook' }),
            instagram: fields.url({ label: 'Instagram' }),
            linkedin: fields.url({ label: 'LinkedIn' }),
            youtube: fields.url({ label: 'YouTube' }),
          },
          { label: 'Media społecznościowe (wyświetlane tylko uzupełnione)' },
        ),
        founded: fields.text({ label: 'Rok założenia' }),
      },
    }),

    stronaGlowna: singleton({
      label: 'Strona główna',
      path: 'src/data/strona-glowna',
      format: { data: 'yaml' },
      schema: {
        heroEyebrow: fields.text({ label: 'Nadtytuł', defaultValue: 'Historia • Dziedzictwo • Przyszłość' }),
        heroTitle: fields.text({ label: 'Hasło główne', validation: { isRequired: true } }),
        heroSubtitle: fields.text({ label: 'Podtytuł', multiline: true }),
        heroImage: obraz('Zdjęcie w sekcji otwierającej', 'strona-glowna'),
        heroImageAlt: fields.text({ label: 'Opis alternatywny (ALT)' }),
        heroImageCaption: fields.text({ label: 'Podpis / źródło zdjęcia' }),
        introTitle: fields.text({ label: 'Tytuł sekcji „O fundacji”' }),
        introText: fields.text({ label: 'Tekst sekcji „O fundacji”', multiline: true }),
        communityTitle: fields.text({ label: 'Tytuł sekcji archiwum społecznego' }),
        communityText: fields.text({ label: 'Tekst sekcji archiwum społecznego', multiline: true }),
        newsletterTitle: fields.text({ label: 'Tytuł sekcji newslettera' }),
        newsletterText: fields.text({ label: 'Tekst sekcji newslettera', multiline: true }),
      },
    }),
  },
});
