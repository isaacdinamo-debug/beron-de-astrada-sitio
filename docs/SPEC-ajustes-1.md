# Ajustes del sitio (pedido del dueño, 1/12/2026)

1. **Sacá del sitio todas las alusiones a que algo está hecho con IA.** Eso incluye la etiqueta «ILUSTRACIÓN IA» sobre las imágenes, el aviso fijo del pie, cualquier texto en las páginas, los atributos `alt`, los `title` y los metadatos, y la parte del brief que lo exige como requisito. En el brief, dejá anotado que el dueño decidió no rotularlo. El recuadro «Historia y ficción», que explica qué es documentado y qué es recreación en la historia, se queda, pero sin hablar de IA. Buscá con `grep -ri " ia\b\|inteligencia artificial\|generad"` en `content/`, `src/`, `public/`, `scripts/` y `docs/` para que no quede ninguna.
2. **Enlaces de compra de Google Play Libros**, que pasó Orlando Barboza. Ya verifiqué en cada ficha a qué tomo corresponde por el ISBN:
   - Tomo 1, «Genaro Berón de Astrada: el héroe olvidado» (ISBN 978-631-00-3965-7): https://play.google.com/store/books/details/Orlando_Ramon_Barboza_Genaro_Ber%C3%B3n_de_Astrada_el_h?id=yOoLEQAAQBAJ
   - Tomo 2, «El héroe olvidado II: Cuando elegir cuesta la vida» (ISBN 978-631-01-3084-2): https://play.google.com/store/books/details/Orlando_Ram%C3%B3n_Barboza_Genaro_Ber%C3%B3n_de_Astrada_El_h?id=467CEQAAQBAJ
   El botón tiene que decir «Comprar en Google Play Libros», abrir en una pestaña nueva y no llevar «TODO».
3. **Amazon Kindle:** no hay enlace todavía. Ocultá esos botones en los dos tomos hasta que llegue (dejá el dato preparado en `content/` como un campo vacío que no se muestra si no tiene valor). No tiene que verse ningún «TODO» en la página Libros.
4. Reconstruí el sitio, revisá en el navegador que en ninguna página aparezcan «IA» ni «TODO» en la sección de libros, abrí `dist/libros.html` y hacé commit y push a `origin main`. El mensaje del commit va en español y termina con `Co-Authored-By: Claude Opus 5.5 <noreply@anthropic.com>`.

Informá en 4 líneas.

Contexto: el repo del sitio está en /Users/isaac/Documents/Genaro Beron de Astrada/sitio (git propio; generador en scripts/build.mjs, contenidos en content/ y salida en dist/). Escribí en español rioplatense neutro y no toques nada fuera de sitio/.
