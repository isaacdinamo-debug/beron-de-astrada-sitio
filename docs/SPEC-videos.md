# Encargo: subir los capítulos 1 y 2 al sitio en una versión superliviana

El dueño quiere los dos capítulos en el sitio, con copias **superlivianas**. El sitio vive en el repo `/Users/isaac/Documents/Genaro Beron de Astrada/sitio/` y se publica solo en GitHub Pages (https://isaacdinamo-debug.github.io/beron-de-astrada-sitio/) con cada push a `main`. No toques nada fuera de `sitio/`, salvo leer los renders. Español rioplatense neutro y **ninguna mención a IA**.

## Fuentes
Los renders finales recortados, con música, voces y subtítulos quemados: `/Users/isaac/Documents/Genaro Beron de Astrada/produccion/animatic-ae/render/cap1_hijo_de_la_viuda.mp4` (6:09) y `cap2_lo_que_se_reclama.mp4` (7:18), con sus `.srt` al lado.

## 1. Copias superlivianas
- Con ffmpeg: H.264 en MP4, `-movflags +faststart`, **854×480** (o 640×360 si hace falta para el tamaño), 24 fps y perfil `main`. Son dibujos a lápiz con poco movimiento, así que se comprimen muy bien: usá CRF alto (de 30 a 32) con `-preset slow` y `-tune stillimage` o `animation`, el que dé mejor resultado. Audio AAC estéreo de 80 a 96 kbps, para que la música no se arruine.
- **Objetivo: menos de 25 MB por capítulo** (idealmente unos 15 MB). Ningún archivo puede superar los 50 MB: GitHub avisa a partir de 50 y rechaza los de más de 100.
- Los subtítulos ya vienen quemados. Verificá que se sigan leyendo bien a 480p (mirá un par de cuadros con texto). Además, copiá los `.srt` convertidos a `.vtt` como pista de subtítulos opcional, **apagada por defecto**, para no duplicar los quemados. Si te parece mejor no ofrecerla, explicá por qué.
- Un póster JPG liviano por capítulo, de unos 100 KB, sacado de un cuadro representativo.

## 2. En el sitio
- Una sección **«La serie»** en el menú, con una página que presente la serie «La decisión de Genaro» y los dos capítulos: título, duración, sinopsis breve (escribila a partir de los datos de cada capítulo), el video con `<video controls preload="none" poster=…>` y los créditos básicos. Presentalos como **«versión storyboard animado»** o «avance de producción», con naturalidad y sin sonar a beta, para que el público no los tome por el corte final.
- En la página de cada capítulo, o en la misma página, un recuadro breve de «Historia y ficción»: qué es documentado y qué es recreación, en tres o cuatro líneas, tomado de las evidencias del guion.
- En el Inicio, reemplazá o complementá el teaser con un acceso a «La serie» y al capítulo 1.
- Open Graph propio para la página de la serie (imagen a lápiz de 1200×630).
- Los videos van en `public/media/` y los pósters en `public/img/`, gobernados por datos en `content/` (`content/serie.json` o similar), para que sumar el capítulo 3 sea agregar un registro.

## 3. Cierre
Construí, revisá en local (que el video arranque, se pueda adelantar y tenga sonido), hacé commit y push (mensaje en español, terminado en `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`), esperá el workflow de Pages con `gh run watch` y verificá en el sitio publicado que los videos respondan 200 y se reproduzcan. Abrí la página publicada con `open`. Informá en 6 líneas: el peso y la resolución de cada video, cómo se leen los subtítulos, el enlace de la página de la serie y cualquier límite de GitHub que convenga tener en cuenta para los próximos capítulos.
