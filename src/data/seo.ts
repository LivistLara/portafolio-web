import type { Idioma } from '../i18n';

// Descripciones para buscadores y redes (≤ 155 caracteres, lo que Google muestra sin cortar).
// Las bajadas visibles de cada página no cambian: esto solo va en <meta name="description"> y Open Graph.
export const descripcionesSeo: Record<Idioma, Record<string, string>> = {
  es: {
    inicio:
      'Senior Product Designer en salud B2B: research, flujos, UI, design system y handoff, con IA en el proceso y formación médica como criterio.',
    'sobre-mi':
      'Trayectoria, formación y herramientas de una Senior Product Designer en salud B2B: de la medicina al diseño de producto y a construir con IA.',
    'registro-y-check-in':
      'Rediseño del registro y el check-in de Bilog en web y mobile: +60% de conversión en el registro, +30% en el check-in y 80% menos tickets de soporte.',
    'esquema-de-negocio':
      'Cómo un plan intermedio, diseñado a partir de perfiles reales, llevó al 20% de los usuarios Premium a Lite y bajó un 10% el abandono.',
    'llamador-de-pacientes':
      'Un llamador de pacientes diseñado desde cero dentro de Bilog: research en la sala de espera, prototipos HTML con IA y validación con clientes.',
    'web-institucional':
      'La web institucional de Bilog, del prototipo al código en producción: design system, brandbook, voz de marca y desarrollo con IA.',
  },
  en: {
    inicio:
      'Senior Product Designer for B2B healthcare: research, flows, UI, design systems and handoff, with AI in the process and a medical background.',
    'sobre-mi':
      'Experience, education and tools of a Senior Product Designer in B2B healthcare: from medicine to product design and building with AI.',
    'registro-y-check-in':
      "Redesigning Bilog's sign-up and check-in on web and mobile: +60% sign-up conversion, +30% check-in conversion and 80% fewer support tickets.",
    'esquema-de-negocio':
      'How a mid-tier plan built on real user profiles moved 20% of Premium users to Lite and cut churn by 10%.',
    'llamador-de-pacientes':
      'A patient caller designed from scratch inside Bilog: waiting-room research, AI-built HTML prototypes and validation with the clients who asked for it.',
    'web-institucional':
      "Bilog's corporate website, from prototype to production code: design system, brandbook, brand voice and AI-assisted development.",
  },
};

// Otros nombres con los que buscan a la autora (van en los datos estructurados, no se muestran).
export const nombresAlternativos = ['Livist Lara Torres', 'Lara Torres'];
