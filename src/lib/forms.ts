/**
 * Obsługa formularzy po stronie serwera: walidacja, ochrona przed botami,
 * ograniczanie liczby żądań, zapis zgłoszeń i powiadomienia e-mail.
 *
 * Zgłoszenia są zapisywane w katalogu data/zgloszenia/<typ>/ (poza repozytorium).
 * Jeśli skonfigurowano SMTP (.env), wysyłane jest też powiadomienie na
 * FORMS_RECIPIENT_EMAIL. Do czasu konfiguracji zgłoszenia czekają w plikach.
 */
import { promises as fs } from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';

export type FormType = 'kontakt' | 'wolontariat' | 'archiwum-spoleczne' | 'partner' | 'newsletter' | 'wydarzenie';

const DATA_DIR = path.join(process.cwd(), 'data');
const MAX_FILE_BYTES = 15 * 1024 * 1024;
const ALLOWED_MIME = new Set(['image/jpeg', 'image/png', 'image/webp', 'image/tiff', 'application/pdf', 'audio/mpeg', 'audio/wav', 'audio/mp4', 'video/mp4']);

/* ---------- ograniczanie liczby żądań (w pamięci procesu) ---------- */
const hits = new Map<string, number[]>();
export function rateLimited(ip: string, limit = 8, windowMs = 10 * 60 * 1000): boolean {
  const now = Date.now();
  const list = (hits.get(ip) ?? []).filter((t) => now - t < windowMs);
  list.push(now);
  hits.set(ip, list);
  if (hits.size > 5000) hits.clear();
  return list.length > limit;
}

/* ---------- narzędzia ---------- */
const str = (fd: FormData, key: string, max = 2000) =>
  String(fd.get(key) ?? '')
    .trim()
    .slice(0, max);
const bool = (fd: FormData, key: string) => ['on', 'true', '1', 'tak'].includes(String(fd.get(key) ?? '').toLowerCase());
const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v);

export class FormError extends Error {
  constructor(
    message: string,
    public status = 400,
  ) {
    super(message);
  }
}

/** Honeypot + minimalny czas wypełniania (boty wysyłają natychmiast). */
export function botCheck(fd: FormData) {
  if (str(fd, 'firma')) throw new FormError('Zgłoszenie odrzucone.', 400);
  const ts = Number(fd.get('ts'));
  if (ts && Date.now() - ts < 2500) throw new FormError('Formularz został wysłany zbyt szybko. Spróbuj ponownie.', 400);
}

export type Submission = { typ: FormType; id: string; receivedAt: string; data: Record<string, unknown>; files: string[] };

/* ---------- walidacja per typ ---------- */
export function validate(typ: FormType, fd: FormData): Record<string, unknown> {
  switch (typ) {
    case 'kontakt': {
      const d = { imie: str(fd, 'imie', 120), email: str(fd, 'email', 200), temat: str(fd, 'temat', 80), tresc: str(fd, 'tresc', 5000), rodo: bool(fd, 'rodo') };
      if (!d.imie) throw new FormError('Podaj imię i nazwisko.');
      if (!isEmail(d.email)) throw new FormError('Podaj poprawny adres e-mail.');
      if (!d.temat) throw new FormError('Wybierz temat wiadomości.');
      if (d.tresc.length < 10) throw new FormError('Treść wiadomości jest za krótka.');
      if (!d.rodo) throw new FormError('Wymagana jest zgoda na przetwarzanie danych.');
      return d;
    }
    case 'wolontariat': {
      const d = {
        imie: str(fd, 'imie', 120),
        email: str(fd, 'email', 200),
        telefon: str(fd, 'telefon', 40),
        obszary: fd.getAll('obszary').map(String).slice(0, 10),
        dostepnosc: str(fd, 'dostepnosc', 500),
        o_sobie: str(fd, 'o_sobie', 3000),
        rodo: bool(fd, 'rodo'),
      };
      if (!d.imie) throw new FormError('Podaj imię i nazwisko.');
      if (!isEmail(d.email)) throw new FormError('Podaj poprawny adres e-mail.');
      if (!d.obszary.length) throw new FormError('Wybierz co najmniej jeden obszar wolontariatu.');
      if (!d.rodo) throw new FormError('Wymagana jest zgoda na przetwarzanie danych.');
      return d;
    }
    case 'archiwum-spoleczne': {
      const d = {
        imie: str(fd, 'imie', 120),
        email: str(fd, 'email', 200),
        telefon: str(fd, 'telefon', 40),
        rodzaj: str(fd, 'rodzaj', 60),
        tytul: str(fd, 'tytul', 200),
        opis: str(fd, 'opis', 6000),
        datowanie: str(fd, 'datowanie', 100),
        miejsce: str(fd, 'miejsce', 150),
        osoby: str(fd, 'osoby', 500),
        pochodzenie: str(fd, 'pochodzenie', 1000),
        prawa: str(fd, 'prawa', 60),
        licencja: bool(fd, 'licencja'),
        regulamin: bool(fd, 'regulamin'),
        rodo: bool(fd, 'rodo'),
      };
      if (!d.imie) throw new FormError('Podaj imię i nazwisko.');
      if (!isEmail(d.email)) throw new FormError('Podaj poprawny adres e-mail.');
      if (!d.rodzaj) throw new FormError('Wybierz rodzaj materiału.');
      if (!d.tytul) throw new FormError('Podaj tytuł lub krótką nazwę materiału.');
      if (d.opis.length < 20) throw new FormError('Opisz materiał nieco dokładniej (min. 20 znaków).');
      if (!d.prawa) throw new FormError('Wskaż, kto jest właścicielem praw do materiału.');
      if (!d.licencja || !d.regulamin || !d.rodo) throw new FormError('Wymagane są wszystkie zgody.');
      return d;
    }
    case 'partner': {
      const d = {
        organizacja: str(fd, 'organizacja', 200),
        imie: str(fd, 'imie', 120),
        email: str(fd, 'email', 200),
        telefon: str(fd, 'telefon', 40),
        rodzaj: str(fd, 'rodzaj', 60),
        propozycja: str(fd, 'propozycja', 5000),
        rodo: bool(fd, 'rodo'),
      };
      if (!d.organizacja) throw new FormError('Podaj nazwę organizacji.');
      if (!d.imie) throw new FormError('Podaj imię i nazwisko osoby kontaktowej.');
      if (!isEmail(d.email)) throw new FormError('Podaj poprawny adres e-mail.');
      if (d.propozycja.length < 10) throw new FormError('Opisz propozycję współpracy.');
      if (!d.rodo) throw new FormError('Wymagana jest zgoda na przetwarzanie danych.');
      return d;
    }
    case 'wydarzenie': {
      const d = { wydarzenie: str(fd, 'wydarzenie', 200), imie: str(fd, 'imie', 120), email: str(fd, 'email', 200), osoby: Math.min(10, Math.max(1, Number(fd.get('osoby')) || 1)), uwagi: str(fd, 'uwagi', 1000), rodo: bool(fd, 'rodo') };
      if (!d.wydarzenie) throw new FormError('Brak identyfikatora wydarzenia.');
      if (!d.imie) throw new FormError('Podaj imię i nazwisko.');
      if (!isEmail(d.email)) throw new FormError('Podaj poprawny adres e-mail.');
      if (!d.rodo) throw new FormError('Wymagana jest zgoda na przetwarzanie danych.');
      return d;
    }
    case 'newsletter': {
      const d = { email: str(fd, 'email', 200), zgoda: bool(fd, 'zgoda') };
      if (!isEmail(d.email)) throw new FormError('Podaj poprawny adres e-mail.');
      if (!d.zgoda) throw new FormError('Wymagana jest zgoda na otrzymywanie newslettera.');
      return d;
    }
  }
}

/* ---------- zapis ---------- */
export async function saveSubmission(typ: FormType, data: Record<string, unknown>, fd: FormData, meta: { ip: string; ua: string }): Promise<Submission> {
  const id = `${new Date().toISOString().replace(/[:.]/g, '-')}-${crypto.randomBytes(3).toString('hex')}`;
  const dir = path.join(DATA_DIR, 'zgloszenia', typ);
  await fs.mkdir(dir, { recursive: true });
  const files: string[] = [];
  for (const [key, value] of fd.entries()) {
    if (value instanceof File && value.size > 0) {
      if (value.size > MAX_FILE_BYTES) throw new FormError('Plik jest za duży (maks. 15 MB).');
      if (!ALLOWED_MIME.has(value.type)) throw new FormError('Niedozwolony rodzaj pliku. Dozwolone: JPG, PNG, WebP, TIFF, PDF, MP3, WAV, MP4.');
      const ext = path.extname(value.name).toLowerCase().replace(/[^a-z0-9.]/g, '') || '.bin';
      const safe = `${id}-${key}-${crypto.randomBytes(2).toString('hex')}${ext}`;
      await fs.writeFile(path.join(dir, safe), Buffer.from(await value.arrayBuffer()));
      files.push(safe);
    }
  }
  const sub: Submission = { typ, id, receivedAt: new Date().toISOString(), data: { ...data, _ipHash: crypto.createHash('sha256').update(meta.ip).digest('hex').slice(0, 16), _ua: meta.ua.slice(0, 200) }, files };
  await fs.writeFile(path.join(dir, `${id}.json`), JSON.stringify(sub, null, 2), 'utf8');
  return sub;
}

/* ---------- e-mail ---------- */
export function mailConfigured(): boolean {
  return !!(process.env.SMTP_HOST && process.env.FORMS_RECIPIENT_EMAIL);
}

export async function sendMail(opts: { to: string; subject: string; text: string }): Promise<boolean> {
  if (!process.env.SMTP_HOST) return false;
  const nodemailer = await import('nodemailer');
  const transport = nodemailer.createTransport({
    host: process.env.SMTP_HOST,
    port: Number(process.env.SMTP_PORT ?? 587),
    secure: Number(process.env.SMTP_PORT ?? 587) === 465,
    auth: process.env.SMTP_USER ? { user: process.env.SMTP_USER, pass: process.env.SMTP_PASS } : undefined,
  });
  await transport.sendMail({ from: process.env.SMTP_FROM ?? process.env.SMTP_USER ?? 'noreply@localhost', ...opts });
  return true;
}

export async function notifyAdmin(sub: Submission) {
  if (!mailConfigured()) return;
  const lines = Object.entries(sub.data)
    .filter(([k]) => !k.startsWith('_'))
    .map(([k, v]) => `${k}: ${Array.isArray(v) ? v.join(', ') : v}`);
  await sendMail({
    to: process.env.FORMS_RECIPIENT_EMAIL!,
    subject: `[Formularz: ${sub.typ}] nowe zgłoszenie ${sub.id}`,
    text: `${lines.join('\n')}\n\nPliki: ${sub.files.join(', ') || 'brak'}\nZapisano w data/zgloszenia/${sub.typ}/${sub.id}.json`,
  }).catch(() => {});
}

/* ---------- newsletter: double opt-in ---------- */
type NlRecord = { email: string; token: string; createdAt: string; confirmedAt: string | null; unsubscribedAt: string | null };
const NL_FILE = path.join(DATA_DIR, 'newsletter', 'subskrybenci.json');

async function readNl(): Promise<NlRecord[]> {
  try {
    return JSON.parse(await fs.readFile(NL_FILE, 'utf8'));
  } catch {
    return [];
  }
}
async function writeNl(list: NlRecord[]) {
  await fs.mkdir(path.dirname(NL_FILE), { recursive: true });
  await fs.writeFile(NL_FILE, JSON.stringify(list, null, 2), 'utf8');
}

export async function newsletterSubscribe(email: string, siteUrl: string): Promise<{ status: 'pending' | 'already'; mailed: boolean }> {
  const list = await readNl();
  const existing = list.find((r) => r.email.toLowerCase() === email.toLowerCase());
  if (existing?.confirmedAt && !existing.unsubscribedAt) return { status: 'already', mailed: false };
  const token = crypto.randomBytes(24).toString('hex');
  if (existing) Object.assign(existing, { token, createdAt: new Date().toISOString(), confirmedAt: null, unsubscribedAt: null });
  else list.push({ email, token, createdAt: new Date().toISOString(), confirmedAt: null, unsubscribedAt: null });
  await writeNl(list);
  const link = `${siteUrl}/api/newsletter?potwierdz=${token}`;
  const mailed = await sendMail({
    to: email,
    subject: 'Potwierdź zapis do newslettera Fundacji im. Ezechiela Długosza',
    text: `Dziękujemy za zainteresowanie. Aby potwierdzić zapis, kliknij: ${link}\n\nJeśli to nie Ty, zignoruj tę wiadomość.`,
  }).catch(() => false);
  return { status: 'pending', mailed };
}

export async function newsletterConfirm(token: string): Promise<boolean> {
  const list = await readNl();
  const rec = list.find((r) => r.token === token);
  if (!rec) return false;
  rec.confirmedAt = new Date().toISOString();
  rec.unsubscribedAt = null;
  await writeNl(list);
  return true;
}

export async function newsletterUnsubscribe(token: string): Promise<boolean> {
  const list = await readNl();
  const rec = list.find((r) => r.token === token);
  if (!rec) return false;
  rec.unsubscribedAt = new Date().toISOString();
  await writeNl(list);
  return true;
}

/* ---------- odpowiedź ---------- */
export function wantsJson(request: Request) {
  return (request.headers.get('accept') ?? '').includes('application/json');
}

export function respond(request: Request, ok: boolean, message: string, redirectTo: string, status = ok ? 200 : 400): Response {
  if (wantsJson(request)) return new Response(JSON.stringify({ ok, message }), { status, headers: { 'content-type': 'application/json; charset=utf-8' } });
  const url = new URL(redirectTo, 'http://local');
  url.searchParams.set(ok ? 'ok' : 'blad', message);
  return new Response(null, { status: 303, headers: { location: url.pathname + url.search } });
}

export function clientIp(request: Request, fallback = '0.0.0.0'): string {
  return (request.headers.get('x-forwarded-for') ?? '').split(',')[0].trim() || fallback;
}
