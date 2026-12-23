// EN DESUSO desde el 23 dic 2026: los PDF salen de la carta del cliente con tools/dividir-carta.py.
// Ejecutar esto los sobrescribe con el diseño antiguo.
// Genera las cartas en PDF (public/pdf/) a partir de las páginas /imprimir/*.
// Uso: `npm run build && npx astro preview` en otra terminal y luego `npm run pdf`;
// después, `npm run build` otra vez para que los PDF entren en dist.
// URL distinta: PDF_URL=http://localhost:4321 npm run pdf
import { chromium } from 'playwright-core';
import { mkdir } from 'node:fs/promises';

const url = process.env.PDF_URL ?? 'http://localhost:4321';
const docs = ['carta', 'postres', 'grupos', 'vinos'];
await mkdir('public/pdf', { recursive: true });
const browser = await chromium.launch();
const page = await browser.newPage();
for (const doc of docs) {
  await page.goto(`${url}/imprimir/${doc}/`, { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  const out = `public/pdf/los-santanales-${doc}.pdf`;
  await page.pdf({ path: out, format: 'A4', printBackground: true, preferCSSPageSize: true });
  console.log('✓', out);
}
await browser.close();
