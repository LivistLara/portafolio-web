// Imágenes de cada caso. Los archivos viven en src/assets/casos/<slug>/<archivo>.png (o .jpg)
// y se regeneran con scripts/capturar.mjs (ver scripts/tomas/).
import type { Idioma } from '../i18n';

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

export const galerias: Record<Idioma, Record<string, Galeria>> = {
  es: {
    'registro-y-check-in': {
      portada: {
        archivo: 'portada',
        alt: 'Composición del flujo de registro de bilog: en el celular, la confirmación de cuenta creada; al centro, la pantalla de inicio de sesión; a la derecha, la actualización de plan con los planes Lite y Premium.',
      },
      titulo: 'El flujo, pantalla por pantalla',
      capturas: [],
    },
    'llamador-de-pacientes': {
      portada: {
        archivo: 'portada',
        alt: 'Composición del llamador de pacientes: la configuración de un dispositivo con temas claro, oscuro y de marca; el ticket del tótem que indica dirigirse a Recepción; y la pantalla de TV llamando a una paciente al Box 2.',
      },
      titulo: 'El prototipo, pantalla por pantalla',
      capturas: [
        {
          archivo: 'tv-sala',
          alt: 'Pantalla de TV de la sala de espera: a la izquierda los llamados anteriores y a la derecha el paciente que se está llamando, con el box al que tiene que ir.',
          pie: 'Pantalla de TV de la sala de espera. Los llamados anteriores a la izquierda y, a la derecha, quién pasa y a qué box.',
        },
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
    'esquema-de-negocio': {
      portada: {
        archivo: 'portada',
        alt: 'Composición del nuevo esquema de planes de bilog: el modal de contratación con el Plan Lite recomendado frente al Premium, y en el celular, el aviso de actualizar plan al entrar a Movimientos.',
      },
      titulo: 'El esquema, pantalla por pantalla',
      capturas: [],
    },
    'web-institucional': {
      portada: {
        archivo: 'portada',
        alt: 'Composición de la web de Bilog en modo oscuro: en desktop, la home con el titular, una agenda de ejemplo y la franja de cifras; en mobile, la sección de recursos con el buscador y los artículos.',
      },
      titulo: 'El sitio en producción',
      capturas: [
        {
          archivo: 'home',
          alt: 'Home de la web de Bilog: titular, agenda de ejemplo y una franja con las cifras de la empresa.',
          pie: 'Home. El titular, una agenda de ejemplo y las cifras de la empresa en la primera pantalla.',
        },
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
  },
  en: {
    'registro-y-check-in': {
      portada: {
        archivo: 'portada',
        alt: 'Composition of the bilog sign-up flow: on the phone, the account-created confirmation; in the center, the sign-in screen; on the right, the plan update with the Lite and Premium plans.',
      },
      titulo: 'The flow, screen by screen',
      capturas: [],
    },
    'llamador-de-pacientes': {
      portada: {
        archivo: 'portada',
        alt: 'Composition of the patient caller: a device setup with light, dark and brand themes; the kiosk ticket directing the patient to Reception; and the TV screen calling a patient to Room 2.',
      },
      titulo: 'The prototype, screen by screen',
      capturas: [
        {
          archivo: 'tv-sala',
          alt: 'Waiting-room TV screen: previous calls on the left and the patient currently being called on the right, with the room they need to go to.',
          pie: 'Waiting-room TV screen. Previous calls on the left and, on the right, who goes in and to which room.',
        },
        {
          archivo: 'totem-dni',
          alt: 'Kiosk with a numeric keypad to enter the national ID number.',
          pie: 'Kiosk, step 1. The patient identifies themselves with their ID number.',
          formato: 'vertical',
        },
        {
          archivo: 'totem-servicios',
          alt: 'Kiosk that greets the patient by name and offers two services: scheduled appointment and walk-in visits.',
          pie: 'Step 2. The kiosk greets them by name and asks what they are here for.',
          formato: 'vertical',
        },
        {
          archivo: 'totem-confirmacion',
          alt: 'Kiosk with the confirmation: the area to go to, the appointment and the estimated wait.',
          pie: 'Step 3. Confirmation with the area they need to go to.',
          formato: 'vertical',
        },
        {
          archivo: 'operador',
          alt: 'Operator view with the current appointment and its actions on the left, and the table of waiting patients on the right.',
          pie: 'Operator view. The current appointment on the left and the waiting queue by service on the right.',
        },
        {
          archivo: 'agenda-profesional',
          alt: "Practitioner's schedule with each patient's check-in status and a button to call them.",
          pie: 'Practitioner view inside the Schedule: they see who is waiting and call from the same row.',
        },
        {
          archivo: 'configuracion-inicial',
          alt: 'Welcome window explaining the areas, services and stations that come preloaded.',
          pie: 'Preconfigured initial setup, explained the first time someone enters.',
        },
        {
          archivo: 'configuracion-puestos',
          alt: 'Table of stations with the area of each one, the services it handles, its assignment and its status.',
          pie: 'Stations. Each service point belongs to an area and handles one or more services.',
        },
        {
          archivo: 'configuracion-dispositivos',
          alt: 'Table of devices with one kiosk and two TV screens, each with its access link.',
          pie: 'Devices. Each kiosk and each TV is a link that opens in any browser.',
        },
      ],
    },
    'esquema-de-negocio': {
      portada: {
        archivo: 'portada',
        alt: "Composition of bilog's new plan scheme: the subscription modal with the recommended Lite plan next to Premium, and on the phone, the upgrade prompt shown when opening Transactions.",
      },
      titulo: 'The scheme, screen by screen',
      capturas: [],
    },
    'web-institucional': {
      portada: {
        archivo: 'portada',
        alt: "Composition of Bilog's website in dark mode: on desktop, the home with the headline, a sample schedule and the figures strip; on mobile, the resources section with the search box and articles.",
      },
      titulo: 'The site in production',
      capturas: [
        {
          archivo: 'home',
          alt: "Home of Bilog's website: headline, sample schedule and a strip with the company's figures.",
          pie: "Home. The headline, a sample schedule and the company's figures on the first screen.",
        },
        {
          archivo: 'home-soluciones',
          alt: 'Home section with three cards: practices, clinics and health insurers.',
          pie: 'Home. Solutions by profile, the entry point for each audience.',
        },
        {
          archivo: 'consultorios',
          alt: 'Solution page for dental practices.',
          pie: 'Solution for practices.',
        },
        {
          archivo: 'universidades',
          alt: 'Solution page for universities, with a headline about teaching management to students.',
          pie: 'Solution for universities: the same organizations, with a different voice.',
        },
        {
          archivo: 'planes',
          alt: 'Pricing page with three columns: Freemium, Lite and Premium.',
          pie: 'Plans.',
        },
        {
          archivo: 'recursos',
          alt: 'Resources section with a search bar and the list of articles.',
          pie: 'Resources, with our own articles.',
        },
      ],
    },
  },
};
