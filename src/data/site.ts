import { worstSite } from './worst';

const demoSite = {
  name: 'Los Santanales de Casado',
  shortName: 'Los Santanales',
  tagline: 'Trato y comida exquisitos',
  phone: '918 54 28 15',
  phoneHref: 'tel:+34918542815',
  phoneIntl: '+34 918 54 28 15',
  street: 'C/ Recaredo Collar',
  postalCode: '28440',
  locality: 'Guadarrama',
  region: 'Madrid',
  country: 'ES',
  // Coordenadas del restaurante en OpenStreetMap (nodo 13270128748), comprobadas el 21 dic 2026.
  latitude: 40.6738463,
  longitude: -4.091681,
  // Aparcamiento más cercano: el de la plaza de toros («Parking de La Sierra» en OpenStreetMap, vía 244610310).
  parking: {
    name: 'Aparcamiento de la plaza de toros',
    note: 'Público y gratuito, a unos 3 minutos andando.',
    latitude: 40.6754112,
    longitude: -4.0898279,
  },
  addressNote: 'Junto a la comisaría de policía, muy cerca del centro.',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Los+Santanales+de+Casado+Guadarrama',
  mapsEmbed: 'https://www.google.com/maps?q=Los+Santanales+de+Casado,+Calle+Recaredo+Collar,+28440+Guadarrama&output=embed',
  instagram: 'https://www.instagram.com/restaurantelossantanales/',
  facebook: 'https://www.facebook.com/restaurantelossantanales/',
  // Solete 2023: solo texto y enlace; el logo necesita permiso de Guía Repsol.
  soleteUrl: 'https://www.guiarepsol.com/es/fichas/solete/los-santalanes-331811/',
  // Miércoles (3) a domingo (0). Lunes y martes cerrado.
  openDays: [0, 3, 4, 5, 6],
  opens: '12:00',
  closes: '24:00',
  hoursText: 'Miércoles a domingo, de 12:00 a 24:00',
  closedText: 'Lunes y martes cerrado',
  holidaysText: 'Abrimos festivos y vísperas de festivo.',
  // Excepciones al horario, en formato AAAA-MM-DD (hora de Madrid). Hay que mantenerlas a mano.
  // Festivos que caen en lunes o martes y en los que abrimos:
  openDates: [] as string[],
  // Días de vacaciones o cierre puntual:
  closedDates: [] as string[],
  // ID de medición de Google Analytics (G-XXXXXXXXXX). Vacío: sin Analytics ni aviso de cookies.
  gaId: '' as string,
};

/** Solo en desarrollo con PUBLIC_DATA=worst se sustituyen los datos (break-ui). */
const worst = import.meta.env.DEV && import.meta.env.PUBLIC_DATA === 'worst';
export const site = worst ? { ...demoSite, ...worstSite } : demoSite;

/** Analytics y su aviso de cookies: solo en la web definitiva, no en la demo de GitHub Pages. */
export const medir = site.gaId !== '' && new URL(import.meta.env.SITE).hostname === 'lossantanales.com';

export type NavItem = { href: string; label: string };

/** Menú principal. El menú para grupos está dentro de la carta (carta/#menu-grupos). */
export const nav: NavItem[] = [
  { href: 'espacios/', label: 'Espacios' },
  { href: 'bodega/', label: 'Bodega' },
  { href: 'carta/', label: 'Carta' },
  { href: 'nosotros/', label: 'Nosotros' },
];
