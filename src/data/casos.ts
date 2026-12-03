import type { Idioma } from '../i18n';

// Orden y textos de los casos en el Home. El cuerpo de cada caso se importa del vault.
export interface Destacado {
  slug: string;
  contexto: string;
  gancho: string;
  resumen: string;
  metricas: { dato: string; detalle: string }[];
}

// Sitio en vivo de los casos que lo tienen: aparece como botón en la cabecera del caso.
export const sitiosEnVivo: Record<string, string> = {
  'web-institucional': 'https://bilog.com.ar/',
};

export const destacados: Record<Idioma, Destacado[]> = {
  es: [
    {
      slug: 'registro-y-check-in',
      contexto: 'Bilog, 2025',
      gancho: 'Dos flujos rotos, una sola experiencia',
      resumen:
        'El primer contacto con Bilog terminaba, demasiadas veces, en una llamada a soporte. Rediseñé el registro y el check-in en web y mobile.',
      metricas: [
        { dato: '+60%', detalle: 'de conversión en registro' },
        { dato: '+30%', detalle: 'de conversión en check-in' },
        { dato: '80% menos', detalle: 'tickets de soporte' },
      ],
    },
    {
      slug: 'llamador-de-pacientes',
      contexto: 'Bilog, 2026',
      gancho: 'De la sala de espera al código',
      resumen:
        'En clínicas con cientos de pacientes por día, llamar a alguien implicaba saltar entre dos sistemas. Diseñé desde cero el módulo que los unificó, con agentes de IA, prototipos HTML de alta fidelidad y testeos en la propia clínica.',
      metricas: [
        { dato: 'Validado', detalle: 'en la clínica, sin explicación previa' },
        { dato: 'Más de 4', detalle: 'iteraciones sobre feedback real' },
        { dato: '12', detalle: 'diagramas de secuencia para desarrollo' },
      ],
    },
    {
      slug: 'web-institucional',
      contexto: 'Bilog, 2026',
      gancho: 'Del diseño a producción',
      resumen:
        'Mi salto al vibe coding: rediseñé la web institucional de Bilog y la llevé yo misma a producción, con la IA como equipo de desarrollo.',
      metricas: [
        { dato: 'En producción', detalle: 'del prototipo al codebase real' },
        { dato: '4', detalle: 'audiencias con voz de marca propia' },
        { dato: '12', detalle: 'artículos escritos para recursos' },
      ],
    },
    {
      slug: 'esquema-de-negocio',
      contexto: 'Bilog, 2026',
      gancho: 'De 2 planes a 3',
      resumen:
        'Había usuarios pagando por un producto que les quedaba grande, y algunos empezaban a irse. Diseñamos el plan que les faltaba.',
      metricas: [
        { dato: '20%', detalle: 'de Premium migró a Lite' },
        { dato: '10% menos', detalle: 'de abandono de clientes' },
      ],
    },
  ],
  en: [
    {
      slug: 'registro-y-check-in',
      contexto: 'Bilog, 2025',
      gancho: 'Two broken flows, one experience',
      resumen:
        "A user's first contact with Bilog too often ended in a call to support. I redesigned sign-up and check-in across web and mobile.",
      metricas: [
        { dato: '+60%', detalle: 'sign-up conversion' },
        { dato: '+30%', detalle: 'check-in conversion' },
        { dato: '80% fewer', detalle: 'support tickets' },
      ],
    },
    {
      slug: 'llamador-de-pacientes',
      contexto: 'Bilog, 2026',
      gancho: 'From the waiting room to code',
      resumen:
        'In clinics with hundreds of patients a day, calling someone meant jumping between two systems. I designed from scratch the module that unified them, using AI agents, high-fidelity HTML prototypes and tests in the clinic itself.',
      metricas: [
        { dato: 'Validated', detalle: 'in the clinic, with no prior explanation' },
        { dato: 'Over 4', detalle: 'iterations on real feedback' },
        { dato: '12', detalle: 'sequence diagrams for development' },
      ],
    },
    {
      slug: 'web-institucional',
      contexto: 'Bilog, 2026',
      gancho: 'From design to production',
      resumen:
        "My leap into vibe coding: I redesigned Bilog's corporate website and took it to production myself, with AI as my development team.",
      metricas: [
        { dato: 'In production', detalle: 'from prototype to the real codebase' },
        { dato: '4', detalle: 'audiences, each with its own brand voice' },
        { dato: '12', detalle: 'articles written for the resources section' },
      ],
    },
    {
      slug: 'esquema-de-negocio',
      contexto: 'Bilog, 2026',
      gancho: 'From 2 plans to 3',
      resumen:
        'Some users were paying for a product that was too big for them, and a few were starting to leave. We designed the plan that was missing.',
      metricas: [
        { dato: '20%', detalle: 'of Premium moved to Lite' },
        { dato: '10% lower', detalle: 'customer churn' },
      ],
    },
  ],
};
