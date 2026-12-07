// BORRADOR pendiente de contenido: título, descripción y notas de Docencia son de relleno para ver el diseño.
// Cada nota es un post-it del tablero; al abrirla se ve el video. Sin `video`, el modal muestra «Video pendiente».
// Video propio: { tipo: 'archivo', src: '/videos/clase.mp4', poster: '/videos/clase.jpg' } (archivos en public/videos/).
// Video de YouTube: { tipo: 'youtube', id: 'dQw4w9WgXcQ' } (el id es lo que va después de v= en el link).
import type { Idioma } from '../i18n';

export interface NotaDocencia {
  id: string;
  titulo: string;
  meta: string;
  texto: string;
  video?: { tipo: 'archivo'; src: string; poster?: string } | { tipo: 'youtube'; id: string };
}

const notas: Record<Idioma, NotaDocencia[]> = {
  es: [
    {
      id: 'coderhouse',
      titulo: 'UX Research en Coderhouse',
      meta: 'Curso · 2022 – 2025',
      texto: 'Clases de research para personas que se inician en diseño de producto: entrevistas, síntesis y testeo con casos reales.',
    },
    {
      id: 'neti',
      titulo: 'Formación en NETI',
      meta: 'Curso',
      texto: 'Texto de relleno: de qué trataba la cursada, a quién estaba dirigida y qué se llevaban las personas al terminar.',
    },
    {
      id: 'dobleuv',
      titulo: 'Talleres en Dobleuv',
      meta: 'Taller',
      texto: 'Texto de relleno: formato del taller, duración y el entregable que armaba cada grupo.',
    },
    {
      id: 'mentorias',
      titulo: 'Mentorías',
      meta: 'Uno a uno',
      texto: 'Acompañamiento para armar portafolio, preparar entrevistas y dar los primeros pasos en la industria.',
    },
  ],
  en: [
    {
      id: 'coderhouse',
      titulo: 'UX Research at Coderhouse',
      meta: 'Course · 2022 – 2025',
      texto: 'Research classes for people starting out in product design: interviews, synthesis and testing with real cases.',
    },
    {
      id: 'neti',
      titulo: 'Training at NETI',
      meta: 'Course',
      texto: 'Placeholder: what the course covered, who it was for and what people took away at the end.',
    },
    {
      id: 'dobleuv',
      titulo: 'Workshops at Dobleuv',
      meta: 'Workshop',
      texto: 'Placeholder: workshop format, length and the deliverable each group put together.',
    },
    {
      id: 'mentorias',
      titulo: 'Mentoring',
      meta: 'One on one',
      texto: 'Guidance to build a portfolio, prepare for interviews and take the first steps in the industry.',
    },
  ],
};

export const notasDocencia = notas;
