import type { Idioma } from '../i18n';

export const sitio = {
  nombre: 'Lara Torres',
  rol: {
    es: ['Senior UX UI Designer', 'Product Designer', 'Salud B2B', 'Diseño + IA'],
    en: ['Senior UX UI Designer', 'Product Designer', 'B2B Healthcare', 'Design + AI'],
  } satisfies Record<Idioma, string[]>,
  descripcion: {
    es: 'Product designer especializada en software de salud B2B. Del research al handoff, con IA como parte real del proceso y siete años de formación médica como criterio de diseño.',
    en: 'Product designer specialized in B2B healthcare software. From research to handoff, with AI as a real part of the process and seven years of medical training as a design lens.',
  } satisfies Record<Idioma, string>,
  // Ruta dentro de /public, por ejemplo '/lara.jpg'. Vacío: el Home se muestra sin foto.
  foto: '',
  // Solo se muestran los que estén cargados.
  contacto: {
    email: 'livistlara@gmail.com',
    linkedin: 'https://www.linkedin.com/in/livistlara/',
    cv: '',
  },
};

// Los href son las rutas en español; cada consumidor las pasa por `ruta(idioma, href)`.
export const navegacion: Record<Idioma, { texto: string; href: string }[]> = {
  es: [
    { texto: 'Cómo trabajo', href: '/#como-trabajo' },
    { texto: 'Casos', href: '/#casos' },
    { texto: 'Lab', href: '/#lab' },
    { texto: 'Sobre mí', href: '/sobre-mi/' },
    { texto: 'Contacto', href: '#contacto' },
  ],
  en: [
    { texto: 'How I work', href: '/#como-trabajo' },
    { texto: 'Work', href: '/#casos' },
    { texto: 'Lab', href: '/#lab' },
    { texto: 'About', href: '/sobre-mi/' },
    { texto: 'Contact', href: '#contacto' },
  ],
};
