# El héroe olvidado · sitio

Sitio de *El héroe olvidado*, el proyecto sobre Genaro Berón de Astrada: los dos tomos, la serie «La decisión de Genaro» y las fuentes. Vive dentro de la carpeta del proyecto (`Genaro Beron de Astrada/sitio/`), con historial propio: el repo del proyecto lo ignora.

## Estado

**Etapa 1 (presentación): publicada en GitHub Pages** (https://isaacdinamo-debug.github.io/beron-de-astrada-sitio/). Inicio, Quién fue Genaro, Libros, El proyecto, Redes y contacto y una página 404, con el avance del capítulo 1 subtitulado.

- Brief de la etapa: [`docs/brief-etapa1.md`](docs/brief-etapa1.md) (versión para el navegador: `docs/brief-etapa1.html`).
- Cómo publicarlo y conectar el dominio: [`docs/publicar.md`](docs/publicar.md).
- Análisis y etapas: [`analisis/analisis-sitio.html`](analisis/analisis-sitio.html).

## Previsualizar en tu computadora

Solo hace falta Node 18 o más. No hay que instalar paquetes.

```sh
node scripts/build.mjs        # construye el sitio en dist/
open dist/index.html          # abrirlo directamente en el navegador
```

O con un servidor local (recomendado para probar el video):

```sh
npm run dev                   # construye y sirve en http://localhost:8080
```

Para regenerar la versión HTML del brief después de editar el `.md`: `npm run brief`.

## Dónde está cada cosa

| Carpeta | Qué tiene |
|---|---|
| `content/paginas/*.md` | El texto de cada página (Markdown con un encabezado `---`). |
| `content/sitio.json` | Nombre, menú, redes, suscripción, contacto, teaser y enlace a «Historia y ficción». |
| `content/libros.json` | Los dos tomos: fichas, sinopsis, tapas y enlaces de compra. |
| `content/cronologia.json` | La línea de tiempo con la fuente y el estado de cada dato. |
| `content/serie.json` | La serie «La decisión de Genaro»: presentación, créditos y un registro por capítulo (video, póster, subtítulos, sinopsis, «Historia y ficción»). Sumar un capítulo es agregar un registro. La serie tiene cuatro capítulos: el 1 («El hijo de la viuda») y el 3 («Lo que se reclama») con video; el 2 y el 4 llevan `proximamente` (una línea de qué tratan) y se muestran como «Próximamente» hasta que tengan `video`. |
| `public/` | Imágenes y video que se copian tal cual (`img/`, `media/`). |
| `src/` | Estilos y el conversor de Markdown. |
| `scripts/build.mjs` | El script que arma el sitio: lee `content/` y escribe `dist/`. |
| `infra/` | Workflow de publicación, desactivado hasta que se active. |

En las páginas, `{{teaser}}`, `{{cronologia}}`, `{{libros}}`, `{{redes}}`, `{{suscripcion}}`, `{{contacto}}`, `{{equipo}}`, `{{accesos}}`, `{{portada}}`, `{{capitulos}}`, `{{serieVersion}}` y `{{destacadoSerie}}` insertan piezas armadas con los datos JSON.

**Lo que no está listo no se muestra.** Un dato vacío en `content/sitio.json` o `content/libros.json` oculta su pieza o la reemplaza por un texto amable, y al cargarlo aparece solo: las redes (`redes[].url`), la suscripción (`suscripcion.action` y `servicio`), el correo (`contacto.correo`), el equipo (`equipo`: lista de `{ nombre, rol, foto, fotoAlt }`) y las tiendas (`compra[].url`, por ejemplo Kindle). Cuando haya dominio propio, cambiá `urlPublica` (la usan las vistas previas al compartir) y poné `indexar` en `true` para que los buscadores lo indexen.

La imagen para compartir (`public/img/compartir.jpg`, 1200×630) sale de la portada de Pago Largo.

## Publicación automática

Cada `git push` a `main` publica solo en GitHub Pages con `.github/workflows/pages.yml` (`node scripts/build.mjs` y la carpeta `dist`). Detalle en `docs/publicar.md`.

## Materiales de base

En las carpetas hermanas: `../docs/` (Brújula creativa), `../libros/`, `../analisis/` y `../produccion/` (storyboards y animatic, de donde salen las imágenes y el teaser).

## Videos de la serie

Los capítulos van en `public/media/` en copias livianas (H.264, 854×480, 24 fps, perfil main, CRF 31, `-tune animation`, AAC 96 kbps, `+faststart`): unos 17 a 21 MB cada uno. Los subtítulos ya vienen en la imagen; el `.vtt` de al lado es una pista opcional, apagada por defecto. GitHub avisa con archivos de más de 50 MB y rechaza los de más de 100 MB, y Pages admite un sitio de hasta 1 GB.

```sh
ffmpeg -i capN.mp4 -vf "scale=854:480:flags=lanczos,format=yuv420p" -r 24 -c:v libx264 -profile:v main -preset slow -tune animation -crf 31 -c:a aac -b:a 96k -ac 2 -movflags +faststart public/media/capN-titulo.mp4
```
