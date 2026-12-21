// SOLO DESARROLLO (break-ui): datos realistas en su peor caso. Se cargan con
// PUBLIC_DATA=worst npx astro dev --port 4323. Nunca llegan a producción.
import type { Seccion, Zona } from './carta';
import ostras from '../assets/photos/ostras-gillardeau.jpg';

export const worstSite = {
  // Una nota de dirección que el cliente podría escribir tal cual.
  addressNote:
    'Junto a la comisaría de policía, a dos minutos de la plaza Mayor. Aparcamiento público gratuito en la calle de los Escoriales.',
  hoursText: 'Miércoles a domingo, de 12:00 a 24:00 (cocina de 13:00 a 16:30 y de 20:30 a 23:30)',
  closedText: 'Lunes y martes cerrado, salvo festivos y vísperas de festivo',
};

export const worstCarta: Seccion[] = [
  {
    id: 'entrantes-frios',
    titulo: 'Entrantes fríos y embutidos ibéricos para compartir',
    platos: [
      {
        nombre: 'Ostras francesas Gillardeau n.º 2 con vinagreta de chalota y pan de centeno',
        nota: 'Por unidad. Pregunte por la disponibilidad del día',
        foto: { src: ostras, alt: 'Ostras francesas Gillardeau sobre hielo con medio limón' },
      },
      { nombre: 'Jamón', nota: 'Ibérico' },
      { nombre: 'Jamón ibérico de bellota 100 % Denominación de Origen Protegida Jabugo, cortado a cuchillo', nota: 'Media ración o ración' },
      { nombre: 'Degustación de quesos' },
    ],
  },
  {
    id: 'ensaladas',
    titulo: 'Ensaladas',
    platos: [{ nombre: 'Ensalada de tomate' }],
  },
  {
    id: 'entrantes-calientes',
    titulo: 'Entrantes calientes',
    platos: [],
  },
  {
    id: 'carnes',
    titulo: 'Carnes',
    platos: [
      {
        nombre: 'Chuletón de vaca rubia gallega madurada 45 días (1,2 kg aprox., para dos personas)',
        nota: 'Con pimientos de Padrón, patatas panaderas y sal en escamas de Maldon. Se cobra al peso',
      },
      { nombre: 'Cochinillo asado' },
    ],
  },
  {
    id: 'postres',
    titulo: 'Postres',
    platos: [
      {
        nombre: 'Helados',
        nota: 'Chocolate de Dubái, leche merengada, After Eight, Ferrero Rocher, vainilla, dulce de leche, tramontana, chocolate, tiramisú, turrón de Jijona, pistacho de Sicilia, yogur griego con frutos rojos y mango-maracuyá',
      },
    ],
  },
];

export const worstBodega: Zona[] = [
  { do: 'Vino de la Tierra de Castilla y León', vinos: [{ nombre: 'Abadía Retuerta Selección Especial', nota: 'Tinto de autor con largo nombre de bodega', precio: '41,00' }, { nombre: 'Viñas del Vero Gewürztraminer Colección' }] },
  { do: 'Cava', vinos: [{ nombre: 'Gramona', precio: '1.210,00' }] },
  { do: 'Ribera del Duero', vinos: ['Dominio de Pingus', 'Pago de Carraovejas', 'Vega Sicilia Valbuena 5.º año', 'Arzuaga Reserva Especial', 'Protos Crianza', 'Emilio Moro', 'Pesquera'].map((nombre) => ({ nombre })) },
];

export const worstMenuGrupos = {
  platos: [
    'Matrimonio de boquerón en vinagre con anchoa del Cantábrico sobre tosta de pan de cristal',
    'Cecina',
    'Chuletón de la Sierra de Guadarrama con pimientos de Padrón y patatas panaderas',
    'Postres caseros',
  ],
  nota: 'Bebidas incluidas durante 2 horas desde la hora de la reserva. Menú mínimo para 10 personas; consúltenos opciones vegetarianas, sin gluten y menú infantil.',
};
