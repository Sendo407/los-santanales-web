// Fotos de la terraza interior (sesión nueva, editadas; Drive «EDITADAS WEB/TERRAZA», 21 dic 2026).
// La primera (preview.webp) abre los carruseles de la terraza en el inicio y en Espacios.
// Fuera por repetidas: «chimenea de fondo_mesa.jpg» (muy parecida a la portada; quitada por el usuario), «mesas y chimenea.jpg» (igual que mesa-chimenea) y «mesamantelliso.png» (recorte de mesa-detalle).
import type { Slide } from '../components/Slider.astro';
import chimenea from '../assets/photos/terraza/terraza-chimenea.webp';
import montada from '../assets/photos/terraza/terraza-montada.jpg';
import iluminada from '../assets/photos/terraza/terraza-iluminada.jpg';
import camarero from '../assets/photos/terraza/terraza-camarero.jpg';
import mesaChimenea2 from '../assets/photos/terraza/mesa-chimenea-2.jpg';
import rincon from '../assets/photos/terraza/terraza-rincon.jpg';
import mesaPiedra from '../assets/photos/terraza/mesa-pared-piedra.webp';
import mesaDetalle from '../assets/photos/terraza/mesa-detalle.webp';
import pasilloTerraza from '../assets/photos/terraza/pasillo-terraza.webp';
import pasillo from '../assets/photos/terraza/pasillo.webp';

export const fotosTerraza: Slide[] = [
  { src: chimenea, alt: 'Terraza interior de Los Santanales en Guadarrama, con pared de piedra, plantas y estufa encendida', pos: '50% 55%' },
  { src: montada, alt: 'Terraza interior cubierta con las mesas montadas con mantel granate', pos: '50% 60%' },
  { src: iluminada, alt: 'Terraza interior iluminada, con jardín vertical y mesas preparadas', pos: '50% 60%' },
  { src: camarero, alt: 'Camarero atendiendo en la terraza interior de Los Santanales', pos: '50% 55%' },
  { src: mesaChimenea2, alt: 'Mesas de la terraza con la estufa encendida al fondo', pos: '50% 55%' },
  { src: rincon, alt: 'Rincón de la terraza con mesa montada junto a la pared de piedra y la hiedra', pos: '50% 60%' },
  { src: mesaPiedra, alt: 'Mesa con copas y pan junto a la pared de piedra con plantas', pos: '50% 55%' },
  { src: mesaDetalle, alt: 'Detalle de una mesa puesta con mantel granate, plato y pan', pos: '50% 50%' },
  { src: pasilloTerraza, alt: 'Pasillo de entrada a la terraza interior', pos: '50% 60%' },
  { src: pasillo, alt: 'Pasillo interior del restaurante con suelo de barro', pos: '50% 60%' },
];
