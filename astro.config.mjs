import { defineConfig } from 'astro/config';
import tailwindcss from '@tailwindcss/vite';

export default defineConfig({
  // Completar con el dominio final antes de publicar: habilita URLs canónicas y Open Graph.
  // site: 'https://tudominio.com',
  server: { port: 4400 },
  vite: { plugins: [tailwindcss()] },
});
