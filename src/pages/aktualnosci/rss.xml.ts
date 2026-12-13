import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { getUstawienia } from '../../lib/cms';

const esc = (s: string) => s.replace(/[<>&'"]/g, (c) => ({ '<': '&lt;', '>': '&gt;', '&': '&amp;', "'": '&apos;', '"': '&quot;' })[c]!);

export const GET: APIRoute = async ({ site }) => {
  const u = await getUstawienia();
  const origin = site?.origin ?? 'http://localhost:4321';
  const news = (await getCollection('aktualnosci', ({ data }) => !data.draft)).sort((a, b) => b.data.date.getTime() - a.data.date.getTime()).slice(0, 30);
  const items = news
    .map(
      (n) => `<item>
  <title>${esc(n.data.title)}</title>
  <link>${origin}/aktualnosci/${n.id}</link>
  <guid isPermaLink="true">${origin}/aktualnosci/${n.id}</guid>
  <pubDate>${n.data.date.toUTCString()}</pubDate>
  <description>${esc(n.data.excerpt)}</description>
  <category>${esc(n.data.category)}</category>
</item>`,
    )
    .join('\n');
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom">
<channel>
  <title>${esc(u.name)} – Aktualności</title>
  <link>${origin}/aktualnosci</link>
  <description>${esc(u.missionShort || 'Aktualności fundacji')}</description>
  <language>pl-PL</language>
  <atom:link href="${origin}/aktualnosci/rss.xml" rel="self" type="application/rss+xml" />
${items}
</channel>
</rss>`;
  return new Response(xml, { headers: { 'content-type': 'application/rss+xml; charset=utf-8' } });
};
