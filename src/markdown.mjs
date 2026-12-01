// Conversor Markdown mínimo y sin dependencias.
// Admite: front matter (clave: valor), títulos #–####, párrafos, **negrita**,
// *cursiva*, `código`, [enlaces](url), listas con - o 1., > citas,
// tablas simples con |, bloques ::: clase Título ... ::: y líneas HTML crudas.

export function escapar(texto) {
  return String(texto)
    .replace(/&/g, '&amp;')
    .replace(/</g, '&lt;')
    .replace(/>/g, '&gt;')
    .replace(/"/g, '&quot;');
}

export function separarFrontMatter(fuente) {
  const datos = {};
  const m = fuente.match(/^---\n([\s\S]*?)\n---\n?/);
  if (!m) return { datos, cuerpo: fuente };
  for (const linea of m[1].split('\n')) {
    const i = linea.indexOf(':');
    if (i > 0) datos[linea.slice(0, i).trim()] = linea.slice(i + 1).trim();
  }
  return { datos, cuerpo: fuente.slice(m[0].length) };
}

export function enLinea(texto) {
  let t = escapar(texto);
  t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
  t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
  t = t.replace(/(^|[^*])\*([^*\s][^*]*)\*/g, '$1<em>$2</em>');
  t = t.replace(/\[([^\]]+)\]\(([^)\s]+)\)/g, (_, txt, url) => {
    const externo = /^https?:\/\//.test(url);
    return `<a href="${url}"${externo ? ' rel="noopener"' : ''}>${txt}</a>`;
  });
  t = t.replace(/\bTODO\b/g, '<mark class="todo">TODO</mark>');
  return t;
}

function slug(texto) {
  return texto
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
}

export function markdownAHtml(fuente) {
  const lineas = fuente.replace(/\r/g, '').split('\n');
  const salida = [];
  let parrafo = [];
  let lista = null; // { tipo: 'ul'|'ol', items: [] }
  let cita = [];
  let tabla = [];

  const cerrarParrafo = () => {
    if (parrafo.length) salida.push(`<p>${enLinea(parrafo.join(' '))}</p>`);
    parrafo = [];
  };
  const cerrarLista = () => {
    if (lista) {
      salida.push(`<${lista.tipo}>${lista.items.map((i) => `<li>${enLinea(i)}</li>`).join('')}</${lista.tipo}>`);
    }
    lista = null;
  };
  const cerrarCita = () => {
    if (cita.length) salida.push(`<blockquote>${markdownAHtml(cita.join('\n'))}</blockquote>`);
    cita = [];
  };
  const cerrarTabla = () => {
    if (!tabla.length) return;
    const filas = tabla
      .filter((f) => !/^\|?\s*:?-{2,}/.test(f))
      .map((f) => f.replace(/^\||\|$/g, '').split('|').map((c) => c.trim()));
    const [cab, ...resto] = filas;
    salida.push(
      `<div class="tabla"><table><thead><tr>${cab.map((c) => `<th>${enLinea(c)}</th>`).join('')}</tr></thead><tbody>` +
        resto.map((f) => `<tr>${f.map((c) => `<td>${enLinea(c)}</td>`).join('')}</tr>`).join('') +
        '</tbody></table></div>'
    );
    tabla = [];
  };
  const cerrarTodo = () => {
    cerrarParrafo();
    cerrarLista();
    cerrarCita();
    cerrarTabla();
  };

  for (let i = 0; i < lineas.length; i++) {
    const linea = lineas[i];

    // Bloque ::: clase Título
    const bloque = linea.match(/^:::\s*([\w-]+)\s*(.*)$/);
    if (bloque) {
      cerrarTodo();
      const interior = [];
      i++;
      while (i < lineas.length && !/^:::\s*$/.test(lineas[i])) interior.push(lineas[i++]);
      const [, clase, titulo] = bloque;
      const id = titulo ? ` id="${slug(titulo)}"` : '';
      salida.push(
        `<aside class="recuadro ${clase}"${id}>${titulo ? `<h2>${enLinea(titulo)}</h2>` : ''}${markdownAHtml(interior.join('\n'))}</aside>`
      );
      continue;
    }

    if (/^\s*$/.test(linea)) {
      cerrarTodo();
      continue;
    }
    if (/^\s*</.test(linea) || /^\{\{.*\}\}\s*$/.test(linea)) {
      cerrarTodo();
      salida.push(linea);
      continue;
    }
    const titulo = linea.match(/^(#{1,4})\s+(.*)$/);
    if (titulo) {
      cerrarTodo();
      const n = titulo[1].length;
      salida.push(`<h${n} id="${slug(titulo[2])}">${enLinea(titulo[2])}</h${n}>`);
      continue;
    }
    if (/^\|/.test(linea)) {
      cerrarParrafo();
      cerrarLista();
      tabla.push(linea);
      continue;
    }
    const citaM = linea.match(/^>\s?(.*)$/);
    if (citaM) {
      cerrarParrafo();
      cerrarLista();
      cita.push(citaM[1]);
      continue;
    }
    const item = linea.match(/^\s*(?:([-*])|(\d+)\.)\s+(.*)$/);
    if (item) {
      cerrarParrafo();
      const tipo = item[1] ? 'ul' : 'ol';
      if (lista && lista.tipo !== tipo) cerrarLista();
      if (!lista) lista = { tipo, items: [] };
      lista.items.push(item[3]);
      continue;
    }
    if (lista && /^\s{2,}\S/.test(linea)) {
      lista.items[lista.items.length - 1] += ' ' + linea.trim();
      continue;
    }
    cerrarLista();
    cerrarTabla();
    parrafo.push(linea.trim());
  }
  cerrarTodo();
  return salida.join('\n');
}
