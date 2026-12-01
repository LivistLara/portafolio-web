// PROPUESTA pendiente de confirmación: carpetas, elementos y textos de Laboratorios son un borrador
// para que lo revise la dueña del portafolio. Se pueden cambiar sin tocar los componentes.
import type { ArteId } from '../lib/arte-carpeta';
import type { Idioma } from '../i18n';
import home from '../assets/casos/web-institucional/home.png';
import planes from '../assets/casos/web-institucional/planes.png';

export interface ItemLab {
  id: string;
  titulo: string;
  meta: string;
  texto: string;
  media?:
    | { tipo: 'imagen'; src: ImageMetadata | string; alt: string }
    | { tipo: 'video'; src: string; poster?: string };
  arte: ArteId;
}

export interface CarpetaLab {
  id: string;
  titulo: string;
  meta: string;
  arte: ArteId;
  semilla: number;
  items: ItemLab[];
}

// Lo que no cambia con el idioma: orden, arte, semillas e imágenes.
const estructura: {
  id: string;
  arte: ArteId;
  semilla: number;
  items: { id: string; imagen?: ImageMetadata | string }[];
}[] = [
  {
    id: 'otros-proyectos',
    arte: 'violeta',
    semilla: 3,
    items: [{ id: 'vexta' }, { id: 'agentes-documentacion' }, { id: 'portafolio' }],
  },
  {
    id: 'portales-web',
    arte: 'coral',
    semilla: 11,
    items: [
      { id: 'web-bilog', imagen: home },
      { id: 'web-planes', imagen: planes },
    ],
  },
  {
    id: 'piezas-graficas',
    arte: 'papel',
    semilla: 7,
    items: [{ id: 'brandbook' }, { id: 'piezas-planes' }],
  },
  {
    id: 'docencia',
    arte: 'violeta',
    semilla: 19,
    items: [{ id: 'clases-ux' }, { id: 'mentorias' }],
  },
];

interface TextoItem {
  titulo: string;
  meta: string;
  texto: string;
  /** Solo en los elementos con imagen. */
  alt?: string;
}

const textos: Record<Idioma, { carpetas: Record<string, { titulo: string; meta: string }>; items: Record<string, TextoItem> }> = {
  es: {
    carpetas: {
      'otros-proyectos': { titulo: 'Otros proyectos', meta: '3 proyectos' },
      'portales-web': { titulo: 'Portales web', meta: '2 piezas' },
      'piezas-graficas': { titulo: 'Piezas gráficas', meta: '2 piezas' },
      docencia: { titulo: 'Docencia', meta: '2 espacios' },
    },
    items: {
      vexta: {
        titulo: 'Vexta',
        meta: 'Agenda clínica',
        texto: 'Agenda para clínicas y consultorios: turnos, sobreturnos y estados de cada paciente en una sola vista.',
      },
      'agentes-documentacion': {
        titulo: 'Agentes de documentación',
        meta: 'IA · Automatización',
        texto:
          'Agentes que convierten transcripciones de reuniones en documentación de producto viva, auditada y lista para el equipo.',
      },
      portafolio: {
        titulo: 'Este portafolio',
        meta: 'Astro · Claude Code',
        texto: 'Diseñado y construido de punta a punta con IA: del sistema visual al código en producción.',
      },
      'web-bilog': {
        titulo: 'Web institucional',
        meta: 'Astro · En producción',
        texto: 'Sitio institucional con sistema de diseño propio, modo oscuro y páginas por tipo de cliente.',
        alt: 'Home de la web institucional: titular, agenda de ejemplo y cifras de la empresa.',
      },
      'web-planes': {
        titulo: 'Página de planes',
        meta: 'Pricing',
        texto:
          'Comparador de planes con tres columnas, pensado para que cada clínica encuentre el suyo sin hablar con ventas.',
        alt: 'Página de planes con tres columnas: Freemium, Lite y Premium.',
      },
      brandbook: {
        titulo: 'Brandbook',
        meta: 'Identidad',
        texto: 'Guía de marca con logotipo, paleta, tipografía y tono, como fuente única para todo el equipo.',
      },
      'piezas-planes': {
        titulo: 'Piezas de lanzamiento',
        meta: 'Campaña',
        texto: 'Piezas promocionales para el lanzamiento de un nuevo plan, con el copy unificado entre canales.',
      },
      'clases-ux': {
        titulo: 'Clases de UX/UI',
        meta: 'Formación',
        texto: 'Clases para personas que se inician en diseño de producto: research, flujos y prototipado con casos reales.',
      },
      mentorias: {
        titulo: 'Mentorías',
        meta: 'Acompañamiento',
        texto: 'Acompañamiento uno a uno para armar portafolio, preparar entrevistas y dar los primeros pasos en la industria.',
      },
    },
  },
  en: {
    carpetas: {
      'otros-proyectos': { titulo: 'Other projects', meta: '3 projects' },
      'portales-web': { titulo: 'Web portals', meta: '2 pieces' },
      'piezas-graficas': { titulo: 'Graphic pieces', meta: '2 pieces' },
      docencia: { titulo: 'Teaching', meta: '2 spaces' },
    },
    items: {
      vexta: {
        titulo: 'Vexta',
        meta: 'Clinic scheduling',
        texto: "Scheduling for clinics and practices: appointments, overbookings and each patient's status in a single view.",
      },
      'agentes-documentacion': {
        titulo: 'Documentation agents',
        meta: 'AI · Automation',
        texto:
          'Agents that turn meeting transcripts into living product documentation, audited and ready for the team.',
      },
      portafolio: {
        titulo: 'This portfolio',
        meta: 'Astro · Claude Code',
        texto: 'Designed and built end to end with AI: from the visual system to production code.',
      },
      'web-bilog': {
        titulo: 'Corporate website',
        meta: 'Astro · In production',
        texto: 'Corporate site with its own design system, dark mode and pages for each type of client.',
        alt: 'Corporate website home: headline, sample schedule and company figures.',
      },
      'web-planes': {
        titulo: 'Pricing page',
        meta: 'Pricing',
        texto:
          'Three-column plan comparison, designed so each clinic can find its own plan without talking to sales.',
        alt: 'Pricing page with three columns: Freemium, Lite and Premium.',
      },
      brandbook: {
        titulo: 'Brandbook',
        meta: 'Identity',
        texto: 'Brand guide with logo, palette, typography and tone, as a single source of truth for the whole team.',
      },
      'piezas-planes': {
        titulo: 'Launch pieces',
        meta: 'Campaign',
        texto: 'Promotional pieces for the launch of a new plan, with unified copy across channels.',
      },
      'clases-ux': {
        titulo: 'UX/UI classes',
        meta: 'Training',
        texto: 'Classes for people starting out in product design: research, flows and prototyping with real cases.',
      },
      mentorias: {
        titulo: 'Mentoring',
        meta: 'Guidance',
        texto: 'One-on-one guidance to build a portfolio, prepare for interviews and take the first steps in the industry.',
      },
    },
  },
};

const armar = (idioma: Idioma): CarpetaLab[] =>
  estructura.map((c) => ({
    id: c.id,
    arte: c.arte,
    semilla: c.semilla,
    ...textos[idioma].carpetas[c.id],
    items: c.items.map((i) => {
      const { alt, ...texto } = textos[idioma].items[i.id];
      return {
        id: i.id,
        ...texto,
        arte: c.arte,
        ...(i.imagen ? { media: { tipo: 'imagen' as const, src: i.imagen, alt: alt ?? '' } } : {}),
      };
    }),
  }));

export const carpetasLab: Record<Idioma, CarpetaLab[]> = { es: armar('es'), en: armar('en') };
