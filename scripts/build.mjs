#!/usr/bin/env node
// Script que arma el sitio «El héroe olvidado». Sin dependencias: solo Node 18+.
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
const serie = leerJSON('content/serie.json');
const css = readFileSync(join(raiz, 'src/estilos.css'), 'utf8');

// Un dato vacío (o un «TODO» heredado) significa «todavía no está»: la pieza no se muestra
// o se reemplaza por un texto amable. Al cargar el dato en content/, aparece sola.
const esTodo = (v) => !v || v === 'TODO';
const hay = (v) => !esTodo(v);

// ---------- Piezas reutilizables ----------

const piezas = {
  portada(pagina) {
    if (!pagina.portada) return '';
    const foco = pagina.portadaFoco ? ` style="object-position: ${escapar(pagina.portadaFoco)}"` : '';
    return `<figure class="portada"><img src="${pagina.portada}" alt="${escapar(pagina.portadaAlt || '')}" width="1200" height="675" fetchpriority="high" decoding="async"${foco}></figure>`;
  },

  teaser() {
    const t = sitio.teaser;
    const pista = hay(t.subtitulos)
      ? `\n  <track kind="captions" src="${t.subtitulos}" srclang="es" label="Español" default>`
      : '';
    return `<section class="teaser" aria-labelledby="teaser-titulo">
<h2 id="teaser-titulo">${escapar(t.titulo)}</h2>
<figure>
<video controls preload="none" playsinline poster="${t.poster}" width="1280" height="720" aria-describedby="teaser-desc">
  <source src="${t.video}" type="video/mp4">${pista}
  Tu navegador no puede reproducir este video. <a href="${t.video}">Descargalo</a>.
</video>
<figcaption id="teaser-desc">${escapar(t.descripcion)} <span class="duracion">${escapar(t.duracion)}${hay(t.subtitulos) ? ' · con subtítulos' : ''}</span></figcaption>
</figure>
</section>`;
  },

  // ---------- La serie (content/serie.json): sumar un capítulo es agregar un registro ----------

  capitulos() {
    const s = serie;
    const caps = s.capitulos
      .filter((c) => hay(c.video) || hay(c.proximamente))
      .map((c) => {
        if (!hay(c.video)) {
          // Capítulo en preparación: número, «Próximamente» y una línea de qué trata.
          return `<article class="capitulo capitulo-proximo" id="${escapar(c.id)}" aria-labelledby="${escapar(c.id)}-titulo">
<p class="volanta">Capítulo ${c.numero}</p>
<h2 id="${escapar(c.id)}-titulo">${hay(c.titulo) ? escapar(c.titulo) : 'Próximamente'}</h2>
<p class="sinopsis">${hay(c.titulo) ? '<span class="etiqueta">Próximamente.</span> ' : ''}${escapar(c.proximamente)}</p>
</article>`;
        }
        // Los subtítulos ya vienen dentro de la imagen: la pista aparte queda apagada (sin «default»).
        const pista = hay(c.subtitulos)
          ? `\n  <track kind="subtitles" src="${c.subtitulos}" srclang="es" label="Español (texto aparte)">`
          : '';
        const hf = (c.historiaFiccion || []).map((l) => `<li>${enLinea(escapar(l))}</li>`).join('');
        return `<article class="capitulo" id="${escapar(c.id)}" aria-labelledby="${escapar(c.id)}-titulo">
<p class="volanta">Capítulo ${c.numero} · ${escapar(c.duracion)}</p>
<h2 id="${escapar(c.id)}-titulo">${escapar(c.titulo)}</h2>
<figure class="video">
<video controls preload="none" playsinline poster="${c.poster}" width="854" height="480" aria-describedby="${escapar(c.id)}-sinopsis">
  <source src="${c.video}" type="video/mp4">${pista}
  Tu navegador no puede reproducir este video. <a href="${c.video}">Descargalo</a>.
</video>
<figcaption><span class="duracion">${escapar(s.version)} · ${escapar(c.duracion)} · subtítulos en pantalla</span></figcaption>
</figure>
<p class="sinopsis" id="${escapar(c.id)}-sinopsis">${escapar(c.sinopsis)}</p>
${hf ? `<aside class="recuadro historia-ficcion" aria-label="Historia y ficción en el capítulo ${c.numero}"><h3>Historia y ficción</h3><ul>${hf}</ul><p class="nota"><a href="${sitio.enlaceHistoriaFiccion}">Cómo separamos lo documentado de lo recreado</a></p></aside>` : ''}
</article>`;
      })
      .join('\n');
    const creditos = (s.creditos || [])
      .map(([rol, quien]) => `<dt>${escapar(rol)}</dt><dd>${escapar(quien)}</dd>`)
      .join('');
    return `<div class="capitulos">${caps}</div>
${creditos ? `<section class="creditos" aria-labelledby="creditos-titulo"><h2 id="creditos-titulo">Créditos</h2><dl class="ficha">${creditos}</dl></section>` : ''}`;
  },

  serieVersion() {
    return `<p class="proximamente">${escapar(serie.versionTexto)}</p>`;
  },

  destacadoSerie() {
    // En el Inicio: el primer capítulo publicado, con acceso a la página de la serie.
    const c = serie.capitulos.find((x) => hay(x.video));
    if (!c) return '';
    const total = serie.capitulos.length;
    return `<section class="destacado-serie" aria-labelledby="destacado-titulo">
<p class="volanta">La serie · ${escapar(serie.version.toLowerCase())}</p>
<h2 id="destacado-titulo">«${escapar(serie.titulo)}»</h2>
<a class="destacado-poster" href="la-serie.html#${escapar(c.id)}"><img src="${c.poster}" alt="${escapar(c.posterAlt)}" width="854" height="480" loading="lazy" decoding="async"><span class="play" aria-hidden="true">▶</span><span class="sr">Ver el capítulo ${c.numero}: ${escapar(c.titulo)}</span></a>
<p><strong>Capítulo ${c.numero} · ${escapar(c.titulo)}</strong> <span class="duracion">${escapar(c.duracion)}</span></p>
<p>${escapar(c.sinopsis)}</p>
<div class="botones"><a class="boton" href="la-serie.html#${escapar(c.id)}">Ver el capítulo ${c.numero}</a><a class="boton secundario" href="la-serie.html">${total > 1 ? `Los ${total} capítulos` : 'La serie'}</a></div>
</section>`;
  },

  accesos() {
    const textos = {
      'la-serie.html': 'Los capítulos de «La decisión de Genaro», dibujados a lápiz.',
      'quien-fue-genaro.html': 'Su vida en breve, con la fuente de cada dato.',
      'libros.html': 'Los dos tomos de El héroe olvidado y dónde conseguirlos.',
      'el-proyecto.html': 'Quiénes somos y cómo nace la serie «La decisión de Genaro».',
      'redes-y-contacto.html': 'Estrenos, redes y cómo escribirnos.',
    };
    const items = sitio.navegacion
      .filter((n) => textos[n.archivo])
      .map((n) => `<li><a href="${n.archivo}"><strong>${escapar(n.titulo)}</strong><span>${escapar(textos[n.archivo])}</span><span class="flecha" aria-hidden="true">→</span></a></li>`)
      .join('');
    return `<nav aria-label="Secciones del sitio"><ul class="accesos">${items}</ul></nav>`;
  },

  cronologia() {
    const nombres = { respaldado: 'Respaldado', discutido: 'Discutido', 'sin-cotejar': 'Sin cotejar' };
    const leyenda = Object.entries(cronologia.estados)
      .map(([k, v]) => `<li><span class="estado estado-${k}">${nombres[k] || k}</span>${escapar((v.split(':')[1] || v).trim())}</li>`)
      .join('');
    const hechos = cronologia.hechos
      .map(
        (h) => `<li><span class="fecha">${escapar(h.fecha)}</span><span class="hecho">${escapar(h.hecho)}</span><span class="fuente"><span class="estado estado-${h.estado}">${nombres[h.estado] || h.estado}</span>${escapar(h.fuente)}</span></li>`
      )
      .join('\n');
    return `<section aria-labelledby="linea-de-tiempo"><h2 id="linea-de-tiempo">Línea de tiempo</h2>
<ul class="leyenda" aria-label="Qué significa cada marca">${leyenda}</ul>
<ol class="cronologia">${hechos}</ol>
<p class="nota">${escapar(cronologia.nota)}</p></section>`;
  },

  libros() {
    return `<div class="libros">${libros
      .map((l) => {
        // Si falta la tapa, la contratapa ocupa su lugar; si no hay ninguna, no se muestra imagen.
        let imagen = '';
        if (hay(l.tapa)) {
          imagen = `<img src="${l.tapa}" alt="${escapar(l.tapaAlt)}" width="640" height="640" loading="lazy" decoding="async">`;
          if (hay(l.contratapa)) imagen += `<figure class="contratapa"><img src="${l.contratapa}" alt="${escapar(l.contratapaAlt)}" width="480" height="720" loading="lazy" decoding="async"><figcaption>Contratapa</figcaption></figure>`;
        } else if (hay(l.contratapa)) {
          imagen = `<figure class="sola"><img src="${l.contratapa}" alt="${escapar(l.contratapaAlt)}" width="480" height="720" loading="lazy" decoding="async"><figcaption>Contratapa</figcaption></figure>`;
        }
        const botones = l.compra
          .filter((c) => hay(c.url))
          .map((c) => `<a class="boton" href="${escapar(c.url)}" target="_blank" rel="noopener">Conseguilo en ${escapar(c.tienda)}<span class="sr"> (se abre en otra pestaña)</span></a>`)
          .join('');
        return `<article class="libro" aria-labelledby="libro-${l.isbn}">
${imagen ? `<div class="tapa">${imagen}</div>` : ''}
<div class="libro-texto">
<p class="volanta">${escapar(l.tomo)}</p>
<h2 id="libro-${l.isbn}">${escapar(l.titulo)}</h2>
<p class="sinopsis">${escapar(l.sinopsis)}</p>
<dl class="ficha"><dt>Autor${l.autores.length > 1 ? 'es' : ''}</dt><dd>${l.autores.map(escapar).join(', ')}</dd>
<dt>Año</dt><dd>${escapar(String(l.anio).replace(/\s*\(.*\)/, ''))}</dd><dt>Páginas</dt><dd>${l.paginas}</dd><dt>Para</dt><dd>${escapar(l.publico)}</dd><dt>ISBN</dt><dd>${l.isbn}</dd></dl>
${botones ? `<div class="botones">${botones}</div>` : ''}
</div></article>`;
      })
      .join('\n')}</div>`;
  },

  redes() {
    const activas = sitio.redes.filter((r) => hay(r.url));
    if (!activas.length) return `<p class="proximamente">${escapar(sitio.redesProximamente)}</p>`;
    return `<ul class="redes">${activas
      .map((r) => `<li><a href="${escapar(r.url)}" rel="noopener" target="_blank">${escapar(r.nombre)}<span class="sr"> (se abre en otra pestaña)</span></a><span>${escapar(r.rol)}</span></li>`)
      .join('')}</ul>`;
  },

  suscripcion() {
    const s = sitio.suscripcion;
    if (!hay(s.action)) return `<p class="proximamente">${escapar(s.proximamente)}</p>`;
    return `<p>${escapar(s.texto)}</p>
<form class="suscripcion" method="post" action="${escapar(s.action)}" data-servicio="${escapar(s.servicio)}">
  <label for="correo">Tu correo electrónico</label>
  <input id="correo" name="email" type="email" autocomplete="email" required placeholder="nombre@correo.com">
  <label for="localidad">Localidad (opcional)</label>
  <input id="localidad" name="localidad" type="text" autocomplete="address-level2">
  <button class="boton" type="submit">Avisame de los estrenos</button>
</form>`;
  },

  contacto() {
    const c = sitio.contacto;
    const correo = hay(c.correo)
      ? `<p class="correo"><a class="boton" href="mailto:${escapar(c.correo)}">Escribinos a ${escapar(c.correo)}</a></p>`
      : `<p>${escapar(c.sinCorreo)}</p>`;
    return `<div id="contacto"><p>${escapar(c.texto)}</p>${correo}</div>`;
  },

  equipo() {
    // Se muestra solo cuando content/sitio.json tiene personas cargadas: { nombre, rol, foto?, fotoAlt? }.
    const equipo = (sitio.equipo || []).filter((p) => hay(p.nombre));
    if (!equipo.length) return '';
    return `<ul class="equipo">${equipo
      .map((p) => `<li>${hay(p.foto) ? `<img src="${p.foto}" alt="${escapar(p.fotoAlt || p.nombre)}" width="240" height="240" loading="lazy">` : ''}<strong>${escapar(p.nombre)}</strong><span>${escapar(p.rol || '')}</span></li>`)
      .join('')}</ul>`;
  },

  figuras(arg) {
    // {{figuras archivo.jpg|texto alternativo archivo2.jpg|texto}}
    const partes = [...arg.matchAll(/(\S+\.(?:jpg|png|webp))\|([^|]+?)(?=\s+\S+\.(?:jpg|png|webp)\||$)/g)];
    return `<div class="figuras">${partes
      .map(([, archivo, alt]) => `<figure class="figura"><img src="img/${archivo}" alt="${escapar(alt.trim())}" loading="lazy" decoding="async" width="1000" height="566"><figcaption>Del storyboard del capítulo 3.</figcaption></figure>`)
      .join('')}</div>`;
  },
};

// ---------- Plantilla de página ----------

function plantilla(pagina, cuerpo) {
  const nav = sitio.navegacion
    .map((n) => `<a href="${n.archivo}"${n.archivo === pagina.archivo ? ' aria-current="page"' : ''}>${escapar(n.titulo)}</a>`)
    .join('');
  const esInicio = pagina.archivo === 'index.html';
  const es404 = pagina.archivo === '404.html';
  const tituloDoc = esInicio ? `${sitio.nombre} · ${sitio.bajada}` : `${pagina.titulo} · ${sitio.nombre}`;
  const descripcion = pagina.descripcion || sitio.descripcion;
  // Las vistas previas (WhatsApp, redes) necesitan direcciones absolutas.
  const urlBase = sitio.urlPublica.replace(/\/?$/, '/');
  const urlPagina = urlBase + (esInicio ? '' : pagina.archivo);
  const imagen = urlBase + (pagina.imagenCompartir || sitio.imagenCompartir);
  const imagenAlt = pagina.imagenCompartirAlt || sitio.imagenCompartirAlt;
  // La 404 puede servirse desde cualquier ruta: fija su base según dónde esté publicado el sitio
  // (bajo /beron-de-astrada-sitio/ en GitHub Pages, o en la raíz con el dominio propio).
  const subcarpeta = new URL(urlBase).pathname;
  const base404 = es404
    ? `<script>(function(){var s=${JSON.stringify(subcarpeta)};document.write('<base href="'+(location.pathname.indexOf(s)===0?s:'/')+'">');})();</script>\n`
    : '';
  const redes = sitio.redes.filter((r) => hay(r.url));
  const pieRedes = redes.length
    ? `<p class="pie-redes">${redes.map((r) => `<a href="${escapar(r.url)}" rel="noopener" target="_blank">${escapar(r.nombre)}</a>`).join(' · ')}</p>`
    : '';
  const pieCorreo = hay(sitio.contacto.correo) ? `<p><a href="mailto:${escapar(sitio.contacto.correo)}">${escapar(sitio.contacto.correo)}</a></p>` : '';
  return `<!doctype html>
<html lang="es-AR">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
${base404}<title>${escapar(tituloDoc)}</title>
<meta name="description" content="${escapar(descripcion)}">
${sitio.indexar && !es404 ? `<link rel="canonical" href="${urlPagina}">` : `<meta name="robots" content="noindex">`}
<meta name="theme-color" content="${sitio.colorTema}">
<link rel="icon" href="favicon.svg" type="image/svg+xml">
<link rel="icon" href="favicon-32.png" type="image/png" sizes="32x32">
<link rel="apple-touch-icon" href="apple-touch-icon.png">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${escapar(sitio.nombre)}">
<meta property="og:locale" content="es_AR">
<meta property="og:title" content="${escapar(esInicio ? sitio.nombre : pagina.titulo)}">
<meta property="og:description" content="${escapar(descripcion)}">
<meta property="og:url" content="${es404 ? urlBase : urlPagina}">
<meta property="og:image" content="${imagen}">
<meta property="og:image:type" content="image/jpeg">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${escapar(imagenAlt)}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${escapar(esInicio ? sitio.nombre : pagina.titulo)}">
<meta name="twitter:description" content="${escapar(descripcion)}">
<meta name="twitter:image" content="${imagen}">
<meta name="twitter:image:alt" content="${escapar(imagenAlt)}">
<link rel="preconnect" href="https://fonts.googleapis.com">
<link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=IM+Fell+English:ital@0;1&display=swap">
<link rel="stylesheet" href="estilos.css">
<script>document.documentElement.classList.add('js')</script>
</head>
<body class="pagina-${escapar(pagina.archivo.replace('.html', ''))}">
<a class="saltar" href="#contenido">Saltar al contenido</a>
<header class="cabecera"><div class="cabecera-in">
<a class="marca" href="index.html">${escapar(sitio.nombre)}<small>${escapar(sitio.bajada)}</small></a>
<button class="menu-boton" type="button" aria-expanded="false" aria-controls="nav-principal"><span class="menu-icono" aria-hidden="true"></span>Menú</button>
<nav class="nav" id="nav-principal" aria-label="Principal">${nav}</nav>
</div></header>
<main id="contenido">
${cuerpo}
</main>
<footer class="pie"><div class="pie-in">
<div class="pie-marca"><p class="pie-nombre">${escapar(sitio.nombre)}</p><p>${escapar(sitio.bajada)}.<br>Serie «${escapar(sitio.serie)}» · Corrientes, Argentina.</p></div>
<nav class="pie-nav" aria-label="Pie de página">${sitio.navegacion.map((n) => `<a href="${n.archivo}">${escapar(n.titulo)}</a>`).join('')}<a href="${sitio.enlaceHistoriaFiccion}">Historia y ficción: cómo trabajamos</a></nav>
<div class="pie-cierre">${pieRedes}${pieCorreo}<p>© ${new Date().getFullYear()} ${escapar(sitio.nombre)}. Los dibujos son ilustraciones hechas para la serie, no retratos de época.</p></div>
</div></footer>
<script>
(function(){var b=document.querySelector('.menu-boton'),n=document.getElementById('nav-principal');if(!b||!n)return;
b.addEventListener('click',function(){var a=b.getAttribute('aria-expanded')==='true';b.setAttribute('aria-expanded',String(!a));n.classList.toggle('abierta',!a);});
document.addEventListener('keydown',function(e){if(e.key==='Escape'&&n.classList.contains('abierta')){n.classList.remove('abierta');b.setAttribute('aria-expanded','false');b.focus();}});})();
</script>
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
  const armadas = [];
  for (const archivo of readdirSync(dirPaginas).filter((f) => f.endsWith('.md'))) {
    const { datos, cuerpo } = separarFrontMatter(readFileSync(join(dirPaginas, archivo), 'utf8'));
    if (!datos.archivo) throw new Error(`Falta "archivo" en el front matter de ${archivo}`);
    const html = plantilla(datos, renderizar(cuerpo, datos));
    if (/\bTODO\b/.test(html)) console.warn(`Atención: ${datos.archivo} todavía muestra un «TODO» al público.`);
    writeFileSync(join(dist, datos.archivo), html);
    armadas.push(datos.archivo);
  }
  const faltan = sitio.navegacion.map((n) => n.archivo).filter((a) => !armadas.includes(a));
  if (faltan.length) throw new Error(`La navegación apunta a páginas que no existen: ${faltan.join(', ')}`);
  console.log(`Sitio construido en dist/: ${armadas.join(', ')}`);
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
  console.log('Brief armado en docs/brief-etapa1.html');
}

construirSitio();
if (process.argv.includes('--brief') && existsSync(join(raiz, 'docs/brief-etapa1.md'))) construirBrief();
