import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Completar con el dominio final antes de publicar: habilita URLs canónicas y Open Graph.
  // site: 'https://tudominio.com',
  server: { port: 4400 },
  // Español en la raíz y inglés bajo /en/. Los casos de estudio: /casos/<slug>/ (es) y /en/casos/<slug>/ (en, los que tengan nota EN).
  i18n: {
    defaultLocale: 'es',
    locales: ['es', 'en'],
    routing: { prefixDefaultLocale: false },
  },
  vite: { plugins: [tailwindcss()] },
});
