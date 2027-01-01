// Genera el zip del plugin de WordPress con la web compilada dentro: npm run plugin
// Resultado: dist-plugin/los-santanales-web.zip (Plugins → Añadir nuevo → Subir).
import { execFileSync } from 'node:child_process';
import { cpSync, mkdirSync, readdirSync, readFileSync, renameSync, rmSync, writeFileSync } from 'node:fs';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const SLUG = 'los-santanales-web';
const SITIO = process.env.SITE_URL ?? 'https://lossantanales.com';
const salida = join(raiz, 'dist-plugin');
const web = join(salida, 'web');
const plugin = join(salida, SLUG);

rmSync(salida, { recursive: true, force: true });
execFileSync('npx', ['astro', 'build', '--outDir', web], {
  cwd: raiz,
  stdio: ['ignore', 'ignore', 'inherit'],
  env: { ...process.env, SITE_URL: SITIO, BASE_PATH: '/' },
});

cpSync(join(raiz, 'wordpress', SLUG), plugin, { recursive: true });
mkdirSync(join(plugin, 'paginas'));
mkdirSync(join(plugin, 'estaticos'));

// Moldes de los PDF: solo sirven para generarlos.
rmSync(join(web, 'imprimir'), { recursive: true, force: true });

// Las fotos, los vídeos, los estilos y los PDF los sirve el servidor directamente desde la carpeta del plugin.
const publico = `/wp-content/plugins/${SLUG}/estaticos`;
const estaticos = ['_astro', 'pdf', 'favicon.svg'];
for (const nombre of estaticos) renameSync(join(web, nombre), join(plugin, 'estaticos', nombre));
const reescribir = (texto) => texto.replace(/(?<![\w-])\/(_astro\/|pdf\/|favicon\.svg)/g, `${publico}/$1`);
// Direcciones absolutas: la barra va detrás del dominio («.com/_astro/»).
const conDominio = (texto) => reescribir(texto.replaceAll(`${SITIO}/`, '\u0000/')).replaceAll('\u0000', SITIO);

const listar = (dir) =>
  readdirSync(dir, { withFileTypes: true }).flatMap((e) => (e.isDirectory() ? listar(join(dir, e.name)) : [join(dir, e.name)]));

for (const f of listar(join(plugin, 'estaticos')))
  if (/\.(css|js)$/.test(f)) writeFileSync(f, conDominio(readFileSync(f, 'utf8')));

const mapa = { version: '', paginas: {}, redirecciones: {}, archivos: {}, error404: '' };
const tipos = { xml: 'application/xml; charset=UTF-8', txt: 'text/plain; charset=UTF-8' };
const guardar = (ruta, texto) => {
  const nombre = (ruta.replace(/\.\w+$/, '').replace(/[^a-z0-9]+/gi, '-').replace(/^-|-$/g, '') || 'inicio') + '.php';
  // __halt_compiler: si alguien abre el archivo directamente, no sale nada.
  writeFileSync(join(plugin, 'paginas', nombre), `<?php __halt_compiler();${texto}`, { flag: 'wx' });
  return nombre;
};

for (const f of listar(web)) {
  const rel = relative(web, f);
  const texto = conDominio(readFileSync(f, 'utf8'));
  const salto = texto.match(/^<!doctype html><title>Redirecting to[^]*?http-equiv="refresh" content="0;url=([^"]+)"/);
  if (rel === '404.html') mapa.error404 = guardar(rel, texto);
  else if (salto) mapa.redirecciones['/' + rel.replace(/index\.html$/, '')] = salto[1];
  else if (rel.endsWith('index.html')) {
    const ruta = '/' + rel.replace(/index\.html$/, '');
    mapa.paginas[ruta] = guardar(ruta, texto);
  } else {
    const tipo = tipos[rel.split('.').pop()];
    if (!tipo) throw new Error(`Archivo sin previsto: ${rel}`);
    mapa.archivos['/' + rel] = { archivo: guardar(rel, texto), tipo };
  }
}
// Mapas del sitio del WordPress antiguo (Rank Math y el propio de WordPress).
for (const viejo of ['sitemap_index.xml', 'page-sitemap.xml', 'post-sitemap.xml', 'wp-sitemap.xml'])
  mapa.redirecciones[`/${viejo}/`] = '/sitemap-index.xml';

// Comprobación: todo lo que enlazan las páginas existe.
const errores = [];
for (const f of [...listar(join(plugin, 'paginas')), ...listar(join(plugin, 'estaticos')).filter((x) => /\.(css|js)$/.test(x))]) {
  const texto = readFileSync(f, 'utf8');
  for (const [, ruta] of texto.matchAll(new RegExp(`${publico}/([\\w./-]+)`, 'g')))
    try { readFileSync(join(plugin, 'estaticos', ruta)); } catch { errores.push(`${relative(plugin, f)} → ${ruta}`); }
  for (const [, ruta] of texto.matchAll(/href="(\/[^"#?]*)/g))
    if (!ruta.startsWith(publico) && !mapa.paginas[ruta] && !mapa.archivos[ruta]) errores.push(`${relative(plugin, f)} → ${ruta}`);
}
for (const destino of Object.values(mapa.redirecciones)) {
  const ruta = destino.split('#')[0];
  if (!mapa.paginas[ruta] && !mapa.archivos[ruta]) errores.push(`redirección → ${destino}`);
}
if (!mapa.error404 || !mapa.paginas['/']) errores.push('falta la portada o la 404');
if (errores.length) throw new Error(`Enlaces rotos:\n${[...new Set(errores)].join('\n')}`);

const ahora = new Date();
const p = (n) => String(n).padStart(2, '0');
mapa.version = `${ahora.getFullYear()}.${p(ahora.getMonth() + 1)}.${p(ahora.getDate())}.${p(ahora.getHours())}${p(ahora.getMinutes())}`;
const php = (v) =>
  typeof v === 'string'
    ? `'${v.replace(/[\\']/g, '\\$&')}'`
    : `[${Object.entries(v).map(([k, x]) => `${php(k)} => ${php(x)}`).join(",\n")}]`;
writeFileSync(join(plugin, 'mapa.php'), `<?php\nif (!defined('ABSPATH')) { exit; }\nreturn ${php(mapa)};\n`);
const principal = join(plugin, `${SLUG}.php`);
writeFileSync(principal, readFileSync(principal, 'utf8').replace('Version: 0.0.0', `Version: ${mapa.version}`));

execFileSync('zip', ['-rqX', '-1', `${SLUG}.zip`, SLUG, '-x', '*.DS_Store'], { cwd: salida });
rmSync(web, { recursive: true });
console.log(`${join(salida, SLUG + '.zip')}\nVersión ${mapa.version} · ${Object.keys(mapa.paginas).length} páginas · ${Object.keys(mapa.redirecciones).length} redirecciones`);
