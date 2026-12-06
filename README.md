# Los Santanales de Casado — web

Web oficial del restaurante Los Santanales (Guadarrama, Sierra de Madrid). Astro estático, sin JavaScript de framework.

## Desarrollo

```sh
npm install
npm run dev      # http://localhost:4321
npm run build    # genera dist/
```

## Dónde se edita el contenido

- Datos de la casa (teléfono, dirección, horario, redes): `src/data/site.ts`
- Carta: `src/data/carta.ts`
- Fotos: `src/assets/photos/` (procedencia en `CREDITOS.md`)

## Pendiente del cliente

- Fotos propias: barra, salón, terraza, platos (hay huecos marcados «Foto · …»).
- Carta definitiva (platos y, si se quieren mostrar, precios).
- Historia de la casa y año de apertura.
- Logo en vectorial (SVG); ahora es PNG de 780 px.
- Reconocimientos (Solete Repsol, reseñas): no se muestran hasta que el cliente lo confirme.

## Publicación

`.github/workflows/deploy.yml` publica en GitHub Pages en cada push a `main`. Para el dominio final, cambiar `SITE_URL` y `BASE_PATH` en el workflow y añadir el dominio en Settings › Pages.
