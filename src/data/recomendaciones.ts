import type { ImageMetadata } from 'astro';
import delfina from '../assets/recomendaciones/01-delfina-vecchietti.png';
import david from '../assets/recomendaciones/02-david-lara.png';
import julieta from '../assets/recomendaciones/03-julieta-sanchez.png';
import agustina from '../assets/recomendaciones/04-agustina-ocampo.png';
import luisa from '../assets/recomendaciones/05-luisa-guarin-garcia.png';
import araceli from '../assets/recomendaciones/06-araceli-pini.png';
import macarena from '../assets/recomendaciones/07-macarena-bernal-ramirez.png';
import omar from '../assets/recomendaciones/08-omar-galvan.png';

export interface Recomendacion {
  id: string;
  nombre: string;
  rolCorto: string; // lo que entra en la cápsula
  rol: string; // titular completo de LinkedIn, en el detalle
  fecha: string;
  relacion: string;
  texto: string[]; // un elemento por párrafo
  idioma?: 'en';
  foto: ImageMetadata;
  // Enlace directo a la recomendación, si se tiene. Sin él se abre la lista de recomendaciones del perfil.
  url?: string;
}

// LinkedIn no da un enlace público por recomendación: por defecto se abre la sección del perfil.
export const urlRecomendaciones = 'https://www.linkedin.com/in/livistlara/details/recommendations/';

// Fuente: recomendaciones de LinkedIn. La relación se reescribió en primera persona.
export const recomendaciones: Recomendacion[] = [
  {
    id: 'delfina-vecchietti',
    nombre: 'Delfina Vecchietti',
    rolCorto: 'Product Designer',
    rol: 'Product Designer | Product Manager · Design Systems y Plataformas | IA aplicada a procesos | Fintech',
    fecha: 'Mayo 2025',
    relacion: 'Trabajamos en el mismo equipo',
    texto: [
      'Tuve la oportunidad de trabajar con Lara durante más de un año en Bilog y fue una experiencia hermosa en la que pudimos aprender y crecer en equipo. Su calidad humana, profesionalismo, compromiso y creatividad siempre se destacaron.',
      'Es una persona proactiva, organizada, atenta y risueña, siempre dispuesta a colaborar y aportar al equipo.',
      'Recomiendo sin dudas a Lara para cualquier equipo que busque una persona talentosa, confiable y con gran actitud. ¡Un placer haber compartido camino profesional y ser mi nueva amiga Diseñadora! ¡Gracias por todo este camino juntas! 🫶🏼☺️',
    ],
    foto: delfina,
  },
  {
    id: 'david-lara',
    nombre: 'David Lara',
    rolCorto: 'Tech Mentor',
    rol: 'Tech Mentor | Marathoner & Cyclist | OSS',
    fecha: 'Septiembre 2024',
    relacion: 'Me supervisaba directamente',
    texto: [
      "I had the chance to work with Livist as a client, and I can honestly say she's an awesome UI/UX designer. She's got some serious skills in web design and user experience. Livist has an amazing eye for detail and a knack for creating super intuitive, user-friendly interface.",
    ],
    idioma: 'en',
    foto: david,
  },
  {
    id: 'julieta-sanchez',
    nombre: 'Julieta Sanchez',
    rolCorto: 'UX/UI Designer & Frontend',
    rol: 'UX/UI Designer & Frontend · Experiencia en Producto Digital y Ventas',
    fecha: 'Noviembre 2023',
    relacion: 'Trabajamos en el mismo equipo',
    texto: [
      'He tenido el privilegio de colaborar con Livist en diversas instancias como compañeras en cursos de UX Research, donde desempeñamos el papel de tutoras. Me gustaría resaltar no solo su habilidad técnica, sino también sus cualidades personales que hacen de ella una colega excepcional. Livist se destaca por su compañerismo, su dinamismo, su dedicación incansable y, sobre todo, su apasionado compromiso con su labor. Su atención meticulosa y su naturaleza maravillosa la convierten en una colega admirable y altamente recomendada.',
    ],
    foto: julieta,
  },
  {
    id: 'agustina-ocampo',
    nombre: 'Agustina Ocampo',
    rolCorto: 'Content Designer',
    rol: 'Content Designer | UX Writer',
    fecha: 'Agosto 2023',
    relacion: 'Trabajamos en el mismo equipo',
    texto: [
      'Fue un placer compartir grupo de trabajo con Lara. Se nota su gran capacidad y su inteligencia, siempre sumando y ayudando a quien lo necesite.',
    ],
    foto: agustina,
  },
  {
    id: 'luisa-guarin-garcia',
    nombre: 'Luisa Guarín García',
    rolCorto: 'UX Researcher',
    rol: 'Digital Anthropologist | UX Researcher- Designer | Thick Data | AI',
    fecha: 'Julio 2023',
    relacion: 'Trabajamos en el mismo equipo',
    texto: [
      'Livist es una profesional comprometida, responsable, curiosa y creativa, cualidades fundamentales para trabajar en cualquier área de tecnología. Es solidaria, proactiva y dedicada. Fue un placer para mi poder trabajar y aprender a su lado.',
    ],
    foto: luisa,
  },
  {
    id: 'araceli-pini',
    nombre: 'Araceli Pini',
    rolCorto: 'Product Designer',
    rol: 'Product Designer | Ssr. UX/UI',
    fecha: 'Junio 2023',
    relacion: 'Trabajamos en el mismo equipo',
    texto: [
      'Excelente compañera Liv! Fue un gusto haber trabajado con vos, sos una gran co-worker muy atenta y predispuesta, y una excelente profesional. Ojalá volvamos a encontrarnos trabajando!',
    ],
    foto: araceli,
  },
  {
    id: 'macarena-bernal-ramirez',
    nombre: 'Macarena Bernal Ramírez',
    rolCorto: 'Fullstack Developer',
    rol: 'Fullstack Developer',
    fecha: 'Marzo 2023',
    relacion: 'Trabajamos en el mismo equipo',
    texto: ['Estudiamos y trabajamos en la misma institución. Super compañera y excelente profesional!'],
    foto: macarena,
  },
  {
    id: 'omar-galvan',
    nombre: 'Omar Galván',
    rolCorto: 'UX/UI Designer',
    rol: 'Digital Designer • Ux/Ui Designer',
    fecha: 'Marzo 2023',
    relacion: 'Fue mi cliente',
    texto: [
      'Excelente profesional Uxer aporta ideas y propuestas para aterrizar y realizar un mejor upgrade dentro proyectos, todo esto gracias a su experiencia en el área sabiendo cómo realizar un mejor storytelling de un proyecto',
    ],
    foto: omar,
  },
];
