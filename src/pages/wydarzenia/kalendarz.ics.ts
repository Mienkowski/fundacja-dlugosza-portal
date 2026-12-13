import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { calendar } from '../../lib/ics';

export const GET: APIRoute = async ({ site }) => {
  const origin = site?.origin ?? 'http://localhost:4321';
  const events = await getCollection('wydarzenia', ({ data }) => !data.draft);
  return new Response(calendar(events, origin, 'Fundacja im. Ezechiela Długosza – wydarzenia'), {
    headers: { 'content-type': 'text/calendar; charset=utf-8' },
  });
};
