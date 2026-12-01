const fs = require('node:fs');
const path = require('node:path');
const css = fs.readFileSync(path.join(__dirname,'movimento.css'),'utf8');
const js = fs.readFileSync(path.join(__dirname,'movimento.js'),'utf8');
const demo = `<div class="lift-demo lift-arrived" role="group" aria-label="Ascensore animato: scegli un piano per vederlo in movimento">
        <div class="lift-demo-heading"><span>Il movimento,<br>la nostra specialità.</span><span class="lift-display" aria-hidden="true">00 •</span></div>
        <div class="lift-shaft" aria-hidden="true"><div class="lift-rail"></div><div class="lift-rail"></div><div class="lift-cables"></div><span class="lift-floor is-current" data-floor="0"></span><span class="lift-floor" data-floor="1"></span><span class="lift-floor" data-floor="2"></span><div class="lift-cabin"><div class="lift-cabin-light"></div><div class="lift-door lift-door-left"></div><div class="lift-door lift-door-right"></div></div></div>
        <div class="lift-controls"><button type="button" data-go="0" aria-label="Porta l’ascensore al piano zero" aria-pressed="true">0</button><button type="button" data-go="1" aria-label="Porta l’ascensore al primo piano" aria-pressed="false">1</button><button type="button" data-go="2" aria-label="Porta l’ascensore al secondo piano" aria-pressed="false">2</button><button type="button" class="lift-pause" aria-label="Ferma animazione ascensore" aria-pressed="false">Pausa</button></div>
      </div>`;
const phone = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M7 3H4a1 1 0 0 0-1 1c0 9.4 7.6 17 17 17a1 1 0 0 0 1-1v-3l-5-2-2 2a15 15 0 0 1-7-7l2-2z"/></svg>`;
const whatsapp = `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M21 11.5a9 9 0 0 1-13.4 7.8L3 21l1.6-4.7A9 9 0 1 1 21 11.5Z"/><path d="m8 7 2 3-1 1c1 2 2 3 4 4l1-1 3 2c-2 3-9-1-10-5-.4-1.4 0-3 1-4Z"/></svg>`;
const contact = `<nav class="quick-contact" aria-label="Contatto rapido"><a class="quick-whatsapp" href="#contatti" aria-label="WhatsApp: numero in conferma">${whatsapp}<span>WhatsApp</span></a><a class="quick-phone" href="tel:+390817588070" aria-label="Chiama B.D. Ascensori allo 081 7588070">${phone}<span>Chiama</span></a></nav>`;
for(const rel of ['index.html','../pubblicazione-github/index.html']) {
  const file = path.join(__dirname,rel);
  let html = fs.readFileSync(file,'utf8');
  if(html.includes('class="lift-demo')) throw new Error('Componente già inserito');
  html = html.replace('  </style>', `${css}\n  </style>`);
  html = html.replace('<div class="photo-caption">', `${demo}<div class="photo-caption">`);
  html = html.replace('  <script>', `  ${contact}\n  <script>`);
  html = html.replace('  </script>', `${js}\n  </script>`);
  fs.writeFileSync(file,html);
}
