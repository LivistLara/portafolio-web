export interface Etapa {
  id: string;
  titulo: string;
  /** Semana de inicio (base 0; admite .5). */
  inicio: number;
  /** Duración en semanas (admite .5). */
  duracion: number;
  conQuien: string;
  hito?: 'validacion' | 'entrega';
  /** Tono de la etapa: se traduce a colores en el CSS del roadmap (data-tono). */
  color: 'teal' | 'violet' | 'sky' | 'emerald' | 'amber' | 'coral';
  busco: string;
  como: string[];
  entrego: string;
  herramientas: string[];
}

export const etapas: Etapa[] = [
  {
    id: 'research',
    color: 'teal',
    titulo: 'Research',
    inicio: 0,
    duracion: 3,
    conQuien: 'Usuarios y soporte',
    busco: 'Entender el problema real antes de dibujar.',
    como: [
      'Entrevistas y observación en el lugar donde se usa el producto.',
      'Benchmarking filtrado por lo que la tecnología permite.',
      'Síntesis en diagramas de afinidad, con agentes de síntesis.',
      'Seteo de expectativas con el cliente.',
    ],
    entrego: 'Problema definido, personas y hallazgos priorizados.',
    herramientas: ['Claude', 'Agentes de síntesis', 'Granola', 'Google Meet', 'Google Calendar', 'FigJam', 'Obsidian'],
  },
  {
    id: 'flujos',
    color: 'violet',
    titulo: 'Flujos',
    inicio: 1,
    duracion: 3,
    conQuien: 'Producto y desarrollo',
    busco: 'Acordar la lógica y la estructura antes de la UI.',
    como: [
      'Card sorting para ordenar el contenido como lo piensa quien lo usa.',
      'User journey map por cada tipo de usuario.',
      'Arquitectura de la información, flowcharts de casos de uso y matrices de navegación.',
      'Priorización de entregables, contrastada con lo que la API permite.',
      'Sesiones de definición con backend sobre la lógica de producto y los casos borde.',
    ],
    entrego: 'Arquitectura de la información, flujos con sus casos borde y un alcance priorizado.',
    herramientas: ['Claude', 'Agentes', 'FigJam', 'Optimal Workshop', 'Linear', 'Obsidian'],
  },
  {
    id: 'wireframes',
    color: 'sky',
    titulo: 'Wireframes',
    inicio: 3.5,
    duracion: 1.5,
    conQuien: 'Producto y cliente',
    busco: 'Resolver estructura y jerarquía antes de discutir colores.',
    como: [
      'Sketches para analizar los pasos de cada usuario.',
      'Estructura de pantallas en baja fidelidad, web y mobile en paralelo.',
      'Dos versiones para comparar antes de pasar al prototipado.',
      'Sesiones con el cliente y el usuario para alinear expectativas antes de implementar.',
    ],
    entrego: 'Una estructura validada, lista para prototipar.',
    herramientas: ['Claude', 'Agentes', 'Papel', 'FigJam', 'Figma'],
  },
  {
    id: 'prototipos',
    color: 'emerald',
    titulo: 'Prototipos',
    inicio: 4,
    duracion: 5,
    conQuien: 'Cliente y usuarios',
    hito: 'validacion',
    busco: 'Validar con usuarios reales antes de que desarrollo invierta horas.',
    como: [
      'Prototipos HTML con lógica real, hechos con Claude Code y agentes.',
      'Testeos moderados y no moderados: el flujo actual contra el prototipo.',
      'Pruebas sin explicación previa, en el lugar donde se usa.',
      'Sesiones con el cliente y el usuario para alinear expectativas antes de implementar.',
    ],
    entrego: 'Un prototipo validado y los aprendizajes para iterar.',
    herramientas: ['Claude Code', 'Agentes', 'HTML + Tailwind', 'Figma MCP', 'Maze', 'Granola'],
  },
  {
    id: 'visual',
    color: 'amber',
    titulo: 'Diseño visual',
    inicio: 5,
    duracion: 5,
    conQuien: 'Producto y desarrollo',
    busco: 'Una interfaz consistente que escale.',
    como: [
      'Moodboard para definir la dirección visual.',
      'Tokens primitivos y semánticos.',
      'Librería de componentes en átomos, moléculas y organismos.',
    ],
    entrego: 'Pantallas en alta fidelidad sobre el design system.',
    herramientas: ['Claude', 'Agentes', 'Figma', 'Variables y tokens', 'Design systems', 'Librerías'],
  },
  {
    id: 'handoff',
    color: 'coral',
    titulo: 'Handoff',
    inicio: 8,
    duracion: 4,
    conQuien: 'Desarrollo',
    hito: 'entrega',
    busco: 'Que desarrollo arranque sin idas y vueltas.',
    como: [
      'MD de contexto, legible por personas y por agentes.',
      'HTML en alta fidelidad como referencia funcional.',
      'Outputs finales en Figma para un pixel perfect.',
      'Specs, máquinas de estado y diagramas de secuencia.',
      'Auditoría de lo implementado contra el diseño.',
      'Seguimiento de las iteraciones con el equipo.',
    ],
    entrego: 'Un paquete listo para implementar.',
    herramientas: ['Claude Code', 'Agentes', 'Figma Dev Mode', 'Code Connect', 'Mermaid', 'Linear', 'GitHub'],
  },
];

/** Semanas en las que cae la etapa, como números de semana (base 1). */
export const semanas = (e: Etapa) => ({
  desde: Math.floor(e.inicio) + 1,
  hasta: Math.ceil(e.inicio + e.duracion),
});

/** Marcador «Hoy» del roadmap, en semanas desde el inicio (base 0). Es ilustrativo: el proyecto tipo está «en curso». */
export const HOY = 6.4;

/** Avance de la etapa (0–100) derivado de HOY. */
export const progreso = (e: Etapa) =>
  Math.round(Math.min(1, Math.max(0, (HOY - e.inicio) / e.duracion)) * 100);
