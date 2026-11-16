// Cada lista se muestra solo si tiene elementos.
export const sobreMi = {
  intro: [
    'Pasé de la medicina al diseño de producto, y del diseño a construir con IA. Ese recorrido poco habitual es, justamente, lo que hoy me permite diseñar software de salud que la gente entiende.',
  ],
  // { titulo: 'Título o certificación', lugar: 'Institución', periodo: 'Año' }
  formacion: [] as { titulo: string; lugar: string; periodo: string }[],
  // { titulo: 'Rol y materia', lugar: 'Institución o espacio', periodo: 'Período' }
  docencia: [] as { titulo: string; lugar: string; periodo: string }[],
  intereses: [] as string[],
};
