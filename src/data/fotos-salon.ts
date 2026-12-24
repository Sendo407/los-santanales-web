// Fotos del salón comedor (carpeta del usuario «SALON», 24 dic 2026), en el orden que pidió: 1, 2, 6, 3, 4.
// Se usan en los carruseles del salón del inicio y de Espacios.
import type { Slide } from '../components/Slider.astro';
import cuadros from '../assets/photos/salon/salon-cuadros.jpg';
import escalera from '../assets/photos/salon/salon-escalera-forja.jpg';
import ventanas from '../assets/photos/salon/salon-ventanas.jpg';
import orquidea from '../assets/photos/salon/mesa-orquidea.jpg';
import espejo from '../assets/photos/salon/salon-espejo.jpg';

export const fotosSalon: Slide[] = [
  { src: cuadros, alt: 'Salón comedor de Los Santanales en Guadarrama, con mesas vestidas, ladrillo visto y techo de madera', pos: '50% 60%' },
  { src: escalera, alt: 'Salón comedor con mesas de mantel blanco, celosía de forja y escalera', pos: '50% 60%' },
  { src: ventanas, alt: 'Salón comedor con mesas preparadas y luz natural en las ventanas', pos: '50% 60%' },
  { src: orquidea, alt: 'Mesa puesta con copas y una orquídea en el salón comedor', pos: '50% 78%' },
  { src: espejo, alt: 'Mesas del salón comedor junto a un espejo de marco dorado', pos: '50% 60%' },
];
