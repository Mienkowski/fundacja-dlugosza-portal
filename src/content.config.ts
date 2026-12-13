/**
 * Kolekcje treści Astro. Schematy muszą odpowiadać polom zdefiniowanym
 * w keystatic.config.ts (panel CMS zapisuje pliki, Astro je odczytuje).
 */
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const md = (dir: string) => glob({ base: `./src/content/${dir}`, pattern: '**/*.md' });
const yaml = (dir: string) => glob({ base: `./src/content/${dir}`, pattern: '**/*.yaml' });

const seoSchema = z
  .object({
    title: z.string().optional().nullable(),
    description: z.string().optional().nullable(),
    noindex: z.boolean().optional().nullable(),
  })
  .partial()
  .optional()
  .nullable();

const sourcesSchema = z
  .array(z.object({ opis: z.string(), url: z.string().optional().nullable() }))
  .optional()
  .nullable();

const optStr = z.string().optional().nullable();
const optDate = z.coerce.date().optional().nullable();
const strList = z.array(z.string()).optional().nullable();

const aktualnosci = defineCollection({
  loader: md('aktualnosci'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      date: z.coerce.date(),
      updated: optDate,
      author: optStr,
      category: z
        .enum(['fundacja', 'historia', 'edukacja', 'wydarzenia', 'projekty', 'wspolpraca', 'publikacje', 'media'])
        .default('fundacja'),
      excerpt: z.string(),
      cover: image().optional().nullable(),
      coverAlt: optStr,
      tags: strList,
      gallery: z
        .array(z.object({ image: image(), alt: z.string(), caption: optStr }))
        .default([]),
      videos: z
        .array(
          z.object({
            title: z.string(),
            url: optStr,
            file: optStr,
            poster: image().optional().nullable(),
            transcript: optStr,
          }),
        )
        .default([]),
      sources: sourcesSchema,
      draft: z.boolean().default(false),
      seo: seoSchema,
    }),
});

const wydarzenia = defineCollection({
  loader: md('wydarzenia'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      type: z
        .enum(['konferencja', 'spotkanie', 'wystawa', 'warsztaty', 'wyklad', 'uroczystosc', 'rocznica', 'lokalne'])
        .default('spotkanie'),
      start: z.coerce.date(),
      end: optDate,
      location: z
        .object({
          name: optStr,
          address: optStr,
          online: z.boolean().optional().nullable(),
          url: optStr,
        })
        .partial()
        .optional()
        .nullable(),
      excerpt: z.string(),
      cover: image().optional().nullable(),
      coverAlt: optStr,
      program: z.array(z.object({ time: optStr, title: z.string() })).optional().nullable(),
      registrationUrl: optStr,
      organizer: optStr,
      draft: z.boolean().default(false),
      seo: seoSchema,
    }),
});

const projekty = defineCollection({
  loader: md('projekty'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      status: z.enum(['planowany', 'w-realizacji', 'zakonczony']).default('planowany'),
      category: z
        .enum(['archiwum', 'edukacja', 'publikacje', 'wydarzenia', 'badania', 'dziedzictwo', 'technologie'])
        .default('archiwum'),
      summary: z.string(),
      start: optDate,
      end: optDate,
      goals: strList,
      results: strList,
      partners: z.array(z.string().nullable()).optional().nullable(),
      funding: optStr,
      cover: image().optional().nullable(),
      coverAlt: optStr,
      draft: z.boolean().default(false),
      seo: seoSchema,
    }),
});

const publikacje = defineCollection({
  loader: md('publikacje'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      subtitle: optStr,
      authors: z.string(),
      year: z.number().optional().nullable(),
      publisher: optStr,
      place: optStr,
      series: optStr,
      isbn: optStr,
      pages: z.number().optional().nullable(),
      cover: image().optional().nullable(),
      kind: z.enum(['ksiazka', 'artykul', 'broszura', 'fundacja']).default('ksiazka'),
      availability: z.enum(['plik', 'archiwum', 'opis']).default('opis'),
      file: optStr,
      rights: optStr,
      seo: seoSchema,
    }),
});

const osCzasu = defineCollection({
  loader: md('os-czasu'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      dateLabel: z.string(),
      sortDate: z.coerce.date(),
      track: z.enum(['patron', 'region', 'fundacja', 'kontekst']).default('patron'),
      image: image().optional().nullable(),
      imageAlt: optStr,
      source: optStr,
      verified: z.boolean().default(false),
    }),
});

const archiwum = defineCollection({
  loader: md('archiwum'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      signature: z.string(),
      type: z
        .enum([
          'dokument',
          'fotografia',
          'rekopis',
          'korespondencja',
          'publikacja',
          'artykul',
          'mapa',
          'audio',
          'wideo',
          'relacja',
        ])
        .default('dokument'),
      dateLabel: optStr,
      sortDate: optDate,
      author: optStr,
      place: optStr,
      persons: strList,
      keywords: strList,
      provenance: optStr,
      rights: z
        .enum(['domena-publiczna', 'cc-by', 'cc-by-sa', 'cc-by-nc', 'zastrzezone', 'do-ustalenia'])
        .default('do-ustalenia'),
      downloadable: z.boolean().default(false),
      image: image().optional().nullable(),
      imageAlt: optStr,
      file: optStr,
      transcript: optStr,
      relatedPublication: optStr,
    }),
});

const galeria = defineCollection({
  loader: yaml('galeria'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      category: z
        .enum(['historyczne', 'dokumenty', 'wydarzenia', 'ludzie', 'projekty', 'region', 'film'])
        .default('historyczne'),
      image: image(),
      alt: z.string(),
      caption: optStr,
      dateLabel: optStr,
      author: optStr,
      rights: optStr,
      videoUrl: optStr,
      before: image().optional().nullable(),
      after: image().optional().nullable(),
    }),
});

const miejsca = defineCollection({
  loader: md('miejsca'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      kind: z.enum(['miejscowosc', 'zabytek', 'pamiec', 'budynek', 'wydarzenie', 'cmentarz']).default('miejscowosc'),
      lat: z.number(),
      lng: z.number(),
      period: optStr,
      image: image().optional().nullable(),
      imageAlt: optStr,
      source: optStr,
      verified: z.boolean().default(false),
    }),
});

const strony = defineCollection({
  loader: md('strony'),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      lead: optStr,
      cover: image().optional().nullable(),
      coverAlt: optStr,
      updated: optDate,
      seo: seoSchema,
    }),
});

const zespol = defineCollection({
  loader: yaml('zespol'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      role: z.string(),
      organ: z.enum(['zarzad', 'rada', 'fundatorzy', 'zespol', 'rada-naukowa']).default('zarzad'),
      bio: optStr,
      photo: image().optional().nullable(),
      order: z.number().default(10),
    }),
});

const partnerzy = defineCollection({
  loader: yaml('partnerzy'),
  schema: ({ image }) =>
    z.object({
      name: z.string(),
      type: z.enum(['publiczna', 'uczelnia', 'ngo', 'kultura', 'firma', 'sponsor', 'media']).default('kultura'),
      logo: image().optional().nullable(),
      url: optStr,
      description: optStr,
      consent: z.boolean().default(false),
    }),
});

const dokumenty = defineCollection({
  loader: yaml('dokumenty'),
  schema: z.object({
    title: z.string(),
    type: z
      .enum([
        'statut',
        'sprawozdanie-merytoryczne',
        'sprawozdanie-finansowe',
        'regulamin',
        'polityka',
        'oferta',
        'inne',
      ])
      .default('inne'),
    date: optDate,
    file: optStr,
    description: optStr,
    published: z.boolean().default(false),
  }),
});

const faq = defineCollection({
  loader: md('faq'),
  schema: z.object({
    question: z.string(),
    topic: z.enum(['fundacja', 'patron', 'archiwum', 'wsparcie', 'wspolpraca']).default('fundacja'),
    order: z.number().default(10),
  }),
});

export const collections = {
  aktualnosci,
  wydarzenia,
  projekty,
  publikacje,
  osCzasu,
  archiwum,
  galeria,
  miejsca,
  strony,
  zespol,
  partnerzy,
  dokumenty,
  faq,
};
