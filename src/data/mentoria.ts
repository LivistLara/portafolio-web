// Cada nota es un post-it del tablero de Mentoría; al abrirla se ve el video. Sin `video`, el modal muestra «Video pendiente».
// Video propio: { tipo: 'archivo', src: '/videos/clase.mp4', poster: '/videos/clase.jpg' } (archivos en public/videos/).
// Video de YouTube: { tipo: 'youtube', id: 'dQw4w9WgXcQ' } (el id es lo que va después de v= en el link).
import type { Idioma } from '../i18n';

export interface NotaMentoria {
  id: string;
  titulo: string;
  meta: string;
  texto: string;
  video?: { tipo: 'archivo'; src: string; poster?: string } | { tipo: 'youtube'; id: string };
}

const notas: Record<Idioma, NotaMentoria[]> = {
  es: [
    {
      id: 'material',
      titulo: 'Material educativo',
      meta: 'Contenido',
      texto: 'Preparo clases en vivo y recursos para estudiar por cuenta propia: guías, ejemplos y ejercicios que se pueden retomar cuando hagan falta.',
    },
    {
      id: 'actividades',
      titulo: 'Actividades participativas',
      meta: 'Facilitación',
      texto: 'Modero dinámicas en grupo para que todas las personas participen, compartan su mirada y aprendan unas de otras.',
    },
    {
      id: 'correcciones',
      titulo: 'Corrección con rúbricas',
      meta: 'Evaluación',
      texto: 'Corrijo proyectos con rúbricas estandarizadas. Cada devolución dice qué funciona, qué falta y cuál es el siguiente paso.',
    },
    {
      id: 'seguimiento',
      titulo: 'Agilidad e investigación',
      meta: 'Innovación',
      texto: 'Facilito metodologías ágiles y de investigación para que cualquier persona pueda crear ideas innovadoras, sin que el conocimiento técnico sea una barrera.',
    },
  ],
  en: [
    {
      id: 'material',
      titulo: 'Learning material',
      meta: 'Content',
      texto: 'I prepare live classes and self-paced resources: guides, examples and exercises people can come back to whenever they need them.',
    },
    {
      id: 'actividades',
      titulo: 'Participatory activities',
      meta: 'Facilitation',
      texto: 'I moderate group activities so everyone takes part, shares their point of view and learns from each other.',
    },
    {
      id: 'correcciones',
      titulo: 'Rubric-based reviews',
      meta: 'Assessment',
      texto: 'I review projects against standardized rubrics. Each piece of feedback says what works, what is missing and what to do next.',
    },
    {
      id: 'seguimiento',
      titulo: 'Agile and research',
      meta: 'Innovation',
      texto: 'I facilitate agile and research methods so anyone can come up with innovative ideas, without technical knowledge standing in the way.',
    },
  ],
};

export const notasMentoria = notas;
