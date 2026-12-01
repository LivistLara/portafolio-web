// Conversaciones de la multitud del hero: alguien plantea un problema, otra persona le recomienda a Lara
// con lo que hizo de verdad (cada respuesta sale de un caso o de la home) y la primera cierra con un
// «Resuelto» y un agradecimiento. Son escenas ilustrativas, sin nombres ni firmas.
// `quien` solo elige el personaje: con 'odontologo' se usa uno con bata.
import type { Idioma } from '../i18n';

export interface Conversacion {
  quien: 'paciente' | 'odontologo' | 'recepcion' | 'equipo';
  problema: string;
  recomendacion: string;
  gracias: string;
}

export const conversaciones: Record<Idioma, Conversacion[]> = {
  es: [
    {
      quien: 'recepcion',
      problema: 'Para llamar a un paciente salto entre dos sistemas.',
      recomendacion: 'Te recomiendo a Lara: unificó el llamador en un solo módulo.',
      gracias: '¡Gracias!',
    },
    {
      quien: 'odontologo',
      problema: 'Pago un plan que me queda grande.',
      recomendacion: 'Habla con Lara: diseñó el plan que faltaba, justo para eso.',
      gracias: '¡Clarísimo, gracias!',
    },
    {
      quien: 'paciente',
      problema: 'Me quise registrar y terminé llamando a soporte.',
      recomendacion: 'Te recomiendo a Lara: rediseñó el registro y el check-in.',
      gracias: '¡Gracias!',
    },
    {
      quien: 'odontologo',
      problema: 'Necesito ver todo mi día de un vistazo.',
      recomendacion: 'Pregúntale a Lara: diseña agendas para clínicas.',
      gracias: 'Clarísima. 10 puntos.',
    },
    {
      quien: 'equipo',
      problema: 'Tenemos el diseño, pero nadie que lo programe.',
      recomendacion: 'Te recomiendo a Lara: lleva sus diseños a producción con IA.',
      gracias: '¡Gracias!',
    },
    {
      quien: 'paciente',
      problema: 'En esta pantalla no entiendo nada.',
      recomendacion: 'Habla con Lara: diseña con el lenguaje de quien la usa.',
      gracias: '¡Ahora sí, gracias!',
    },
  ],
  en: [
    {
      quien: 'recepcion',
      problema: 'To call a patient, I have to jump between two systems.',
      recomendacion: "I'd recommend Lara: she unified patient calling into a single module.",
      gracias: 'Thank you!',
    },
    {
      quien: 'odontologo',
      problema: "I'm paying for a plan that's too big for me.",
      recomendacion: 'Talk to Lara: she designed the plan that was missing, exactly for this.',
      gracias: 'Crystal clear, thanks!',
    },
    {
      quien: 'paciente',
      problema: 'I tried to sign up and ended up calling support.',
      recomendacion: "I'd recommend Lara: she redesigned sign-up and check-in.",
      gracias: 'Thank you!',
    },
    {
      quien: 'odontologo',
      problema: 'I need to see my whole day at a glance.',
      recomendacion: 'Ask Lara: she designs appointment calendars for clinics.',
      gracias: 'Super clear. Ten out of ten.',
    },
    {
      quien: 'equipo',
      problema: 'We have the design, but nobody to build it.',
      recomendacion: "I'd recommend Lara: she takes her designs to production with AI.",
      gracias: 'Thank you!',
    },
    {
      quien: 'paciente',
      problema: "I don't understand anything on this screen.",
      recomendacion: 'Talk to Lara: she designs in the language of the people who use it.',
      gracias: 'Now it makes sense, thanks!',
    },
  ],
};
