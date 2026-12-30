// Fotos de la barra (interior) (sesión nueva, editadas; Drive «EDITADAS WEB/BARRA ENTRADA», 21 dic 2026).
// La primera es la principal: abre los carruseles de la barra en el inicio y en Espacios.
import type { Slide } from '../components/Slider.astro';
import iluminada from '../assets/photos/barra/barra-iluminada.jpg';
import canas from '../assets/photos/barra/canas-bandeja.jpg';
import tirando from '../assets/photos/barra/tirando-cerveza.jpg';
import grifos from '../assets/photos/barra/grifos-cerveza.jpg';
import grifos2 from '../assets/photos/barra/grifos-cerveza-2.jpg';
import tomates from '../assets/photos/barra/producto-tomates.jpg';
import vitrina from '../assets/photos/barra/vitrina-producto.jpg';
import cortando from '../assets/photos/barra/cortando-jamon.jpg';
import cortando2 from '../assets/photos/barra/cortando-jamon-2.jpg';
import jamones from '../assets/photos/barra/jamones-botellas.jpg';
// Vídeo de las cañas (30 dic 2026): entero, sin sonido y con la calidad original (sin recomprimir); va el último; el .jpg es un fotograma suyo.
import canasGrifo from '../assets/videos/canas-grifo.jpg';
import canasGrifoVideo from '../assets/videos/canas-grifo.mp4';

export const fotosBarra: Slide[] = [
  { src: iluminada, alt: 'Barra de Los Santanales iluminada, con taburetes y botellero, en el centro de Guadarrama', pos: '50% 55%' },
  { src: vitrina, alt: 'Mostrador de la barra con quesos, conservas e ibéricos, y los jamones colgados al fondo', pos: '50% 55%' },
  { src: tirando, alt: 'Tirando una caña de cerveza en el grifo de la barra', pos: '50% 45%' },
  { src: grifos, alt: 'Grifos de cerveza de latón en la barra de Los Santanales', pos: '50% 50%' },
  { src: grifos2, alt: 'Grifos de cerveza y copas preparadas en la barra', pos: '50% 50%' },
  { src: canas, alt: 'Bandeja con cañas de cerveza recién tiradas sobre la barra de madera', pos: '50% 50%' },
  { src: tomates, alt: 'Tomates y producto de la casa expuestos en la barra', pos: '50% 60%' },
  { src: jamones, alt: 'Jamones ibéricos colgados junto al botellero de la barra', pos: '60% 45%' },
  { src: cortando, alt: 'Cortando jamón a cuchillo en la barra', pos: '50% 50%' },
  { src: cortando2, alt: 'Lonchas de jamón recién cortado en el plato', pos: '50% 65%' },
  { src: canasGrifo, video: canasGrifoVideo, alt: 'Llenando copas de cerveza en los grifos de la barra', pos: '50% 50%' },
];

// Quitadas por el usuario (24 dic 2026): barra-entrada-iluminada (sustituida por barra-iluminada, sin velas) y entrada-mesa-alta.
// Fuera del carrusel por decisión del usuario (21 dic 2026): las de la fachada y la entrada exterior
// (barra/cartel-fachada, fachada-noche, puerta-entrada).
// La de jamones se añadió el 26 dic 2026 a petición del usuario; sigue también en Gastronomía (inicio).
