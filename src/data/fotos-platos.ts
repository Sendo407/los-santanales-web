// Carrusel de Gastronomía (inicio): los mejores platos, por categorías (24 dic 2026).
// Los que están en la carta impresa llevan el mismo nombre. Primero el marisco: es lo que el restaurante quiere destacar.
import type { ImageMetadata } from 'astro';
import zamburinas from '../assets/photos/platos/zamburinas.jpg';
import pulpo from '../assets/photos/carta/pulpo-gallega.jpg';
import chipirones from '../assets/photos/platos/chipirones-plancha.jpg';
import salmon from '../assets/photos/platos/salmon-noruego.jpg';
import anchoas from '../assets/photos/carta/anchoas-santona.jpg';
import combinado from '../assets/photos/carta/combinado-de-la-casa.jpg';
import cecina from '../assets/photos/platos/cecina-leon.jpg';
import cabeza from '../assets/photos/platos/cabeza-jabali.jpg';
import alcachofas from '../assets/photos/platos/flores-alcachofa.jpg';
import croquetas from '../assets/photos/platos/croquetas-jabugo.jpg';
import judiones from '../assets/photos/platos/judiones-la-granja.jpg';
import callos from '../assets/photos/platos/callos-madrilena.jpg';
import chuletonEntero from '../assets/photos/carta/chuleton-vaca.jpg';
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
import sepiaAlioli from '../assets/photos/platos/sepia-alioli.jpg';
import anchoas2 from '../assets/photos/platos/anchoas-2.jpg';
import pescado from '../assets/photos/platos/pescado-temporada.jpg';
import almejas from '../assets/photos/platos/almejas.jpg';
import langostinos from '../assets/photos/platos/langostinos.jpg';
import cazon from '../assets/photos/platos/cazon-frito.jpg';
import jamonCerca from '../assets/photos/platos/jamon-cerca.jpg';
import jamonEsquina from '../assets/photos/platos/jamon-esquina.jpg';
import combinadoQueso from '../assets/photos/platos/combinado-queso.jpg';
import cabeza2 from '../assets/photos/platos/cabeza-jabali-2.jpg';
import foie from '../assets/photos/platos/foie.jpg';
// Vídeos del foie y de las almejas (31 dic 2026): enteros, sin sonido, a 1080×1920; el .jpg es un fotograma suyo.
import foieSalsa from '../assets/videos/foie-salsa.jpg';
import foieSalsaVideo from '../assets/videos/foie-salsa.mp4';
import almejasSarten from '../assets/videos/almejas-sarten.jpg';
import almejasSartenVideo from '../assets/videos/almejas-sarten.mp4';
import mollejas from '../assets/photos/carta/mollejas-cordero.jpg';
import tartaSantiago from '../assets/photos/postres/tarta-de-santiago.jpg';

// Las gambas del plato blanco (gambas-plancha) no van aquí: son la foto de Gastronomía, justo encima.
// Callos y judiones, separados: se parecen mucho (usuario, 29 dic 2026).
// Quitadas por el usuario (29 dic 2026): combinado-cerca, judiones-arriba, pulpo-a-la-gallega.webp, almejas-cerca, mollejas-lado y el jamón entero (sigue en La carta).
// chipirones-plancha se llamaba sepia-plancha: son chipirones (confirmado por el usuario, 30 dic 2026).
type Foto = { src: ImageMetadata; nombre: string; alt: string; pos?: string; video?: string };
export const platosPorCategoria: { id: string; titulo: string; fotos: Foto[] }[] = [
  {
    id: 'marisco',
    titulo: 'Marisco y pescado',
    fotos: [
      { src: zamburinas, nombre: 'Zamburiñas a la plancha', alt: 'Zamburiñas a la plancha en su concha, con limón', pos: '50% 62%' },
      { src: gambasBlancas, nombre: 'Gambas a la plancha', alt: 'Fuente de gambas a la plancha con limón', pos: '50% 60%' },
      { src: pulpo, nombre: 'Pulpo a la gallega', alt: 'Pulpo a la gallega con cachelos y pimentón sobre tabla de madera' },
      { src: pulpoCerca, nombre: 'Pulpo a la gallega', alt: 'Pulpo a la gallega con pimentón, de cerca' },
      { src: chipirones, nombre: 'Chipirones de potera', alt: 'Chipirones a la plancha con alioli y ensalada' },
      { src: sepiaAlioli, nombre: 'Sepia a la plancha', alt: 'Sepia a la plancha en plato oscuro con alioli y limón', pos: '50% 70%' },
      { src: salmon, nombre: 'Salmón noruego superior', alt: 'Lonchas de salmón noruego con aceite de oliva' },
      { src: anchoas, nombre: 'Anchoas de Santoña', alt: 'Anchoas de Santoña sobre tomate con aceitunas' },
      { src: anchoas2, nombre: 'Anchoas de Santoña', alt: 'Fuente de anchoas de Santoña con tomate, aceitunas y aceite de oliva', pos: '50% 60%' },
      { src: sapito, nombre: 'Sapito a la bilbaína', alt: 'Sapito a la bilbaína con ajos dorados, patatas y pimientos' },
      { src: mejillones, nombre: 'Mejillones de ría gallega', alt: 'Mejillones de ría gallega en conserva con patatas fritas de bolsa' },
      { src: pescado, nombre: 'Pescado fresco de temporada', alt: 'Pescado blanco a la plancha con patatas y pimientos' },
      { src: almejas, nombre: 'Almejas', alt: 'Almejas con limón en plato azul' },
      { src: almejasSarten, video: almejasSartenVideo, nombre: 'Almejas', alt: 'Almejas abriéndose en la sartén, al fuego', pos: '50% 72%' },
      { src: langostinos, nombre: 'Langostinos fritos', alt: 'Langostinos fritos con salsa en plato azul' },
      { src: cazon, nombre: 'Cazón frito', alt: 'Cazón frito con patatas fritas y salsa' },
    ],
  },
  {
    id: 'ibericos',
    titulo: 'Ibéricos y embutidos',
    fotos: [
      { src: jamonCerca, nombre: 'Jamón ibérico de bellota', alt: 'Lonchas de jamón ibérico de bellota, de cerca' },
      { src: jamonEsquina, nombre: 'Jamón ibérico de bellota', alt: 'Plato de jamón ibérico de bellota sobre mesa de madera' },
      { src: combinado, nombre: 'Combinado de la casa', alt: 'Plato de jamón ibérico, lomo ibérico y queso curado' },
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
      { src: croquetas, nombre: 'Croquetas de paletilla de Jabugo', alt: 'Croquetas de paletilla de Jabugo en una fuente blanca', pos: '50% 70%' },
      { src: alcachofas, nombre: 'Flores de alcachofa', alt: 'Flores de alcachofa confitadas y doradas a la plancha' },
      { src: callos, nombre: 'Callos a la madrileña', alt: 'Cazuela de barro con callos a la madrileña' },
      { src: puerros, nombre: 'Puerros confitados', alt: 'Puerros confitados y dorados con su salsa' },
      { src: foieSalsa, video: foieSalsaVideo, nombre: 'Foie', alt: 'Terminando un plato de foie con un hilo de salsa', pos: '50% 72%' },
      { src: foie, nombre: 'Foie', alt: 'Foie a la plancha en plato azul', pos: '50% 70%' },
    ],
  },
  {
    id: 'carnes',
    titulo: 'Carnes',
    fotos: [
      { src: chuletonEntero, nombre: 'Chuletón de vaca', alt: 'Chuletón de vaca cortado con patatas fritas sobre tabla de madera' },
      { src: chuleton, nombre: 'Chuletón de vaca', alt: 'Chuletón de vaca cortado con patatas fritas' },
      { src: entrecot, nombre: 'Entrecot de lomo alto', alt: 'Entrecot de lomo alto cortado, con patatas fritas' },
      { src: chuletillas, nombre: 'Chuletillas de cordero lechal', alt: 'Chuletillas de cordero lechal con patatas fritas' },
      { src: pluma, nombre: 'Pluma de cerdo ibérico', alt: 'Pluma de cerdo ibérico con patatas fritas y pimientos verdes' },
      { src: carrillera, nombre: 'Carrillera al Pedro Ximénez', alt: 'Carrillera en salsa de Pedro Ximénez con patatas fritas' },
      { src: mollejas, nombre: 'Mollejas de cordero nacional', alt: 'Mollejas de cordero con patatas fritas, brócoli y limón' },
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
