// Carta del salón, transcrita de las fotos que mandó el cliente el 21 dic 2026 (carta impresa y vinos por copas).
// Precios en euros, tal como aparecen en la carta. `media` = precio de media ración.
import type { ImageMetadata } from 'astro';
import ostras from '../assets/photos/ostras-gillardeau.jpg';
// Fotos de platos de la sesión nueva (Drive «EDITADAS WEB/PLATOS», 21 dic 2026). Solo los platos con foto la llevan.
import combinado from '../assets/photos/carta/combinado-de-la-casa.jpg';
import jamon from '../assets/photos/carta/jamon-iberico-bellota.jpg';
import anchoas from '../assets/photos/carta/anchoas-santona.jpg';
import alcachofas from '../assets/photos/carta/flores-alcachofa.jpg';
import pulpo from '../assets/photos/carta/pulpo-gallega.jpg';
import sepia from '../assets/photos/carta/sepia-plancha.jpg';
import carrillera from '../assets/photos/carta/carrillera.jpg';
import oreja from '../assets/photos/carta/oreja-crujiente.jpg';
import mollejas from '../assets/photos/carta/mollejas-cordero.jpg';
import chuleton from '../assets/photos/carta/chuleton-vaca.jpg';
// Platos del carrusel del inicio que también están en la carta (30 dic 2026): misma foto y mismo texto.
import cecina from '../assets/photos/platos/cecina-leon.jpg';
import cabeza from '../assets/photos/platos/cabeza-jabali.jpg';
import salmon from '../assets/photos/platos/salmon-noruego.jpg';
import gambas from '../assets/photos/platos/gambas-blancas.jpg';
import zamburinas from '../assets/photos/platos/zamburinas.jpg';
import croquetas from '../assets/photos/platos/croquetas-jabugo.jpg';
import judiones from '../assets/photos/platos/judiones-la-granja.jpg';
import callos from '../assets/photos/platos/callos-madrilena.jpg';
import chipirones from '../assets/photos/platos/chipirones-plancha.jpg';
import pescado from '../assets/photos/platos/pescado-temporada.jpg';
import entrecot from '../assets/photos/platos/entrecot.jpg';
import chuletillas from '../assets/photos/platos/chuletillas-cordero.jpg';
import pluma from '../assets/photos/platos/pluma-iberica.jpg';
import mejillones from '../assets/photos/platos/mejillones.jpg';
import puerros from '../assets/photos/platos/puerros-confitados.jpg';
import sapito from '../assets/photos/platos/sapito-bilbaina.jpg';
import tartaQueso from '../assets/photos/postres/tarta-de-queso.jpg';
import arrozLeche from '../assets/photos/postres/arroz-con-leche.jpg';
// Sabor supuesto por el usuario (30 dic 2026): si no es dulce de leche, se cambia de plato.
import helado from '../assets/photos/postres/helado.jpg';
import trufitas from '../assets/photos/postres/trufitas-chocolate.jpg';

/** Si es false, la web no muestra precios (siguen en los datos). */
export const mostrarPrecios = false;

/** `foto`: si el plato la tiene, en la carta se puede pulsar para verla. */
export type Plato = { nombre: string; nota?: string; precio?: string; media?: string; foto?: { src: ImageMetadata; alt: string } };
/** `rotulo`: título que se ve en la carta si es distinto de `titulo` (el del índice y los datos estructurados). */
export type Seccion = { id: string; titulo: string; rotulo?: string; platos: Plato[] };

const demoCarta: Seccion[] = [
  {
    id: 'entrantes-frios',
    titulo: 'Entrantes fríos',
    platos: [
      {
        nombre: 'Ostras francesas Gillardeau',
        nota: 'Por unidad',
        precio: '4,90',
        foto: { src: ostras, alt: 'Ostras francesas Gillardeau sobre hielo con medio limón' },
      },
      { nombre: 'Combinado de la casa', nota: 'Jamón, lomo y queso', precio: '24,00', foto: { src: combinado, alt: 'Plato de jamón ibérico, lomo ibérico y queso curado' } },
      { nombre: 'Jamón ibérico de bellota', media: '13,50', precio: '25,00', foto: { src: jamon, alt: 'Plato de jamón ibérico de bellota cortado a cuchillo' } },
      { nombre: 'Lomo ibérico de bellota', media: '12,00', precio: '22,00' },
      { nombre: 'Cecina de León', media: '10,00', precio: '19,00', foto: { src: cecina, alt: 'Plato de cecina de León con aceite de oliva' } },
      { nombre: 'Cabeza de jabalí', media: '8,50', precio: '16,00', foto: { src: cabeza, alt: 'Plato de cabeza de jabalí en lonchas finas' } },
      { nombre: 'Salmón noruego superior', precio: '19,00', foto: { src: salmon, alt: 'Lonchas de salmón noruego con aceite de oliva' } },
      { nombre: 'Anchoas de Santoña', media: '10,50', precio: '17,50', foto: { src: anchoas, alt: 'Anchoas de Santoña sobre tomate con aceitunas y aceite de oliva' } },
      { nombre: 'Mejillones de ría gallega', nota: 'En conserva, 6/8 piezas', precio: '17,00', foto: { src: mejillones, alt: 'Mejillones de ría gallega en conserva con patatas fritas de bolsa' } },
      { nombre: 'Degustación de quesos', precio: '18,00' },
      { nombre: 'Mojama de atún', nota: 'Por unidad', precio: '3,50' },
    ],
  },
  {
    id: 'ensaladas',
    titulo: 'Ensaladas',
    platos: [
      { nombre: 'Tronco de bonito costera con tomate premium', precio: '18,00' },
      { nombre: 'Tronco de bonito con pimientos asados con leña', precio: '18,00' },
      { nombre: 'Pimientos asados con leña con ventresca costera', precio: '19,00' },
      { nombre: 'Tomate premium con ventresca costera', precio: '19,00' },
      { nombre: 'Ensalada de tomate premium', precio: '13,00' },
      { nombre: 'Ensalada verde', precio: '12,00' },
    ],
  },
  {
    id: 'entrantes-calientes',
    titulo: 'Entrantes calientes',
    platos: [
      { nombre: 'Flores de alcachofa confitadas', media: '9,00', precio: '18,00', foto: { src: alcachofas, alt: 'Flores de alcachofa confitadas y doradas a la plancha' } },
      { nombre: 'Gambas a la plancha', nota: '¼ kg', precio: '28,00', foto: { src: gambas, alt: 'Fuente de gambas a la plancha con limón' } },
      { nombre: 'Gambas a la plancha', nota: '½ kg', precio: '55,00', foto: { src: gambas, alt: 'Fuente de gambas a la plancha con limón' } },
      { nombre: 'Zamburiñas a la plancha', precio: '21,00', foto: { src: zamburinas, alt: 'Zamburiñas a la plancha en su concha, con limón' } },
      { nombre: 'Pulpo a la gallega con cachelos', media: '14,00', precio: '26,00', foto: { src: pulpo, alt: 'Pulpo a la gallega con cachelos y pimentón sobre tabla de madera' } },
      { nombre: 'Calamares de potera a la andaluza', precio: '21,00' },
      { nombre: 'Sepia a la plancha con alioli', precio: '19,50', foto: { src: sepia, alt: 'Sepia a la plancha con alioli y limón' } },
      { nombre: 'Croquetas de paletilla de Jabugo', precio: '12,00', foto: { src: croquetas, alt: 'Croquetas de paletilla de Jabugo en una fuente blanca' } },
      { nombre: 'Judiones de La Granja', precio: '19,00', foto: { src: judiones, alt: 'Cazuela de barro con judiones de La Granja' } },
      { nombre: 'Callos a la madrileña', precio: '19,00', foto: { src: callos, alt: 'Cazuela de barro con callos a la madrileña' } },
      { nombre: 'Albóndigas a la jardinera', precio: '19,00' },
      { nombre: 'Puerros confitados', precio: '16,00', foto: { src: puerros, alt: 'Puerros confitados y dorados con su salsa' } },
      { nombre: 'Romanitas de cigala en tempura', precio: '22,00' },
      { nombre: 'Carrillera a la reducción de Pedro Ximénez', precio: '21,50', foto: { src: carrillera, alt: 'Carrillera en salsa de Pedro Ximénez con patatas fritas' } },
      { nombre: 'Oreja crujiente a la plancha', precio: '18,00', foto: { src: oreja, alt: 'Oreja crujiente a la plancha con limón' } },
    ],
  },
  {
    id: 'pescados',
    titulo: 'Pescados',
    platos: [
      { nombre: 'Pijotas del Golfo de Cádiz', precio: '20,00' },
      { nombre: 'Rodaballo a la plancha', precio: '25,00' },
      { nombre: 'Lenguado a la plancha', precio: '29,50' },
      { nombre: 'Sapito o pixín a la bilbaína', precio: '31,00', foto: { src: sapito, alt: 'Sapito a la bilbaína con ajos dorados, patatas y pimientos' } },
      { nombre: 'Pargo a la bilbaína', precio: '23,00' },
      { nombre: 'Taquitos de merluza a la romana', precio: '22,00' },
      { nombre: 'Chipirones de potera', precio: '22,00', foto: { src: chipirones, alt: 'Chipirones a la plancha con alioli y ensalada' } },
      { nombre: 'Delicias de bacalao', precio: '19,50' },
      { nombre: 'Pescado fresco de temporada', nota: 'Precio según mercado', foto: { src: pescado, alt: 'Pescado blanco a la plancha con patatas y pimientos' } },
    ],
  },
  {
    id: 'carnes',
    titulo: 'Carnes',
    platos: [
      { nombre: 'Entrecot de lomo alto', nota: 'Rib eye', precio: '25,00', foto: { src: entrecot, alt: 'Entrecot de lomo alto cortado, con patatas fritas' } },
      { nombre: 'Chuletón de vaca', nota: '750 g', precio: '54,00', foto: { src: chuleton, alt: 'Chuletón de vaca cortado con patatas fritas sobre tabla de madera' } },
      { nombre: 'Solomillo premium', precio: '25,00' },
      { nombre: 'Chuletillas de cordero lechal', precio: '25,00', foto: { src: chuletillas, alt: 'Chuletillas de cordero lechal con patatas fritas' } },
      { nombre: 'Mollejas de cordero nacional', precio: '21,50', foto: { src: mollejas, alt: 'Mollejas de cordero con patatas fritas, brócoli y limón' } },
      { nombre: 'Pluma de cerdo ibérico', precio: '22,00', foto: { src: pluma, alt: 'Pluma de cerdo ibérico con patatas fritas y pimientos verdes' } },
    ],
  },
  {
    id: 'postres',
    titulo: 'Postres',
    rotulo: 'Postres (caseros)',
    platos: [
      { nombre: 'Tarta de queso La Viña', precio: '7,50', foto: { src: tartaQueso, alt: 'Porción de tarta de queso La Viña en plato blanco' } },
      { nombre: 'Ponche segoviano', precio: '7,50' },
      { nombre: 'Brownie con helado de vainilla', precio: '8,50' },
      { nombre: 'Arroz con leche', nota: 'Azúcar quemado o canela', precio: '7,50', foto: { src: arrozLeche, alt: 'Arroz con leche con canela' } },
      { nombre: 'Flan casero', precio: '6,50' },
      { nombre: 'Vasito de dulce de leche', precio: '7,50' },
      { nombre: 'Tiramisú', precio: '7,50' },
      { nombre: 'Trufitas de chocolate', nota: 'Por unidad', precio: '2,00', foto: { src: trufitas, alt: 'Dos trufitas de chocolate' } },
    ],
  },
  {
    id: 'helados',
    titulo: 'Helados',
    platos: [
      { nombre: 'Chocolate de Dubái', precio: '7,50' },
      { nombre: 'After Eight', precio: '7,00' },
      { nombre: 'Ferrero Rocher', precio: '7,00' },
      { nombre: 'Vainilla', precio: '7,00' },
      { nombre: 'Dulce de leche', precio: '7,00', foto: { src: helado, alt: 'Copa con dos bolas de helado y un barquillo' } },
      { nombre: 'Tramontana', precio: '7,00' },
      { nombre: 'Chocolate', precio: '7,00' },
      { nombre: 'Leche merengada', precio: '7,00' },
      { nombre: 'Turrón de Jijona', precio: '8,00' },
    ],
  },
];

export type Vino = { nombre: string; nota?: string; precio?: string };
export type Zona = { do: string; vinos: Vino[] };

// Zonas sin el prefijo «D.O.» de la carta impresa: no todas lo son (Castilla y León, Extremadura… son vinos de la tierra).
const demoBodega: Zona[] = [
  {
    do: 'Ribera del Duero',
    vinos: [
      { nombre: 'Viña Sastre', precio: '19,00' },
      { nombre: 'Finca Resalso', precio: '21,00' },
      { nombre: 'Condado de Haza', precio: '26,00' },
      { nombre: 'Cepa 21', precio: '27,50' },
      { nombre: 'Emilio Moro', precio: '29,00' },
      { nombre: 'Dehesa de los Canónigos', precio: '30,00' },
      { nombre: 'Pesquera', nota: 'Crianza', precio: '31,00' },
      { nombre: 'Matarromera', nota: 'Crianza', precio: '32,00' },
      { nombre: 'Arzuaga', precio: '32,00' },
      { nombre: 'Tomás Postigo 3er Año', precio: '45,00' },
      { nombre: 'Pago de Carraovejas', precio: '48,00' },
      { nombre: 'Valbuena 5º Año', precio: '210,00' },
    ],
  },
  {
    do: 'Rioja',
    vinos: [
      { nombre: 'Azpilicueta', nota: 'Crianza', precio: '19,00' },
      { nombre: 'Luis Cañas', precio: '24,00' },
      { nombre: 'Ramón Bilbao', precio: '26,00' },
      { nombre: 'Muga', precio: '27,00' },
      { nombre: 'Marqués de Murrieta', nota: 'Reserva', precio: '28,00' },
      { nombre: 'Marqués de Riscal', nota: 'Reserva', precio: '33,00' },
      { nombre: 'Viña Ardanza', nota: 'Reserva', precio: '38,00' },
      { nombre: 'Viña Tondonia', nota: 'Reserva', precio: '57,00' },
    ],
  },
  { do: 'Toro', vinos: [{ nombre: 'Pintia', precio: '72,00' }] },
  { do: 'Bierzo', vinos: [{ nombre: 'Pétalos', precio: '28,00' }] },
  { do: 'Madrid', vinos: [{ nombre: 'Tagonius', nota: 'Crianza', precio: '21,00' }] },
  { do: 'Extremadura', vinos: [{ nombre: 'Habla del Silencio', precio: '25,00' }] },
  { do: 'Castilla-La Mancha', vinos: [{ nombre: 'El Vínculo', precio: '19,00' }] },
  {
    do: 'Castilla y León',
    vinos: [
      { nombre: 'Abadía Retuerta', nota: 'Selección Especial', precio: '41,00' },
      { nombre: 'Mauro', precio: '47,00' },
    ],
  },
  {
    do: 'Somontano',
    vinos: [
      { nombre: 'Enate', nota: 'Crianza', precio: '19,00' },
      { nombre: 'Viñas del Vero Gewürztraminer', nota: 'Blanco', precio: '21,00' },
    ],
  },
  {
    do: 'Rueda',
    vinos: [
      { nombre: 'Carrasviñas', precio: '19,00' },
      { nombre: 'Yllera 5.5', nota: 'Frizzante', precio: '19,00' },
      { nombre: 'José Pariente', precio: '21,00' },
    ],
  },
  {
    do: 'Albariño',
    vinos: [
      { nombre: 'Camiño do Rei', precio: '19,00' },
      { nombre: 'Martín Códax', precio: '24,00' },
      { nombre: 'Mar de Frades', precio: '29,00' },
    ],
  },
  { do: 'Valdeorras', vinos: [{ nombre: 'O Luar do Sil', nota: 'Godello', precio: '24,00' }] },
  { do: 'Navarra · Rosado', vinos: [{ nombre: 'Inurrieta Mediodía', precio: '19,00' }] },
  {
    do: 'Cava',
    vinos: [
      { nombre: 'Gramona Imperial', precio: '31,00' },
      { nombre: 'Gramona Imperial', nota: 'Benjamín', precio: '19,00' },
    ],
  },
  {
    do: 'Champagne',
    vinos: [
      { nombre: 'G.H. Mumm', nota: 'Cordon Rouge', precio: '52,00' },
      { nombre: 'Moët & Chandon', precio: '56,00' },
      { nombre: 'Moët & Chandon Rosé', precio: '69,00' },
    ],
  },
];

/** Vinos por copas (nota del cliente, 21 dic 2026). Sin precio por copa. */
export const vinosPorCopas = {
  tintos: ['Viña Sastre', 'Azpilicueta', 'Pesquera', 'Marqués de Murrieta'],
  blancos: ['O Luar do Sil · Godello', 'Camiño do Rei · Albariño', 'Carrasviñas · Rueda', 'Yllera 5.5 · Frizzante'],
};

export const alergenos =
  'Todos los platos pueden contener trazas de cereales con gluten, huevo, pescado, soja, leche, cacahuetes, frutos secos, apio, mostaza, sésamo, crustáceos, moluscos, altramuces y sulfitos. Pregúntanos por los alérgenos de cada plato.';

/** Menú para grupos (cartel "Menú para Grupos" de la web actual). */
const demoMenuGrupos = {
  platos: [
    'Matrimonio de boquerón con anchoa',
    'Croquetas de paletilla',
    'Cecina',
    'Ensalada de tronco de atún',
    'Zamburiñas',
    'Taquitos de merluza',
    'Chuletón de la Sierra de Guadarrama',
    'Postres caseros',
    'Bebida',
    'Café y chupito',
  ],
  nota: 'Bebidas incluidas durante 2 horas desde la hora de la reserva.',
};

/** Solo en desarrollo con PUBLIC_DATA=worst se sustituyen los datos (break-ui). */
import { worstCarta, worstBodega, worstMenuGrupos } from './worst';
const worst = import.meta.env.DEV && import.meta.env.PUBLIC_DATA === 'worst';
export const carta = worst ? worstCarta : demoCarta;
export const bodega = worst ? worstBodega : demoBodega;
export const menuGrupos = worst ? worstMenuGrupos : demoMenuGrupos;
