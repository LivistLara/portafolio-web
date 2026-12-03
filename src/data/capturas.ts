// Imágenes de cada caso. Los archivos viven en src/assets/casos/<slug>/<archivo>.png (o .jpg)
// y se regeneran con scripts/capturar.mjs (ver scripts/tomas/).
import type { Idioma } from '../i18n';

export interface Captura {
  archivo: string;
  alt: string;
  pie: string;
  // 'vertical' para pantallas angostas (tótem): se muestran de a tres.
  formato?: 'vertical';
  // Id del título (h2/h3) de la lectura técnica tras cuya sección va la imagen, dentro del relato.
  // Sin esto, la imagen va a la galería del final.
  seccion?: string;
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
      capturas: [
        {
          archivo: 'proceso-research',
          seccion: 'escuchar-antes-de-rediseñar',
          alt: 'Tableros de FigJam del research en seis pasos: para el registro, sondeo y análisis técnico, guion de entrevistas, búsqueda de referentes y testeos moderados; para el check-in, relevamiento del flujo vigente y bocetos a mano.',
          pie: 'Research en FigJam para el registro y el check-in, de la entrevista al testeo.',
        },
        {
          archivo: 'decisiones-registro',
          seccion: 'registro',
          alt: 'Registro rediseñado en web y mobile: login con tabs de igual jerarquía entre iniciar sesión y registrarse, progress bar, verificación con código OTP que indica a qué correo llegó, carrusel de paquetes en el login y, en el celular, la vista de éxito con el usuario generado.',
          pie: 'Registro rediseñado para web y mobile: de 8:31 a 4:02 minutos en testeo.',
        },
        {
          archivo: 'decisiones-check-in',
          seccion: 'check-in',
          alt: 'Tres pantallas mobile del check-in: el detalle de la suscripción con la cantidad de usuarios, el total mensual y lo que incluye el plan; el formulario de pago y facturación; y la vista de éxito que confirma el plan premium.',
          pie: 'Contratar sin sorpresas: el check-in muestra qué incluye cada plan y cuánto se paga antes de confirmar.',
        },
      ],
    },
    'llamador-de-pacientes': {
      portada: {
        archivo: 'portada',
        alt: 'Composición del llamador de pacientes: la configuración de un dispositivo con temas claro, oscuro y de marca; el ticket del tótem que indica dirigirse a Recepción; y la pantalla de TV llamando a una paciente al Box 2.',
      },
      titulo: 'El prototipo, pantalla por pantalla',
      capturas: [
        {
          archivo: 'proceso-research',
          seccion: 'salir-del-escritorio-el-research',
          alt: 'Tablero de FigJam del research del llamador en seis pasos: observación en clínica, benchmarking, entrevistas y diagrama de afinidad, flowchart actual y MVP, card sorting y flowcharts finales de configuración.',
          pie: 'Salir del escritorio: el research del llamador en FigJam, de la sala de espera al MVP.',
        },
        {
          archivo: 'mapa-ecosistema',
          seccion: 'salir-del-escritorio-el-research',
          alt: 'Mapa de una sucursal con tres sectores: el paciente se identifica en el tótem y elige un servicio, cada puesto atiende uno o más servicios, cada sector tiene su TV de llamado y las derivaciones pasan al paciente de un sector a otro sin volver a recepción.',
          pie: 'El ecosistema de una sucursal: entrada, control y salida, o cómo se mueve un paciente entre tótem, puestos y pantallas.',
        },
        {
          archivo: 'esquema-mvp',
          seccion: 'estrategia-de-producto',
          alt: 'Esquema de MVP sobre el mapa de navegación de Bilog: el llamador como sección nueva del menú principal, conectado con Atención en la Agenda, con reportes en V2 y con una configuración propia de puestos, categorías y dispositivos con preview de tótem y TV.',
          pie: 'Dónde vive el llamador: una sección nueva conectada con Agenda, usuarios, horarios y reportes, priorizada en dos versiones.',
        },
        {
          archivo: 'decisiones-configuracion',
          seccion: 'configuración',
          alt: 'Configuración del llamador dentro de Bilog: la tabla de dispositivos con tótems y pantallas de TV por sucursal, cada uno con su link de acceso, y el ticket del tótem que indica dirigirse a Recepción y avisa que van a llamar al paciente por su nombre.',
          pie: 'Un módulo nativo, configurable: sectores, servicios, puestos y dispositivos dentro de Bilog, sin segundo sistema.',
        },
        {
          archivo: 'decisiones-operacion',
          seccion: 'operación-diaria',
          alt: 'Vista del puesto del llamador: a la izquierda, la tarjeta del paciente en atención con su DNI, el turno del día y las acciones Derivar, Rellamar, No atendido y Finalizar; a la derecha, la cola de pacientes con hora de llegada y un contador de espera que se tiñe al superar el límite.',
          pie: 'Llamar sin cambiar de pantalla: la vista del puesto reúne paciente, turno y acciones en un solo lugar.',
        },
      ],
    },
    'esquema-de-negocio': {
      portada: {
        archivo: 'portada',
        alt: 'Composición del nuevo esquema de planes de bilog: el modal de contratación con el Plan Lite recomendado frente al Premium, y en el celular, el aviso de actualizar plan al entrar a Movimientos.',
      },
      titulo: 'El proceso, paso a paso',
      capturas: [
        {
          archivo: 'user-personas',
          seccion: 'diseñar-a-partir-de-cómo-trabaja-cada-usuario',
          alt: 'Tres user personas, una por plan: Laura Martínez, odontóloga con consultorio propio (Free, 1 sucursal, 80 pacientes por mes); Carlos Mendoza, director de una clínica en expansión (Intermedio, 2 sucursales, 320 pacientes); y Ricardo López, CEO de una red de clínicas (Premium, 8 sucursales, 1.850 pacientes).',
          pie: 'Nuestros usuarios no son todos iguales: tres perfiles reales, de un consultorio propio a una red de sedes. Solo cubríamos bien los extremos.',
        },
        {
          archivo: 'proceso-figma',
          seccion: 'mi-ejecución-en-mobile',
          alt: 'Archivo de Figma del proyecto en cuatro etapas numeradas: 1, freemium por módulo (agenda, pacientes, configuración); 2, intermedio, con tablas de alcance módulo a módulo; 3, menú y my account; y 4, la versión final del flujo de contratación, lista para desarrollo.',
          pie: 'Del relevamiento a la versión final: exploré cada módulo por plan antes de converger en un solo flujo de contratación.',
        },
      ],
    },
    'web-institucional': {
      portada: {
        archivo: 'portada',
        alt: 'Composición de la web de Bilog en modo oscuro: en desktop, la home con el titular, una agenda de ejemplo y la franja de cifras; en mobile, la sección de recursos con el buscador y los artículos.',
      },
      titulo: 'El sitio en producción',
      capturas: [
        {
          archivo: 'styleguide',
          seccion: 'de-la-propuesta-al-sistema-tokens-ui-library-y-styleguide',
          alt: 'Styleguide de la web de Bilog, versión 4.7.0 en modo claro: tokens de color de marca, neutros, modo oscuro y señales; escala tipográfica en Nunito Sans; elevación, espaciado y radios; botones en todos sus estados y tamaños; cinco niveles de vidrio en claro y oscuro; inputs, chips, tabs, alertas, cards y el wordmark.',
          pie: 'El styleguide del sitio, la fuente de verdad visual: tokens, tipografía, elevación, vidrio y componentes, cada uno con sus estados.',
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
      capturas: [
        {
          archivo: 'proceso-research',
          seccion: 'listening-before-redesigning',
          alt: 'FigJam research boards in six steps: for sign-up, survey and technical analysis, interview script, reference search and moderated tests; for check-in, a review of the current flow and hand sketches.',
          pie: 'Research in FigJam for sign-up and check-in, from interview to testing.',
        },
        {
          archivo: 'decisiones-registro',
          seccion: 'sign-up',
          alt: 'Sign-up redesigned for web and mobile: sign-in with equal-weight tabs for signing in and signing up, a progress bar, OTP verification that shows which email the code went to, a package carousel on the sign-in screen and, on the phone, the success view with the generated username.',
          pie: 'Sign-up redesigned for web and mobile: from 8:31 to 4:02 minutes in testing.',
        },
        {
          archivo: 'decisiones-check-in',
          seccion: 'check-in',
          alt: 'Three mobile check-in screens: the subscription details with the number of users, the monthly total and what the plan includes; the payment and billing form; and the success view confirming the premium plan.',
          pie: 'Subscribing without surprises: check-in shows what each plan includes and how much you pay before confirming.',
        },
      ],
    },
    'llamador-de-pacientes': {
      portada: {
        archivo: 'portada',
        alt: 'Composition of the patient caller: a device setup with light, dark and brand themes; the kiosk ticket directing the patient to Reception; and the TV screen calling a patient to Room 2.',
      },
      titulo: 'The prototype, screen by screen',
      capturas: [
        {
          archivo: 'proceso-research',
          seccion: 'leaving-the-desk-the-research',
          alt: 'FigJam board of the patient caller research in six steps: clinic observation, benchmarking, interviews and affinity diagram, current flowchart and MVP, card sorting, and final setup flowcharts.',
          pie: 'Leaving the desk: the patient caller research in FigJam, from the waiting room to the MVP.',
        },
        {
          archivo: 'mapa-ecosistema',
          seccion: 'leaving-the-desk-the-research',
          alt: 'Map of a branch with three sectors: the patient checks in at the kiosk and picks a service, each station handles one or more services, each sector has its own call TV, and referrals move the patient between sectors without going back to reception.',
          pie: "A branch's ecosystem: input, control and output, or how a patient moves between kiosk, stations and screens.",
        },
        {
          archivo: 'esquema-mvp',
          seccion: 'product-strategy',
          alt: "MVP scheme over Bilog's navigation map: the patient caller as a new main-menu section, connected to Care in the Schedule, with reports in V2 and its own setup for stations, categories and devices with kiosk and TV preview.",
          pie: 'Where the patient caller lives: a new section connected to the Schedule, users, hours and reports, prioritized in two versions.',
        },
        {
          archivo: 'decisiones-configuracion',
          seccion: 'setup',
          alt: 'The patient caller setup inside Bilog: the device table with kiosks and TV screens per branch, each with its access link, and the kiosk ticket telling the patient to go to Reception and that they will be called by name.',
          pie: 'A native, configurable module: sectors, services, stations and devices inside Bilog, with no second system.',
        },
        {
          archivo: 'decisiones-operacion',
          seccion: 'daily-operation',
          alt: "The station view of the patient caller: on the left, the card of the patient being seen with their ID, today's appointment and the Refer, Call again, No-show and Finish actions; on the right, the patient queue with arrival time and a wait counter that changes color past the limit.",
          pie: 'Calling without switching screens: the station view brings patient, appointment and actions together in one place.',
        },
      ],
    },
    'esquema-de-negocio': {
      portada: {
        archivo: 'portada',
        alt: "Composition of bilog's new plan scheme: the subscription modal with the recommended Lite plan next to Premium, and on the phone, the upgrade prompt shown when opening Transactions.",
      },
      titulo: 'The process, step by step',
      capturas: [
        {
          archivo: 'user-personas',
          seccion: 'designing-from-how-each-user-works',
          alt: 'Three user personas, one per plan: Laura Martínez, a dentist with her own practice (Free, 1 location, 80 patients a month); Carlos Mendoza, director of a growing clinic (Intermediate, 2 locations, 320 patients); and Ricardo López, CEO of a clinic network (Premium, 8 locations, 1,850 patients).',
          pie: 'Our users are not all the same: three real profiles, from a single practice to a multi-site network. We only served the extremes well.',
        },
        {
          archivo: 'proceso-figma',
          seccion: 'my-mobile-execution',
          alt: 'The project Figma file in four numbered stages: 1, freemium by module (schedule, patients, settings); 2, intermediate, with module-by-module scope tables; 3, menu and my account; and 4, the final version of the subscription flow, ready for development.',
          pie: 'From discovery to the final version: I explored each module by plan before converging on a single subscription flow.',
        },
      ],
    },
    'web-institucional': {
      portada: {
        archivo: 'portada',
        alt: "Composition of Bilog's website in dark mode: on desktop, the home with the headline, a sample schedule and the figures strip; on mobile, the resources section with the search box and articles.",
      },
      titulo: 'The site in production',
      capturas: [
        {
          archivo: 'styleguide',
          seccion: 'from-proposal-to-system-tokens-ui-library-and-styleguide',
          alt: 'Bilog website styleguide, version 4.7.0 in light mode: brand, neutral, dark-mode and signal color tokens; the Nunito Sans type scale; elevation, spacing and radii; buttons in every state and size; five glass tiers in light and dark; inputs, chips, tabs, alerts, cards and the wordmark.',
          pie: "The site's styleguide, its visual source of truth: tokens, type, elevation, glass and components, each with its states.",
        },
      ],
    },
  },
};
