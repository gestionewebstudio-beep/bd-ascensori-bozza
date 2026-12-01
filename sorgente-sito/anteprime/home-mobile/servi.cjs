const http = require('node:http');
const fs = require('node:fs');
const path = require('node:path');
const pagine = new Map([['/', 'index.html'], ['/home.html', 'home.html']]);
http.createServer((req, res) => {
  const nome = pagine.get(new URL(req.url, 'http://localhost').pathname);
  if (!nome || !['HEAD', 'GET'].includes(req.method)) {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8', 'Cache-Control': 'no-store', 'X-Robots-Tag': 'noindex' });
  if (req.method === 'HEAD') res.end();
  else fs.createReadStream(path.join(__dirname, nome)).pipe(res);
}).listen(4328, '127.0.0.1');
