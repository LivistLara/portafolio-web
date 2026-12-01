import type { Idioma } from '../i18n';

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

type Textos = Pick<Etapa, 'titulo' | 'conQuien' | 'busco' | 'como' | 'entrego' | 'herramientas'>;

// Lo que no cambia con el idioma: orden, tiempos, hitos y tono.
const estructura: Pick<Etapa, 'id' | 'color' | 'inicio' | 'duracion' | 'hito'>[] = [
  { id: 'research', color: 'teal', inicio: 0, duracion: 3 },
  { id: 'flujos', color: 'violet', inicio: 1, duracion: 3 },
  { id: 'wireframes', color: 'sky', inicio: 3.5, duracion: 1.5 },
  { id: 'prototipos', color: 'emerald', inicio: 4, duracion: 5, hito: 'validacion' },
  { id: 'visual', color: 'amber', inicio: 5, duracion: 5 },
  { id: 'handoff', color: 'coral', inicio: 8, duracion: 4, hito: 'entrega' },
];

const textos: Record<Idioma, Record<string, Textos>> = {
  es: {
    research: {
      titulo: 'Research',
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
    flujos: {
      titulo: 'Flujos',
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
    wireframes: {
      titulo: 'Wireframes',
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
    prototipos: {
      titulo: 'Prototipos',
      conQuien: 'Cliente y usuarios',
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
    visual: {
      titulo: 'Diseño visual',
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
    handoff: {
      titulo: 'Handoff',
      conQuien: 'Desarrollo',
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
  },
  en: {
    research: {
      titulo: 'Research',
      conQuien: 'Users and support',
      busco: 'Understand the real problem before drawing anything.',
      como: [
        'Interviews and observation where the product is actually used.',
        'Benchmarking filtered by what the technology allows.',
        'Synthesis into affinity diagrams, with synthesis agents.',
        'Setting expectations with the client.',
      ],
      entrego: 'A defined problem, personas and prioritized findings.',
      herramientas: ['Claude', 'Synthesis agents', 'Granola', 'Google Meet', 'Google Calendar', 'FigJam', 'Obsidian'],
    },
    flujos: {
      titulo: 'Flows',
      conQuien: 'Product and engineering',
      busco: 'Agree on logic and structure before the UI.',
      como: [
        'Card sorting to organize content the way its users think about it.',
        'A user journey map for each type of user.',
        'Information architecture, use-case flowcharts and navigation matrices.',
        'Prioritizing deliverables against what the API allows.',
        'Definition sessions with backend on product logic and edge cases.',
      ],
      entrego: 'Information architecture, flows with their edge cases and a prioritized scope.',
      herramientas: ['Claude', 'Agents', 'FigJam', 'Optimal Workshop', 'Linear', 'Obsidian'],
    },
    wireframes: {
      titulo: 'Wireframes',
      conQuien: 'Product and client',
      busco: 'Solve structure and hierarchy before discussing colors.',
      como: [
        "Sketches to map out each user's steps.",
        'Low-fidelity screen structure, web and mobile in parallel.',
        'Two versions to compare before moving on to prototyping.',
        'Sessions with the client and users to align expectations before implementation.',
      ],
      entrego: 'A validated structure, ready to prototype.',
      herramientas: ['Claude', 'Agents', 'Paper', 'FigJam', 'Figma'],
    },
    prototipos: {
      titulo: 'Prototypes',
      conQuien: 'Client and users',
      busco: 'Validate with real users before engineering invests hours.',
      como: [
        'HTML prototypes with real logic, built with Claude Code and agents.',
        'Moderated and unmoderated tests: the current flow against the prototype.',
        'Tests with no prior explanation, where the product is actually used.',
        'Sessions with the client and users to align expectations before implementation.',
      ],
      entrego: 'A validated prototype and the learnings to iterate on.',
      herramientas: ['Claude Code', 'Agents', 'HTML + Tailwind', 'Figma MCP', 'Maze', 'Granola'],
    },
    visual: {
      titulo: 'Visual design',
      conQuien: 'Product and engineering',
      busco: 'A consistent interface that scales.',
      como: [
        'Moodboard to set the visual direction.',
        'Primitive and semantic tokens.',
        'Component library built from atoms, molecules and organisms.',
      ],
      entrego: 'High-fidelity screens built on the design system.',
      herramientas: ['Claude', 'Agents', 'Figma', 'Variables and tokens', 'Design systems', 'Libraries'],
    },
    handoff: {
      titulo: 'Handoff',
      conQuien: 'Engineering',
      busco: 'So engineering can start without back-and-forth.',
      como: [
        'Context MD files, readable by people and by agents.',
        'High-fidelity HTML as a functional reference.',
        'Final outputs in Figma for pixel-perfect results.',
        'Specs, state machines and sequence diagrams.',
        'An audit of what was implemented against the design.',
        'Follow-up on iterations with the team.',
      ],
      entrego: 'A package ready to implement.',
      herramientas: ['Claude Code', 'Agents', 'Figma Dev Mode', 'Code Connect', 'Mermaid', 'Linear', 'GitHub'],
    },
  },
};

export const etapas: Record<Idioma, Etapa[]> = {
  es: estructura.map((e) => ({ ...e, ...textos.es[e.id] })),
  en: estructura.map((e) => ({ ...e, ...textos.en[e.id] })),
};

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
