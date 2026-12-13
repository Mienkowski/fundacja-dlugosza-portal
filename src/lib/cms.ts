/**
 * Odczyt pojedynczych stron konfiguracyjnych (singletons) z plików YAML
 * zapisywanych przez panel Keystatic. Działa w czasie budowania i na serwerze.
 */
import { createReader } from '@keystatic/core/reader';
import keystaticConfig from '../../keystatic.config';

const reader = createReader(process.cwd(), keystaticConfig);

export type Ustawienia = NonNullable<Awaited<ReturnType<typeof reader.singletons.ustawienia.read>>>;
export type StronaGlowna = NonNullable<Awaited<ReturnType<typeof reader.singletons.stronaGlowna.read>>>;

const defaultUstawienia: Ustawienia = {
  name: 'Fundacja im. Ezechiela Długosza',
  shortName: 'Fundacja Długosza',
  slogan: 'Przeszłość inspiruje. Pamięć zobowiązuje. Przyszłość tworzymy razem.',
  missionShort: '',
  address: { street: '', postalCode: '', city: '', region: '', lat: null, lng: null },
  phone: '',
  email: '',
  krs: '',
  nip: '',
  regon: '',
  bankAccount: '',
  bankName: '',
  oppStatus: false,
  social: { facebook: '', instagram: '', linkedin: '', youtube: '' },
  founded: '',
};

let cacheUstawienia: Ustawienia | null = null;
let cacheStronaGlowna: StronaGlowna | null = null;

export async function getUstawienia(): Promise<Ustawienia> {
  if (cacheUstawienia) return cacheUstawienia;
  const data = await reader.singletons.ustawienia.read();
  cacheUstawienia = { ...defaultUstawienia, ...(data ?? {}) } as Ustawienia;
  return cacheUstawienia;
}

export async function getStronaGlowna(): Promise<StronaGlowna> {
  if (cacheStronaGlowna) return cacheStronaGlowna;
  const data = await reader.singletons.stronaGlowna.read();
  if (!data) throw new Error('Brak pliku src/data/strona-glowna.yaml');
  cacheStronaGlowna = data;
  return cacheStronaGlowna;
}

/** Czy pole tekstowe z CMS jest uzupełnione. */
export const filled = (v: string | null | undefined): v is string => typeof v === 'string' && v.trim().length > 0;

/** Pełny adres jako jedna linia (lub null, gdy brak danych). */
export function formatAddress(u: Ustawienia): string | null {
  const a = u.address;
  const parts = [a?.street, [a?.postalCode, a?.city].filter(filled).join(' ')].filter(filled);
  return parts.length ? parts.join(', ') : null;
}

/** Lista aktywnych kanałów społecznościowych. */
export function socialLinks(u: Ustawienia): { id: 'facebook' | 'instagram' | 'linkedin' | 'youtube'; url: string; label: string }[] {
  const labels = { facebook: 'Facebook', instagram: 'Instagram', linkedin: 'LinkedIn', youtube: 'YouTube' } as const;
  return (Object.keys(labels) as (keyof typeof labels)[])
    .map((id) => ({ id, url: u.social?.[id] ?? '', label: labels[id] }))
    .filter((s) => filled(s.url));
}
