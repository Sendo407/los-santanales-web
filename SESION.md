# Sesión de trabajo · Los Santanales web

Última actualización: 21 de diciembre de 2026.

## Dónde está

- Web publicada (demo): https://sendo407.github.io/los-santanales-web/
- Repositorio (público): https://github.com/Sendo407/los-santanales-web
- Cada push a `main` publica solo (GitHub Actions → Pages), en menos de un minuto.
- En local: `npm run dev` (http://localhost:4321/; si el puerto está ocupado, `npx astro dev --port 4322`. Ojo: un `astro preview` viejo en 4321 sirve la versión compilada, no los cambios) · `npm run build` · `npx astro preview`.

## Decisiones tomadas (no reabrir sin el cliente)

- Es una demo pero construida como la web final; destino: lossantanales.com.
- Objetivo principal: SEO local («restaurante Guadarrama», «sierra de Guadarrama», comuniones, terraza).
- Reservas solo por teléfono (918 54 28 15). Sin formulario ni sistema de reservas.
- No mostrar Solete Repsol, reseñas ni puntuaciones hasta que el cliente lo confirme.
- Diseño (desde el 16 dic 2026): la versión actual del Claude Design «Los Santanales — Web demo» (`project/Main.dc.html`): negro #0B0B0B, Montserrat 300/400/500, granate #7B1E2B solo para el botón de llamar/Reserva, rosa #C9616F para enlaces, rótulos y foco. Modo día = versión «Blanco» (blanco, texto #151515, granate). Elegante, poco texto, moderno y fluido. Skills: impeccable + emil-design-eng.
- Sin secciones de reserva: se reserva desde la caja «Reserva | 918 54 28 15» de la portada, el botón «Reserva» de la cabecera y la barra fija del móvil. Todo llama por teléfono.
- Sin rótulos pequeños encima de los títulos («02 · Cocina», «Celebraciones»…): era lo que hacía la web genérica.
- Fotos: solo las reales del restaurante. Las de comida del artefacto son de banco de imágenes (una con marca de Adobe Stock): no se usan.
- Regla de maquetación: ninguna sección ni foto puede ser más alta que una pantalla (`--section`, `--fit` en `global.css`).
- Filas de fotos alineadas en rejilla (el escalonado se descartó por «descuadrado»).
- Transiciones entre páginas con View Transitions nativas; sin router JS (el ClientRouter daba problemas al navegar).
- No inventar historia, precios ni premios.

## Hecho en esta sesión

1. Web multipágina en Astro: Inicio, Carta (con Bodega), Espacios (con Galería), Grupos (con menú para grupos), Cómo llegar, Aviso legal, 404.
2. SEO: título y descripción por página, canonical, sitemap, robots.txt, datos estructurados Restaurant (horario, dirección, imágenes 16:9/4:3/1:1) y Menu (carta + vinos), textos alternativos con «Guadarrama».
3. Redirecciones desde las URLs de la web WordPress actual (`/carta-del-restaurante/`, `/el-restaurante/`, `/eventos-y-comuniones/`, `/nuestra-bodega/`, `/galeria/`, `/aviso-legal-y-politica-de-cookies/`, `/quieres-trabajar-con-nosotros/`).
4. Contenido rescatado de lossantanales.com: fotos de barra, salón y terraza; carta completa transcrita de las cartas del salón; carta de vinos por D.O.; menú para grupos; textos «El mejor ambiente», «Nuestra oferta», «Servicio».
5. Inicio: bloque tras el hero con los tres pilares; espacios en rejilla de 3 columnas (carrusel con flechas y barra de progreso en móvil).
6. Carta: dos columnas en escritorio; foto final grande y centrada.
8. Modo día / noche: botón sol/luna en la cabecera; sigue el modo del sistema y recuerda la elección (`localStorage`). Colores en `global.css` (`:root` noche, `[data-theme='light']` día). Portada, sierra y cabecera transparente van siempre en oscuro (`.on-dark`) porque están sobre foto. Logo negro en modo día.
7. Corregidos: fotos que no aparecían al cambiar de página (el recorte iba en el marco observado); menú móvil cerrado que bloqueaba todos los toques en móvil.

## Rediseño con la estética del artefacto (16 dic 2026)

- Tokens renombrados en todo `src`: `--accent` (rosa/granate según modo), `--cta` (granate del botón), `--fg`, `--fg-2`, `--display`; `.btn--primary` es el botón granate. Ya no existen `--gold`, `--ivory` ni `--serif`.
- Inicio sigue el artefacto: portada con «Restaurante en Guadarrama», logo y caja Reserva | teléfono; bienvenida sobre Siete Picos; Espacios en filas alternas (el salón con carrusel de 2 fotos); Gastronomía; La carta con índice de secciones que enlaza a `carta/#…`; Celebraciones; Contacto con mapa.
- Cabecera nueva con botón «Reserva» (tel:) y, en móvil, panel lateral con enlaces escalonados (se cierra con X, Esc, fondo o deslizando a la derecha).
- Espacios pasa a filas alternas alineadas. Quitados «¿Te guardamos mesa?» (carta) y el botón de llamar de «¿Celebras algo?» (espacios). Se mantiene «Pide tu menú por teléfono» en Grupos.
- No incluido del artefacto: «Nuestra historia» (sin datos del cliente) y el carrusel de platos (no hay fotos propias de platos). Volverán cuando lleguen.
- **Pendiente:** cuando el usuario apruebe el aspecto, regenerar `DESIGN.md` y `.impeccable/design.json` (siguen describiendo el diseño dorado antiguo) y la ficha de superficie `.impeccable/surfaces/`.

## Pulido con skills de diseño (16 dic 2026)

Orden acordado, parando tras cada una para que el usuario revise: 1) design-taste-frontend ✔, 2) impeccable critique + polish, 3) emil-design-eng, 4) mobile-native, 5) break-ui. Al final: design:accessibility-review y marketing:seo-audit.

- design-taste-frontend se usa solo como diagnóstico (sus comprobadores `copy-lint`, `consistency.mjs` con `CHROME_PATH` = Chrome de Playwright). Sus reglas fijas que chocan con el proyecto NO se aplican: ocultar teléfono y código postal (es el cliente real y es SEO local), fondo oscuro solo para tecnología, paleta y portada al azar, fotos de banco, una sección = una pantalla exacta.
- Aplicado: tipografía heredada en botones; índice de la carta alineado; fotos recortadas con `sizes` mayor (no se ven ampliadas); Gastronomía y Contacto en las mismas dos columnas que las filas de Espacios; foto de Gastronomía más grande; un solo hueco entre Celebraciones y Contacto; enlaces de 44 px en móvil; en móvil los textos de Espacios sin panel, sobre el margen de la página.

- impeccable critique (16 dic): 23/32. Informe en `.impeccable/critique/2026-12-16T11-15-31Z__src-pages-index-astro.md`. El usuario pidió arreglarlo todo menos el final del inicio (Contacto, mapa y pie se quedan igual) y que los cambios se queden en local hasta revisarlos.
  - Arreglado en local (sin subir): botón de llamar granate (`.btn--primary` apuntaba a `--accent` desde la ronda 1, también en la web publicada), foto 2 del salón en blanco (recorte en `.sl-frame`), «Abierto ahora» bajo la caja de la portada, número visible en el botón Reserva ≥1180 px, barra de llamar móvil oculta mientras se ve la caja, Gastronomía a todo el ancho, carta con sus 7 secciones reales y texto propio, rótulos 0.75rem y enlaces 0.8125rem, texto secundario a 400, velo de portada más ligero, bienvenida con menos espaciado en móvil, La carta más baja en móvil, `text-wrap: pretty`, Siete Picos menos gris, DESIGN.md regenerado.
  - No cerrado el informe de la crítica: F4 y F7 (final del inicio) quedan abiertos por decisión del usuario.

- emil-design-eng (16 dic, en local hasta revisión): animaciones solo con transform/opacity (filas de la carta, enlaces del menú móvil, logo al bajar), menú móvil con curva de iOS y cierre más rápido que la apertura, escalonado más corto, entrada de la portada y fotos más ágiles, carrusel 450ms, respuesta al pulsar en enlaces y caja de la portada, ventana de plato cierra en 180ms, barra de llamar sin desplazamiento con movimiento reducido.

- mobile-native (16 dic, en local hasta revisión): sin destello gris al tocar, toque inmediato (`touch-action: manipulation`), texto de botones no seleccionable (teléfono y dirección sí), márgenes que respetan la muesca en horizontal (cabecera, menú, barra de llamar, `.wrap`), carrusel que solo cambia con gesto horizontal (`pan-y` + comprobación dx>dy), página bloqueada con la foto de un plato abierta. Ya estaba bien: hover solo con ratón, `svh`, `viewport-fit=cover`, zona inferior del iPhone, bloqueo de scroll del menú, theme-color por tema.

- break-ui (16 dic, SIN ARREGLAR, sesión cerrada aquí). Montaje solo de desarrollo, sin commit: `src/data/worst.ts` (datos extremos), `src/components/dev/DataToggle.astro` (selector Demo/Worst case + horas simuladas) y ganchos en `site.ts`, `carta.ts`, `OpenStatus.astro` (`?now=`) y `Base.astro`. El build de producción no los incluye. Para verlo: `npx astro dev --port 4322` y `PUBLIC_DATA=worst npx astro dev --port 4323 --ignore-lock`.
  Hallazgos pendientes (el usuario aún no ha dicho cuáles arreglar):
  1. Roto: Cómo llegar a 320 px, el botón «Abrir en Google Maps» (341 px) provoca scroll lateral (con datos reales).
  2. Dato falso: «D.O.» antepuesto a todas las zonas de la bodega (D.O. Champagne, D.O. Albariño, D.O. Castilla y León), en la página y en el JSON-LD (`carta.astro:24` y `:70`).
  3. Dato falso: el indicador dice «Hoy cerrado» un lunes festivo aunque abren festivos; no hay forma de marcar vacaciones. Decisión A pendiente: lista de fechas en `site.ts` (recomendado) o texto más suave lunes/martes.
  4. Roto: con el texto del navegador al 200 % la cabecera no pasa a menú y «Reserva» queda fuera de pantalla. Arreglo: puntos de corte de la cabecera en em.
  5. Feo: una sección de carta sin platos muestra el título solo. Arreglo: filtrar secciones vacías.
  6. Feo: notas de plato cortas a la derecha y largas debajo. Decisión B pendiente: siempre debajo (recomendado).
  7. Frágil: el indicador tiene 12:00/24:00 escritos a mano en vez de usar `site.opens`/`site.closes`.
  8. Frágil: el indicador no se recalcula si la pestaña sigue abierta pasada la medianoche.
  Decisión C: confirmar con la carta real el nombre de cada zona de vino; mientras, quitar el prefijo «D.O.».
  **Arreglados los 8 (16 dic, en local hasta «súbelo»)** con las decisiones A = lista de fechas, B = notas siempre debajo, C = quitar «D.O.»:
  1. `.btn` con `max-width: 100%` y padding `clamp(18px, 6vw, 32px)`: el botón de Maps mide 295 px a 320 px; ninguna página desborda.
  2. Bodega muestra solo la zona (página y JSON-LD).
  3. `site.ts` tiene `openDates` (festivos en lunes/martes que abren) y `closedDates` (vacaciones), AAAA-MM-DD, a mano. **Hay que rellenarlas con el cliente.**
  4. Cortes de cabecera y barra de llamar en em (56.25em / 73.75em): con texto al 200 % pasa a menú.
  5. Secciones de carta sin platos no se muestran (índice, página ni JSON-LD).
  6. Notas de plato siempre bajo el nombre.
  7. El indicador usa `site.opens`/`site.closes`; también dice «Ya hemos cerrado» y «mañana».
  8. Se recalcula cada minuto y al volver a la pestaña.
  Verificado con Playwright (320 px, tamaño de letra 32 px vía CDP, horas simuladas con `?now=`). El montaje de break-ui (`worst.ts`, `dev/`) sigue sin commit.
- Portada (16 dic, en local): la caja «Reserva | teléfono» es ahora un solo enlace `<a class="hbox">` (antes eran dos); se ilumina y encoge entera al pulsar. La barra de llamar móvil sigue detectándola por `.hbox`.
- Bienvenida (16 dic, en local): sin foto de fondo (dos fotos seguidas tras la portada quedaba raro); fondo liso que sigue el modo día/noche. Se probó una línea con la silueta de Siete Picos y el usuario la descartó: simple. La foto de Siete Picos ya no se usa: quitada su atribución del pie y del aviso legal.
- Carrusel de platos (16 dic, en local): justo debajo de Gastronomía, tira con desplazamiento nativo e imán (dedo, trackpad, teclado), flechas solo con ratón y barra de progreso. 5 fotos de la web actual (`src/assets/photos/platos/`, 720×300, en CREDITOS.md): tarjetas de máx. 560 px para que no se pixelen. Sin nombres de plato bajo las fotos para no inventar; añadirlos cuando el cliente confirme qué plato es cada uno. Sustituir por la sesión profesional.
- Gastronomía + carrusel (16 dic, en local, en prueba): bordes de la foto fundidos con el fondo de página (`--page` en `global.css`, que `.on-dark` no pisa; en modo día se descartó el fundido a blanco por quedar gris: la foto mantiene bordes limpios con viñeteado interior, `box-shadow: inset`). El carrusel sube y queda montado sobre el borde inferior (`--overlap`, ~55 % de la altura de la tarjeta), con sombra en las tarjetas.
- La carta → Celebraciones (16 dic, en local): la banda de La carta tenía altura fija de 680 px y su texto (7 filas) medía 787: se desbordaba y dejaba ~20 px de separación. Ahora es `min-height` y, en portátiles de ≤820 px de alto, filas más compactas; cabe en una pantalla en 1024×700, 1280×720, 1366×768, 1280×800 y 1440×900. Separación con Celebraciones: 126 px (la normal entre secciones).
- **Publicado el 16 dic (commit c1cce7d)**: todo lo anterior está en la web de la demo.
- Siguiente: design:accessibility-review. El SEO ya tiene análisis (abajo).

## Análisis SEO (16 dic 2026) — pendiente de trabajar en la próxima sesión

Documento completo (Claude Docs, editable, con tareas para marcar): «Los Santanales · Análisis SEO de la web» https://claude.ai/artifact/KRShEKdPJZfwdSdRBiRUaE

Resumen: base técnica muy bien; lo que frena está fuera de la web (dominio con la web vieja en noindex, ficha de Google, reseñas, directorios).

Problemas:
| Página | Problema | Gravedad | Arreglo |
|---|---|---|---|
| Todo el dominio | lossantanales.com sigue con la web vieja en noindex | Crítica | Publicar en el dominio + Search Console el mismo día |
| Datos de contacto | Dirección sin número («C/ Recaredo Collar») | Alta | Pedir el número; igual que en la ficha de Google |
| 404 | Indexable, canonical a /404/ | Media | noindex |
| Inicio, Carta, Grupos | Descripciones de 177–197 caracteres (se cortan ~155) | Media | Acortar |
| Datos estructurados | Faltan coordenadas y rango de precios | Media | Coordenadas ya; precio cuando confirme el cliente |
| Inicio, Grupos | Títulos de 70 caracteres (~60) | Baja | Acortar |
| Cómo llegar, Espacios | ~180 palabras; Cómo llegar sin subtítulos | Baja | Aparcamiento, desde Madrid, desde las rutas |

Competencia («restaurante Guadarrama»): no domina nadie; directorios (TripAdvisor, Gastroranking, Trip.com) y Ruge (Michelin), Sala, La Chimenea, El Madrileño, Carande. Los Santanales solo sale por Guía del Ocio. Comuniones: casi sin competencia (Asador de Esther en Bodas.net).

Búsquedas objetivo: restaurante Guadarrama (Inicio + ficha) · comuniones Guadarrama (Grupos, oportunidad alta) · comida de empresa / cena de Navidad Guadarrama (Grupos) · restaurante con terraza Guadarrama (Espacios) · dónde comer después de Siete Picos / La Jarosa (Cómo llegar) · ibéricos / jamón ibérico Guadarrama (Carta) · judiones / croquetas Guadarrama (Carta).

Plan:
- Esta semana (web, <1 h): noindex en 404; acortar descripciones y títulos; coordenadas en datos estructurados.
  **Hecho el 21 dic (en local hasta «súbelo»):** 404 con `noindex` y sin canonical (prop `noindex` en `Base.astro`); títulos ≤62 y descripciones ≤150 caracteres en Inicio, Carta, Grupos y Cómo llegar; `geo` en el JSON-LD con las coordenadas del nodo de OpenStreetMap (`site.latitude/longitude`). Sigue pendiente: número de la calle y rango de precios (cliente).
- Al publicar: dominio + Search Console + sitemap; ficha de Google Business coherente con la web; pedir reseñas.
- Trimestre: reforzar Grupos para comuniones (aforo, menú, temporada, preguntas); ampliar Cómo llegar; revisar NAP en TripAdvisor, Gastroranking, Guía del Ocio, Bodas.net, Páginas Amarillas.

Del cliente: número de la calle, acceso a la ficha de Google, rango de precios, aforo y menú de comuniones, fechas de festivos abiertos y vacaciones.

## Pendiente del cliente

- Confirmar que podemos usar las fotos de su web actual (`src/assets/photos/CREDITOS.md`).
- Vídeo del hero: el de la web actual está en YouTube y es de la productora «Look Around» (ID `SK-6SyqMZtc`). Pedir el archivo original; se puede poner en el hero con la foto de la barra como imagen de carga.
- Fotos de platos en buena resolución (las de la web son de 720×300). Sesión de fotos profesional prevista.
- Precios: ¿se muestran en la carta?
- Aviso legal: razón social y CIF.
- Logo en SVG (ahora PNG).
- Historia de la casa / año de apertura (no hay página de historia para no inventar).
- Solete Repsol y reseñas: confirmar si se muestran.

## Siguientes pasos propuestos

1. Seguir con los ajustes que pida el usuario sobre la demo (revisión de móvil hecha; queda repasar Cómo llegar y Aviso legal en detalle).
2. Cuando el cliente apruebe: publicar en lossantanales.com (cambiar `SITE_URL` y `BASE_PATH` en `.github/workflows/deploy.yml` y añadir el dominio en Settings › Pages). Es lo que más acelera el posicionamiento: hoy el dominio tiene la web vieja con noindex.
3. Alta en Google Search Console y envío del sitemap el mismo día del cambio de dominio.
4. Ficha de Google Business coherente con la web (nombre, dirección, teléfono, horario y enlace).
5. Opcional: actualizar las acciones del workflow (aviso de Node 20 obsoleto en GitHub Actions) e Impeccable a v4.13.2 (`npx impeccable update`).

## Métricas «antes» (13 dic 2026)

- Ver `METRICAS-ANTES.md`. La web actual tiene noindex desde 2023 o antes y solo Universal Analytics (muerto), así que no hay datos de tráfico. Hay que pedir al cliente las estadísticas de Google Business Profile y verificar Search Console antes del lanzamiento.
- Para volver a medir: `node scripts/medir-rendimiento.mjs <url>`.
- Documento para el cliente (Claude Docs): «Los Santanales · Punto de partida de la web» https://claude.ai/artifact/GjADRpTCHvFhmyAHVF1PQ7 — resumen, visibilidad, medición, velocidad, qué pedimos al cliente y cómo mediremos el después.
- **Próxima sesión:** repasar juntos el informe y el documento, terminar de verlo todo y decidir si se hace commit de `METRICAS-ANTES.md` y `scripts/` (aún sin commit).

## Foto al pulsar un plato de la carta (14 dic 2026) — en prueba

- Al pulsar un plato con foto se abre una ventana (`<dialog>` nativo) con la foto, el nombre y la nota; se cierra con la X, Esc o pulsando fuera. El plato lleva un icono dorado de cámara.
- De momento solo las **ostras francesas Gillardeau**. Foto provisional de Wikimedia Commons (CC0, sin GPS), anotada en `src/assets/photos/CREDITOS.md`; no se ha metido en los datos estructurados porque no es del restaurante.
- Para añadir foto a otro plato: en `src/data/carta.ts`, importar la imagen y poner `foto: { src, alt }` en el plato. La página (`src/pages/carta.astro`) hace el resto.
- **Próxima sesión:** que el usuario lo revise; decidir si se extiende a más platos y pedir al cliente las fotos reales de los platos.

## Herramientas y notas técnicas

- Capturas y mediciones con Playwright (`playwright-core` en devDependencies). Con `navigator.webdriver` la web desactiva animaciones de entrada y `?capture` oculta la barra de llamada; para probar como un visitante real, lanzar Chromium con `--disable-blink-features=AutomationControlled`.
- `DESIGN.md` y `.impeccable/design.json` recogen el sistema visual; `PRODUCT.md` el contexto del producto.
