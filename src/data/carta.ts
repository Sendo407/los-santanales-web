// Carta transcrita de las cartas del salón publicadas en lossantanales.com (2026).
// Sin precios: pendiente de que el cliente decida si mostrarlos.
import type { ImageMetadata } from 'astro';
import ostras from '../assets/photos/ostras-gillardeau.jpg';

/** `foto`: si el plato la tiene, en la carta se puede pulsar para verla. */
export type Plato = { nombre: string; nota?: string; foto?: { src: ImageMetadata; alt: string } };
export type Seccion = { id: string; titulo: string; platos: Plato[] };

const demoCarta: Seccion[] = [
  {
    id: 'entrantes-frios',
    titulo: 'Entrantes fríos',
    platos: [
      {
        nombre: 'Ostras francesas Gillardeau',
        nota: 'Por unidad',
        foto: { src: ostras, alt: 'Ostras francesas Gillardeau sobre hielo con medio limón' },
      },
      { nombre: 'Combinado de la casa', nota: 'Jamón, lomo y queso' },
      { nombre: 'Jamón ibérico de bellota' },
      { nombre: 'Lomo ibérico de bellota' },
      { nombre: 'Cecina de León' },
      { nombre: 'Cabeza de jabalí' },
      { nombre: 'Salmón noruego superior' },
      { nombre: 'Anchoas de Santoña' },
      { nombre: 'Mejillones de ría gallega', nota: 'En conserva' },
      { nombre: 'Degustación de quesos' },
      { nombre: 'Mojama de atún' },
    ],
  },
  {
    id: 'ensaladas',
    titulo: 'Ensaladas',
    platos: [
      { nombre: 'Tronco de bonito costera con tomate premium' },
      { nombre: 'Tronco de bonito con pimientos asados con leña' },
      { nombre: 'Pimientos asados con leña con ventresca costera' },
      { nombre: 'Tomate premium con ventresca costera' },
      { nombre: 'Ensalada de tomate premium' },
      { nombre: 'Ensalada verde' },
    ],
  },
  {
    id: 'entrantes-calientes',
    titulo: 'Entrantes calientes',
    platos: [
      { nombre: 'Flores de alcachofa confitadas' },
      { nombre: 'Gambas a la plancha', nota: '¼ o ½ kg' },
      { nombre: 'Zamburiñas a la plancha' },
      { nombre: 'Pulpo a la gallega con cachelos' },
      { nombre: 'Calamares de potera a la andaluza' },
      { nombre: 'Sepia a la plancha con alioli' },
      { nombre: 'Croquetas de paletilla de Jabugo' },
      { nombre: 'Judiones de La Granja' },
      { nombre: 'Callos a la madrileña' },
      { nombre: 'Puerros confitados' },
      { nombre: 'Romanitas de cigala en tempura' },
      { nombre: 'Carrillera a la reducción de Pedro Ximénez' },
      { nombre: 'Oreja crujiente a la plancha' },
    ],
  },
  {
    id: 'pescados',
    titulo: 'Pescados',
    platos: [
      { nombre: 'Pijotitas fritas' },
      { nombre: 'Rodaballo a la plancha' },
      { nombre: 'Lenguado a la plancha' },
      { nombre: 'Sapito a la bilbaína' },
      { nombre: 'Pargo a la bilbaína' },
      { nombre: 'Taquitos de merluza a la romana' },
      { nombre: 'Chipirones de potera' },
      { nombre: 'Delicias de bacalao' },
      { nombre: 'Pescado fresco de temporada', nota: 'Según mercado' },
    ],
  },
  {
    id: 'carnes',
    titulo: 'Carnes',
    platos: [
      { nombre: 'Entrecot de lomo alto', nota: 'Rib eye' },
      { nombre: 'Chuletón de vaca', nota: '750 g' },
      { nombre: 'Solomillo premium' },
      { nombre: 'Chuletillas de cordero lechal' },
      { nombre: 'Mollejas de cordero nacional' },
      { nombre: 'Pluma de cerdo ibérico' },
    ],
  },
  {
    id: 'postres',
    titulo: 'Postres',
    platos: [
      { nombre: 'Tarta de queso La Viña' },
      { nombre: 'Ponche segoviano' },
      { nombre: 'Brownie con helado de vainilla' },
      { nombre: 'Arroz con leche', nota: 'Azúcar quemado o canela' },
      { nombre: 'Flan casero' },
      { nombre: 'Vasito de dulce de leche' },
      { nombre: 'Trufitas de chocolate' },
      {
        nombre: 'Helados',
        nota: 'Chocolate de Dubái, leche merengada, After Eight, Ferrero Rocher, vainilla, dulce de leche, tramontana, chocolate, tiramisú y turrón de Jijona',
      },
    ],
  },
];

export type Vino = { do: string; vinos: string[] };

const demoBodega: Vino[] = [
  { do: 'Castilla-La Mancha', vinos: ['El Vínculo'] },
  { do: 'Castilla y León', vinos: ['Abadía Retuerta Selección Especial', 'Mauro'] },
  { do: 'Somontano', vinos: ['Enate Crianza', 'Viñas del Vero Gewürztraminer'] },
  { do: 'Rueda', vinos: ['Carrasviñas', 'Yllera 5.5 Frizzante', 'José Pariente'] },
  { do: 'Albariño', vinos: ['Camiño do Rei', 'Martín Códax', 'Mar de Frades'] },
  { do: 'Valdeorras', vinos: ['O Luar do Sil Godello'] },
  { do: 'Navarra · Rosado', vinos: ['Inurrieta Mediodía'] },
  { do: 'Cava', vinos: ['Gramona Imperial'] },
  { do: 'Champagne', vinos: ['G.H. Mumm Cordon Rouge', 'Moët & Chandon', 'Moët & Chandon Rosé'] },
];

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
