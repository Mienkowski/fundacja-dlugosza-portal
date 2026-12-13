/**
 * Generowanie plików iCalendar (ICS) dla wydarzeń.
 */
import type { CollectionEntry } from 'astro:content';

const fmt = (d: Date) => d.toISOString().replace(/[-:]/g, '').replace(/\.\d{3}/, '');
const esc = (s: string) => s.replace(/\\/g, '\\\\').replace(/;/g, '\\;').replace(/,/g, '\\,').replace(/\r?\n/g, '\\n');
const fold = (line: string) => {
  const out: string[] = [];
  let rest = line;
  while (rest.length > 73) {
    out.push(rest.slice(0, 73));
    rest = ' ' + rest.slice(73);
  }
  out.push(rest);
  return out.join('\r\n');
};

export function eventToVevent(e: CollectionEntry<'wydarzenia'>, origin: string): string {
  const url = `${origin}/wydarzenia/${e.id}`;
  const location = e.data.location?.online ? e.data.location.url || 'Online' : [e.data.location?.name, e.data.location?.address].filter(Boolean).join(', ');
  const lines = [
    'BEGIN:VEVENT',
    `UID:${e.id}@${new URL(origin).host}`,
    `DTSTAMP:${fmt(new Date())}`,
    `DTSTART:${fmt(e.data.start)}`,
    `DTEND:${fmt(e.data.end ?? new Date(e.data.start.getTime() + 2 * 3600e3))}`,
    `SUMMARY:${esc(e.data.title)}`,
    `DESCRIPTION:${esc(e.data.excerpt + '\n' + url)}`,
    location ? `LOCATION:${esc(location)}` : '',
    `URL:${url}`,
    'END:VEVENT',
  ].filter(Boolean);
  return lines.map(fold).join('\r\n');
}

export function calendar(events: CollectionEntry<'wydarzenia'>[], origin: string, name: string): string {
  return [
    'BEGIN:VCALENDAR',
    'VERSION:2.0',
    'PRODID:-//Fundacja im. Ezechiela Dlugosza//Kalendarz//PL',
    'CALSCALE:GREGORIAN',
    'METHOD:PUBLISH',
    fold(`X-WR-CALNAME:${esc(name)}`),
    ...events.map((e) => eventToVevent(e, origin)),
    'END:VCALENDAR',
    '',
  ].join('\r\n');
}
