/**
 * Nagłówki bezpieczeństwa dla każdej odpowiedzi (Security by Design).
 * CSP dopuszcza skrypty inline Astro (hash/nonce nie są potrzebne dla
 * is:inline) oraz kafelki OpenStreetMap i – po zgodzie – analitykę.
 */
import { defineMiddleware } from 'astro:middleware';
import { cspHeader } from './lib/csp';


export const onRequest = defineMiddleware(async (context, next) => {
  const response = await next();
  const isKeystatic = context.url.pathname.startsWith('/keystatic') || context.url.pathname.startsWith('/api/keystatic');
  const h = response.headers;
  if (!isKeystatic) h.set('Content-Security-Policy', cspHeader);
  h.set('X-Content-Type-Options', 'nosniff');
  h.set('X-Frame-Options', 'SAMEORIGIN');
  h.set('Referrer-Policy', 'strict-origin-when-cross-origin');
  h.set('Permissions-Policy', 'camera=(), microphone=(), geolocation=(), payment=()');
  h.set('Strict-Transport-Security', 'max-age=31536000; includeSubDomains');
  return response;
});
