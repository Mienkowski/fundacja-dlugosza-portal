/**
 * Nawigacja, słowniki etykiet i narzędzia formatowania wspólne dla całego serwisu.
 */

export type NavItem = { label: string; href: string; description?: string };
export type NavGroup = { label: string; href: string; items?: NavItem[] };

/** Menu główne. Każda pozycja z briefu jest osiągalna z nagłówka. */
export const mainNav: NavGroup[] = [
  {
    label: 'O fundacji',
    href: '/o-fundacji',
    items: [
      { label: 'Misja, wizja i wartości', href: '/o-fundacji', description: 'Geneza, cele statutowe i obszary działania' },
      { label: 'Zespół i organy fundacji', href: '/o-fundacji/zespol', description: 'Zarząd, rada, fundatorzy' },
      { label: 'Dokumenty i sprawozdania', href: '/dokumenty-fundacji', description: 'Statut, dane rejestrowe, sprawozdania' },
      { label: 'Pytania i odpowiedzi', href: '/o-fundacji/pytania-i-odpowiedzi', description: 'Najczęściej zadawane pytania' },
    ],
  },
  {
    label: 'Patron',
    href: '/ezechiel-dlugosz',
    items: [
      { label: 'Ezechiel Długosz', href: '/ezechiel-dlugosz', description: 'Kim był patron fundacji' },
      { label: 'Biografia', href: '/ezechiel-dlugosz/biografia', description: 'Zweryfikowany życiorys i bibliografia' },
      { label: 'Oś czasu', href: '/os-czasu', description: 'Interaktywna chronologia' },
    ],
  },
  {
    label: 'Historia i dziedzictwo',
    href: '/historia-regionu',
    items: [
      { label: 'Historia regionu', href: '/historia-regionu', description: 'Miejscowości, ludzie, tradycje' },
      { label: 'Stare Gardzienice', href: '/historia/stare-gardzienice', description: 'Dzieje miejscowości' },
      { label: 'Mapa dziedzictwa', href: '/mapa-dziedzictwa', description: 'Interaktywna mapa miejsc' },
      { label: 'Dawniej i dziś', href: '/historia/dawniej-i-dzis', description: 'Porównanie fotografii' },
    ],
  },
  {
    label: 'Działalność',
    href: '/projekty',
    items: [
      { label: 'Projekty', href: '/projekty', description: 'Realizowane, zakończone i planowane' },
      { label: 'Aktualności', href: '/aktualnosci', description: 'Wiadomości z fundacji' },
      { label: 'Wydarzenia', href: '/wydarzenia', description: 'Kalendarz spotkań i uroczystości' },
      { label: 'Publikacje', href: '/publikacje', description: 'Książki i artykuły' },
    ],
  },
  {
    label: 'Archiwum',
    href: '/archiwum-cyfrowe',
    items: [
      { label: 'Archiwum cyfrowe', href: '/archiwum-cyfrowe', description: 'Dokumenty, fotografie, nagrania' },
      { label: 'Galeria', href: '/galeria', description: 'Fotografie i materiały filmowe' },
      { label: 'Społeczne archiwum pamięci', href: '/archiwum-spoleczne', description: 'Podziel się historią' },
    ],
  },
  {
    label: 'Współpraca',
    href: '/wspolpraca',
    items: [
      { label: 'Partnerzy i współpraca', href: '/wspolpraca', description: 'Instytucje, sponsorzy, patroni' },
      { label: 'Wolontariat', href: '/wolontariat', description: 'Dołącz do zespołu' },
      { label: 'Wesprzyj fundację', href: '/wesprzyj-fundacje', description: 'Darowizny i sponsoring' },
    ],
  },
  { label: 'Kontakt', href: '/kontakt' },
];

export const footerNav: { heading: string; items: NavItem[] }[] = [
  {
    heading: 'Fundacja',
    items: [
      { label: 'O fundacji', href: '/o-fundacji' },
      { label: 'Zespół', href: '/o-fundacji/zespol' },
      { label: 'Dokumenty i sprawozdania', href: '/dokumenty-fundacji' },
      { label: 'Partnerzy', href: '/wspolpraca' },
      { label: 'Wolontariat', href: '/wolontariat' },
      { label: 'Wesprzyj fundację', href: '/wesprzyj-fundacje' },
    ],
  },
  {
    heading: 'Historia',
    items: [
      { label: 'Patron', href: '/ezechiel-dlugosz' },
      { label: 'Oś czasu', href: '/os-czasu' },
      { label: 'Historia regionu', href: '/historia-regionu' },
      { label: 'Mapa dziedzictwa', href: '/mapa-dziedzictwa' },
      { label: 'Archiwum cyfrowe', href: '/archiwum-cyfrowe' },
      { label: 'Społeczne archiwum pamięci', href: '/archiwum-spoleczne' },
    ],
  },
  {
    heading: 'Informacje',
    items: [
      { label: 'Aktualności', href: '/aktualnosci' },
      { label: 'Wydarzenia', href: '/wydarzenia' },
      { label: 'Projekty', href: '/projekty' },
      { label: 'Publikacje', href: '/publikacje' },
      { label: 'Galeria', href: '/galeria' },
      { label: 'Kontakt', href: '/kontakt' },
    ],
  },
  {
    heading: 'Prawne',
    items: [
      { label: 'Polityka prywatności', href: '/polityka-prywatnosci' },
      { label: 'Polityka cookies', href: '/polityka-cookies' },
      { label: 'Deklaracja dostępności', href: '/deklaracja-dostepnosci' },
      { label: 'Regulamin archiwum społecznego', href: '/regulamin-archiwum-spolecznego' },
      { label: 'Mapa witryny', href: '/mapa-witryny' },
    ],
  },
];

export const newsCategories: Record<string, string> = {
  fundacja: 'Aktualności fundacji',
  historia: 'Historia i dziedzictwo',
  edukacja: 'Edukacja',
  wydarzenia: 'Wydarzenia',
  projekty: 'Projekty',
  wspolpraca: 'Współpraca',
  publikacje: 'Publikacje',
  media: 'Media o nas',
};

export const eventTypes: Record<string, string> = {
  konferencja: 'Konferencja',
  spotkanie: 'Spotkanie',
  wystawa: 'Wystawa',
  warsztaty: 'Warsztaty',
  wyklad: 'Wykład',
  uroczystosc: 'Uroczystość',
  rocznica: 'Rocznica historyczna',
  lokalne: 'Inicjatywa lokalna',
};

export const projectStatuses: Record<string, string> = {
  planowany: 'Planowany',
  'w-realizacji': 'W realizacji',
  zakonczony: 'Zakończony',
};

export const projectCategories: Record<string, string> = {
  archiwum: 'Digitalizacja i archiwum',
  edukacja: 'Edukacja',
  publikacje: 'Publikacje',
  wydarzenia: 'Wydarzenia i upamiętnienia',
  badania: 'Badania historyczne',
  dziedzictwo: 'Dziedzictwo materialne',
  technologie: 'Technologie',
};

export const archiveTypes: Record<string, string> = {
  dokument: 'Dokument',
  fotografia: 'Fotografia',
  rekopis: 'Rękopis',
  korespondencja: 'Korespondencja',
  publikacja: 'Publikacja',
  artykul: 'Artykuł naukowy',
  mapa: 'Mapa',
  audio: 'Nagranie audio',
  wideo: 'Materiał filmowy',
  relacja: 'Relacja świadka',
};

export const rightsLabels: Record<string, string> = {
  'domena-publiczna': 'Domena publiczna',
  'cc-by': 'CC BY 4.0',
  'cc-by-sa': 'CC BY-SA 4.0',
  'cc-by-nc': 'CC BY-NC 4.0',
  zastrzezone: 'Wszelkie prawa zastrzeżone',
  'do-ustalenia': 'Prawa do ustalenia',
};

export const galleryCategories: Record<string, string> = {
  historyczne: 'Fotografie historyczne',
  dokumenty: 'Dokumenty archiwalne',
  wydarzenia: 'Wydarzenia',
  ludzie: 'Ludzie fundacji',
  projekty: 'Projekty',
  region: 'Dziedzictwo regionu',
  film: 'Materiały filmowe',
};

export const placeKinds: Record<string, string> = {
  miejscowosc: 'Miejscowość',
  zabytek: 'Zabytek',
  pamiec: 'Miejsce pamięci',
  budynek: 'Budynek',
  wydarzenie: 'Miejsce wydarzenia historycznego',
  cmentarz: 'Cmentarz',
};

export const organLabels: Record<string, string> = {
  zarzad: 'Zarząd',
  rada: 'Rada fundacji',
  fundatorzy: 'Fundatorzy',
  zespol: 'Zespół',
  'rada-naukowa': 'Rada naukowa',
};

export const partnerTypes: Record<string, string> = {
  publiczna: 'Instytucje publiczne',
  uczelnia: 'Uczelnie',
  ngo: 'Organizacje pozarządowe',
  kultura: 'Instytucje kultury',
  firma: 'Przedsiębiorstwa',
  sponsor: 'Sponsorzy',
  media: 'Patroni medialni',
};

export const documentTypes: Record<string, string> = {
  statut: 'Statut',
  'sprawozdanie-merytoryczne': 'Sprawozdania merytoryczne',
  'sprawozdanie-finansowe': 'Sprawozdania finansowe',
  regulamin: 'Regulaminy',
  polityka: 'Polityki',
  oferta: 'Oferta partnerska',
  inne: 'Inne dokumenty',
};

export const timelineTracks: Record<string, string> = {
  patron: 'Patron',
  region: 'Region',
  fundacja: 'Fundacja',
  kontekst: 'Kontekst historyczny',
};

const plDate = new Intl.DateTimeFormat('pl-PL', { day: 'numeric', month: 'long', year: 'numeric' });
const plDateShort = new Intl.DateTimeFormat('pl-PL', { day: '2-digit', month: '2-digit', year: 'numeric' });
const plTime = new Intl.DateTimeFormat('pl-PL', { hour: '2-digit', minute: '2-digit' });
const plDateTime = new Intl.DateTimeFormat('pl-PL', {
  day: 'numeric',
  month: 'long',
  year: 'numeric',
  hour: '2-digit',
  minute: '2-digit',
});

export const formatDate = (d: Date | string | null | undefined) => (d ? plDate.format(new Date(d)) : '');
export const formatDateShort = (d: Date | string | null | undefined) => (d ? plDateShort.format(new Date(d)) : '');
export const formatTime = (d: Date | string | null | undefined) => (d ? plTime.format(new Date(d)) : '');
export const formatDateTime = (d: Date | string | null | undefined) => (d ? plDateTime.format(new Date(d)) : '');
export const isoDate = (d: Date | string | null | undefined) => (d ? new Date(d).toISOString() : undefined);

export function readingTime(text: string): number {
  const words = text.trim().split(/\s+/).filter(Boolean).length;
  return Math.max(1, Math.round(words / 200));
}

export function truncate(text: string, max = 160): string {
  if (text.length <= max) return text;
  const cut = text.slice(0, max);
  return cut.slice(0, cut.lastIndexOf(' ')).trim() + '…';
}

/** Zwraca kolejne i poprzednie wpisy względem bieżącego id. */
export function neighbours<T extends { id: string }>(list: T[], id: string): { prev?: T; next?: T } {
  const i = list.findIndex((e) => e.id === id);
  return { prev: i > 0 ? list[i - 1] : undefined, next: i >= 0 && i < list.length - 1 ? list[i + 1] : undefined };
}
