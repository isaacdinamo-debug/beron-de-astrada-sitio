<p class="volanta">Brief · etapa 1 · 1 de diciembre de 2026</p>

# El héroe olvidado: sitio, etapa 1 (presentación)

Este brief fija qué tiene que lograr la primera etapa del sitio, qué contiene cada página, cómo se ve y suena, qué requisitos cumple y cómo se aprueba. Lo acompaña un prototipo navegable en este mismo repo (`content/`, `scripts/`, `public/`). Base: la Brújula creativa, el análisis del sitio (`analisis/analisis-sitio.html`), el dossier histórico del proyecto y las decisiones del dueño del 1/12/2026.

## 1. Objetivo

Que los correntinos **conozcan y sientan** la historia de Genaro Berón de Astrada. La etapa 1 abre la casa: presenta el proyecto, los dos libros y la serie, y empieza a juntar una comunidad (redes y suscripción) para los estrenos.

- **Marca paraguas:** *El héroe olvidado*, el título de los libros, con el acuerdo de sus autores.
- **Serie audiovisual:** «La decisión de Genaro».
- **Principio rector:** la historia aporta el rigor; el cine aporta la experiencia; Corrientes aporta el sentido.

## 2. Públicos

| Público | Qué busca | Qué le da la etapa 1 |
|---|---|---|
| Correntinos en general | Emoción, orgullo, algo para compartir | La promesa, el teaser y las redes |
| Lectores | Profundizar | Los dos tomos, sus autores y dónde comprarlos |
| Docentes y estudiantes | Datos confiables | Biografía breve con la fuente de cada dato |
| Investigadores y aficionados | Fuentes y debate | Estados de cada dato, «Historia y ficción» y un canal de correcciones |
| Instituciones y prensa | Saber quién está detrás | El proyecto y el contacto |

## 3. Mensajes clave

1. **Corrientes eligió.** En 1839 una provincia sostuvo su reclamo hasta Pago Largo, y su gobernador lo pagó con la vida.
2. **Esta historia es tuya.** No es una historia lejana: es parte de la identidad correntina y argentina.
3. **Con las fuentes a la vista.** Decimos qué está documentado, qué se discute y qué es recreación.
4. **Libros, serie y más.** Dos tomos ya publicados y una serie a lápiz en camino.

## 4. Mapa de la etapa 1

| Página | Archivo | Contenido |
|---|---|---|
| Inicio | `index.html` | Ilustración de portada, la promesa en dos párrafos, el teaser del capítulo 1 (42 s de animatic a lápiz) y cuatro accesos a las secciones |
| Quién fue Genaro | `quien-fue-genaro.html` | Biografía breve (unas 520 palabras), línea de tiempo de 13 hitos con la fuente o el estado de cada uno, y el recuadro «Historia y ficción» |
| Libros | `libros.html` | Los dos tomos: título, autores, año, ISBN, páginas, público, sinopsis de la ficha, tapa y botones de compra |
| El proyecto | `el-proyecto.html` | Qué es el proyecto, quiénes somos (a completar), la serie «La decisión de Genaro» con su teaser y los créditos de los autores |
| Redes y contacto | `redes-y-contacto.html` | YouTube, Instagram y Facebook con el rol de cada uno, formulario de suscripción a los estrenos y contacto |
| En todas | | Cabecera con la marca y el menú; pie con un enlace a «Historia y ficción» |

**Fuera de esta etapa:** páginas por capítulo, detrás de escena, infografías, sección docente, documentales (etapas 2 a 4 del análisis).

### Reglas de contenido de «Quién fue Genaro»

- Solo hechos que el dossier marca con respaldo. Cada dato muestra su fuente o su estado: **respaldado**, **discutido** o **citado sin cotejar**.
- Lo discutido se presenta como discutido: el nacimiento (1804 o 1801), la fecha de la asunción (2, 12 o 14 de diciembre de 1837), los lanzazos (17 o 18).
- Nada de lo que recrean los tomos aparece como hecho. Donde los libros chocan con otras fuentes se dice (por ejemplo, la tumba).
- Berón se presenta como federal constitucionalista; no se usa la oposición «rojo federal contra celeste republicano».
- Rosas no se caricaturiza.

## 5. Tono

Épica merecida, no solemnidad constante. Frases cortas y concretas, en español rioplatense neutro, con el voseo de la contratapa del tomo 2 («¿vos qué harías?») para hablarle al visitante. Rigor visible sin tono de manual. Nada de «el héroe perfecto»: el orgullo nace de lo que Corrientes decidió y de lo que le costó.

## 6. Identidad provisoria

La identidad completa (logo, paleta, tipografías y piezas para redes) se desarrolla aparte. Esta es una identidad provisoria, coherente con el storyboard a lápiz.

- **Papel y grafito:** fondo papel `#fbfaf6`, texto grafito `#262626`, trazos `#b9b6ad`.
- **Acento:** el celeste de la divisa correntina (`#74acdf`), solo en líneas, filetes y foco; en texto, su versión oscura `#22618f`, que cumple el contraste AA. El blanco ya lo da el papel. No se usa el rojo punzó en esta etapa.
- **Tipografías:** *IM Fell English* (serif de época, de Google Fonts) para los títulos; la sans del sistema para el texto, que no descarga nada y se lee bien en cualquier celular.
- **Imágenes:** solo cuadros a lápiz de los storyboards, en escala de grises y comprimidos. No llevan rótulo sobre cómo se hicieron: el dueño decidió no rotularlo (1/12/2026).
- **Gesto gráfico:** bordes finos, sombras planas de papel y una línea celeste como volanta.

## 7. Requisitos

- **Sin rótulo sobre cómo se hicieron las imágenes.** El dueño decidió no rotularlo (1/12/2026): no hay aviso fijo ni etiquetas en las imágenes. El recuadro «Historia y ficción» sigue explicando qué es documentado y qué es recreación.
- **Accesibilidad:** HTML semántico, idioma `es-AR`, enlace para saltar al contenido, foco visible, textos alternativos descriptivos, contraste AA y video con controles, sin reproducción automática y con descripción. Pendiente: subtítulos del teaser.
- **Celulares primero:** se diseña para 360–390 px de ancho; el menú se desplaza en horizontal y la ficha de cada libro se apila.
- **Velocidad:** sitio estático sin JavaScript. Imágenes de 75 a 130 KB, carga diferida y el video sin precarga (`preload="none"`). Objetivo: menos de 600 KB en la primera vista sin el video y Lighthouse de 90 o más en rendimiento y accesibilidad.
- **Privacidad:** sin cookies ni seguimiento en esta etapa.
- **Indexación:** mientras sea prototipo, `noindex`. Se abre al publicar.

## 8. Automatización

La primera automatización es que **el sitio se actualice solo desde el repo**.

- Los contenidos son datos: páginas en Markdown (`content/paginas/*.md`) y datos en JSON (`content/sitio.json`, `libros.json`, `cronologia.json`).
- Un script propio, sin dependencias (`scripts/build.mjs`, Node 18 o más), arma `dist/`.
- **Por qué un script propio y no Astro o Eleventy:** son cinco páginas con piezas repetidas; un script de unas 400 líneas (armado y conversor de Markdown) alcanza, no hay que instalar paquetes, no hay dependencias que actualizar ni riesgos de cadena de suministro, se construye en menos de un segundo y cualquier servicio de publicación lo corre con solo Node. Si en la etapa 3 hacen falta imágenes responsivas automáticas o una línea de tiempo interactiva, conviene migrar a Astro, y el contenido en `content/` se reutiliza tal cual.
- **Publicación:** Cloudflare Pages, gratis aunque el repo sea privado. Cada `git push` a `main` reconstruye y publica. Está preparado y **sin conectar**; los pasos están en `docs/publicar.md`.

## 9. Pendientes (TODO)

- Enlace de Amazon Kindle de los dos tomos (los de Google Play Libros ya están) y la tapa del tomo 2 (no está entre las capturas; se muestra un marcador y la contratapa).
- Enlaces a YouTube, Instagram y Facebook.
- Servicio de suscripción y correo de contacto.
- «Quiénes somos»: personas y roles.
- Subtítulos del teaser.
- Registro del dominio (libres al 1/12/2026: `elheroeolvidado.com.ar`, `beronastrada.com.ar`, `berondeastrada.com.ar`).

## 10. Criterios para aprobar la etapa

1. Las cinco páginas existen, navegan entre sí y se leen bien en un celular de 360 px.
2. La biografía tiene entre 400 y 600 palabras y cada hito de la línea de tiempo muestra su fuente o estado; el dueño revisa que no haya recreación presentada como hecho.
3. Ninguna página rotula cómo se hicieron las imágenes (decisión del dueño, 1/12/2026) y el recuadro «Historia y ficción» está en «Quién fue Genaro».
4. Los datos de los libros coinciden con sus fichas (títulos, autores, años, ISBN) y los autores aprueban la página de Libros.
5. El teaser se reproduce en celular y computadora y pesa menos de 4 MB.
6. Cambiar un texto en `content/` y hacer `git push` actualiza el sitio publicado sin otro paso.
7. Todos los `TODO` están resueltos o aceptados explícitamente antes de abrir al público.
8. Lighthouse móvil: 90 o más en rendimiento, accesibilidad y buenas prácticas.
