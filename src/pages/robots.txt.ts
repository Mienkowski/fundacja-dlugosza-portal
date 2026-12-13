import type { APIRoute } from 'astro';

export const GET: APIRoute = ({ site }) => {
  const origin = site?.origin ?? '';
  const body = `User-agent: *
Allow: /
Disallow: /keystatic
Disallow: /api/
Disallow: /dziekujemy

Sitemap: ${origin}/sitemap-index.xml
`;
  return new Response(body, { headers: { 'content-type': 'text/plain; charset=utf-8' } });
};
