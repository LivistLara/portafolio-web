// Idiomas del sitio. Español en la raíz (/, /sobre-mi/) e inglés bajo /en/ (routing nativo de Astro).
// Los casos de estudio existen en español (/casos/<slug>/) y, cuando hay nota EN en el vault, en inglés (/en/casos/<slug>/).
export type Idioma = 'es' | 'en';

export const idiomas: Idioma[] = ['es', 'en'];
export const idiomaPorDefecto: Idioma = 'es';

/** Páginas que existen en los dos idiomas (rutas en español, con barra final). */
const PAGINAS_BILINGUES = ['/', '/sobre-mi/'];

// Casos con versión en inglés: los que tienen archivo en src/content/en/casos (lo genera `npm run importar`).
const slugsCasosEn = new Set(
  Object.keys(import.meta.glob('../content/en/casos/*.md', { query: '?raw', import: 'default' })).map((archivo) =>
    archivo.split('/').pop()!.replace(/\.md$/, ''),
  ),
);

/** ¿El caso tiene versión en inglés? */
export function casoTieneEn(slug: string): boolean {
  return slugsCasosEn.has(slug);
}

/** Ruta de un caso en el idioma dado; en inglés, si no existe esa versión, cae a la española. */
export function rutaCaso(idioma: Idioma, slug: string): string {
  return idioma === 'en' && casoTieneEn(slug) ? `/en/casos/${slug}/` : `/casos/${slug}/`;
}

const slugDeCaso = (pathname: string) => sinPrefijoEn(pathname).match(/^\/casos\/([^/]+)\/$/)?.[1];

/** Idioma de la página que se está renderizando (`Astro.currentLocale`), con español de respaldo. */
export function idiomaDe(astro: { currentLocale?: string }): Idioma {
  return astro.currentLocale === 'en' ? 'en' : 'es';
}

/** Ruta interna en el idioma dado: español tal cual; inglés con prefijo /en. Las anclas puras (#contacto) no cambian. */
export function ruta(idioma: Idioma, path: string): string {
  if (idioma === 'es' || !path.startsWith('/') || /^\/en(\/|$)/.test(path)) return path;
  return `/en${path}`;
}

const conBarraFinal = (pathname: string) => (pathname.endsWith('/') ? pathname : `${pathname}/`);
const sinPrefijoEn = (pathname: string) => {
  const resto = pathname.replace(/^\/en(?=\/|$)/, '');
  return conBarraFinal(resto || '/');
};

/** ¿La página tiene su equivalente en el otro idioma? (el 404 no; un caso, solo si existe su nota EN.) */
export function tieneAlterna(pathname: string): boolean {
  const caso = slugDeCaso(pathname);
  return caso ? casoTieneEn(caso) : PAGINAS_BILINGUES.includes(sinPrefijoEn(pathname));
}

/** Ruta equivalente en el otro idioma. Si no existe, el inicio del otro idioma. */
export function rutaAlterna(pathname: string): string {
  const esEn = /^\/en(\/|$)/.test(pathname);
  const base = sinPrefijoEn(pathname);
  const caso = slugDeCaso(pathname);
  if (caso) return esEn ? base : casoTieneEn(caso) ? `/en${base}` : '/en/';
  if (esEn) return PAGINAS_BILINGUES.includes(base) ? base : '/';
  return PAGINAS_BILINGUES.includes(base) ? `/en${base}` : '/en/';
}

export { t, ui, type ClaveUi } from './ui';
