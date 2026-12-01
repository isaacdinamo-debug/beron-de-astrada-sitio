#!/usr/bin/env node
// Servidor local mínimo para previsualizar dist/ (sin dependencias).
import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import { join, extname, normalize } from 'node:path';
import { fileURLToPath } from 'node:url';

const dist = join(fileURLToPath(new URL('..', import.meta.url)), 'dist');
const puerto = Number(process.env.PORT || 8080);
const tipos = { '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.jpg': 'image/jpeg', '.png': 'image/png', '.mp4': 'video/mp4', '.svg': 'image/svg+xml', '.json': 'application/json', '.vtt': 'text/vtt; charset=utf-8' };

createServer(async (req, res) => {
  let ruta = normalize(decodeURIComponent(req.url.split('?')[0])).replace(/^(\.\.[/\\])+/, '');
  if (ruta.endsWith('/')) ruta += 'index.html';
  let archivo = join(dist, ruta);
  try {
    if (!(await stat(archivo).catch(() => null)) && !extname(archivo)) archivo += '.html';
    const datos = await readFile(archivo);
    const tipo = tipos[extname(archivo)] || 'application/octet-stream';
    const rango = req.headers.range && /bytes=(\d*)-(\d*)/.exec(req.headers.range);
    if (rango && tipo === 'video/mp4') {
      const ini = Number(rango[1] || 0); const fin = rango[2] ? Number(rango[2]) : datos.length - 1;
      res.writeHead(206, { 'Content-Type': tipo, 'Content-Range': `bytes ${ini}-${fin}/${datos.length}`, 'Accept-Ranges': 'bytes', 'Content-Length': fin - ini + 1 });
      return res.end(datos.subarray(ini, fin + 1));
    }
    res.writeHead(200, { 'Content-Type': tipo, 'Accept-Ranges': 'bytes' });
    res.end(datos);
  } catch {
    res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
    res.end('No encontrado');
  }
}).listen(puerto, '127.0.0.1', () => console.log(`Vista previa en http://localhost:${puerto}`));
