/**
 * Newsletter: zapis (POST) z mechanizmem double opt-in oraz potwierdzenie
 * i wypisanie (GET ?potwierdz=… / ?wypisz=…).
 */
import type { APIRoute } from 'astro';
import { botCheck, clientIp, FormError, newsletterConfirm, newsletterSubscribe, newsletterUnsubscribe, rateLimited, respond, validate } from '../../lib/forms';

export const prerender = false;

export const POST: APIRoute = async ({ request, clientAddress, site }) => {
  let back = '/';
  try {
    const fd = await request.formData();
    back = String(fd.get('powrot') ?? '/');
    const ip = clientIp(request, clientAddress);
    if (rateLimited(ip, 5)) throw new FormError('Zbyt wiele prób. Spróbuj ponownie za kilka minut.', 429);
    botCheck(fd);
    const { email } = validate('newsletter', fd) as { email: string };
    const result = await newsletterSubscribe(email, (site ?? new URL(request.url)).origin);
    const message =
      result.status === 'already'
        ? 'Ten adres jest już zapisany do newslettera.'
        : result.mailed
          ? 'Sprawdź skrzynkę i kliknij link potwierdzający zapis.'
          : 'Zgłoszenie przyjęte. Potwierdzenie prześlemy po uruchomieniu wysyłki newslettera.';
    return respond(request, true, message, '/dziekujemy?typ=newsletter');
  } catch (err) {
    const e = err instanceof FormError ? err : new FormError('Wystąpił błąd. Spróbuj ponownie później.', 500);
    if (!(err instanceof FormError)) console.error('[newsletter]', err);
    return respond(request, false, e.message, back, e.status);
  }
};

export const GET: APIRoute = async ({ url }) => {
  const confirm = url.searchParams.get('potwierdz');
  const unsub = url.searchParams.get('wypisz');
  if (confirm) {
    const ok = await newsletterConfirm(confirm);
    return new Response(null, { status: 303, headers: { location: ok ? '/dziekujemy?typ=newsletter-potwierdzony' : '/dziekujemy?typ=newsletter-blad' } });
  }
  if (unsub) {
    const ok = await newsletterUnsubscribe(unsub);
    return new Response(null, { status: 303, headers: { location: ok ? '/dziekujemy?typ=newsletter-wypisany' : '/dziekujemy?typ=newsletter-blad' } });
  }
  return new Response('Bad Request', { status: 400 });
};
