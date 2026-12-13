import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';
import { calendar } from '../../lib/ics';

export async function getStaticPaths() {
  const events = await getCollection('wydarzenia', ({ data }) => !data.draft);
  return events.map((e) => ({ params: { id: e.id }, props: { e } }));
}

export const GET: APIRoute = async ({ props, site }) => {
  const origin = site?.origin ?? 'http://localhost:4321';
  const body = calendar([props.e], origin, props.e.data.title);
  return new Response(body, {
    headers: { 'content-type': 'text/calendar; charset=utf-8', 'content-disposition': `attachment; filename="${props.e.id}.ics"` },
  });
};
