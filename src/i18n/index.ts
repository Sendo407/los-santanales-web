// Dos idiomas con las mismas páginas (src/views). El texto en español es la clave:
// t('La carta') devuelve lo mismo en español y su traducción (en.ts) en inglés.
import { en, vinosEn } from './en';

export type Lang = 'es' | 'en';
const base = import.meta.env.BASE_URL;

/** Dirección en inglés de cada página. La clave es la dirección en español. */
const rutasEn: Record<string, string> = {
  '': 'en/',
  'carta/': 'en/menu/',
  'bodega/': 'en/wines/',
  'espacios/': 'en/spaces/',
  'nosotros/': 'en/about/',
  'aviso-legal/': 'en/legal-notice/',
};

function traducir(tabla: Record<string, string>, texto: string): string {
  if (texto in tabla) return tabla[texto];
  // Al publicar, un texto sin traducir es un error; en desarrollo se ve en español.
  if (import.meta.env.PROD) throw new Error(`Falta la traducción al inglés en src/i18n/en.ts: «${texto}»`);
  return texto;
}

export function i18n(url: URL) {
  const camino = url.pathname.slice(base.length).replace(/^\//, '');
  const lang: Lang = camino === 'en' || camino.startsWith('en/') ? 'en' : 'es';
  const ruta = (destino: string, idioma: Lang = lang) => {
    const [pagina, ancla] = destino.split('#');
    return base + (idioma === 'en' ? rutasEn[pagina] : pagina) + (ancla ? `#${ancla}` : '');
  };
  // La página actual, con su dirección en español (undefined en el 404 y similares).
  const pagina = Object.keys(rutasEn).find((p) => camino === (lang === 'en' ? rutasEn[p] : p));
  return {
    lang,
    ruta,
    pagina,
    t: (texto: string) => (lang === 'en' ? traducir(en, texto) : texto),
    /** Notas y zonas de los vinos: aparte, porque «Reserva» ahí no es reservar mesa. */
    vino: (texto: string) => (lang === 'en' ? (vinosEn[texto] ?? texto) : texto),
  };
}
