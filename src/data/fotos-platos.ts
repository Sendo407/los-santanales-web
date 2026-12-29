// Carrusel de Gastronomía (inicio): los mejores platos, por categorías (24 dic 2026).
// Los que están en la carta impresa llevan el mismo nombre. Primero el marisco: es lo que el restaurante quiere destacar.
import type { ImageMetadata } from 'astro';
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
import mejillones from '../assets/photos/platos/mejillones.jpg';
import sapito from '../assets/photos/platos/sapito-bilbaina.jpg';
import puerros from '../assets/photos/platos/puerros-confitados.jpg';
import tartaQueso from '../assets/photos/postres/tarta-de-queso.jpg';
import arrozLeche from '../assets/photos/postres/arroz-con-leche.jpg';
import trufitas from '../assets/photos/postres/trufitas-chocolate.jpg';
import helado from '../assets/photos/postres/helado.jpg';
// 29 dic 2026: el usuario pidió poner toda la carpeta «EDITADAS WEB», también otras tomas y platos que no están en la carta impresa.
import gambasBlancas from '../assets/photos/platos/gambas-blancas.jpg';
import pulpoCerca from '../assets/photos/platos/pulpo-cerca.jpg';
import pulpoEntero from '../assets/photos/platos/pulpo-a-la-gallega.webp';
import sepiaAlioli from '../assets/photos/platos/sepia-alioli.jpg';
import anchoas2 from '../assets/photos/platos/anchoas-2.jpg';
import pescado from '../assets/photos/platos/pescado-temporada.jpg';
import almejas from '../assets/photos/platos/almejas.jpg';
import almejasCerca from '../assets/photos/platos/almejas-cerca.jpg';
import langostinos from '../assets/photos/platos/langostinos.jpg';
import cazon from '../assets/photos/platos/cazon-frito.jpg';
import jamonCerca from '../assets/photos/platos/jamon-cerca.jpg';
import jamonEsquina from '../assets/photos/platos/jamon-esquina.jpg';
import combinadoCerca from '../assets/photos/platos/combinado-cerca.jpg';
import combinadoQueso from '../assets/photos/platos/combinado-queso.jpg';
import cabeza2 from '../assets/photos/platos/cabeza-jabali-2.jpg';
import judiones2 from '../assets/photos/platos/judiones-arriba.jpg';
import foie from '../assets/photos/platos/foie.jpg';
import pan from '../assets/photos/platos/pan.jpg';
import mollejas from '../assets/photos/carta/mollejas-cordero.jpg';
import mollejasLado from '../assets/photos/platos/mollejas-lado.jpg';
import tartaSantiago from '../assets/photos/postres/tarta-de-santiago.jpg';

// Las gambas del plato blanco (gambas-plancha) no van aquí: son la foto de Gastronomía, justo encima.
// Callos y judiones, separados: se parecen mucho (usuario, 29 dic 2026).
type Foto = { src: ImageMetadata; nombre: string; alt: string; pos?: string };
export const platosPorCategoria: { id: string; titulo: string; fotos: Foto[] }[] = [
  {
    id: 'marisco',
    titulo: 'Marisco y pescado',
    fotos: [
      { src: zamburinas, nombre: 'Zamburiñas a la plancha', alt: 'Zamburiñas a la plancha en su concha, con limón', pos: '50% 62%' },
      { src: gambasBlancas, nombre: 'Gambas a la plancha', alt: 'Fuente de gambas a la plancha con limón', pos: '50% 60%' },
      { src: pulpo, nombre: 'Pulpo a la gallega', alt: 'Pulpo a la gallega con cachelos y pimentón sobre tabla de madera' },
      { src: pulpoCerca, nombre: 'Pulpo a la gallega', alt: 'Pulpo a la gallega con pimentón, de cerca' },
      { src: pulpoEntero, nombre: 'Pulpo a la gallega', alt: 'Ración de pulpo a la gallega servida en tabla de madera' },
      { src: sepia, nombre: 'Sepia a la plancha', alt: 'Sepia a la plancha con alioli y ensalada' },
      { src: sepiaAlioli, nombre: 'Sepia a la plancha', alt: 'Sepia a la plancha en plato oscuro con alioli y limón', pos: '50% 70%' },
      { src: salmon, nombre: 'Salmón noruego superior', alt: 'Lonchas de salmón noruego con aceite de oliva' },
      { src: anchoas, nombre: 'Anchoas de Santoña', alt: 'Anchoas de Santoña sobre tomate con aceitunas' },
      { src: anchoas2, nombre: 'Anchoas de Santoña', alt: 'Fuente de anchoas de Santoña con tomate, aceitunas y aceite de oliva', pos: '50% 60%' },
      { src: sapito, nombre: 'Sapito a la bilbaína', alt: 'Sapito a la bilbaína con ajos dorados, patatas y pimientos' },
      { src: mejillones, nombre: 'Mejillones de ría gallega', alt: 'Mejillones de ría gallega en conserva con patatas fritas de bolsa' },
      { src: pescado, nombre: 'Pescado fresco de temporada', alt: 'Pescado blanco a la plancha con patatas y pimientos' },
      { src: almejas, nombre: 'Almejas', alt: 'Almejas con limón en plato azul' },
      { src: almejasCerca, nombre: 'Almejas', alt: 'Almejas abiertas con limón, de cerca' },
      { src: langostinos, nombre: 'Langostinos fritos', alt: 'Langostinos fritos con salsa en plato azul' },
      { src: cazon, nombre: 'Cazón frito', alt: 'Cazón frito con patatas fritas y salsa' },
    ],
  },
  {
    id: 'ibericos',
    titulo: 'Ibéricos y embutidos',
    fotos: [
      { src: jamon, nombre: 'Jamón ibérico de bellota', alt: 'Plato de jamón ibérico de bellota cortado a cuchillo' },
      { src: jamonCerca, nombre: 'Jamón ibérico de bellota', alt: 'Lonchas de jamón ibérico de bellota, de cerca' },
      { src: jamonEsquina, nombre: 'Jamón ibérico de bellota', alt: 'Plato de jamón ibérico de bellota sobre mesa de madera' },
      { src: combinado, nombre: 'Combinado de la casa', alt: 'Plato de jamón ibérico, lomo ibérico y queso curado' },
      { src: combinadoCerca, nombre: 'Combinado de la casa', alt: 'Jamón, lomo ibérico y queso, de cerca' },
      { src: combinadoQueso, nombre: 'Combinado de la casa', alt: 'Cuñas de queso curado junto al jamón y el lomo' },
      { src: cecina, nombre: 'Cecina de León', alt: 'Plato de cecina de León con aceite de oliva' },
      { src: cabeza, nombre: 'Cabeza de jabalí', alt: 'Plato de cabeza de jabalí en lonchas finas' },
      { src: cabeza2, nombre: 'Cabeza de jabalí', alt: 'Lonchas de cabeza de jabalí en plato blanco' },
    ],
  },
  {
    id: 'siempre',
    titulo: 'Platos de siempre',
    fotos: [
      { src: judiones, nombre: 'Judiones de La Granja', alt: 'Cazuela de barro con judiones de La Granja' },
      { src: judiones2, nombre: 'Judiones de La Granja', alt: 'Cazuela de judiones de La Granja vista desde arriba', pos: '50% 50%' },
      { src: croquetas, nombre: 'Croquetas de paletilla de Jabugo', alt: 'Croquetas de paletilla de Jabugo en una fuente blanca', pos: '50% 70%' },
      { src: alcachofas, nombre: 'Flores de alcachofa', alt: 'Flores de alcachofa confitadas y doradas a la plancha' },
      { src: callos, nombre: 'Callos a la madrileña', alt: 'Cazuela de barro con callos a la madrileña' },
      { src: puerros, nombre: 'Puerros confitados', alt: 'Puerros confitados y dorados con su salsa' },
      { src: foie, nombre: 'Foie', alt: 'Foie a la plancha en plato azul', pos: '50% 70%' },
      { src: pan, nombre: 'Pan', alt: 'Pan rústico sobre una mesa con mantel granate' },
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
      { src: mollejas, nombre: 'Mollejas de cordero nacional', alt: 'Mollejas de cordero con patatas fritas, brócoli y limón' },
      { src: mollejasLado, nombre: 'Mollejas de cordero nacional', alt: 'Mollejas de cordero doradas con brócoli y limón, de cerca', pos: '70% 50%' },
    ],
  },
  {
    id: 'postres',
    titulo: 'Postres',
    fotos: [
      { src: tartaQueso, nombre: 'Tarta de queso La Viña', alt: 'Porción de tarta de queso La Viña en plato blanco', pos: '60% 60%' },
      { src: tartaSantiago, nombre: 'Tarta de Santiago', alt: 'Porción de tarta de Santiago con azúcar glas' },
      { src: arrozLeche, nombre: 'Arroz con leche', alt: 'Arroz con leche con canela' },
      { src: trufitas, nombre: 'Trufitas de chocolate', alt: 'Dos trufitas de chocolate', pos: '75% 60%' },
      { src: helado, nombre: 'Helados', alt: 'Copa con dos bolas de helado y un barquillo' },
    ],
  },
];
