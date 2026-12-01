# Encargo: pulir el sitio para que se sienta terminado (no beta)

El sitio está publicado en https://isaacdinamo-debug.github.io/beron-de-astrada-sitio/ (GitHub Pages; cada push a `main` publica solo). El dueño lo quiere compartir y pide pulirlo para que sea más agradable para una persona común: hoy tiene cosas de «instancia beta».

Trabajá en el repo `/Users/isaac/Documents/Genaro Beron de Astrada/sitio/` y no toques nada fuera de él. Español rioplatense neutro. **No vuelvas a poner ninguna mención a IA** (decisión del dueño).

## 1. Recorrido como visitante
Recorré el sitio publicado y el local, en computadora y en celular (por ejemplo, con Chrome sin interfaz a 1280 px y a 390 px de ancho), y hacé capturas «antes». Anotá todo lo que delate un sitio a medio hacer:
- marcadores y textos internos: «TODO», «pendiente», «provisorio», «(fragmento)», «Síntesis de la ficha…», notas para el equipo, referencias a archivos o decisiones;
- botones deshabilitados, enlaces vacíos, secciones con relleno, la suscripción sin conectar, redes sin dirección, «quiénes somos» vacío, el teaser sin subtítulos;
- problemas de lectura, jerarquía, espaciado, contraste, tamaño en celulares o imágenes pesadas.

## 2. Arreglos
- **Lo que no está listo no se muestra**, o se muestra de forma digna. Las redes sin dirección se ocultan y aparecen solas cuando se carga el dato. La suscripción, mientras no esté conectada, se reemplaza por un texto amable de «Próximamente: estrenos de la serie» o se oculta. Si «Quiénes somos» no tiene datos del equipo, escribí un texto institucional breve que no invente personas: el proyecto, su propósito y la colaboración con los autores de los libros. Que todo quede gobernado por datos en `content/`, como ya está pensado.
- **Textos para el público**: reescribí lo que suene a documento interno para que hable al visitante, con frases claras y cálidas en el tono de la Brújula: épica contenida, rigor visible y Corrientes en primera persona. En «Libros», una sinopsis breve de cada tomo para el lector, sin «fragmento».
- **Teaser**: si no tiene subtítulos, generalos a partir del audio (con whisper local si está disponible, o con los datos de las voces del cap. 1 en `../produccion/animatic-ae/datos/cap1.json`), o ponelo sin depender de ellos (con un póster y reproducción manual, nunca automática con sonido).
- **Pulido visual**: jerarquía tipográfica, espaciado y ritmo vertical, un pie de página prolijo, el menú en celulares, el estado del enlace activo y el foco visible. Que las portadas heroicas ya elegidas por el dueño se vean bien («Quién fue Genaro»: la carga en Pago Largo; «El proyecto»: «Entre su gente»). Imágenes en tamaños adecuados (`srcset` o tamaño único razonable, `loading="lazy"` fuera del primer pantallazo).
- **Para compartir**: `<title>` y descripción por página, imagen de vista previa para WhatsApp y redes (Open Graph y Twitter Card, 1200×630, tomada de una portada a lápiz), favicon, `theme-color` y una página 404 propia. Las rutas tienen que funcionar bajo `/beron-de-astrada-sitio/` (GitHub Pages) y también en la raíz para el futuro dominio.
- **Accesibilidad básica**: textos alternativos descriptivos (sin mencionar IA), contraste suficiente, un `lang="es"` y encabezados en orden.
- Mantené `noindex` mientras `indexar` sea `false` en `content/sitio.json`.

## 3. Cierre
- Construí, revisá local y hacé commit y push (el mensaje del commit va en español y termina con `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`). Esperá a que termine el workflow de GitHub Pages (`gh run watch`) y revisá el sitio publicado.
- Hacé capturas «después» en computadora y en celular de cada página, y guardá el antes y el después en `docs/revision-pulido-1/`, con un `index.html` que los muestre lado a lado.
- Abrí el sitio publicado y esa página de revisión con `open`. Informá en 10 líneas: qué cosas de beta encontraste, qué arreglaste, qué datos siguen faltando del dueño (redes, correo, suscripción, equipo, Kindle, dominio) y cómo se ve la vista previa al compartir el link.
