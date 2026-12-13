/**
 * Wspólny punkt końcowy formularzy: kontakt, wolontariat, archiwum społeczne,
 * partner, rejestracja na wydarzenie. Pole „typ” określa rodzaj zgłoszenia.
 */
import type { APIRoute } from 'astro';
import { botCheck, clientIp, FormError, notifyAdmin, rateLimited, respond, saveSubmission, validate, type FormType } from '../../lib/forms';

export const prerender = false;

type SubmitType = Exclude<FormType, 'newsletter'>;
const TYPES: SubmitType[] = ['kontakt', 'wolontariat', 'archiwum-spoleczne', 'partner', 'wydarzenie'];

export const POST: APIRoute = async ({ request, clientAddress }) => {
  let back = '/';
  try {
    const fd = await request.formData();
    back = String(fd.get('powrot') ?? '/');
    const typ = String(fd.get('typ') ?? '') as SubmitType;
    if (!TYPES.includes(typ)) throw new FormError('Nieznany rodzaj formularza.');
    const ip = clientIp(request, clientAddress);
    if (rateLimited(ip)) throw new FormError('Zbyt wiele zgłoszeń. Spróbuj ponownie za kilka minut.', 429);
    botCheck(fd);
    const data = validate(typ, fd);
    const sub = await saveSubmission(typ, data, fd, { ip, ua: request.headers.get('user-agent') ?? '' });
    await notifyAdmin(sub);
    const message = {
      kontakt: 'Dziękujemy za wiadomość. Odpowiemy najszybciej, jak to możliwe.',
      wolontariat: 'Dziękujemy za zgłoszenie. Skontaktujemy się z Tobą w sprawie wolontariatu.',
      'archiwum-spoleczne': 'Dziękujemy. Zgłoszenie trafiło do moderacji; opiekun archiwum skontaktuje się z Tobą przed publikacją.',
      partner: 'Dziękujemy za propozycję współpracy. Odezwiemy się po jej przeanalizowaniu.',
      wydarzenie: 'Dziękujemy za rejestrację. Potwierdzenie prześlemy na podany adres e-mail.',
    }[typ];
    return respond(request, true, message, `/dziekujemy?typ=${typ}`);
  } catch (err) {
    const e = err instanceof FormError ? err : new FormError('Wystąpił błąd. Spróbuj ponownie później.', 500);
    if (!(err instanceof FormError)) console.error('[formularz]', err);
    return respond(request, false, e.message, back, e.status);
  }
};

export const GET: APIRoute = () => new Response('Method Not Allowed', { status: 405 });
