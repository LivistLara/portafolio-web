import type { Idioma } from '../i18n';

export interface Trayecto {
  periodo: string;
  rol: string;
  lugar: string;
  /** Ítem de mayor jerarquía: disco coral. */
  actual?: boolean;
  /** Progresión de nivel dentro del mismo lugar (chips). */
  progresion?: string[];
}

export interface Estudio {
  titulo: string;
  lugar: string;
  periodo: string;
}

interface SobreMi {
  extracto: string[];
  trayectoria: Trayecto[];
  educacion: Estudio[];
}

// Años de experiencia en diseño, desde el primer puesto (PCY Technology, marzo de 2022). Se calcula al compilar,
// así el número se actualiza solo con cada publicación.
const inicioDiseno = Date.UTC(2022, 2, 1);
const aniosExactos = (Date.now() - inicioDiseno) / (365.25 * 24 * 60 * 60 * 1000);
export const aniosExperiencia = Math.floor(aniosExactos);
// Pasada la mitad del año se redondea hacia arriba con "casi" (4,8 → "casi 5"); antes, "más de 4".
const casiProximo = aniosExactos - aniosExperiencia >= 0.5;
const experienciaEs = casiProximo ? `casi ${aniosExperiencia + 1}` : `más de ${aniosExperiencia}`;
const experienciaEn = casiProximo ? `almost ${aniosExperiencia + 1}` : `${aniosExperiencia}+`;

// Herramientas frecuentes, en el orden en que se muestran. Los nombres son claves de `iconosHerramientas`.
export const herramientasFrecuentes = ['Figma', 'FigJam', 'Claude Code', 'GitHub', 'Useberry', 'Maze', 'Make', 'Notion', 'Linear', 'Obsidian', 'Granola', 'Google Meet', 'Google Calendar'];

export const sobreMi: Record<Idioma, SobreMi> = {
  es: {
    extracto: [
      `Soy Senior Product Designer con ${experienciaEs} años de experiencia, especializada en productos B2B para profesionales de la salud. Hoy diseño software de gestión odontológica en Bilog de punta a punta: discovery, flujos, UI, design system y handoff.`,
      'Antes de diseñar estudié Medicina, y eso me permite entender el contexto clínico, el lenguaje y las urgencias de quienes usan estos productos. Integro IA en mi forma de trabajar: desde agentes que documentan producto hasta prototipos construidos con código.',
    ],
    trayectoria: [
      {
        periodo: '2024 – hoy',
        rol: 'Senior Product Designer UX/UI',
        lugar: 'Bilog · Argentina',
        actual: true,
        progresion: ['Jr. 2024', 'Ssr. 2025', 'Senior 2026'],
      },
      { periodo: '2026 – hoy', rol: 'Product Designer', lugar: 'Smart Solutions · Argentina' },
      { periodo: '2025 – 2026', rol: 'UI Designer', lugar: 'Just IT Pro · República Checa, remoto' },
      { periodo: '2022 – 2025', rol: 'Docencia en UX Research', lugar: 'Coderhouse, NETI y Dobleuv' },
      { periodo: '2022 – 2023', rol: 'Diseñadora UX UI', lugar: 'PCY Technology · Panamá' },
    ],
    educacion: [
      { titulo: 'Diplomatura en Product Management', lugar: 'UTN FRBA', periodo: '2025' },
      { titulo: 'Desarrollo UX/UI', lugar: 'Coderhouse', periodo: '2021 – 2023' },
      { titulo: 'Diseño Multimedial', lugar: 'Universidad Nacional de las Artes (UNA)', periodo: '2020 – 2024' },
      { titulo: 'Medicina', lugar: 'Universidad de Carabobo y Universidad de Buenos Aires', periodo: '2012 – 2020' },
    ],
  },
  en: {
    extracto: [
      `I'm a Senior Product Designer with ${experienciaEn} years of experience, focused on B2B products for healthcare professionals. Today I design dental practice management software at Bilog end to end: discovery, flows, UI, design system and handoff.`,
      'Before design, I studied Medicine, which helps me understand the clinical context, the language and the real urgencies of the people who use these products. AI is part of how I work, from agents that document the product to prototypes built in code.',
    ],
    trayectoria: [
      {
        periodo: '2024 – present',
        rol: 'Senior Product Designer UX/UI',
        lugar: 'Bilog · Argentina',
        actual: true,
        progresion: ['Jr. 2024', 'Ssr. 2025', 'Senior 2026'],
      },
      { periodo: '2026 – present', rol: 'Product Designer', lugar: 'Smart Solutions · Argentina' },
      { periodo: '2025 – 2026', rol: 'UI Designer', lugar: 'Just IT Pro · Czech Republic, remote' },
      { periodo: '2022 – 2025', rol: 'Teaching UX Research', lugar: 'Coderhouse, NETI and Dobleuv' },
      { periodo: '2022 – 2023', rol: 'UX/UI Designer', lugar: 'PCY Technology · Panama' },
    ],
    educacion: [
      { titulo: 'Product Management Diploma', lugar: 'UTN FRBA', periodo: '2025' },
      { titulo: 'UX/UI Development', lugar: 'Coderhouse', periodo: '2021 – 2023' },
      { titulo: 'Multimedia Design', lugar: 'National University of the Arts (UNA)', periodo: '2020 – 2024' },
      { titulo: 'Medicine', lugar: 'Universidad de Carabobo and University of Buenos Aires', periodo: '2012 – 2020' },
    ],
  },
};
