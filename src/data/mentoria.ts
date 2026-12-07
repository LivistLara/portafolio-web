// Cada nota es un post-it del tablero de Mentoría; al abrirla se ve el video. Sin `video`, el modal muestra «Video pendiente».
// Video propio: { tipo: 'archivo', src: '/videos/clase.mp4', poster: '/videos/clase.jpg' } (archivos en public/videos/).
// Video de YouTube: { tipo: 'youtube', id: 'dQw4w9WgXcQ' } (el id es lo que va después de v= en el link).
import type { Idioma } from '../i18n';

export interface NotaMentoria {
  id: string;
  titulo: string;
  meta: string;
  texto: string;
  instituciones?: string[];
  video?: { tipo: 'archivo'; src: string; poster?: string } | { tipo: 'youtube'; id: string };
}

const notas: Record<Idioma, NotaMentoria[]> = {
  es: [
    {
      id: 'material',
      instituciones: ['Municipalidad de San Martín', 'Coderhouse', 'DobleUv'],
      video: { tipo: 'archivo', src: '/videos/material.mp4', poster: '/videos/material.jpg' },
      titulo: 'Material educativo',
      meta: 'Contenido',
      texto: 'Preparo clases en vivo y recursos para estudiar por cuenta propia: guías, ejemplos y ejercicios que se pueden retomar cuando hagan falta.',
    },
    {
      id: 'actividades',
      instituciones: ['Bilog'],
      video: { tipo: 'archivo', src: '/videos/actividades.mp4', poster: '/videos/actividades.jpg' },
      titulo: 'Actividades participativas',
      meta: 'Facilitación',
      texto: 'Modero dinámicas en grupo y facilito workshops para que todas las personas participen, compartan su mirada y aprendan unas de otras.',
    },
    {
      id: 'correcciones',
      video: { tipo: 'archivo', src: '/videos/correcciones.mp4', poster: '/videos/correcciones.jpg' },
      instituciones: ['Coderhouse'],
      titulo: 'Corrección con rúbricas',
      meta: 'Evaluación',
      texto: 'Más de 200 proyectos corregidos con rúbricas estandarizadas. Cada devolución dice qué funciona, qué falta y cuál es el siguiente paso.',
    },
    {
      id: 'seguimiento',
      instituciones: ['Coderhouse', 'NETI'],
      video: { tipo: 'archivo', src: '/videos/seguimiento.mp4', poster: '/videos/seguimiento.jpg' },
      titulo: 'Agilidad e investigación',
      meta: 'Innovación',
      texto: 'Facilito metodologías ágiles y de investigación para que cualquier persona pueda crear ideas innovadoras, sin que el conocimiento técnico sea una barrera.',
    },
  ],
  en: [
    {
      id: 'material',
      instituciones: ['Municipalidad de San Martín', 'Coderhouse', 'DobleUv'],
      video: { tipo: 'archivo', src: '/videos/material.mp4', poster: '/videos/material.jpg' },
      titulo: 'Learning material',
      meta: 'Content',
      texto: 'I prepare live classes and self-paced resources: guides, examples and exercises people can come back to whenever they need them.',
    },
    {
      id: 'actividades',
      instituciones: ['Bilog'],
      video: { tipo: 'archivo', src: '/videos/actividades.mp4', poster: '/videos/actividades.jpg' },
      titulo: 'Participatory activities',
      meta: 'Facilitation',
      texto: 'I moderate group activities and run workshops so everyone takes part, shares their point of view and learns from each other.',
    },
    {
      id: 'correcciones',
      video: { tipo: 'archivo', src: '/videos/correcciones.mp4', poster: '/videos/correcciones.jpg' },
      instituciones: ['Coderhouse'],
      titulo: 'Rubric-based reviews',
      meta: 'Assessment',
      texto: 'Over 200 projects reviewed against standardized rubrics. Each piece of feedback says what works, what is missing and what to do next.',
    },
    {
      id: 'seguimiento',
      instituciones: ['Coderhouse', 'NETI'],
      video: { tipo: 'archivo', src: '/videos/seguimiento.mp4', poster: '/videos/seguimiento.jpg' },
      titulo: 'Agile and research',
      meta: 'Innovation',
      texto: 'I facilitate agile and research methods so anyone can come up with innovative ideas, without technical knowledge standing in the way.',
    },
  ],
};

export const notasMentoria = notas;
