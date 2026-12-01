# Encargo: brief y prototipo navegable de la etapa 1 del sitio «El héroe olvidado»

Escribí en español rioplatense neutro. Trabajá en el repo `/Users/isaac/Documents/Genaro Beron de Astrada/sitio/` (git propio, remoto privado `origin` en GitHub). **No modifiques nada fuera de `sitio/`.** Podés leer, sin cambiarlas, las carpetas hermanas `../docs`, `../libros`, `../analisis` y `../produccion`. Al terminar, hacé commit y push a `origin main`. El mensaje del commit va en español y termina con `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`. **No publiques el sitio en internet**: dejá todo listo para publicar, pero sin activarlo.

## Leé primero
- `sitio/analisis/analisis-sitio.html`: el análisis completo, el mapa del sitio, las etapas, el branding, las redes y la automatización.
- `../docs/Brujula_creativa_Beron_de_Astrada.md`: el documento rector.
- `../analisis/INFORME.md`: los datos editoriales de los tomos (autores, ISBN, años).
- `/Users/isaac/.orca/bots/genaro-bero-n-de-astrada/memory/dossier-beron.md` y la cronología resumida que contiene.

## Decisiones del dueño (1/12/2026)
1. **La marca paraguas lleva el nombre de los libros: «El héroe olvidado».** La serie audiovisual sigue llamándose «La decisión de Genaro».
2. El objetivo es que los correntinos conozcan y sientan su historia.
3. **Los autores de los dos tomos trabajan con el proyecto y están de acuerdo**: se pueden usar los títulos, las tapas y los enlaces de compra.
4. **Alcance de la etapa 1, presentación:** Inicio, Quién fue Genaro, Libros, El proyecto y Redes, más suscripción y contacto. Un teaser de la serie con un fragmento del animatic a lápiz.
5. Sitio estático dentro de este repo, preparado para GitHub Pages o Cloudflare Pages.
6. Dominio `.com.ar`.
7. Redes: YouTube, Instagram y Facebook.
8. El branding parte de la estética a lápiz: grafito sobre papel blanco. La identidad completa se desarrolla aparte; en esta etapa usá una identidad provisoria coherente con esa estética.
9. **La primera automatización es que el sitio se actualice solo desde el repo**: los contenidos van como datos (Markdown o JSON) y un `git push` reconstruye y publica.

## Entregables
1. **`docs/brief-etapa1.md` y `docs/brief-etapa1.html`** (HTML local, legible en el navegador): objetivo, públicos, mensajes clave, el mapa de la etapa 1 con el contenido de cada página, el tono, la identidad provisoria, los requisitos (accesibilidad, celulares, velocidad, aviso fijo de que las imágenes son ilustraciones generadas con IA y no documentos de archivo), la automatización y los criterios para aprobar la etapa.
2. **Un prototipo navegable**, con un generador de sitios estáticos sencillo y bien mantenido (Astro, Eleventy o un script propio sin dependencias; elegí y justificalo). Los contenidos van en `content/` como Markdown o JSON. Páginas:
   - **Inicio**: la promesa del proyecto, el teaser (un fragmento corto del animatic, de entre 30 y 45 segundos, sacado de `../produccion/animatic-ae/render/` con ffmpeg y comprimido para web, o un cuadro a lápiz si el video no sirve), y accesos a las demás secciones.
   - **Quién fue Genaro**: una biografía breve, de 400 a 600 palabras, más una línea de tiempo corta. **Usá solo hechos que el dossier marca como respaldados** y mostrá debajo de cada dato su fuente o su estado. Lo discutido se presenta como discutido, por ejemplo el año de nacimiento, 1804 o 1801. Nada de lo que es recreación de los tomos aparece como hecho. Agregá un recuadro «Historia y ficción» que explique cómo trabaja el proyecto.
   - **Libros**: los dos tomos, con título, autores, año, ISBN, una sinopsis breve tomada de su ficha y su tapa. La tapa del tomo 1 está en `../libros/Tomo 1 - El heroe olvidado/t1_001_portada.png`; buscá la del tomo 2 entre sus capturas y, si no está, usá un marcador claro. Los botones de compra llevan URLs provisorias marcadas como `TODO`, porque el dueño todavía tiene que pasarlas.
   - **El proyecto**: quiénes somos (con un marcador para completar), la serie «La decisión de Genaro» con su teaser y los créditos de los autores de los libros.
   - **Redes y contacto**: enlaces provisorios a YouTube, Instagram y Facebook, marcados como `TODO`, más un formulario de suscripción preparado para un servicio externo (sin conectarlo) y un contacto.
   - Pie fijo con el aviso sobre las imágenes con IA y un enlace a «Historia y ficción».
   Identidad provisoria: papel blanco, grafito, tipografía serif de época para los títulos y una sans legible para el texto. Como acentos, el celeste y blanco de la divisa correntina, con moderación. Usá los cuadros a lápiz de `../produccion/storyboard-flashback/img/` y `../produccion/storyboard-cap2-lapiz/img/`, copiando a `public/` solo los que uses y comprimidos. Todo tiene que funcionar bien en celulares.
3. **Automatización lista para activar**: un workflow de GitHub Actions o la configuración de Cloudflare Pages que reconstruya y publique con cada push a `main`, **desactivado o sin conectar**, y un `docs/publicar.md` que explique, paso a paso, qué tiene que hacer el dueño para activarlo y conectar el dominio. Tené en cuenta que el repo es privado: GitHub Pages en repos privados puede requerir un plan pago, así que recomendá la opción que corresponda.
4. **Dominio**: verificá si están libres `elheroeolvidado.com.ar`, `beronastrada.com.ar` y `berondeastrada.com.ar` (por ejemplo, con whois o la consulta pública de NIC Argentina). Informá el resultado y **no registres nada**.
5. `README.md` actualizado, con cómo previsualizar el sitio localmente.

## Al terminar
Construí el sitio y abrilo en el navegador (`open` sobre el `index.html` generado, o un servidor local si el generador lo necesita). Informá en 10 líneas: el generador elegido, las páginas, el peso del teaser, qué quedó como `TODO`, el resultado de los dominios y cómo se activa la publicación automática.
