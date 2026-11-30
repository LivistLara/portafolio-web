// Conversaciones de la multitud del hero: alguien plantea un problema, otra persona le recomienda a Lara
// con lo que hizo de verdad (cada respuesta sale de un caso o de la home) y la primera cierra con un
// «Resuelto» y un agradecimiento. Son escenas ilustrativas, sin nombres ni firmas.
// `quien` solo elige el personaje: con 'odontologo' se usa uno con bata.

export interface Conversacion {
  quien: 'paciente' | 'odontologo' | 'recepcion' | 'equipo';
  problema: string;
  recomendacion: string;
  gracias: string;
}

export const conversaciones: Conversacion[] = [
  {
    quien: 'recepcion',
    problema: 'Para llamar a un paciente salto entre dos sistemas.',
    recomendacion: 'Te recomiendo a Lara: unificó el llamador en un solo módulo.',
    gracias: '¡Gracias!',
  },
  {
    quien: 'odontologo',
    problema: 'Pago un plan que me queda grande.',
    recomendacion: 'Hablá con Lara: diseñó el plan que faltaba, justo para eso.',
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
    recomendacion: 'Preguntale a Lara: diseña agendas para clínicas.',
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
    recomendacion: 'Hablá con Lara: diseña con el lenguaje de quien la usa.',
    gracias: '¡Ahora sí, gracias!',
  },
];
