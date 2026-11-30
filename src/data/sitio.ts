export const sitio = {
  nombre: 'Lara Torres',
  rol: ['Senior UX UI Designer', 'Product Designer', 'Salud B2B', 'Diseño + IA'],
  descripcion:
    'Product designer especializada en software de salud B2B. Del research al handoff, con IA como parte real del proceso y siete años de formación médica como criterio de diseño.',
  // Ruta dentro de /public, por ejemplo '/lara.jpg'. Vacío: el Home se muestra sin foto.
  foto: '',
  // Estado con pulse-ring en el hero y en Contacto. Vacío: no se muestra.
  disponibilidad: 'Abierta a nuevos proyectos',
  // Solo se muestran los que estén cargados.
  contacto: {
    email: 'livistlara@gmail.com',
    linkedin: 'https://www.linkedin.com/in/livistlara/',
    cv: '',
  },
};

export const navegacion = [
  { texto: 'Casos', href: '/#casos' },
  { texto: 'Sobre mí', href: '/sobre-mi/' },
  { texto: 'Contacto', href: '/contacto/' },
];
