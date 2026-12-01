// Espone esclusivamente le pagine e le risorse della bozza. Senza argomenti rimane sul solo PC.
const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const os = require('node:os');
const host = process.argv[2] || '127.0.0.1';
const privateAddress = /^(10\.|192\.168\.|172\.(1[6-9]|2\d|3[01])\.)/;
const ownAddresses = Object.values(os.networkInterfaces()).flat().filter(Boolean).map(item => item.address);
if (host !== '127.0.0.1' && (!privateAddress.test(host) || !ownAddresses.includes(host))) {
  throw new Error('Usare solo loopback o un indirizzo privato di questo PC.');
}
const routes = JSON.parse(fs.readFileSync(path.join(__dirname, 'pagine.json'), 'utf8'));
const pages = new Map();
pages.set('/proposta-ascensore.html', path.join(__dirname, 'proposta-ascensore.html'));
for (const route of routes) {
  pages.set('/' + route, path.join(__dirname, route, 'index.html'));
  pages.set('/' + route + 'index.html', path.join(__dirname, route, 'index.html'));
}
const assets = new Map(['logo.webp', 'ascensore-esterno.webp', 'ascensore-interno.webp', 'site.css', 'site.js'].map(name => ['/assets/' + name, path.join(__dirname, 'assets', name)]));
const server = http.createServer((request, response) => {
  if (!['GET', 'HEAD'].includes(request.method)) {
    response.writeHead(405, {'Allow': 'GET, HEAD'});
    response.end();
    return;
  }
  const pathname = new URL(request.url, 'http://127.0.0.1').pathname;
  if (!pathname.endsWith('/') && pages.has(pathname + '/')) {
    response.writeHead(301, {'Location': pathname + '/'});
    response.end();
    return;
  }
  const file = pages.get(pathname) || assets.get(pathname);
  if (!file) {
    response.writeHead(404, {'Content-Type': 'text/plain; charset=utf-8'});
    response.end('Pagina non trovata');
    return;
  }
  const extension = path.extname(file);
  const types = {'.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.webp': 'image/webp'};
  response.writeHead(200, {'Content-Type': types[extension], 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex, nofollow'});
  response.end(request.method === 'HEAD' ? undefined : fs.readFileSync(file));
});
server.listen(4327, host, () => console.log('Anteprima: http://' + host + ':4327'));
