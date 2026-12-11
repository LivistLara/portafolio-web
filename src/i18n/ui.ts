// Textos de interfaz (todo lo que no es contenido de /data): rótulos, aria-label, alt, sr-only y los textos
// que inyecta el JS del cliente (esos se pasan por data-* desde el HTML). Claves planas.
// `en` está tipado contra las claves de `es`: si falta una o sobra otra, no compila.
import type { Idioma } from './index';

const es = {
  // Layout
  'base.saltar': 'Saltar al contenido',
  'base.tituloInicio': '{nombre} | {rol} en salud B2B',

  // Navbar y selector de idioma
  'nav.principal': 'Principal',
  'nav.inicio': '{nombre}, ir al inicio',
  'nav.abrirMenu': 'Abrir menú',
  'nav.cerrarMenu': 'Cerrar menú',
  'nav.idioma': 'Idioma',
  'tema.aOscuro': 'Cambiar a modo oscuro',
  'tema.aClaro': 'Cambiar a modo claro',

  // Pie
  'pie.contacto': 'Contacto',
  'pie.titular': '¿Hablamos de tu próximo producto?',
  'pie.escribeme': 'Escríbeme',
  'pie.pestanaNueva': '(se abre en una pestaña nueva)',
  'pie.volverArriba': 'Volver arriba',
  'pie.derechos': 'Todos los derechos reservados.',

  // Inicio
  'inicio.rol': 'Rol',
  'inicio.titularInicio': 'Diseño productos de salud',
  'inicio.titularAcento': 'que la gente realmente usa.',
  'inicio.eco': 'Del research al handoff, y del prototipo al agente.',
  'inicio.queHagoAria': 'Qué hago, de principio a fin',
  'inicio.queHagoRotulo': 'Qué hago // DE_PRINCIPIO_A_FIN',
  'inicio.queHagoTexto':
    'Diseño y construyo interfaces web y apps mobile nativas para el sector salud, con el criterio de mi formación médica previa.',
  'inicio.comoAria': 'Cómo resuelvo cada etapa',
  'inicio.comoRotulo': 'Cómo trabajo // ETAPA_POR_ETAPA',
  'inicio.comoTexto':
    'Así avanza un proyecto, día a día. Las etapas se superponen para avanzar en paralelo y agilizar procesos. Conoce y despliega cada etapa.',
  'inicio.casos': 'Casos de estudio',
  'inicio.labRotulo': 'Laboratorios // EXPERIMENTOS',
  'inicio.labTitulo': 'Laboratorios',
  'inicio.labTexto':
    'Conoce más a fondo otros trabajos y proyectos: experimentos, portales web y piezas gráficas que no entran en los casos de estudio.',
  'inicio.mentoriaRotulo': 'Mentoría // TABLERO',
  'inicio.mentoriaTitulo': 'Mentoría',
  'inicio.mentoriaTexto': 'Acompaño a personas que se están formando en diseño. Lo que guía cada clase:',
  'inicio.mentoriaItem1': 'Lo que se aprende en proyectos reales vuelve al aula.',
  'inicio.mentoriaItem2': 'Espacios seguros para preguntar, equivocarse y volver a intentar.',
  'inicio.mentoriaItem3': 'Aprendizaje entre pares.',
  'inicio.mentoriaCierre': 'Abre una nota para ver cómo lo hago.',
  'mentoria.invitado': 'Invitado',
  'mentoria.abrir': 'Abrir nota: {titulo}',
  'mentoria.cerrar': 'Cerrar nota',
  'mentoria.video': 'Video',
  'mentoria.videoPendiente': 'Video pendiente',
  'mentoria.instituciones': 'Instituciones',

  // Titular editable
  'titular.editar': 'Editar el titular',
  'titular.haz': 'Haz clic para editar',
  'titular.barra': 'Edición del titular',
  'titular.relleno': 'Relleno',
  'titular.colorFrase': 'Color de la segunda frase',
  'titular.violeta': 'Violeta',
  'titular.tenue': 'Tenue',
  'titular.tinta': 'Tinta',
  'titular.listo': 'Listo',
  'titular.nombre': 'Titular',

  // Comparador de la agenda (la UI del mockup queda en español en los dos idiomas)
  'comp.wireframe': 'Wireframe',
  'comp.final': 'Interfaz final',
  'comp.pista': 'Arrastra para comparar',
  'comp.aria': 'Comparar wireframe e interfaz final',
  'comp.valor': '{n}% wireframe',
  'mockup.aria': 'Agenda de Vexta en vista Día: entra un turno nuevo y la recepción lo ve confirmado al instante.',
  // Anotaciones sobre el mockup (fuera de la ventana de la app): se traducen; la UI de adentro no.
  'mockup.leyendaA': 'un turno nuevo, sin una llamada ↓',
  'mockup.leyendaB': 'cambias de profesional y ves sus huecos libres ↓',

  // Línea de tiempo
  'tl.etapas': 'Etapas del proceso',

  // Casos
  'caso.leer': 'Leer el caso',
  'caso.volver': 'Volver a los casos',
  'caso.sitioEnVivo': 'Ver el sitio en vivo',
  'visor.ampliar': 'Ampliar imagen',
  'visor.acercar': 'Acercar',
  'visor.alejar': 'Alejar',
  'visor.cerrar': 'Cerrar',
  'caso.lecturaCorto': 'Lectura',
  'caso.comoLeer': 'Cómo quieres leerlo',
  'caso.tecnica': 'Técnica',
  'caso.simple': 'Simple',
  'caso.descTecnica': 'Completa, para quienes trabajan en producto.',
  'caso.descSimple': 'Breve y sin tecnicismos, para cualquier lector.',
  'caso.lecturaTecnica': 'Lectura técnica',
  'caso.lecturaSimple': 'Lectura simple',
  'caso.ficha': 'Ficha del caso',
  'caso.falta': 'Falta en este caso',
  'caso.siguiente': 'Siguiente caso',
  'caso.anterior': 'Caso anterior',
  'caso.navegacion': 'Otros casos',

  // Multitud del hero
  'multitud.titulo': 'Lo que se dicen',

  // Roadmap
  'rm.hito.validacion': 'Validación',
  'rm.hito.entrega': 'Entrega',
  'rm.completa': 'Completa',
  'rm.porEmpezar': 'Por empezar',
  'rm.diasSemana': 'L,M,M,J,V',
  'rm.escalaAria': 'Escala del roadmap',
  'rm.escalaDias': 'Días',
  'rm.escalaSemanas': 'Semanas',
  'rm.avisoSemanas': 'Desliza para ver las 12 semanas →',
  'rm.avisoDias': 'Desliza para ver los 60 días →',
  'rm.columnaEtapa': 'Etapa',
  'rm.semanaCorta': 'S',
  'rm.chartAria': 'Roadmap de 12 semanas, una barra por etapa',
  'rm.conQuien': 'Con quién: ',
  'rm.barraAria': '{titulo}, semanas {desde} a {hasta}, {p}% completa. Ver cómo la encaro',
  'rm.hoy': 'Hoy',
  'rm.cerrar': 'Cerrar',
  'rm.meta': 'Etapa {n} · Semanas {desde}–{hasta} · {estado}',
  'rm.queBusco': 'Qué busco: ',
  'rm.comoLoHago': 'Cómo lo hago',
  'rm.queEntrego': 'Qué entrego',
  'rm.herramientas': 'Herramientas',
  'rm.anterior': 'Anterior',
  'rm.siguiente': 'Siguiente',

  // Herramientas (ficha de los casos)
  'herramientas.titulo': 'Herramientas',

  // Recomendaciones
  'rec.titulo': 'Recomendaciones',
  'rec.bajada': 'Lo que dicen quienes trabajaron conmigo.',
  'rec.leer': ': leer recomendación',
  'rec.cerrar': 'Cerrar',
  'rec.linkedin': 'Ver en LinkedIn',
  'rec.traducida': 'Traducido del español',

  // Laboratorios
  'lab.detalle': 'Detalle del laboratorio',
  'lab.cerrar': 'Cerrar',
  'lab.abrir': 'Abrir',
  'lab.ver': 'Ver',
  'lab.visitar': 'Visitar {sitio}',
  'lab.elemento': '{n} elemento',
  'lab.elementos': '{n} elementos',
  'lab.abrirCarpeta': 'Abrir carpeta {titulo}, {cuenta}',
  'lab.cerrarCarpeta': 'Cerrar carpeta {titulo}, {cuenta}',
  'lab.contenido': 'Contenido de {titulo}',

  // Sobre mí
  'sobre.titulo': 'Sobre mí',
  'sobre.trayectoria': 'Trayectoria',
  'sobre.rotuloTrayectoria': 'Trayectoria // TIMELINE',
  'sobre.rotuloFormacion': 'Formación // HERRAMIENTAS',
  'sobre.educacion': 'Educación',
  'sobre.herramientas': 'Herramientas frecuentes',
  'sobre.progresion': 'Progresión en Bilog',

  // Nota de trabajo (solo en desarrollo)
  'pend.titulo': 'Falta completar',
  'pend.aviso': 'Esta nota no se publica: solo se ve mientras trabajas en el sitio.',
} as const;

export type ClaveUi = keyof typeof es;

const en: Record<ClaveUi, string> = {
  'base.saltar': 'Skip to content',
  'base.tituloInicio': '{nombre} | {rol}, B2B healthcare',

  'nav.principal': 'Main',
  'nav.inicio': '{nombre}, go to home',
  'nav.abrirMenu': 'Open menu',
  'nav.cerrarMenu': 'Close menu',
  'nav.idioma': 'Language',
  'tema.aOscuro': 'Switch to dark mode',
  'tema.aClaro': 'Switch to light mode',

  'pie.contacto': 'Contact',
  'pie.titular': "Let's talk about your next product.",
  'pie.escribeme': 'Email me',
  'pie.pestanaNueva': '(opens in a new tab)',
  'pie.volverArriba': 'Back to top',
  'pie.derechos': 'All rights reserved.',

  'inicio.rol': 'Role',
  'inicio.titularInicio': 'I design healthcare products',
  'inicio.titularAcento': 'people actually use.',
  'inicio.eco': 'From research to handoff, from prototype to agent.',
  'inicio.queHagoAria': 'What I do, end to end',
  'inicio.queHagoRotulo': 'What I do // END_TO_END',
  'inicio.queHagoTexto':
    'I design and build web interfaces and native mobile apps for healthcare, drawing on my earlier medical training.',
  'inicio.comoAria': 'How I approach each stage',
  'inicio.comoRotulo': 'How I work // STAGE_BY_STAGE',
  'inicio.comoTexto':
    'This is how a project moves, day by day. Stages overlap so work runs in parallel and moves faster. Explore and expand each stage.',
  'inicio.casos': 'Case studies',
  'inicio.labRotulo': 'Lab // EXPERIMENTS',
  'inicio.labTitulo': 'Lab',
  'inicio.labTexto':
    "Go deeper into other work and projects: experiments, web portals and graphic pieces that don't fit into the case studies.",
  'inicio.mentoriaRotulo': 'Mentoring // BOARD',
  'inicio.mentoriaTitulo': 'Mentoring',
  'inicio.mentoriaTexto': 'I support people learning design. What guides every class:',
  'inicio.mentoriaItem1': 'What is learned on real projects goes back to the classroom.',
  'inicio.mentoriaItem2': 'Safe spaces to ask, make mistakes and try again.',
  'inicio.mentoriaItem3': 'Peer learning.',
  'inicio.mentoriaCierre': 'Open a note to see how.',
  'mentoria.invitado': 'Guest',
  'mentoria.abrir': 'Open note: {titulo}',
  'mentoria.cerrar': 'Close note',
  'mentoria.video': 'Video',
  'mentoria.videoPendiente': 'Video coming soon',
  'mentoria.instituciones': 'Institutions',

  'titular.editar': 'Edit the headline',
  'titular.haz': 'Click to edit',
  'titular.barra': 'Headline editing',
  'titular.relleno': 'Fill',
  'titular.colorFrase': 'Color of the second phrase',
  'titular.violeta': 'Violet',
  'titular.tenue': 'Muted',
  'titular.tinta': 'Ink',
  'titular.listo': 'Done',
  'titular.nombre': 'Headline',

  'comp.wireframe': 'Wireframe',
  'comp.final': 'Final interface',
  'comp.pista': 'Drag to compare',
  'comp.aria': 'Compare wireframe and final interface',
  'comp.valor': '{n}% wireframe',
  'mockup.aria': "Vexta's schedule in Day view: a new appointment comes in and the front desk sees it confirmed instantly.",
  'mockup.leyendaA': 'a new appointment, no phone call ↓',
  'mockup.leyendaB': 'switch practitioners and see their open slots ↓',

  'tl.etapas': 'Process stages',

  'caso.leer': 'Read the case study',
  'caso.volver': 'Back to case studies',
  'caso.sitioEnVivo': 'Visit the live site',
  'visor.ampliar': 'Enlarge image',
  'visor.acercar': 'Zoom in',
  'visor.alejar': 'Zoom out',
  'visor.cerrar': 'Close',
  'caso.lecturaCorto': 'Reading',
  'caso.comoLeer': 'How would you like to read it?',
  'caso.tecnica': 'Technical',
  'caso.simple': 'Simple',
  'caso.descTecnica': 'In depth, for people who work in product.',
  'caso.descSimple': 'Short and jargon-free, for any reader.',
  'caso.lecturaTecnica': 'Technical read',
  'caso.lecturaSimple': 'Simple read',
  'caso.ficha': 'Case details',
  'caso.falta': 'Missing from this case',
  'caso.siguiente': 'Next case',
  'caso.anterior': 'Previous case',
  'caso.navegacion': 'More cases',

  'multitud.titulo': 'What they say to each other',

  'rm.hito.validacion': 'Validation',
  'rm.hito.entrega': 'Delivery',
  'rm.completa': 'Complete',
  'rm.porEmpezar': 'Not started',
  'rm.diasSemana': 'M,T,W,T,F',
  'rm.escalaAria': 'Roadmap scale',
  'rm.escalaDias': 'Days',
  'rm.escalaSemanas': 'Weeks',
  'rm.avisoSemanas': 'Swipe to see all 12 weeks →',
  'rm.avisoDias': 'Swipe to see all 60 days →',
  'rm.columnaEtapa': 'Stage',
  'rm.semanaCorta': 'W',
  'rm.chartAria': '12-week roadmap, one bar per stage',
  'rm.conQuien': 'Working with: ',
  'rm.barraAria': '{titulo}, weeks {desde} to {hasta}, {p}% complete. See how I approach it',
  'rm.hoy': 'Today',
  'rm.cerrar': 'Close',
  'rm.meta': 'Stage {n} · Weeks {desde}–{hasta} · {estado}',
  'rm.queBusco': 'What I look for: ',
  'rm.comoLoHago': 'How I do it',
  'rm.queEntrego': 'What I deliver',
  'rm.herramientas': 'Tools',
  'rm.anterior': 'Previous',
  'rm.siguiente': 'Next',

  'herramientas.titulo': 'Tools',

  'rec.titulo': 'Recommendations',
  'rec.bajada': "What people who've worked with me say.",
  'rec.leer': ': read recommendation',
  'rec.cerrar': 'Close',
  'rec.linkedin': 'View on LinkedIn',
  'rec.traducida': 'Translated from Spanish',

  'lab.detalle': 'Lab item details',
  'lab.cerrar': 'Close',
  'lab.abrir': 'Open',
  'lab.ver': 'View',
  'lab.visitar': 'Visit {sitio}',
  'lab.elemento': '{n} item',
  'lab.elementos': '{n} items',
  'lab.abrirCarpeta': 'Open folder {titulo}, {cuenta}',
  'lab.cerrarCarpeta': 'Close folder {titulo}, {cuenta}',
  'lab.contenido': 'Contents of {titulo}',

  'sobre.titulo': 'About me',
  'sobre.trayectoria': 'Experience',
  'sobre.rotuloTrayectoria': 'Experience // TIMELINE',
  'sobre.rotuloFormacion': 'Education // TOOLS',
  'sobre.educacion': 'Education',
  'sobre.herramientas': 'Go-to tools',
  'sobre.progresion': 'Progression at Bilog',

  'pend.titulo': 'To be completed',
  'pend.aviso': "This note isn't published: it only shows while you work on the site.",
};

export const ui: Record<Idioma, Record<ClaveUi, string>> = { es, en };

/** Devuelve la función de traducción del idioma. `{nombre}` en el texto se reemplaza con `vars`. */
export function t(idioma: Idioma) {
  const dic = ui[idioma];
  return (clave: ClaveUi, vars?: Record<string, string | number>): string => {
    const texto = dic[clave];
    if (!vars) return texto;
    return texto.replace(/\{(\w+)\}/g, (m, k: string) => (k in vars ? String(vars[k]) : m));
  };
}
