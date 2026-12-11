// Contenido de Laboratorios: carpetas, elementos y textos del modal. Se cambia sin tocar los componentes.
// Los elementos sin `imagen` muestran el arte generado de la carpeta hasta que tengan su captura.
import type { ArteId } from '../lib/arte-carpeta';
import type { Idioma } from '../i18n';
import instagram from '../assets/lab/instagram.png';
import newsletter from '../assets/lab/newsletter.png';
import bannersStand from '../assets/lab/banners-stand.png';
import nest from '../assets/lab/nest.png';
import estadisticasAgenda from '../assets/lab/estadisticas-agenda.png';
import vexta from '../assets/lab/vexta.png';
import designSystem from '../assets/lab/design-system.png';

export interface ItemLab {
  id: string;
  titulo: string;
  meta: string;
  texto: string;
  /** Sitio publicado del proyecto, si lo hay. */
  enlace?: string;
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

// Lo que no cambia con el idioma: orden, arte, semillas, imágenes y enlaces.
const estructura: {
  id: string;
  arte: ArteId;
  semilla: number;
  items: { id: string; imagen?: ImageMetadata | string; video?: { src: string; poster?: string }; enlace?: string }[];
}[] = [
  {
    id: 'otros-proyectos',
    arte: 'violeta',
    semilla: 3,
    items: [{ id: 'vexta', imagen: vexta }, { id: 'estadisticas-agenda', imagen: estadisticasAgenda }, { id: 'agenda-mobile', video: { src: '/videos/agenda-mobile.mp4', poster: '/videos/agenda-mobile.jpg' } }, { id: 'design-system', imagen: designSystem }],
  },
  {
    id: 'portales-web',
    arte: 'coral',
    semilla: 11,
    items: [{ id: 'nest', imagen: nest, enlace: 'https://nestobras.com.ar/' }],
  },
  {
    id: 'piezas-graficas',
    arte: 'papel',
    semilla: 7,
    items: [{ id: 'instagram', imagen: instagram }, { id: 'banners-stand', imagen: bannersStand }, { id: 'newsletter', imagen: newsletter }, { id: 'teaser', video: { src: '/videos/teaser-agenda.mp4', poster: '/videos/teaser-agenda.jpg' } }],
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
      'otros-proyectos': { titulo: 'Otros proyectos', meta: '4 proyectos' },
      'portales-web': { titulo: 'Portales web', meta: '1 proyecto' },
      'piezas-graficas': { titulo: 'Piezas gráficas', meta: '4 piezas' },
    },
    items: {
      vexta: {
        titulo: 'Vexta',
        meta: 'Prototipo HTML',
        texto:
          'App de gestión clínica en etapa MVP. Armé la agenda, la configuración y el odontograma en prototipos HTML listos para implementar, sin pasar por Figma. En el odontograma adapté la simbología odontológica estándar a la pantalla, con dentición permanente y temporal. Las decisiones salieron de reuniones progresivas con producto y backend, y cada ronda ajustó el prototipo.',
        alt: 'Odontograma de Vexta: las piezas dentales con sus cinco caras, marcas de diagnóstico y la tabla de diagnósticos del paciente.',
      },
      'estadisticas-agenda': {
        titulo: 'Estadísticas de agenda',
        meta: 'Bilog · Rediseño',
        texto:
          'Panel dentro de la agenda que responde cuatro preguntas: cuántos turnos se podían dar, cuántos se reservaron, cuántos pacientes asistieron y cómo se reparten por profesional y obra social. Partí de un benchmark y de una matriz de métricas armada con desarrollo. La regla: cada número tiene que entenderse solo.',
        alt: 'Panel de estadísticas abierto junto a la agenda: asistencia por estado, ausencias con y sin aviso, y un gráfico de la evolución de la asistencia en la semana.',
      },
      'agenda-mobile': {
        titulo: 'Agenda mobile',
        meta: 'Bilog · Rediseño',
        texto:
          'La agenda abría a las 00:00 y casi la mitad de la pantalla eran filtros. Reordené la información, compacté los controles y dejé los turnos del día a la vista. Fueron más de 35 rondas de iteración, con un límite claro: funcionar bien en celulares de gama baja.',
      },
      'design-system': {
        titulo: 'Design system 2026',
        meta: 'Bilog · App web',
        texto:
          'Rediseño del sistema de diseño de la app web: tokens de color, tipografía y espacio, más de 30 componentes base y sus patrones de uso. Contrasté cada componente de Figma con el código para saber qué coincide y qué falta aplicar.',
        alt: 'Archivo de Figma del design system 2026, en la página de profundidad y vidrio: sombras, anillos de foco y niveles de vidrio.',
      },
      nest: {
        titulo: 'Nest',
        meta: 'Constructora · Vibe coding',
        texto:
          'Rediseño del portal web de una constructora. Me encargué del diseño y de la implementación con vibe coding, del concepto visual al sitio publicado.',
        alt: 'Página de obras de Nest: titular, foto de una casa con pileta y filtros por tipo de obra.',
      },
      instagram: {
        titulo: 'Piezas para Instagram',
        meta: 'Bilog · Redes',
        texto:
          'Plan de contenido para el Instagram de Bilog: carruseles e historias organizados en ocho semanas, más piezas para campañas puntuales como «Ganate un año gratis».',
        alt: 'Tablero de Figma con las piezas de Instagram ordenadas por semana, en filas de carruseles e historias, y un grupo de piezas nuevas de campaña.',
      },
      'banners-stand': {
        titulo: 'Banners para stands',
        meta: 'Bilog · Eventos',
        texto:
          'Banners de gran formato para los stands de Bilog en eventos, en versiones para interior y exterior, más un banner de mostrador y placas. Exploré varias propuestas y quedaron cuatro, una por producto: funcionalidades, agenda online, iAngela y la app.',
        alt: 'Tablero de Figma con las propuestas de banners descartadas y las cuatro seleccionadas: funcionalidades, agenda online, iAngela y app.',
      },
      newsletter: {
        titulo: 'Newsletter',
        meta: 'Bilog · Email',
        texto:
          'Plantillas de newsletter para Bilog, con documentación de uso para que cualquiera del equipo pueda armar una edición. Sobre esa base salieron las campañas de Cyber Monday y Black Friday, maquetadas en HTML.',
        alt: 'Tablero de Figma con las plantillas de newsletter, su guía de uso y las ediciones de Cyber Monday y Black Friday.',
      },
      teaser: {
        titulo: 'Teasers de lanzamiento',
        meta: 'Bilog · Animación',
        texto: 'Videos animados para anticipar lanzamientos de Bilog, como el de la nueva agenda web: un mensaje claro y la marca en movimiento.',
      },
    },
  },
  en: {
    carpetas: {
      'otros-proyectos': { titulo: 'Other projects', meta: '4 projects' },
      'portales-web': { titulo: 'Web portals', meta: '1 project' },
      'piezas-graficas': { titulo: 'Graphic pieces', meta: '4 pieces' },
    },
    items: {
      vexta: {
        titulo: 'Vexta',
        meta: 'HTML prototype',
        texto:
          'Clinic management app at MVP stage. I built the scheduling, settings and odontogram modules as implementation-ready HTML prototypes, skipping Figma. For the odontogram, I adapted standard dental charting symbols to the screen, with permanent and primary teeth. Decisions came from progressive meetings with product and backend, and each round refined the prototype.',
        alt: 'Vexta odontogram: teeth with their five surfaces, diagnosis marks and the patient’s diagnosis table.',
      },
      'estadisticas-agenda': {
        titulo: 'Schedule statistics',
        meta: 'Bilog · Redesign',
        texto:
          'A panel inside the schedule that answers four questions: how many appointments could be given, how many were booked, how many patients showed up, and how they split by professional and health insurer. I started from a benchmark and a metrics matrix built with development. The rule: every number has to speak for itself.',
        alt: 'Statistics panel open next to the schedule: attendance by status, absences with and without notice, and a chart of attendance over the week.',
      },
      'agenda-mobile': {
        titulo: 'Mobile schedule',
        meta: 'Bilog · Redesign',
        texto:
          'The schedule opened at 00:00 and filters took up almost half the screen. I reordered the information, compacted the controls and kept the day’s appointments in view. It took more than 35 rounds of iteration, with one clear limit: run well on low-end phones.',
      },
      'design-system': {
        titulo: 'Design system 2026',
        meta: 'Bilog · Web app',
        texto:
          'Redesign of the web app’s design system: color, type and spacing tokens, more than 30 base components and their usage patterns. I checked each Figma component against the code to see what matches and what is still pending.',
        alt: 'Figma file of the 2026 design system, on the depth and glass page: shadows, focus rings and glass levels.',
      },
      nest: {
        titulo: 'Nest',
        meta: 'Construction · Vibe coding',
        texto:
          'Redesign of a construction company’s web portal. I handled both the design and the implementation with vibe coding, from visual concept to live site.',
        alt: 'Nest projects page: headline, photo of a house with a pool and filters by project type.',
      },
      instagram: {
        titulo: 'Instagram posts',
        meta: 'Bilog · Social',
        texto:
          'Content plan for Bilog’s Instagram: carousels and stories organized over eight weeks, plus pieces for one-off campaigns like “Win a free year”.',
        alt: 'Figma board with the Instagram pieces ordered by week, in rows of carousels and stories, plus a group of new campaign pieces.',
      },
      'banners-stand': {
        titulo: 'Stand banners',
        meta: 'Bilog · Events',
        texto:
          'Large-format banners for Bilog’s stands at events, in indoor and outdoor versions, plus a counter banner and signs. I explored several proposals and four made the cut, one per product: features, online booking, iAngela and the app.',
        alt: 'Figma board with the discarded banner proposals and the four selected ones: features, online booking, iAngela and app.',
      },
      newsletter: {
        titulo: 'Newsletter',
        meta: 'Bilog · Email',
        texto:
          'Newsletter templates for Bilog, with usage docs so anyone on the team can put together an issue. The Cyber Monday and Black Friday campaigns were built on that base, coded in HTML.',
        alt: 'Figma board with the newsletter templates, their usage guide and the Cyber Monday and Black Friday issues.',
      },
      teaser: {
        titulo: 'Launch teasers',
        meta: 'Bilog · Animation',
        texto: 'Animated videos teasing Bilog launches, like the new web schedule: one clear message and the brand in motion.',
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
        ...(i.enlace ? { enlace: i.enlace } : {}),
        ...(i.imagen ? { media: { tipo: 'imagen' as const, src: i.imagen, alt: alt ?? '' } } : {}),
        ...(i.video ? { media: { tipo: 'video' as const, ...i.video } } : {}),
      };
    }),
  }));

export const carpetasLab: Record<Idioma, CarpetaLab[]> = { es: armar('es'), en: armar('en') };
