// @ts-check
import { defineConfig } from 'astro/config';
import react from '@astrojs/react';
import node from '@astrojs/node';
import sitemap from '@astrojs/sitemap';
import keystatic from '@keystatic/astro';
import tailwindcss from '@tailwindcss/vite';

/**
 * Adres produkcyjny serwisu. Docelową domenę fundacji należy ustawić w zmiennej
 * środowiskowej SITE_URL (patrz .env.example). Wartość poniżej jest tymczasowa
 * i została wpisana do rejestru danych do uzupełnienia (docs/REJESTR-DANYCH.md).
 */
const SITE_URL = process.env.SITE_URL ?? 'https://fundacjadlugosza.eu';

/**
 * Panel CMS (Keystatic) jest włączony w trybie deweloperskim oraz wtedy, gdy
 * administrator jawnie ustawi KEYSTATIC_ENABLED=true na serwerze produkcyjnym
 * (wymaga wówczas trybu GitHub – patrz docs/INSTRUKCJA-ADMINISTRATORA.md).
 */
const keystaticEnabled =
  process.env.NODE_ENV !== 'production' || process.env.KEYSTATIC_ENABLED === 'true';

export default defineConfig({
  site: SITE_URL,
  trailingSlash: 'never',
  adapter: node({ mode: 'standalone' }),
  integrations: [
    react(),
    ...(keystaticEnabled ? [keystatic()] : []),
    sitemap({
      filter: (page) => !page.includes('/keystatic') && !page.includes('/api/'),
      i18n: { defaultLocale: 'pl', locales: { pl: 'pl-PL', en: 'en' } },
    }),
  ],
  i18n: {
    defaultLocale: 'pl',
    locales: ['pl', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  compressHTML: true,
  image: { responsiveStyles: true },
  vite: { plugins: [tailwindcss()] },
});
