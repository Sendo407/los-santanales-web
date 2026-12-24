// Carrusel de Gastronomía (inicio): los mejores platos, por categorías (24 dic 2026).
// Solo platos que están en la carta impresa, con el mismo nombre. Primero el marisco: es lo que el restaurante quiere destacar.
import type { ImageMetadata } from 'astro';
import gambas from '../assets/photos/platos/gambas-plancha.jpg';
import zamburinas from '../assets/photos/platos/zamburinas.jpg';
import pulpo from '../assets/photos/carta/pulpo-gallega.jpg';
import sepia from '../assets/photos/platos/sepia-plancha.jpg';
import salmon from '../assets/photos/platos/salmon-noruego.jpg';
import anchoas from '../assets/photos/carta/anchoas-santona.jpg';
import jamon from '../assets/photos/carta/jamon-iberico-bellota.jpg';
import combinado from '../assets/photos/carta/combinado-de-la-casa.jpg';
import cecina from '../assets/photos/platos/cecina-leon.jpg';
import cabeza from '../assets/photos/platos/cabeza-jabali.jpg';
import alcachofas from '../assets/photos/platos/flores-alcachofa.jpg';
import croquetas from '../assets/photos/platos/croquetas-jabugo.jpg';
import judiones from '../assets/photos/platos/judiones-la-granja.jpg';
import callos from '../assets/photos/platos/callos-madrilena.jpg';
import chuleton from '../assets/photos/platos/chuleton-vaca.jpg';
import entrecot from '../assets/photos/platos/entrecot.jpg';
import chuletillas from '../assets/photos/platos/chuletillas-cordero.jpg';
import pluma from '../assets/photos/platos/pluma-iberica.jpg';
import carrillera from '../assets/photos/carta/carrillera.jpg';

type Foto = { src: ImageMetadata; nombre: string; alt: string; pos?: string };
export const platosPorCategoria: { id: string; titulo: string; fotos: Foto[] }[] = [
  {
    id: 'marisco',
    titulo: 'Marisco y pescado',
    fotos: [
      { src: gambas, nombre: 'Gambas a la plancha', alt: 'Gambas a la plancha con limón en plato blanco' },
      { src: zamburinas, nombre: 'Zamburiñas a la plancha', alt: 'Zamburiñas a la plancha en su concha, con limón', pos: '50% 62%' },
      { src: pulpo, nombre: 'Pulpo a la gallega', alt: 'Pulpo a la gallega con cachelos y pimentón sobre tabla de madera' },
      { src: sepia, nombre: 'Sepia a la plancha', alt: 'Sepia a la plancha con alioli y ensalada' },
      { src: salmon, nombre: 'Salmón noruego superior', alt: 'Lonchas de salmón noruego con aceite de oliva' },
      { src: anchoas, nombre: 'Anchoas de Santoña', alt: 'Anchoas de Santoña sobre tomate con aceitunas' },
    ],
  },
  {
    id: 'ibericos',
    titulo: 'Ibéricos y embutidos',
    fotos: [
      { src: jamon, nombre: 'Jamón ibérico de bellota', alt: 'Plato de jamón ibérico de bellota cortado a cuchillo' },
      { src: combinado, nombre: 'Combinado de la casa', alt: 'Plato de jamón ibérico, lomo ibérico y queso curado' },
      { src: cecina, nombre: 'Cecina de León', alt: 'Plato de cecina de León con aceite de oliva' },
      { src: cabeza, nombre: 'Cabeza de jabalí', alt: 'Plato de cabeza de jabalí en lonchas finas' },
    ],
  },
  {
    id: 'siempre',
    titulo: 'Platos de siempre',
    fotos: [
      { src: judiones, nombre: 'Judiones de La Granja', alt: 'Cazuela de barro con judiones de La Granja' },
      { src: callos, nombre: 'Callos a la madrileña', alt: 'Cazuela de barro con callos a la madrileña' },
      { src: croquetas, nombre: 'Croquetas de paletilla de Jabugo', alt: 'Croquetas de paletilla de Jabugo en una fuente blanca', pos: '50% 70%' },
      { src: alcachofas, nombre: 'Flores de alcachofa', alt: 'Flores de alcachofa confitadas y doradas a la plancha' },
    ],
  },
  {
    id: 'carnes',
    titulo: 'Carnes',
    fotos: [
      { src: chuleton, nombre: 'Chuletón de vaca', alt: 'Chuletón de vaca cortado con patatas fritas' },
      { src: entrecot, nombre: 'Entrecot de lomo alto', alt: 'Entrecot de lomo alto cortado, con patatas fritas' },
      { src: chuletillas, nombre: 'Chuletillas de cordero lechal', alt: 'Chuletillas de cordero lechal con patatas fritas' },
      { src: pluma, nombre: 'Pluma de cerdo ibérico', alt: 'Pluma de cerdo ibérico con patatas fritas y pimientos verdes' },
      { src: carrillera, nombre: 'Carrillera al Pedro Ximénez', alt: 'Carrillera en salsa de Pedro Ximénez con patatas fritas' },
    ],
  },
];
