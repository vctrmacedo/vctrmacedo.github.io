// @ts-check
import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  site: 'https://vctrmacedo.github.io',
  i18n: {
    defaultLocale: 'pt',
    locales: ['pt', 'en'],
  },
  vite: { plugins: [tailwindcss()] },
});
