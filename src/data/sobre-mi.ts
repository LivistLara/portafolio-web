import type { Idioma } from '../i18n';

interface SobreMi {
  intro: string[];
  // { titulo: 'Título o certificación', lugar: 'Institución', periodo: 'Año' }
  formacion: { titulo: string; lugar: string; periodo: string }[];
  // { titulo: 'Rol y materia', lugar: 'Institución o espacio', periodo: 'Período' }
  docencia: { titulo: string; lugar: string; periodo: string }[];
  intereses: string[];
}

// Cada lista se muestra solo si tiene elementos.
export const sobreMi: Record<Idioma, SobreMi> = {
  es: {
    intro: [
      'Pasé de la medicina al diseño de producto, y del diseño a construir con IA. Ese recorrido poco habitual es, justamente, lo que hoy me permite diseñar software de salud que la gente entiende.',
    ],
    formacion: [],
    docencia: [],
    intereses: [],
  },
  en: {
    intro: [
      'I moved from medicine to product design, and from design to building with AI. That unusual path is exactly what lets me design healthcare software that people understand.',
    ],
    formacion: [],
    docencia: [],
    intereses: [],
  },
};
