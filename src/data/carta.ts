// PENDIENTE DE CONFIRMAR CON EL CLIENTE: platos tomados de la web actual, de la Guía Repsol
// y de los más citados en reseñas. Sin precios hasta que el cliente decida mostrarlos.
export type Plato = { nombre: string; nota?: string };
export type Seccion = { id: string; titulo: string; platos: Plato[] };

export const carta: Seccion[] = [
  {
    id: 'entrantes-frios',
    titulo: 'Entrantes fríos',
    platos: [
      { nombre: 'Jamón ibérico', nota: 'Cortado a cuchillo' },
      { nombre: 'Cecina' },
      { nombre: 'Tabla de quesos' },
      { nombre: 'Ensalada de ventresca' },
      { nombre: 'Encurtidos' },
    ],
  },
  {
    id: 'entrantes-calientes',
    titulo: 'Entrantes calientes',
    platos: [
      { nombre: 'Croquetas caseras' },
      { nombre: 'Alcachofas confitadas' },
      { nombre: 'Callos' },
      { nombre: 'Sepia a la plancha' },
    ],
  },
  {
    id: 'pescados-y-carnes',
    titulo: 'Pescados y carnes',
    platos: [
      { nombre: 'Pescado de temporada', nota: 'Según mercado' },
      { nombre: 'Chuletón de vaca vieja' },
      { nombre: 'Solomillo de ternera' },
    ],
  },
  {
    id: 'postres',
    titulo: 'Postres',
    platos: [{ nombre: 'Ponche segoviano' }, { nombre: 'Postres caseros', nota: 'Pregunta por los del día' }],
  },
];
