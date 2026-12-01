import type { ImageMetadata } from 'astro';
import type { Idioma } from '../i18n';
import delfina from '../assets/recomendaciones/01-delfina-vecchietti.png';
import david from '../assets/recomendaciones/02-david-lara.png';
import julieta from '../assets/recomendaciones/03-julieta-sanchez.png';
import agustina from '../assets/recomendaciones/04-agustina-ocampo.png';
import luisa from '../assets/recomendaciones/05-luisa-guarin-garcia.png';
import araceli from '../assets/recomendaciones/06-araceli-pini.png';
import macarena from '../assets/recomendaciones/07-macarena-bernal-ramirez.png';
import omar from '../assets/recomendaciones/08-omar-galvan.png';

// Lo que cambia con el idioma. En la versión inglesa, las recomendaciones escritas en español son una
// traducción (el componente lo avisa con una nota); las que ya estaban en inglés se muestran tal cual.
export interface TextosRecomendacion {
  rolCorto: string; // lo que entra en la cápsula
  rol: string; // titular completo de LinkedIn, en el detalle
  fecha: string;
  relacion: string;
  texto: string[]; // un elemento por párrafo
}

export interface Recomendacion {
  id: string;
  nombre: string;
  /** Idioma original del texto, solo cuando no es español. */
  idioma?: 'en';
  foto: ImageMetadata;
  // Enlace directo a la recomendación, si se tiene. Sin él se abre la lista de recomendaciones del perfil.
  url?: string;
  textos: Record<Idioma, TextosRecomendacion>;
}

// LinkedIn no da un enlace público por recomendación: por defecto se abre la sección del perfil.
export const urlRecomendaciones = 'https://www.linkedin.com/in/livistlara/details/recommendations/';

// Fuente: recomendaciones de LinkedIn. La relación se reescribió en primera persona.
export const recomendaciones: Recomendacion[] = [
  {
    id: 'delfina-vecchietti',
    nombre: 'Delfina Vecchietti',
    foto: delfina,
    textos: {
      es: {
        rolCorto: 'Product Designer',
        rol: 'Product Designer | Product Manager · Design Systems y Plataformas | IA aplicada a procesos | Fintech',
        fecha: 'Mayo 2025',
        relacion: 'Trabajamos en el mismo equipo',
        texto: [
          'Tuve la oportunidad de trabajar con Lara durante más de un año en Bilog y fue una experiencia hermosa en la que pudimos aprender y crecer en equipo. Su calidad humana, profesionalismo, compromiso y creatividad siempre se destacaron.',
          'Es una persona proactiva, organizada, atenta y risueña, siempre dispuesta a colaborar y aportar al equipo.',
          'Recomiendo sin dudas a Lara para cualquier equipo que busque una persona talentosa, confiable y con gran actitud. ¡Un placer haber compartido camino profesional y ser mi nueva amiga Diseñadora! ¡Gracias por todo este camino juntas! 🫶🏼☺️',
        ],
      },
      en: {
        rolCorto: 'Product Designer',
        rol: 'Product Designer | Product Manager · Design Systems and Platforms | AI Applied to Processes | Fintech',
        fecha: 'May 2025',
        relacion: 'We worked on the same team',
        texto: [
          'I had the opportunity to work with Lara for more than a year at Bilog, and it was a wonderful experience in which we learned and grew together as a team. Her warmth, professionalism, commitment and creativity always stood out.',
          'She is proactive, organized, attentive and cheerful, always ready to collaborate and contribute to the team.',
          'I recommend Lara without hesitation to any team looking for someone talented, reliable and with a great attitude. It was a pleasure to share a professional path and to have her as my new Designer friend! Thank you for this whole journey together! 🫶🏼☺️',
        ],
      },
    },
  },
  {
    id: 'david-lara',
    nombre: 'David Lara',
    idioma: 'en',
    foto: david,
    textos: {
      es: {
        rolCorto: 'Tech Mentor',
        rol: 'Tech Mentor | Marathoner & Cyclist | OSS',
        fecha: 'Septiembre 2024',
        relacion: 'Me supervisaba directamente',
        texto: [
          "I had the chance to work with Livist as a client, and I can honestly say she's an awesome UI/UX designer. She's got some serious skills in web design and user experience. Livist has an amazing eye for detail and a knack for creating super intuitive, user-friendly interface.",
        ],
      },
      en: {
        rolCorto: 'Tech Mentor',
        rol: 'Tech Mentor | Marathoner & Cyclist | OSS',
        fecha: 'September 2024',
        relacion: 'Managed me directly',
        texto: [
          "I had the chance to work with Livist as a client, and I can honestly say she's an awesome UI/UX designer. She's got some serious skills in web design and user experience. Livist has an amazing eye for detail and a knack for creating super intuitive, user-friendly interface.",
        ],
      },
    },
  },
  {
    id: 'julieta-sanchez',
    nombre: 'Julieta Sanchez',
    foto: julieta,
    textos: {
      es: {
        rolCorto: 'UX/UI Designer & Frontend',
        rol: 'UX/UI Designer & Frontend · Experiencia en Producto Digital y Ventas',
        fecha: 'Noviembre 2023',
        relacion: 'Trabajamos en el mismo equipo',
        texto: [
          'He tenido el privilegio de colaborar con Livist en diversas instancias como compañeras en cursos de UX Research, donde desempeñamos el papel de tutoras. Me gustaría resaltar no solo su habilidad técnica, sino también sus cualidades personales que hacen de ella una colega excepcional. Livist se destaca por su compañerismo, su dinamismo, su dedicación incansable y, sobre todo, su apasionado compromiso con su labor. Su atención meticulosa y su naturaleza maravillosa la convierten en una colega admirable y altamente recomendada.',
        ],
      },
      en: {
        rolCorto: 'UX/UI Designer & Frontend',
        rol: 'UX/UI Designer & Frontend · Experience in Digital Product and Sales',
        fecha: 'November 2023',
        relacion: 'We worked on the same team',
        texto: [
          'I have had the privilege of collaborating with Livist on several occasions as fellow tutors in UX Research courses. I would like to highlight not only her technical skill, but also the personal qualities that make her an exceptional colleague. Livist stands out for her camaraderie, her energy, her tireless dedication and, above all, her passionate commitment to her work. Her meticulous attention and wonderful nature make her an admirable and highly recommended colleague.',
        ],
      },
    },
  },
  {
    id: 'agustina-ocampo',
    nombre: 'Agustina Ocampo',
    foto: agustina,
    textos: {
      es: {
        rolCorto: 'Content Designer',
        rol: 'Content Designer | UX Writer',
        fecha: 'Agosto 2023',
        relacion: 'Trabajamos en el mismo equipo',
        texto: [
          'Fue un placer compartir grupo de trabajo con Lara. Se nota su gran capacidad y su inteligencia, siempre sumando y ayudando a quien lo necesite.',
        ],
      },
      en: {
        rolCorto: 'Content Designer',
        rol: 'Content Designer | UX Writer',
        fecha: 'August 2023',
        relacion: 'We worked on the same team',
        texto: [
          'It was a pleasure to share a work group with Lara. Her great ability and intelligence show, always contributing and helping whoever needs it.',
        ],
      },
    },
  },
  {
    id: 'luisa-guarin-garcia',
    nombre: 'Luisa Guarín García',
    foto: luisa,
    textos: {
      es: {
        rolCorto: 'UX Researcher',
        rol: 'Digital Anthropologist | UX Researcher- Designer | Thick Data | AI',
        fecha: 'Julio 2023',
        relacion: 'Trabajamos en el mismo equipo',
        texto: [
          'Livist es una profesional comprometida, responsable, curiosa y creativa, cualidades fundamentales para trabajar en cualquier área de tecnología. Es solidaria, proactiva y dedicada. Fue un placer para mi poder trabajar y aprender a su lado.',
        ],
      },
      en: {
        rolCorto: 'UX Researcher',
        rol: 'Digital Anthropologist | UX Researcher- Designer | Thick Data | AI',
        fecha: 'July 2023',
        relacion: 'We worked on the same team',
        texto: [
          'Livist is a committed, responsible, curious and creative professional, qualities that are essential to work in any area of technology. She is supportive, proactive and dedicated. It was a pleasure for me to work and learn by her side.',
        ],
      },
    },
  },
  {
    id: 'araceli-pini',
    nombre: 'Araceli Pini',
    foto: araceli,
    textos: {
      es: {
        rolCorto: 'Product Designer',
        rol: 'Product Designer | Ssr. UX/UI',
        fecha: 'Junio 2023',
        relacion: 'Trabajamos en el mismo equipo',
        texto: [
          'Excelente compañera Liv! Fue un gusto haber trabajado con vos, sos una gran co-worker muy atenta y predispuesta, y una excelente profesional. Ojalá volvamos a encontrarnos trabajando!',
        ],
      },
      en: {
        rolCorto: 'Product Designer',
        rol: 'Product Designer | Mid-level UX/UI',
        fecha: 'June 2023',
        relacion: 'We worked on the same team',
        texto: [
          'Excellent teammate, Liv! It was a pleasure working with you, you are a great co-worker, very attentive and willing, and an excellent professional. I hope we get to work together again!',
        ],
      },
    },
  },
  {
    id: 'macarena-bernal-ramirez',
    nombre: 'Macarena Bernal Ramírez',
    foto: macarena,
    textos: {
      es: {
        rolCorto: 'Fullstack Developer',
        rol: 'Fullstack Developer',
        fecha: 'Marzo 2023',
        relacion: 'Trabajamos en el mismo equipo',
        texto: ['Estudiamos y trabajamos en la misma institución. Super compañera y excelente profesional!'],
      },
      en: {
        rolCorto: 'Fullstack Developer',
        rol: 'Fullstack Developer',
        fecha: 'March 2023',
        relacion: 'We worked on the same team',
        texto: ['We studied and worked at the same institution. Super teammate and excellent professional!'],
      },
    },
  },
  {
    id: 'omar-galvan',
    nombre: 'Omar Galván',
    foto: omar,
    textos: {
      es: {
        rolCorto: 'UX/UI Designer',
        rol: 'Digital Designer • Ux/Ui Designer',
        fecha: 'Marzo 2023',
        relacion: 'Fue mi cliente',
        texto: [
          'Excelente profesional Uxer aporta ideas y propuestas para aterrizar y realizar un mejor upgrade dentro proyectos, todo esto gracias a su experiencia en el área sabiendo cómo realizar un mejor storytelling de un proyecto',
        ],
      },
      en: {
        rolCorto: 'UX/UI Designer',
        rol: 'Digital Designer • Ux/Ui Designer',
        fecha: 'March 2023',
        relacion: 'Was my client',
        texto: [
          'Excellent UXer who contributes ideas and proposals to ground projects and make a better upgrade within them, all thanks to her experience in the field and knowing how to build a better storytelling for a project',
        ],
      },
    },
  },
];
