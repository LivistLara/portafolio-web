// PROPUESTA pendiente de confirmación: carpetas, elementos y textos de Laboratorios son un borrador
// para que lo revise la dueña del portafolio. Se pueden cambiar sin tocar los componentes.
import type { ArteId } from '../lib/arte-carpeta';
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

export const carpetasLab: CarpetaLab[] = [
  {
    id: 'otros-proyectos',
    titulo: 'Otros proyectos',
    meta: '3 proyectos',
    arte: 'violeta',
    semilla: 3,
    items: [
      {
        id: 'vexta',
        titulo: 'Vexta',
        meta: 'Agenda clínica',
        texto: 'Agenda para clínicas y consultorios: turnos, sobreturnos y estados de cada paciente en una sola vista.',
        arte: 'violeta',
      },
      {
        id: 'agentes-documentacion',
        titulo: 'Agentes de documentación',
        meta: 'IA · Automatización',
        texto:
          'Agentes que convierten transcripciones de reuniones en documentación de producto viva, auditada y lista para el equipo.',
        arte: 'violeta',
      },
      {
        id: 'portafolio',
        titulo: 'Este portafolio',
        meta: 'Astro · Claude Code',
        texto: 'Diseñado y construido de punta a punta con IA: del sistema visual al código en producción.',
        arte: 'violeta',
      },
    ],
  },
  {
    id: 'portales-web',
    titulo: 'Portales web',
    meta: '2 piezas',
    arte: 'coral',
    semilla: 11,
    items: [
      {
        id: 'web-bilog',
        titulo: 'Web institucional',
        meta: 'Astro · En producción',
        texto: 'Sitio institucional con sistema de diseño propio, modo oscuro y páginas por tipo de cliente.',
        media: {
          tipo: 'imagen',
          src: home,
          alt: 'Home de la web institucional: titular, agenda de ejemplo y cifras de la empresa.',
        },
        arte: 'coral',
      },
      {
        id: 'web-planes',
        titulo: 'Página de planes',
        meta: 'Pricing',
        texto:
          'Comparador de planes con tres columnas, pensado para que cada clínica encuentre el suyo sin hablar con ventas.',
        media: {
          tipo: 'imagen',
          src: planes,
          alt: 'Página de planes con tres columnas: Freemium, Lite y Premium.',
        },
        arte: 'coral',
      },
    ],
  },
  {
    id: 'piezas-graficas',
    titulo: 'Piezas gráficas',
    meta: '2 piezas',
    arte: 'papel',
    semilla: 7,
    items: [
      {
        id: 'brandbook',
        titulo: 'Brandbook',
        meta: 'Identidad',
        texto: 'Guía de marca con logotipo, paleta, tipografía y tono, como fuente única para todo el equipo.',
        arte: 'papel',
      },
      {
        id: 'piezas-planes',
        titulo: 'Piezas de lanzamiento',
        meta: 'Campaña',
        texto: 'Piezas promocionales para el lanzamiento de un nuevo plan, con el copy unificado entre canales.',
        arte: 'papel',
      },
    ],
  },
  {
    id: 'docencia',
    titulo: 'Docencia',
    meta: '2 espacios',
    arte: 'violeta',
    semilla: 19,
    items: [
      {
        id: 'clases-ux',
        titulo: 'Clases de UX/UI',
        meta: 'Formación',
        texto: 'Clases para personas que se inician en diseño de producto: research, flujos y prototipado con casos reales.',
        arte: 'violeta',
      },
      {
        id: 'mentorias',
        titulo: 'Mentorías',
        meta: 'Acompañamiento',
        texto: 'Acompañamiento uno a uno para armar portafolio, preparar entrevistas y dar los primeros pasos en la industria.',
        arte: 'violeta',
      },
    ],
  },
];
