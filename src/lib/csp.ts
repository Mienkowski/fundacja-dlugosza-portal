/**
 * Polityka Content-Security-Policy współdzielona przez middleware (nagłówek
 * HTTP dla tras renderowanych na żądanie) i szablon Base.astro (meta tag dla
 * stron prerenderowanych, które adapter Node serwuje z pominięciem middleware).
 * Na produkcji te same nagłówki powinien dodawać także reverse proxy
 * (patrz docs/WDROZENIE-I-UTRZYMANIE.md).
 */
export const cspDirectives = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com",
  "style-src 'self' 'unsafe-inline'",
  "img-src 'self' data: blob: https://tile.openstreetmap.org https://*.tile.openstreetmap.org https://i.ytimg.com",
  "font-src 'self' data:",
  "media-src 'self' blob:",
  "connect-src 'self' https://www.google-analytics.com https://*.google-analytics.com",
  "frame-src 'self' https://www.youtube-nocookie.com https://player.vimeo.com",
  "object-src 'none'",
  "base-uri 'self'",
  "form-action 'self'",
];

/** Pełna polityka do nagłówka HTTP. */
export const cspHeader = [...cspDirectives, "frame-ancestors 'self'", 'upgrade-insecure-requests'].join('; ');

/** Wersja do <meta http-equiv> – bez dyrektyw ignorowanych w meta (frame-ancestors). */
export const cspMeta = [...cspDirectives, 'upgrade-insecure-requests'].join('; ');
