#!/usr/bin/env node
// Generador del sitio «El héroe olvidado». Sin dependencias: solo Node 18+.
// Lee content/ (Markdown y JSON), arma las páginas y copia public/ en dist/.
// Uso: node scripts/build.mjs            → construye dist/
//      node scripts/build.mjs --brief    → además regenera docs/brief-etapa1.html

import { readFileSync, writeFileSync, mkdirSync, rmSync, cpSync, readdirSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';
import { markdownAHtml, separarFrontMatter, escapar, enLinea } from '../src/markdown.mjs';

const raiz = join(dirname(fileURLToPath(import.meta.url)), '..');
const dist = join(raiz, 'dist');
const leerJSON = (ruta) => JSON.parse(readFileSync(join(raiz, ruta), 'utf8'));

const sitio = leerJSON('content/sitio.json');
const libros = leerJSON('content/libros.json');
const cronologia = leerJSON('content/cronologia.json');
const css = readFileSync(join(raiz, 'src/estilos.css'), 'utf8');

const esTodo = (v) => !v || v === 'TODO';
const enlace = (url) => (esTodo(url) ? '#todo' : url);
const marcaTodo = '<mark class="todo">TODO</mark>';

// ---------- Piezas reutilizables ----------

const piezas = {
  portada(pagina) {
    if (!pagina.portada) return '';
    return `<figure class="portada"><img src="${pagina.portada}" alt="${escapar(pagina.portadaAlt || '')}" width="1200" height="675" fetchpriority="high"><figcaption><span class="etiqueta-ia">Ilustración IA</span>Dibujo a lápiz del storyboard de la serie. No es una imagen de archivo.</figcaption></figure>`;
  },

  teaser() {
    const t = sitio.teaser;
    return `<section class="teaser" aria-labelledby="teaser-titulo">
<h2 id="teaser-titulo">${escapar(t.titulo)}</h2>
<video controls preload="none" playsinline poster="${t.poster}" width="1280" height="720" aria-describedby="teaser-desc">
  <source src="${t.video}" type="video/mp4">
  Tu navegador no puede reproducir este video. <a href="${t.video}">Descargalo</a>.
</video>
<figcaption id="teaser-desc"><span class="etiqueta-ia">Animatic · IA</span>${escapar(t.descripcion)} Duración: ${t.duracion}. Subtítulos: ${esTodo(t.subtitulos) ? marcaTodo : 'disponibles'}.</figcaption>
</section>`;
  },

  accesos() {
    const textos = {
      'quien-fue-genaro.html': 'Una biografía breve, con la fuente de cada dato.',
      'libros.html': 'Los dos tomos de El héroe olvidado y dónde conseguirlos.',
      'el-proyecto.html': 'Quiénes somos y la serie «La decisión de Genaro».',
      'redes-y-contacto.html': 'YouTube, Instagram, Facebook, estrenos y contacto.',
    };
    const items = sitio.navegacion
      .filter((n) => textos[n.archivo])
      .map((n) => `<li><a href="${n.archivo}"><strong>${escapar(n.titulo)}</strong><span>${escapar(textos[n.archivo])}</span></a></li>`)
      .join('');
    return `<nav aria-label="Secciones"><ul class="accesos">${items}</ul></nav>`;
  },

  cronologia() {
    const leyenda = Object.entries(cronologia.estados)
      .map(([k, v]) => `<li><span class="estado estado-${k}">${k.replace('-', ' ')}</span>${escapar(v.split(':')[1] || v)}</li>`)
      .join('');
    const hechos = cronologia.hechos
      .map(
        (h) => `<li><span class="fecha">${escapar(h.fecha)}</span><span class="hecho">${escapar(h.hecho)}</span><span class="fuente"><span class="estado estado-${h.estado}">${h.estado.replace('-', ' ')}</span>${escapar(h.fuente)}</span></li>`
      )
      .join('\n');
    return `<section aria-labelledby="linea-de-tiempo"><h2 id="linea-de-tiempo">Línea de tiempo</h2>
<ul class="leyenda">${leyenda}</ul>
<ol class="cronologia">${hechos}</ol>
<p class="nota">${escapar(cronologia.nota)}</p></section>`;
  },

  libros() {
    return `<div class="libros">${libros
      .map((l) => {
        const tapa = l.tapa
          ? `<img src="${l.tapa}" alt="${escapar(l.tapaAlt)}" width="640" height="640" loading="lazy">`
          : `<div class="tapa-pendiente" role="img" aria-label="Tapa pendiente"><span>${enLinea(l.tapaPendiente)}</span></div>`;
        const contratapa = l.contratapa
          ? `<figure class="contratapa"><img src="${l.contratapa}" alt="${escapar(l.contratapaAlt)}" width="480" height="720" loading="lazy"><figcaption>Contratapa</figcaption></figure>`
          : '';
        const botones = l.compra
          .map((c) =>
            esTodo(c.url)
              ? `<a class="boton" href="#todo" aria-disabled="true" data-todo="url de compra">Comprar en ${escapar(c.tienda)} ${marcaTodo}</a>`
              : `<a class="boton" href="${c.url}" rel="noopener">Comprar en ${escapar(c.tienda)}</a>`
          )
          .join('');
        return `<article class="libro" aria-labelledby="${l.isbn}">
<div class="tapa">${tapa}${contratapa}</div>
<div>
<p class="volanta">${escapar(l.tomo)}</p>
<h2 id="${l.isbn}">${escapar(l.titulo)}</h2>
<dl class="ficha"><dt>Autor${l.autores.length > 1 ? 'es' : ''}</dt><dd>${l.autores.map(escapar).join(', ')}</dd>
<dt>Año</dt><dd>${escapar(l.anio)}</dd><dt>ISBN</dt><dd>${l.isbn}</dd><dt>Páginas</dt><dd>${l.paginas}</dd><dt>Público</dt><dd>${escapar(l.publico)}</dd></dl>
<p class="sinopsis">${escapar(l.sinopsis)}</p>
<p class="sinopsis-fuente">${escapar(l.fuenteSinopsis)}</p>
<div class="botones">${botones}</div>
</div></article>`;
      })
      .join('\n')}</div>`;
  },

  redes() {
    return `<ul class="redes">${sitio.redes
      .map(
        (r) => `<li><a href="${enlace(r.url)}"${esTodo(r.url) ? ' aria-disabled="true"' : ' rel="noopener"'}>${escapar(r.nombre)}</a> ${esTodo(r.url) ? marcaTodo : ''}<span>${escapar(r.rol)}</span></li>`
      )
      .join('')}</ul>`;
  },

  suscripcion() {
    const s = sitio.suscripcion;
    const conectado = !esTodo(s.action);
    return `<p>${escapar(s.texto)}</p>
<form class="suscripcion" method="post" action="${conectado ? s.action : '#'}" data-servicio="${escapar(s.servicio)}">
  <label for="correo">Tu correo electrónico</label>
  <input id="correo" name="email" type="email" autocomplete="email" required placeholder="nombre@correo.com">
  <label for="localidad">Localidad (opcional)</label>
  <input id="localidad" name="localidad" type="text" autocomplete="address-level2">
  <button class="boton" type="submit"${conectado ? '' : ' disabled'}>Suscribirme</button>
  ${conectado ? '' : `<p class="nota">${marcaTodo} El formulario está listo pero todavía no está conectado a un servicio de correo. Ver <code>docs/publicar.md</code>.</p>`}
</form>`;
  },

  contacto() {
    const c = sitio.contacto;
    const correo = esTodo(c.correo)
      ? `<p><strong>Correo:</strong> ${marcaTodo} (se define cuando esté el dominio)</p>`
      : `<p><strong>Correo:</strong> <a href="mailto:${c.correo}">${escapar(c.correo)}</a></p>`;
    return `<div id="contacto"><p>${escapar(c.texto)}</p>${correo}</div>`;
  },

  figuras(arg) {
    // {{figuras archivo.jpg|texto alternativo archivo2.jpg|texto}}
    const partes = [...arg.matchAll(/(\S+\.(?:jpg|png|webp))\|([^|]+?)(?=\s+\S+\.(?:jpg|png|webp)\||$)/g)];
    return `<div class="figuras">${partes
      .map(([, archivo, alt]) => `<figure class="figura"><img src="img/${archivo}" alt="${escapar(alt.trim())}" loading="lazy" width="1000" height="563"><figcaption><span class="etiqueta-ia">Ilustración IA</span>Storyboard del capítulo 2.</figcaption></figure>`)
      .join('')}</div>`;
  },
};

// ---------- Plantilla de página ----------

function plantilla(pagina, cuerpo) {
  const nav = sitio.navegacion
    .map((n) => `<a href="${n.archivo}"${n.archivo === pagina.archivo ? ' aria-current="page"' : ''}>${escapar(n.titulo)}</a>`)
    .join('');
  const tituloDoc = pagina.archivo === 'index.html' ? `${sitio.nombre} · ${sitio.bajada}` : `${pagina.titulo} · ${sitio.nombre}`;
  return `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${escapar(tituloDoc)}</title>
<meta name="description" content="${escapar(pagina.descripcion || sitio.descripcion)}">
${sitio.indexar ? "" : `<meta name="robots" content="noindex">`}
<meta property="og:title" content="${escapar(tituloDoc)}">
<meta property="og:description" content="${escapar(pagina.descripcion || sitio.descripcion)}">
<meta property="og:image" content="${pagina.portada || 'media/teaser-poster.jpg'}">
<meta property="og:locale" content="es_AR">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IM+Fell+English&display=swap">
<link rel="stylesheet" href="estilos.css">
</head>
<body>
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="cabecera"><div class="cabecera-in">
<a class="marca" href="index.html">${escapar(sitio.nombre)}<small>${escapar(sitio.bajada)}</small></a>
<nav class="nav" aria-label="Principal">${nav}</nav>
</div></header>
<main id="contenido">
${cuerpo}
</main>
<footer class="pie"><div class="pie-in">
<p><strong>${escapar(sitio.nombre)}</strong> · Serie «${escapar(sitio.serie)}» · Corrientes, Argentina.</p>
<p>${escapar(sitio.avisoIA)} <a href="${sitio.enlaceHistoriaFiccion}">Cómo trabajamos: historia y ficción</a>.</p>
<p class="nota">Prototipo de la etapa 1 · ${enLinea(sitio.dominioNota)}</p>
</div></footer>
<aside class="aviso-ia" role="note" aria-label="Aviso sobre las imágenes">
<span>Imágenes: ilustraciones generadas con IA, no documentos de archivo.</span>
<a href="${sitio.enlaceHistoriaFiccion}">Historia y ficción</a>
</aside>
</body>
</html>
`;
}

function renderizar(cuerpoMd, pagina) {
  let html = markdownAHtml(cuerpoMd);
  html = html.replace(/\{\{(\w+)(?:\s+([^}]*))?\}\}/g, (todo, nombre, arg) => {
    if (!piezas[nombre]) throw new Error(`Pieza desconocida {{${nombre}}} en ${pagina.archivo}`);
    return piezas[nombre](nombre === 'portada' ? pagina : arg || '');
  });
  return html;
}

// ---------- Construcción ----------

function construirSitio() {
  rmSync(dist, { recursive: true, force: true });
  mkdirSync(dist, { recursive: true });
  cpSync(join(raiz, 'public'), dist, { recursive: true });
  writeFileSync(join(dist, 'estilos.css'), css);

  const dirPaginas = join(raiz, 'content/paginas');
  const generadas = [];
  for (const archivo of readdirSync(dirPaginas).filter((f) => f.endsWith('.md'))) {
    const { datos, cuerpo } = separarFrontMatter(readFileSync(join(dirPaginas, archivo), 'utf8'));
    if (!datos.archivo) throw new Error(`Falta "archivo" en el front matter de ${archivo}`);
    writeFileSync(join(dist, datos.archivo), plantilla(datos, renderizar(cuerpo, datos)));
    generadas.push(datos.archivo);
  }
  const faltan = sitio.navegacion.map((n) => n.archivo).filter((a) => !generadas.includes(a));
  if (faltan.length) throw new Error(`La navegación apunta a páginas que no existen: ${faltan.join(', ')}`);
  console.log(`Sitio construido en dist/: ${generadas.join(', ')}`);
}

function construirBrief() {
  const md = readFileSync(join(raiz, 'docs/brief-etapa1.md'), 'utf8');
  const html = `<!doctype html>
<html lang="es-AR"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Brief etapa 1 · El héroe olvidado</title>
<style>${css}
body{padding-bottom:2rem} main{max-width:52rem;padding-top:1rem}
</style></head><body><main>
${markdownAHtml(md)}
</main></body></html>
`;
  writeFileSync(join(raiz, 'docs/brief-etapa1.html'), html);
  console.log('Brief generado en docs/brief-etapa1.html');
}

construirSitio();
if (process.argv.includes('--brief') && existsSync(join(raiz, 'docs/brief-etapa1.md'))) construirBrief();
