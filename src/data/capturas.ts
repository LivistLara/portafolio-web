// Imágenes de cada caso. Los archivos viven en src/assets/casos/<slug>/<archivo>.png
// y se regeneran con scripts/capturar.mjs (ver scripts/tomas/).
export interface Captura {
  archivo: string;
  alt: string;
  pie: string;
  // 'vertical' para pantallas angostas (tótem): se muestran de a tres.
  formato?: 'vertical';
}

export interface Galeria {
  portada: { archivo: string; alt: string };
  titulo: string;
  capturas: Captura[];
}

export const galerias: Record<string, Galeria> = {
  'llamador-de-pacientes': {
    portada: {
      archivo: 'tv-sala',
      alt: 'Pantalla de TV de la sala de espera: a la izquierda los llamados anteriores y a la derecha el paciente que se está llamando, con el box al que tiene que ir.',
    },
    titulo: 'El prototipo, pantalla por pantalla',
    capturas: [
      {
        archivo: 'totem-dni',
        alt: 'Tótem con un teclado numérico para ingresar el DNI.',
        pie: 'Tótem, paso 1. El paciente se identifica con su DNI.',
        formato: 'vertical',
      },
      {
        archivo: 'totem-servicios',
        alt: 'Tótem que saluda al paciente por su nombre y le ofrece dos servicios: turno programado y consultas.',
        pie: 'Paso 2. El tótem lo saluda por su nombre y le pregunta a qué viene.',
        formato: 'vertical',
      },
      {
        archivo: 'totem-confirmacion',
        alt: 'Tótem con la confirmación: el sector al que dirigirse, el turno y la espera estimada.',
        pie: 'Paso 3. Confirmación con el sector al que tiene que dirigirse.',
        formato: 'vertical',
      },
      {
        archivo: 'operador',
        alt: 'Vista del operador con el turno actual y sus acciones a la izquierda, y la tabla de pacientes en espera a la derecha.',
        pie: 'Vista del operador. El turno actual a la izquierda y la cola de espera por servicio a la derecha.',
      },
      {
        archivo: 'agenda-profesional',
        alt: 'Agenda del profesional con el presentismo de cada paciente y un botón para llamarlo.',
        pie: 'Vista del profesional dentro de la Agenda: ve quién espera y llama desde la misma fila.',
      },
      {
        archivo: 'configuracion-inicial',
        alt: 'Ventana de bienvenida que explica los sectores, servicios y puestos que ya vienen cargados.',
        pie: 'Configuración inicial prearmada, explicada la primera vez que se entra.',
      },
      {
        archivo: 'configuracion-puestos',
        alt: 'Tabla de puestos con el sector de cada uno, los servicios que atiende, su asignación y su estado.',
        pie: 'Puestos. Cada lugar de atención pertenece a un sector y atiende uno o más servicios.',
      },
      {
        archivo: 'configuracion-dispositivos',
        alt: 'Tabla de dispositivos con un tótem y dos pantallas de TV, cada uno con su link de acceso.',
        pie: 'Dispositivos. Cada tótem y cada TV es un link que se abre en cualquier navegador.',
      },
    ],
  },
  'web-institucional': {
    portada: {
      archivo: 'home',
      alt: 'Home de la web de Bilog: titular, agenda de ejemplo y una franja con las cifras de la empresa.',
    },
    titulo: 'El sitio en producción',
    capturas: [
      {
        archivo: 'home-soluciones',
        alt: 'Sección de la home con tres tarjetas: consultorios, clínicas y obras sociales.',
        pie: 'Home. Soluciones por perfil, la puerta de entrada a cada audiencia.',
      },
      {
        archivo: 'consultorios',
        alt: 'Página de solución para consultorios odontológicos.',
        pie: 'Solución para consultorios.',
      },
      {
        archivo: 'universidades',
        alt: 'Página de solución para universidades, con un titular sobre enseñar gestión a los alumnos.',
        pie: 'Solución para universidades: los mismos organismos, con otra voz.',
      },
      {
        archivo: 'planes',
        alt: 'Página de planes con tres columnas: Freemium, Lite y Premium.',
        pie: 'Planes.',
      },
      {
        archivo: 'recursos',
        alt: 'Sección de recursos con un buscador y la lista de artículos.',
        pie: 'Recursos, con los artículos propios.',
      },
    ],
  },
};
