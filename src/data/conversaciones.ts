// Conversaciones de la multitud del hero: alguien pregunta por su problema (cómo resolverlo o a quién recurrir), otra persona le recomienda a Lara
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
      problema: '¿Cómo llamo a un paciente sin saltar entre dos sistemas?',
      recomendacion: 'Te recomiendo a Lara: unificó el llamador en un solo módulo.',
      gracias: '¡Gracias!',
    },
    {
      quien: 'odontologo',
      problema: '¿Hay algún plan que no me quede tan grande?',
      recomendacion: 'Habla con Lara: diseñó el plan que faltaba, justo para eso.',
      gracias: '¡Clarísimo, gracias!',
    },
    {
      quien: 'paciente',
      problema: '¿Por qué registrarme termina en una llamada a soporte?',
      recomendacion: 'Te recomiendo a Lara: rediseñó el registro y el check-in.',
      gracias: '¡Gracias!',
    },
    {
      quien: 'odontologo',
      problema: '¿Cómo veo todo mi día de un vistazo?',
      recomendacion: 'Pregúntale a Lara: diseña agendas para clínicas.',
      gracias: 'Clarísima. 10 puntos.',
    },
    {
      quien: 'equipo',
      problema: 'Tenemos el diseño. ¿Conoces a alguien que lo programe?',
      recomendacion: 'Te recomiendo a Lara: lleva sus diseños a producción con IA.',
      gracias: '¡Gracias!',
    },
    {
      quien: 'paciente',
      problema: '¿Alguien entiende esta pantalla?',
      recomendacion: 'Habla con Lara: diseña con el lenguaje de quien la usa.',
      gracias: '¡Ahora sí, gracias!',
    },
  ],
  en: [
    {
      quien: 'recepcion',
      problema: 'How do I call a patient without jumping between two systems?',
      recomendacion: "I'd recommend Lara: she unified patient calling into a single module.",
      gracias: 'Thank you!',
    },
    {
      quien: 'odontologo',
      problema: "Is there a plan that isn't too big for me?",
      recomendacion: 'Talk to Lara: she designed the plan that was missing, exactly for this.',
      gracias: 'Crystal clear, thanks!',
    },
    {
      quien: 'paciente',
      problema: 'Why does signing up end with a call to support?',
      recomendacion: "I'd recommend Lara: she redesigned sign-up and check-in.",
      gracias: 'Thank you!',
    },
    {
      quien: 'odontologo',
      problema: 'How can I see my whole day at a glance?',
      recomendacion: 'Ask Lara: she designs appointment calendars for clinics.',
      gracias: 'Super clear. Ten out of ten.',
    },
    {
      quien: 'equipo',
      problema: 'We have the design. Know anyone who can build it?',
      recomendacion: "I'd recommend Lara: she takes her designs to production with AI.",
      gracias: 'Thank you!',
    },
    {
      quien: 'paciente',
      problema: 'Does anyone understand this screen?',
      recomendacion: 'Talk to Lara: she designs in the language of the people who use it.',
      gracias: 'Now it makes sense, thanks!',
    },
  ],
};
