// Fotos de la terraza interior (sesión nueva, editadas; Drive «EDITADAS WEB/TERRAZA», 21 dic 2026).
// La primera (preview.webp) abre los carruseles de la terraza en el inicio y en Espacios.
// Fuera por repetidas: «chimenea de fondo_mesa.jpg» (muy parecida a la portada; quitada por el usuario), «mesas y chimenea.jpg» (igual que mesa-chimenea) y «mesamantelliso.png» (recorte de mesa-detalle).
// Quitadas por el usuario (24 dic 2026): terraza-iluminada (sigue en la galería de Espacios) y mesa-detalle.
// Añadidas el 29 dic 2026 (carpeta «EDITADAS WEB» del usuario): terraza-ambiente (con clientes; el usuario pidió ponerla tal cual), terraza-estufa y carta-mesa.
import type { Slide } from '../components/Slider.astro';
import chimenea from '../assets/photos/terraza/terraza-chimenea.webp';
import montada from '../assets/photos/terraza/terraza-montada.jpg';
import camarero from '../assets/photos/terraza/terraza-camarero.jpg';
import mesaChimenea2 from '../assets/photos/terraza/mesa-chimenea-2.jpg';
import rincon from '../assets/photos/terraza/terraza-rincon.jpg';
import mesaPiedra from '../assets/photos/terraza/mesa-pared-piedra.webp';
import pasilloTerraza from '../assets/photos/terraza/pasillo-terraza.webp';
import ambiente from '../assets/photos/terraza/terraza-ambiente.jpg';
import estufa from '../assets/photos/terraza/terraza-estufa.jpg';
import cartaMesa from '../assets/photos/terraza/carta-mesa.jpg';
import pasillo from '../assets/photos/terraza/pasillo.webp';

export const fotosTerraza: Slide[] = [
  { src: chimenea, alt: 'Terraza interior de Los Santanales en Guadarrama, con pared de piedra, plantas y estufa encendida', pos: '50% 55%' },
  { src: ambiente, alt: 'Terraza interior de Los Santanales llena a la hora de comer, con la estufa encendida', pos: '50% 60%' },
  { src: montada, alt: 'Terraza interior cubierta con las mesas montadas con mantel granate', pos: '50% 60%' },
  { src: camarero, alt: 'Camarero atendiendo en la terraza interior de Los Santanales', pos: '50% 55%' },
  { src: mesaChimenea2, alt: 'Mesas de la terraza con la estufa encendida al fondo', pos: '50% 55%' },
  { src: cartaMesa, alt: 'La carta de Los Santanales sobre una mesa de la terraza con mantel granate', pos: '50% 60%' },
  { src: estufa, alt: 'Estufa encendida junto a una mesa preparada y la pared de piedra de la terraza', pos: '50% 62%' },
  { src: rincon, alt: 'Rincón de la terraza con mesa montada junto a la pared de piedra y la hiedra', pos: '50% 32%' },
  { src: mesaPiedra, alt: 'Mesa con copas y pan junto a la pared de piedra con plantas', pos: '50% 55%' },
  { src: pasilloTerraza, alt: 'Pasillo de entrada a la terraza interior', pos: '50% 60%' },
  { src: pasillo, alt: 'Pasillo interior del restaurante con suelo de barro', pos: '50% 60%' },
];
