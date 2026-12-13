/**
 * Budowanie danych strukturalnych Schema.org (JSON-LD).
 * Wszystkie obiekty opisują wyłącznie treści faktycznie obecne na stronie.
 */
import type { Ustawienia } from './cms';
import { filled, formatAddress, socialLinks } from './cms';

export type JsonLd = Record<string, unknown>;

export function organizationLd(site: URL, u: Ustawienia): JsonLd {
  const addr = formatAddress(u);
  const ld: JsonLd = {
    '@context': 'https://schema.org',
    '@type': 'NGO',
    '@id': `${site.origin}/#organization`,
    name: u.name,
    url: site.origin,
    logo: `${site.origin}/logo.svg`,
    description: u.missionShort || undefined,
    sameAs: socialLinks(u).map((s) => s.url),
  };
  if (filled(u.shortName)) ld.alternateName = u.shortName;
  if (filled(u.email)) ld.email = u.email;
  if (filled(u.phone)) ld.telephone = u.phone;
  if (addr) {
    ld.address = {
      '@type': 'PostalAddress',
      streetAddress: u.address?.street || undefined,
      postalCode: u.address?.postalCode || undefined,
      addressLocality: u.address?.city || undefined,
      addressRegion: u.address?.region || undefined,
      addressCountry: 'PL',
    };
  }
  if (filled(u.nip)) ld.taxID = u.nip;
  if (filled(u.founded)) ld.foundingDate = u.founded;
  return ld;
}

export function websiteLd(site: URL, u: Ustawienia): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'WebSite',
    '@id': `${site.origin}/#website`,
    url: site.origin,
    name: u.name,
    inLanguage: 'pl-PL',
    publisher: { '@id': `${site.origin}/#organization` },
    potentialAction: {
      '@type': 'SearchAction',
      target: { '@type': 'EntryPoint', urlTemplate: `${site.origin}/szukaj?q={search_term_string}` },
      'query-input': 'required name=search_term_string',
    },
  };
}

export function breadcrumbLd(site: URL, crumbs: { label: string; href: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: crumbs.map((c, i) => ({
      '@type': 'ListItem',
      position: i + 1,
      name: c.label,
      item: new URL(c.href, site.origin).toString(),
    })),
  };
}

export function articleLd(
  site: URL,
  opts: {
    url: string;
    headline: string;
    description: string;
    datePublished: Date;
    dateModified?: Date | null;
    author?: string | null;
    image?: string | null;
    section?: string;
    keywords?: string[] | null;
  },
): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'NewsArticle',
    mainEntityOfPage: new URL(opts.url, site.origin).toString(),
    headline: opts.headline,
    description: opts.description,
    datePublished: opts.datePublished.toISOString(),
    dateModified: (opts.dateModified ?? opts.datePublished).toISOString(),
    author: opts.author ? { '@type': 'Person', name: opts.author } : { '@id': `${site.origin}/#organization` },
    publisher: { '@id': `${site.origin}/#organization` },
    image: opts.image ? new URL(opts.image, site.origin).toString() : undefined,
    articleSection: opts.section,
    keywords: opts.keywords?.length ? opts.keywords.join(', ') : undefined,
    inLanguage: 'pl-PL',
  };
}

export function eventLd(
  site: URL,
  opts: {
    url: string;
    name: string;
    description: string;
    start: Date;
    end?: Date | null;
    locationName?: string | null;
    address?: string | null;
    online?: boolean | null;
    onlineUrl?: string | null;
    organizer?: string | null;
    image?: string | null;
  },
): JsonLd {
  const location = opts.online
    ? { '@type': 'VirtualLocation', url: opts.onlineUrl || new URL(opts.url, site.origin).toString() }
    : opts.locationName || opts.address
      ? {
          '@type': 'Place',
          name: opts.locationName || undefined,
          address: opts.address || undefined,
        }
      : undefined;
  return {
    '@context': 'https://schema.org',
    '@type': 'Event',
    name: opts.name,
    description: opts.description,
    url: new URL(opts.url, site.origin).toString(),
    startDate: opts.start.toISOString(),
    endDate: opts.end ? opts.end.toISOString() : undefined,
    eventAttendanceMode: opts.online
      ? 'https://schema.org/OnlineEventAttendanceMode'
      : 'https://schema.org/OfflineEventAttendanceMode',
    eventStatus: 'https://schema.org/EventScheduled',
    location,
    organizer: opts.organizer
      ? { '@type': 'Organization', name: opts.organizer }
      : { '@id': `${site.origin}/#organization` },
    image: opts.image ? new URL(opts.image, site.origin).toString() : undefined,
  };
}

export function personLd(site: URL, opts: { name: string; url: string; description: string; birthDate?: string; deathDate?: string }): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'Person',
    name: opts.name,
    url: new URL(opts.url, site.origin).toString(),
    description: opts.description,
    birthDate: opts.birthDate,
    deathDate: opts.deathDate,
  };
}

export function faqLd(items: { question: string; answerHtml: string }[]): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map((i) => ({
      '@type': 'Question',
      name: i.question,
      acceptedAnswer: { '@type': 'Answer', text: i.answerHtml },
    })),
  };
}

export function creativeWorkLd(
  site: URL,
  opts: {
    url: string;
    name: string;
    description: string;
    type?: 'CreativeWork' | 'Book' | 'Photograph' | 'ImageObject' | 'AudioObject' | 'VideoObject' | 'Map' | 'Manuscript';
    identifier?: string;
    dateCreated?: string | null;
    author?: string | null;
    license?: string | null;
    image?: string | null;
    isbn?: string | null;
    publisher?: string | null;
  },
): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': opts.type ?? 'CreativeWork',
    name: opts.name,
    description: opts.description,
    url: new URL(opts.url, site.origin).toString(),
    identifier: opts.identifier,
    dateCreated: opts.dateCreated || undefined,
    author: opts.author ? { '@type': 'Person', name: opts.author } : undefined,
    license: opts.license || undefined,
    image: opts.image ? new URL(opts.image, site.origin).toString() : undefined,
    isbn: opts.isbn || undefined,
    publisher: opts.publisher ? { '@type': 'Organization', name: opts.publisher } : undefined,
    isPartOf: { '@id': `${site.origin}/#website` },
  };
}

export function collectionPageLd(site: URL, opts: { url: string; name: string; description: string }): JsonLd {
  return {
    '@context': 'https://schema.org',
    '@type': 'CollectionPage',
    name: opts.name,
    description: opts.description,
    url: new URL(opts.url, site.origin).toString(),
    isPartOf: { '@id': `${site.origin}/#website` },
  };
}

export const licenseUrl: Record<string, string | null> = {
  'domena-publiczna': 'https://creativecommons.org/publicdomain/mark/1.0/',
  'cc-by': 'https://creativecommons.org/licenses/by/4.0/',
  'cc-by-sa': 'https://creativecommons.org/licenses/by-sa/4.0/',
  'cc-by-nc': 'https://creativecommons.org/licenses/by-nc/4.0/',
  zastrzezone: null,
  'do-ustalenia': null,
};
