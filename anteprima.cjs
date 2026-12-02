const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const root = __dirname;
const primaPagina = fs.readFileSync(path.join(root, 'sitemap.xml'), 'utf8').match(/<loc>(.*?)<\/loc>/)[1];
const radicePubblica = new URL(primaPagina).pathname;
const types = { '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp', '.png': 'image/png', '.woff2': 'font/woff2', '.xml': 'application/xml', '.txt': 'text/plain; charset=utf-8' };
http.createServer((request, response) => {
  let pathname;
  try { pathname = decodeURIComponent(new URL(request.url, 'http://localhost').pathname); }
  catch { response.writeHead(400).end(); return; }
  if (pathname.startsWith(radicePubblica)) pathname = '/' + pathname.slice(radicePubblica.length);
  const file = path.resolve(root, '.' + pathname, pathname.endsWith('/') ? 'index.html' : '');
  if (file !== root && !file.startsWith(root + path.sep)) { response.writeHead(403).end(); return; }
  fs.readFile(file, (error, data) => {
    if (error) {
      fs.readFile(path.join(root, '404.html'), (errore404, pagina) => {
        response.writeHead(404, { 'Content-Type': 'text/html; charset=utf-8' }).end(errore404 ? 'Pagina non trovata' : pagina);
      });
      return;
    }
    response.writeHead(200, { 'Content-Type': types[path.extname(file)] || 'application/octet-stream' });
    response.end(data);
  });
}).listen(4329, '127.0.0.1', () => console.log('Anteprima su http://127.0.0.1:4329/'));
