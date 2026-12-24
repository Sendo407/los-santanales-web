# Sesión de trabajo · Los Santanales web

Última actualización: 24 de diciembre de 2026.

## Dónde está

- Web publicada (demo): https://sendo407.github.io/los-santanales-web/
- Repositorio (público): https://github.com/Sendo407/los-santanales-web
- Cada push a `main` publica solo (GitHub Actions → Pages), en menos de un minuto.
- En local: `npm run dev` (http://localhost:4321/; si el puerto está ocupado, `npx astro dev --port 4322`. Ojo: un `astro preview` viejo en 4321 sirve la versión compilada, no los cambios) · `npm run build` · `npx astro preview`.

## Decisiones tomadas (no reabrir sin el cliente)

- Es una demo pero construida como la web final; destino: lossantanales.com.
- Objetivo principal: SEO local («restaurante Guadarrama», «sierra de Guadarrama», comuniones, terraza).
- Reservas solo por teléfono (918 54 28 15). Sin formulario ni sistema de reservas.
- No mostrar reseñas ni puntuaciones hasta que el cliente lo confirme. El Solete se muestra desde el 23 dic 2026 (solo texto y enlace, decisión del usuario; falta el visto bueno del cliente).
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
8. (Quitado el 21 dic: ahora solo modo oscuro.) Modo día / noche: botón sol/luna en la cabecera; sigue el modo del sistema y recuerda la elección (`localStorage`). Colores en `global.css` (`:root` noche, `[data-theme='light']` día). Portada, sierra y cabecera transparente van siempre en oscuro (`.on-dark`) porque están sobre foto. Logo negro en modo día.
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

## Cabecera y página de la bodega (21 dic 2026, en local hasta «súbelo»)

- Orden de la cabecera, el pie y el menú móvil (`nav` en `site.ts`): Espacios, Bodega, Carta, Grupos, Cómo llegar.
- Bodega en página propia `src/pages/bodega.astro` (`/bodega/`): lista de vinos, enlace «Ver la carta», foto de la mesa del salón con copas y JSON-LD `Menu` propio. Quitada de la carta (sección, estilos y JSON-LD); el índice de la carta y La carta del inicio enlazan a `/bodega/`; la redirección `/nuestra-bodega` va a `/bodega/`.
- Carta: título «Carta · Los Santanales, restaurante en Guadarrama», descripción sin vinos.
- Con 5 enlaces la cabecera no cabía a 900 px (ya antes «Cómo llegar» se partía en dos líneas): ahora el menú completo sale desde 64em (1024 px; la barra de llamar móvil sigue el mismo corte), el número junto a «Reserva» desde 80em (1280 px) y los enlaces no se parten (`nowrap`). Comprobado a 1023, 1024, 1100, 1279, 1280 y 1440 px.

## Menú, menú para grupos, página Nosotros y mapa con parking (21 dic 2026, en local hasta «súbelo»)

- **Decisión del cliente:** solo quiere mostrar el menú para grupos; nada de comuniones, bautizos, comidas de empresa ni Navidad. Esto deja fuera las búsquedas «comuniones / comida de empresa Guadarrama» del análisis SEO (no reabrir sin el cliente).
- Menú: Espacios, Bodega, Carta, Nosotros. Se probó Grupos como submenú de Carta y se descartó («se ve mal»).
- Grupos ya no es página: el menú para grupos es una banda con fondo propio al final de la carta (`carta/#menu-grupos`), en el índice de la carta, en el JSON-LD de la carta (`MenuSection`) y en el título y la descripción de la carta. `/grupos/` y `/eventos-y-comuniones/` redirigen ahí. El inicio («Menú para grupos») y Espacios («¿Venís en grupo?») enlazan ahí. La banda cabe en una pantalla en portátiles (1024×700 a 1920×1080).
- «Cómo llegar» pasa a «Nosotros» (`src/pages/nosotros.astro`): frase de la casa (del Claude Design), foto de la placa y los tres pilares de la web actual (ambiente, oferta, servicio); debajo, «Cómo llegar» (`#como-llegar`) con dirección, aparcamiento, horario, llamar y mapa. `/como-llegar/` redirige a `/nosotros/#como-llegar`; la barra de llamar y Contacto del inicio enlazan ahí. **La historia de la casa irá en Nosotros cuando la dé el cliente.**
- Mapa (`MapEmbed.astro`, también en el inicio): Leaflet + OpenStreetMap en vez del iframe de Google, con dos marcadores (restaurante y parking). Se carga solo al acercarse (sin cookies); ya no hay botón «Ver el mapa». Aviso legal actualizado.
- Parking: `site.parking`, el de la plaza de toros («Parking de La Sierra» en OSM, ~230 m). Confirmado por el usuario el 21 dic: es ese y es gratuito.

## Carta nueva (21 dic 2026, en local hasta «súbelo»)

- Fotos del cliente en `~/Documents/los santanales/carta nueva/` (carta impresa, cartel del menú para grupos y nota a mano de vinos por copas). Transcrito en `src/data/carta.ts` con precios (`precio`, `media` = ½ ración).
- Cambios: + Albóndigas a la jardinera, + Tiramisú (postre), Pijotas del Golfo de Cádiz, Sapito o pixín, Helados como sección propia (9 sabores), gambas ¼ y ½ kg en dos líneas. Menú para grupos sin cambios.
- Bodega ampliada: Ribera del Duero (12), Rioja (8), Toro, Bierzo, Madrid, Extremadura + las de antes; Gramona Benjamín. Zonas sin «D.O.» (la carta lo pone en todas, pero Castilla y León, Extremadura, Castilla-La Mancha y «Albariño» no lo son). Nueva sección «Vinos por copas» (tintos y blancos, sin precio por copa) en la página de la bodega.
- **Precios:** `mostrarPrecios` en `carta.ts` (ahora `false`). Con `true` se ven en la carta y la bodega (½ ración a la izquierda) y van como `offers` en el JSON-LD. Pendiente de decisión.
- Dudas para el cliente: ¿la página de vinos sigue tras «D.O. Bierzo · Pétalos» (la foto se corta ahí)? ¿Precio de los vinos por copa?

## Fotos nuevas (21 dic 2026, en local hasta «súbelo»)

- Fotos editadas de la sesión nueva en el Drive del usuario (carpeta compartida por enlace), descargadas a `~/Documents/los santanales/fotos nuevas/EDITADAS WEB/` (PLATOS, TERRAZA, BARRA ENTRADA, BODEGA Y VINOS; 67 fotos). Una de BODEGA Y VINOS se llama «Firefly_Gemini…» (generada o retocada con IA): no usar sin preguntar.
- Portada (prueba): `platos/pulpo-a-la-gallega.webp` (pulpo2, solo 1344×896: pedir el original a tamaño completo). La foto para compartir y el JSON-LD siguen con la barra antigua.
- Barra: las 11 fotos de BARRA ENTRADA en `src/assets/photos/barra/` (reducidas a 2400 px), lista en `src/data/fotos-barra.ts`. Carrusel nuevo `src/components/Slider.astro` (el del salón del inicio, sacado a componente): fila «La barra» del inicio y de Espacios, empezando por «barra entrada iluminada». Orden: iluminada, tirando cerveza, grifos (2), cañas, tomates, mesa alta. Sin fotos del exterior (cartel, fachada, puerta) por decisión del usuario. La de jamones con botellas es ahora la foto de Gastronomía del inicio.
- Terraza: 11 fotos de TERRAZA en `src/assets/photos/terraza/`, lista en `src/data/fotos-terraza.ts`; carrusel en la fila «Terraza interior» del inicio y de Espacios, empezando por `preview.webp`. Fuera por repetidas: «mesas y chimenea.jpg», «mesamantelliso.png» y «chimenea de fondo_mesa.jpg» (quitada por el usuario, muy parecida a la portada). Quedan 10.
- Bodega (`/bodega/`): «Vinos por copas» en dos columnas con la foto `bodega/vinos-mesa.jpg` a la derecha; al final, carrusel 16:9 (4:3 en móvil) con 6 fotos (vitrina, etiquetas, botellero, mesa; la escalera se quitó) en lugar de la foto de la mesa del salón. Sin usar las dos que parecen hechas con IA.
- Bodega (cambio): la foto de «Vinos por copas» es ahora `bodega/vina-tondonia.jpg` («Firefly_Gemini…», elegida por el usuario; avisado de que la etiqueta tiene textos inventados por la IA). `vinos-mesa.jpg` pasa a ser la primera del carrusel (7 fotos).
- Móvil: la barra de llamar a todo el ancho (con botón de mapa) se cambió por un botón flotante «Reserva» granate, abajo a la derecha, siempre visible (también sobre la portada). La caja de la portada sube `--callbar` (72 px) para no quedar tapada. Ya no hay atajo al mapa en la barra.
- Carta: 11 platos con foto al pulsar (como las ostras), en `src/assets/photos/carta/`: combinado de la casa, jamón ibérico, anchoas, flores de alcachofa, pulpo, sepia, puerros, carrillera, oreja, mollejas, chuletón. También van como `image` en el JSON-LD (las ostras no: su foto es provisional de Wikimedia). Sin usar de PLATOS: langostinos fritos, cazón frito, almejas (no están en la carta), DSC07979 (plato sin identificar), queso1 (es jamón, lomo y queso, no tabla de quesos), pan, fotos de cortar jamón, «Chuleton retocado» y chuleton1 (repetidas).
- Siguiente con las fotos: platos (carrusel de Gastronomía y fotos al pulsar un plato), ostras.

## Solo modo oscuro y Gastronomía nueva (21 dic 2026, en local hasta «súbelo»)

- **Decisión:** la web solo tiene modo oscuro. Quitados el botón sol/luna, el script que elegía modo (y `localStorage`), los colores `[data-theme='light']` de `global.css` y los logos negros de cabecera, panel y pie. Los archivos `logo-negro.png` siguen en `src/assets/brand/` por si se necesitan.
- Gastronomía (inicio): ya no es foto de fondo con velo. Dos columnas en la rejilla de la página (texto + «Ver la carta» a la izquierda, foto de jamones a la derecha) y el carrusel de platos debajo, en su fila. En móvil: texto, foto y carrusel.
- Carrusel de platos (21 dic): fotos nuevas, primero el marisco (el cliente quiere destacarlo: es lo que más margen deja): langostinos fritos, pulpo, almejas, sepia, anchoas; después jamón, chuletón, alcachofas, puerros. Tarjetas 4:3 de máx. 460 px con el nombre del plato debajo. **Langostinos fritos y almejas no están en la carta impresa: confirmar con el cliente** (¿fuera de carta?). Las fotos antiguas de `platos/` (solomillo, ensaladas, postres) ya no se usan.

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

## SEO centrado en el marisco (21 dic 2026)
- Petición del usuario: el marisco es lo que más beneficio da; la web y el SEO deben destacarlo. Todo sale de la carta (ostras Gillardeau, gambas, zamburiñas, pulpo, romanitas de cigala, pescado de temporada).
- Inicio: title «Los Santanales · Marisco e ibéricos en Guadarrama, Madrid»; description con marisco; h1 oculto «…restaurante de marisco e ibéricos en Guadarrama»; h2 de bienvenida «Marisco, ibéricos y cocina de producto / en el corazón de Guadarrama»; Gastronomía y «La carta» reescritos con el marisco delante.
- Carta: title «Carta de marisco e ibéricos · Los Santanales, Guadarrama»; description y entradilla con marisco primero.
- JSON-LD Restaurant: `description` nueva y `servesCuisine` empieza por Marisco, Pescados.
- Ideas pendientes: foto de Gastronomía sigue siendo los jamones (la pidió el usuario); ficha de Google Business con categoría «Marisquería» como secundaria (lo decide el cliente).
- Nosotros (21 dic): la foto de la placa pasa a carrusel 4:3 con el exterior: cartel de la fachada, fachada de noche, puerta y placa (archivos en `photos/barra/`). Las fotos nuevas tienen luces y árbol de Navidad: si molestan fuera de temporada, cambiar el orden o quitarlas.
- Nosotros (21 dic): textos con marisco: entradilla «Restaurante de marisco e ibéricos en el centro de Guadarrama…», pilar «Nuestra oferta» con ostras, gambas y zamburiñas, description SEO con marisco y aparcamiento gratis.
- Fotos en grande (21 dic): `src/components/Lightbox.astro` (en Base, una por página). Se abre pulsando la foto de cualquier `Slider` (botón transparente `.sl-zoom` + icono «expand» en la esquina, que con ratón solo aparece al pasar por encima) y las fotos del carrusel de platos del inicio. Foto entera sin recortar (máx. 2000 px, versión `getImage`), pie con el alt o el nombre del plato, contador, flechas, teclado ←/→, Esc, pulsar fondo o deslizar hacia abajo cierra, deslizar a los lados cambia. Al cerrar, el carrusel se queda en la última foto vista. La ventana de platos de la carta sigue siendo la suya.
- **Subido** (commit 2d9fbc7, 21 dic 2026), despliegue correcto. Fuera del commit, a propósito: METRICAS-ANTES.md, scripts/ y .impeccable/config.json.
- (21 dic, tras la subida) Quitada la foto de los puerros confitados (carta y carrusel de platos; archivo borrado). Botón de reservar del móvil más sutil: píldora de 48 px con icono de teléfono y «RESERVAR» (el usuario pidió la palabra), cristal oscuro (ink 82 % + blur) con filo granate; se vuelve granate al pulsarlo. Ojo: no poner `-webkit-backdrop-filter` a mano junto al estándar: el minificador se queda solo con el prefijado y Chrome pierde el desenfoque. Sigue siempre visible abajo a la derecha. Sin subir.
- Bienvenida del inicio (entre portada y Espacios), texto del usuario: título «Los Santanales · Gastronomía en la Sierra de Guadarrama»; párrafo «La esencia de nuestra cocina reside en el respeto por el buen producto. Una cuidada selección de mariscos, pescados, carnes y embutidos, donde la materia prima y la tradición marcan cada detalle. Un homenaje a la buena mesa.» (pulido para no repetir «calidad» y «tradición gastronómica»). Sale la frase de Siete Picos y La Jarosa.
- Pie en el móvil (21 dic), estructura según un ejemplo del usuario (pie de otro restaurante): columna centrada con logo, menú en mayúsculas espaciadas (página actual en blanco, resto atenuado, en una línea hasta 360 px), línea fina, dirección / horario / teléfono en pequeño sin rótulos, redes, «Aviso legal y privacidad» y ©. En escritorio igual que antes, salvo que «Aviso legal» pasa junto al © (y el menú del pie marca la página actual).
- Espacios (21 dic): textos reescritos al estilo de la competencia (restaurantesala.com/ambientes: ~50 palabras por espacio, para qué sirve, platos y bebidas concretos, preguntas cortas, cierre breve y enlace). Barra → «Ver la bodega»; Salón → «Menú para grupos»; Terraza → «Ver la carta» (cambiado a petición del usuario). Entradilla: «Tres ambientes y una misma forma de entender la buena mesa…». Todo sale de la carta y las fotos; «lejos del ruido de la calle» y «luz cálida» son descriptivos (confirmar con el cliente si molesta).
- Galería de Espacios (21 dic): fotos nuevas — puerta de entrada, terraza iluminada (la grande), tirando una caña, vitrina de vinos, jamones con el botellero. Las antiguas (placa, salón comedor, cañas, terraza interior, mesa de terraza) ya no se usan aquí. Las fotos de la galería no abren la ventana grande (solo los carruseles).
- Carta en bloques desplegables (21 dic): `<details>` nativos — Comida (entrantes, ensaladas, entrantes calientes, pescados, carnes; con índice lateral), Postres (postres y helados), Menú para grupos (nota, botón de reservar y lista); y una fila «Bodega» que enlaza a /bodega/. Empiezan cerrados; círculo + que gira a −; despliegue animado (::details-content, Chrome/Edge; en otros se abre al instante). Un ancla (#carnes, #postres, #menu-grupos…) abre su bloque sin animación y baja hasta él (probado también /grupos/ → #menu-grupos). Apartados ahora h3. Google sigue leyendo todo (contenido en el HTML).
- Espacios: título «Nuestros espacios».
- Salón comedor (Espacios), enfocado a grupos según la propuesta 2 de una captura de ChatGPT del usuario: «Un espacio con encanto para celebrar ocasiones especiales y compartir buenos momentos alrededor de la mesa, en familia o con amigos. Mesas vestidas y un servicio atento a cada detalle. ¿Venís en grupo? Tenemos un menú pensado para compartir: entrantes, chuletón…, postres caseros, bebida y café.»
- Portada: foto del hero = `platos/gambas-hero.jpg` («fotos nuevas/gambas.png», 1024×1024; algo blanda a pantalla completa y con aspecto de foto de banco/IA: pedir original grande o confirmar que es del restaurante). La del pulpo queda sin usar.
- Carta en cuadrados (21 dic, sustituye a la lista desplegable): 4 cuadrados (01 Comida «Marisco, pescados y carnes», 02 Postres, 03 Menú para grupos, 04 Bodega → /bodega/); 4 en fila en escritorio, 2×2 en móvil (4:5 y sin número bajo 600 px). Pulsar uno abre su panel debajo a todo el ancho (uno a la vez; pulsar el abierto lo cierra); el cuadrado activo queda con borde granate y el + pasa a −. Paneles con `hidden="until-found"` (Ctrl+F abre el panel; Google lee todo). Anclas #carnes, #postres, #menu-grupos y /grupos/ abren su panel. Títulos de los cuadrados alineados (subtítulo con alto fijo).
- Cuadrados de la carta con foto de fondo (oscurecido degradado de abajo arriba, acercamiento suave al pasar el ratón, tinte granate en el abierto): Comida = pulpo, Postres = postre a la plancha (foto antigua 720×300: blanda, provisional hasta tener fotos de postres), Menú para grupos = salón comedor, Bodega = vitrina de vinos.
- Carta, menú según referencia del usuario (captura de otro restaurante: dos paneles altos con foto y botones apilados; sustituye a los cuadrados): «La cocina» (foto chuletón; botones Carta / Postres / Menú para grupos, que muestran su sección debajo; Carta seleccionada al entrar, botón activo oscuro con filo blanco, el resto claros translúcidos) y «La bodega» (foto Tondonia; Vinos por copas → /bodega/#copas, Carta de vinos → /bodega/#vinos; anclas nuevas en bodega.astro). Paneles de 640 px (caben en pantalla); en móvil uno debajo de otro. Títulos de sección: Carta, Postres y helados, Menú para grupos.
- **Carta (decisión final del 21 dic):** la página vuelve a estar como en el commit 2d9fbc7 (lista con índice lateral + banda del menú para grupos); se descartan lista desplegable, cuadrados y paneles-pestaña. En su lugar, al final (sustituye la foto de los jamones), sección «La carta en PDF» con dos paneles con foto según la referencia del usuario: La cocina (chuletón) → Carta / Postres / Menú para grupos; La bodega (Tondonia) → Carta de vinos. Cada botón abre un PDF en pestaña nueva.
- PDF: `public/pdf/los-santanales-{carta,postres,grupos,vinos}.pdf`, generados desde los moldes `src/pages/imprimir/[doc].astro` (A4, blanco, logo negro, rótulos granate; noindex y fuera del sitemap) con `tools/pdf.mjs`. **Cada vez que cambie la carta:** `npm run build`, con `astro preview` en marcha `npm run pdf`, y otra vez `npm run build`. Respetan `mostrarPrecios` (ahora sin precios). Carta 3 páginas; el resto 1.
- Bodega: anclas `#copas` y `#vinos` en sus secciones.
- Carta: selector «Carta | En PDF» bajo la entradilla (caja partida como «Reserva | teléfono»; la opción elegida en blanco). Carta en texto por defecto; «En PDF» muestra los dos paneles de PDF en su lugar (ya no al final). `/carta/#pdf` abre directamente la vista PDF; el resto de anclas abren la carta en texto. Vista oculta con `hidden="until-found"` (Google y Ctrl+F siguen viendo los platos). Patrón de pestañas accesible (role tab, flechas).
- Portada (prueba): hero = `platos/gambas-plato-blanco.jpg` («fotos nuevas/gambas plato blanco.png», 1264×842, sin ampliar). La de las gambas sobre pizarra (`gambas-hero.jpg`) queda sin usar.
- Portada: vuelta a `gambas-hero.jpg` (gambas en pizarra); se borra `gambas-plato-blanco.jpg`. Carta en PDF: panel «La cocina» con `platos/zamburinas.jpg` («fotos nuevas/zamburiña.jpg», 6024 px reducida a 2400, encuadre 45% 62%); el chuletón ya no se usa ahí.
- Carta en PDF: los botones de los paneles usan ya las clases de la web (`.btn` con contorno blanco y velo oscuro, los cuatro iguales; el usuario no quiere Carta en granate). Fuera los botones claros de la referencia.
- Bodega: entradilla del usuario «Una gran selección de vinos elegidos para maridar y realzar cada uno de nuestros platos.» (sale la lista de Ribera, Rioja, blancos, cava y champagne).

## Ajustes del 23 dic 2026 (publicados)

- Menú lateral del móvil translúcido: panel `color-mix(--ink 38%)` con `backdrop-filter: blur(22px)` (sólido si el móvil pide menos transparencias) y velo de fondo al 25 % (antes 55 %). En `Header.astro`.
- Gastronomía (inicio), revertido el mismo día: fuera las romanitas de cigala; quedaba «Gambas y zamburiñas a la plancha, pulpo a la gallega u ostras Gillardeau. Y los platos de siempre…». La descripción SEO de la carta sigue diciendo «cigalas» (las romanitas siguen en la carta).
- Servidor de desarrollo: el bueno está en el puerto 4331; el 4321 es un `astro preview` viejo.
- Tipografías hechas (ver abajo). **Pendiente:** cambiar algunas fotos (el usuario dirá cuáles).

## Tipografía de títulos y PDF nuevos (23 dic 2026, publicado)

- Títulos en Allura (`@fontsource/allura`, agrandada con `size-adjust: 145%` en `global.css`); textos, rótulos en mayúsculas y aviso legal siguen en Montserrat. `DESIGN.md` actualizado. Títulos de los espacios del inicio algo más grandes.
- Gastronomía (inicio): vuelve el texto con las ostras al principio y las romanitas de cigala.
- PDF: salen de la carta del cliente (`~/Documents/los santanales/carta-los-santanales.pdf`, A5, 8 páginas) con `tools/dividir-carta.py`: carta (1-4), postres (5), vinos (6-7, con portada «Carta de vinos») y grupos (8). Páginas renumeradas y nota de alérgenos añadida en carta (breve) y postres (completa). Sustituye a `tools/pdf.mjs` y `/imprimir/*`, que quedan en desuso.
- **Decisión:** los PDF se abren en pestaña nueva, sin visor ni popup (mejor en móvil; para el SEO da igual).
- Si cambia la carta: PDF nuevo del cliente y `npm run pdf -- "ruta.pdf"` (necesita `pip install pymupdf fonttools brotli`).

## Web en inglés (publicada el 23 dic 2026)

- Páginas propias en `/en/`: `/en/`, `/en/menu/`, `/en/wines/`, `/en/spaces/`, `/en/about/`, `/en/legal-notice/`. Cada página existe una sola vez en `src/views/`; `src/pages/` y `src/pages/en/` solo la llaman.
- Traducciones en `src/i18n/en.ts` (la clave es el texto en español). **Al cambiar o añadir un texto o un plato hay que añadir su traducción**: si falta, `npm run build` falla y dice cuál.
- Selector EN/ES en la cabecera y en el menú del móvil; lleva a la misma página en el otro idioma. Sin redirección automática por idioma (perjudica al SEO). `hreflang`, `og:locale`, datos estructurados y mapa del sitio en los dos idiomas.
- Carta en inglés: debajo de cada plato va su nombre en español, para pedirlo. PDF en inglés (`menu`, `desserts`, `group-menu`, `wine-list`) con el mismo diseño: los genera el mismo `npm run pdf` con las traducciones de `en.ts`. **Si cambia una traducción de la carta, hay que volver a generarlos.**
- Pendiente de revisar con el cliente: traducción de alérgenos y de carrillera (¿cerdo o ternera?), cabeza de jabalí, pargo, sapito o pixín y zamburiñas.

## Auditoría SEO, competencia y reconocimientos (23 dic 2026) — pendiente de decidir con el usuario

**EMPEZAR AQUÍ LA PRÓXIMA SESIÓN: poner las fotos nuevas (las pasa el usuario) y ajustar lo que falta.** Cambios de esta tanda publicados el 23 dic 2026, por decisión del usuario:
- 1) Título del Inicio: «Los Santanales · Restaurante en Guadarrama» (el usuario no quiere «de marisco» ahí).
- 2) h1 más concretos: probados y **descartados por el usuario**; se quedan «La carta», «La bodega», «Nuestros espacios» y «Nosotros». No volver a proponerlos.
- Pie: enlace «Solete Guía Repsol 2023» bajo el logo, en todas las páginas (dirección en `site.soleteUrl`).
- 5) Nosotros: sección «Han hablado de nosotros» con Solete 2023 (texto y enlace, sin logo), El Español y Guía del Ocio. Publicado; sigue pendiente: visto bueno del cliente al Solete (también sale en el pie) y abrir a mano los enlaces de Repsol y Guía del Ocio (no se dejan comprobar de forma automática; El Español sí, correcto).
- Todo en español e inglés. Quedan sin hacer 3) página de grupos y 4) preguntas frecuentes.

- Bodega: el carrusel final pasa a galería (las mismas 7 fotos: una grande, dos verticales y cuatro pequeñas; 2 columnas en móvil); cada foto se abre en grande.
- Bienvenida del inicio: «Somos un restaurante familiar y la esencia de nuestra cocina…» (en inglés, «family restaurant»).

Documento completo con tareas para marcar (Claude Docs): https://claude.ai/artifact/1hr4XVaKNnozGXpk88iCGK

- Estado: inglés y PDF en inglés publicados (commit 5bc21af). De la auditoría: ver arriba.
- Los cinco cambios propuestos para la web: 1) «restaurante» en el título del Inicio; 2) h1 más concretos en Carta, Bodega, Espacios y Nosotros; 3) página propia para grupos; 4) preguntas frecuentes; 5) Solete en texto con enlace (sin logo) y prensa, con el visto bueno del cliente.
- Todo texto nuevo necesita su traducción en `src/i18n/en.ts`. También quedan por cambiar algunas fotos (el usuario dirá cuáles).


- **Solete Guía Repsol (2023):** confirmado en prensa (Guía del Ocio 3-abr-2023, El Español 13-abr-2023) y sale una ficha en guiarepsol.com (`/es/fichas/solete/los-santalanes-331811/`; no se pudo abrir de forma automática, comprobar a mano que sigue activa). Falta: visto bueno del cliente y permiso/archivo oficial del distintivo (900 400 505). Sin permiso: solo texto con enlace, no el logo.
- No encontrados: Michelin, premios de tapas ni sello del Parque Nacional. BuenSolete (sostenibilidad): convocatoria hasta el 25 mar 2027, según el buscador.
- No poner notas de reseñas (TripAdvisor 3,6-3,8 con ~33 opiniones) ni `aggregateRating`: Google no muestra estrellas de reseñas propias.
- Web: al título del Inicio en español le falta «restaurante»; h1 genéricos en Carta, Bodega, Espacios y Nosotros; grupos sin página propia; sin preguntas frecuentes; falta el número de la calle y `priceRange`; la demo de github.io es indexable (al pasar al dominio, quitarla o redirigirla).
- Competencia: Sala (web con blog de gambas, 11.371 opiniones en GastroRanking), La Chimenea (también Solete), Ruge, Carande. Los Santanales no sale en la categoría «marisco» de GastroRanking ni en Con Mucha Gula o Viajeros Ocultos.

## Fotos nuevas, Gastronomía, La carta e historia (publicado el 24 dic 2026)

- Fotos del usuario en `~/Documents/los santanales/PLATOS/` y, suelta, `Firefly_quita las velas. 861789.png`.
- Portada: `platos/pulpo-hero.jpg` (pulpo a la gallega; sustituye a `gambas-hero.jpg`).
- Barra: la primera foto pasa a `barra/barra-iluminada.jpg` (sin velas); fuera la 7 (mesa alta). Quedan 6.
- Terraza: fuera la 3 (`terraza-iluminada`, sigue en la galería de Espacios) y la 8 (`mesa-detalle`). Quedan 8. La antigua 6 (rincón), ahora 5, reencuadrada más arriba (`pos` 50% 32%).

- Salón comedor: carrusel nuevo de 5 fotos en Inicio y Espacios (`src/data/fotos-salon.ts`; carpeta «SALON», orden del usuario 1, 2, 6, 3, 4).
- Textos de los espacios: los mismos en Inicio y Espacios, en un solo sitio (`src/data/textos-espacios.ts`). El del salón, nuevo a petición de la socia del usuario: «Nuestro espacio más íntimo. El salón principal, en la planta de arriba…».

- Salón: solo hay uno; el texto con «salón principal» lo ha dado por bueno el usuario.
- Gastronomía (inicio): carrusel con 19 platos por categorías (`src/data/fotos-platos.ts`): Marisco y pescado 6, Ibéricos y embutidos 4, Platos de siempre 4, Carnes 5. Índice encima que salta a cada categoría y se marca solo al deslizar. Solo platos de la carta impresa: salen langostinos fritos y almejas. Fuera también los puerros (quitados el 21 dic).
- La carta (inicio), en prueba: foto de la mesa fija a pantalla completa (`position: fixed` recortada con `clip-path` en `.menu-band`) y caja oscura centrada que pasa por encima. Con «reducir movimiento», la foto se desplaza normal.

- Bodega: fuera de la galería la 1 (`vinos-mesa`) y la 7 (`vinos-mesa-2`); quedan 5, con rejilla nueva (dos verticales a los lados, una ancha y dos pequeñas en medio).
- Nosotros: sección «Nuestra historia» (jamonería familiar → traslado → restaurante; datos del usuario, sin fechas) con la fachada entera y el árbol de Navidad; esa foto sale del carrusel de debajo (quedan 3). Cambiarla pasada la Navidad si molesta.

## Pendiente para la próxima sesión (21 dic 2026)
- Confirmar con el cliente: langostinos fritos y almejas (salen en el carrusel de platos pero no en la carta impresa); origen y derechos de la foto de la portada (gambas en pizarra, 1024 px, parece de banco/IA) y de `bodega/vina-tondonia.jpg` (IA, etiqueta inventada); «lejos del ruido de la calle» y «luz cálida» en Espacios.
- Fotos que faltan: postres (la del cuadro/antiguas 720×300), salón comedor nuevo, fachada sin decoración navideña, original grande de la portada.
- Decisión abierta: mostrar precios (`mostrarPrecios`). Si cambia la carta, regenerar los PDF (`npm run pdf`, ver arriba).
- Ideas ofrecidas sin respuesta: galería de Espacios abriendo la ventana grande; foto de Gastronomía (jamones) por una de marisco; ficha de Google Business con categoría «Marisquería».
