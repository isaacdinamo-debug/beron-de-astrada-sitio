# El héroe olvidado · sitio

Sitio de *El héroe olvidado*, el proyecto sobre Genaro Berón de Astrada: los dos tomos, la serie «La decisión de Genaro» y las fuentes. Vive dentro de la carpeta del proyecto (`Genaro Beron de Astrada/sitio/`), con historial propio: el repo del proyecto lo ignora.

## Estado

**Etapa 1 (presentación): prototipo navegable, sin publicar.** Inicio, Quién fue Genaro, Libros, El proyecto y Redes y contacto, con un teaser del animatic a lápiz.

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
| `public/` | Imágenes y video que se copian tal cual (`img/`, `media/`). |
| `src/` | Estilos y el conversor de Markdown. |
| `scripts/build.mjs` | El script que arma el sitio: lee `content/` y escribe `dist/`. |
| `infra/` | Workflow de publicación, desactivado hasta que se active. |

En las páginas, `{{teaser}}`, `{{cronologia}}`, `{{libros}}`, `{{redes}}`, `{{suscripcion}}`, `{{contacto}}`, `{{accesos}}` y `{{portada}}` insertan piezas armadas con los datos JSON. Todo lo que dice `TODO` falta completarlo.

## Publicación automática

Está preparada y **sin conectar**. Recomendado: Cloudflare Pages conectado al repo (gratis con repos privados), con `node scripts/build.mjs` como comando y `dist` como carpeta. Desde entonces, cada `git push` a `main` publica solo. Detalle en `docs/publicar.md`.

## Materiales de base

En las carpetas hermanas: `../docs/` (Brújula creativa), `../libros/`, `../analisis/` y `../produccion/` (storyboards y animatic, de donde salen las imágenes y el teaser).
