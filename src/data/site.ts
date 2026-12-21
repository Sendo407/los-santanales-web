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
  addressNote: 'Junto a la comisaría de policía, muy cerca del centro.',
  mapsUrl: 'https://www.google.com/maps/search/?api=1&query=Los+Santanales+de+Casado+Guadarrama',
  mapsEmbed: 'https://www.google.com/maps?q=Los+Santanales+de+Casado,+Calle+Recaredo+Collar,+28440+Guadarrama&output=embed',
  instagram: 'https://www.instagram.com/restaurantelossantanales/',
  facebook: 'https://www.facebook.com/restaurantelossantanales/',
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
};

/** Solo en desarrollo con PUBLIC_DATA=worst se sustituyen los datos (break-ui). */
const worst = import.meta.env.DEV && import.meta.env.PUBLIC_DATA === 'worst';
export const site = worst ? { ...demoSite, ...worstSite } : demoSite;

export const nav = [
  { href: 'carta/', label: 'Carta' },
  { href: 'espacios/', label: 'Espacios' },
  { href: 'grupos/', label: 'Grupos' },
  { href: 'como-llegar/', label: 'Cómo llegar' },
];
