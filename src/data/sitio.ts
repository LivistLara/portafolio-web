import type { Idioma } from '../i18n';

export const sitio = {
  nombre: 'Livist Lara',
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

// Lab queda oculto en producción hasta completar su contenido: se ve en `astro dev` y, para revisarlo en un build
// local, con `PUBLIC_MOSTRAR_LAB=true npm run build`. Para publicarlo, cambiar a `true`.
export const mostrarLab = import.meta.env.DEV || import.meta.env.PUBLIC_MOSTRAR_LAB === 'true';

// Los href son las rutas en español; cada consumidor las pasa por `ruta(idioma, href)`.
export const navegacion: Record<Idioma, { texto: string; href: string }[]> = {
  es: [
    { texto: 'Sobre mí', href: '/sobre-mi/' },
    { texto: 'Casos', href: '/#casos' },
    { texto: 'Mentoría', href: '/#mentoria' },
    { texto: 'Lab', href: '/#lab' },
    { texto: 'Contacto', href: '#contacto' },
  ],
  en: [
    { texto: 'About', href: '/sobre-mi/' },
    { texto: 'Work', href: '/#casos' },
    { texto: 'Mentoring', href: '/#mentoria' },
    { texto: 'Lab', href: '/#lab' },
    { texto: 'Contact', href: '#contacto' },
  ],
};
