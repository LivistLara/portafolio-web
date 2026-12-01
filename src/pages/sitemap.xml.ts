// Sitemap propio (sin @astrojs/sitemap): cada URL con sus gemelas de idioma (hreflang) para que Google
// relacione las versiones en español y en inglés.
import type { APIRoute } from 'astro';
import { getCollection } from 'astro:content';

export const GET: APIRoute = async ({ site }) => {
  const base = site ?? new URL('https://www.livistlaradesigner.com');
  const abs = (p: string) => new URL(p, base).href;
  const casosEn = new Set((await getCollection('casosEn')).map((c) => c.id));
  const casos = (await getCollection('casos')).map((c) => c.id);

  // [ruta en español, ruta en inglés o null si no existe]
  const paginas: [string, string | null][] = [
    ['/', '/en/'],
    ['/sobre-mi/', '/en/sobre-mi/'],
    ...casos.map((slug): [string, string | null] => [`/casos/${slug}/`, casosEn.has(slug) ? `/en/casos/${slug}/` : null]),
  ];

  const entrada = (loc: string, es: string, en: string | null) => {
    const alternas = en
      ? `\n    <xhtml:link rel="alternate" hreflang="es" href="${abs(es)}"/>` +
        `\n    <xhtml:link rel="alternate" hreflang="en" href="${abs(en)}"/>` +
        `\n    <xhtml:link rel="alternate" hreflang="x-default" href="${abs(es)}"/>`
      : '';
    return `  <url>\n    <loc>${abs(loc)}</loc>${alternas}\n  </url>`;
  };

  const urls = paginas.flatMap(([es, en]) => [entrada(es, es, en), ...(en ? [entrada(en, es, en)] : [])]);
  const xml = `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${urls.join('\n')}
</urlset>
`;
  return new Response(xml, { headers: { 'Content-Type': 'application/xml; charset=utf-8' } });
};
