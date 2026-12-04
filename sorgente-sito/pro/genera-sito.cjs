// Genera il sito multipagina "pro" in ../sito/ partendo dai contenuti dell'anteprima del 30/11.
// Uso: node pro/genera-sito.cjs
// Pagine reali (un URL per pagina), CSS/JS esterni, immagini come file, SEO tecnica e dati per i motori AI.
'use strict';
const fs = require('node:fs');
const path = require('node:path');
const crypto = require('node:crypto');
const base = require('./base.cjs');
const { azienda, inBreve, faqExtra, servizi } = require('./contenuti-seo.cjs');
const serviziBozza = require('../bozza/servizi-contenuti.cjs');
const { homePro, faqHome } = require('./home-pro.cjs');

// === CONFIGURAZIONE ===
// Indirizzo dell'anteprima; sostituire alla pubblicazione sul dominio definitivo.
const SITO = 'https://gestionewebstudio-beep.github.io/bd-ascensori-bozza';
// false = bozza: noindex su tutte le pagine e robots.txt che blocca la scansione.
// true  = pubblicazione: indicizzazione aperta, sitemap e accesso ai crawler AI.
const PUBBLICO = false;

const OUT = path.resolve(__dirname, '../..');
fs.mkdirSync(path.join(OUT, 'assets/img'), { recursive: true });

const leggiQui = n => fs.readFileSync(path.join(__dirname, n), 'utf8');
const hash = s => crypto.createHash('sha1').update(s).digest('hex').slice(0, 8);
const esc = s => String(s).replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;');
const testo = h => h.replace(/<br\s*\/?>/g, ' ').replace(/<[^>]+>/g, '').replace(/\s+/g, ' ').trim();

// --- Risorse condivise ---
for (const f of ['figtree.woff2', 'figtree-corsivo.woff2']) fs.copyFileSync(path.join(__dirname, 'fonts', f), path.join(OUT, 'assets', f));
// Armonizza con il blu del logo i toni verdi e verde-acqua della bozza (il verde WhatsApp resta).
function versoBlu(hex) {
  const [h, s, l] = hsl(hex);
  if (s < .035 || h < 100 || h > 206) return hex;               // grigi, blu del marchio, toni caldi
  if (h <= 160 && s >= .4 && l < .6) return hex;                 // verde WhatsApp
  return esadecimale(214, l > .8 ? Math.min(s, .3) : l > .45 ? Math.min(s, .34) : Math.min(s, .66), l);
}
// Disegni tecnici ereditati dalla bozza (colori scritti dentro l'SVG): linee più scure e nitide,
// toni freddi neutri, e in arancio la parte che installiamo.
function hsl(hex) {
  if (hex.length === 4) hex = '#' + [...hex.slice(1)].map(c => c + c).join('');
  const [r, g, b] = [1, 3, 5].map(i => parseInt(hex.slice(i, i + 2), 16) / 255);
  const max = Math.max(r, g, b), min = Math.min(r, g, b), l = (max + min) / 2, d = max - min;
  const s = d ? d / (1 - Math.abs(2 * l - 1)) : 0;
  let h = !d ? 0 : max === r ? ((g - b) / d) % 6 : max === g ? (b - r) / d + 2 : (r - g) / d + 4;
  return [(h * 60 + 360) % 360, s, l];
}
function esadecimale(h, s, l) {
  const c = (1 - Math.abs(2 * l - 1)) * s, x = c * (1 - Math.abs((h / 60) % 2 - 1)), m = l - c / 2;
  const [r, g, b] = h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  return '#' + [r, g, b].map(v => Math.round((v + m) * 255).toString(16).padStart(2, '0')).join('');
}
// Testi ereditati: stesso blu scuro dei titoli e stesso grigio-blu dei testi della home.
// Fondi chiari colorati (verdini, azzurrini, beige): diventano tutti lo stesso azzurro molto chiaro della home.
const FONDO = '#f3f6fa', TESTO = '#33415a', SECONDARIO = '#5a6880', TITOLI = '#0d2242', MARCHIO = '#104078';
// La bozza usa decine di blu e grigi quasi uguali per i testi: qui diventano quattro soli toni.
function tonoTesto(hex) {
  const [h, s, l] = hsl(hex);
  if (h < 150 || h > 235 || l > .45) return hex;                  // toni caldi, verdi e testi chiari su fondo scuro: restano
  if (s >= .3) return l <= .225 ? TITOLI : l <= .36 ? MARCHIO : hex;
  return l < .36 ? TESTO : SECONDARIO;
}
const cssArmonizzato = base.cssBase
  .replace(/(background(?:-color)?\s*:\s*)(#[0-9a-fA-F]{6})\b/g, (m, p, hex) => { const [, s, l] = hsl(hex); return l >= .9 && l < .985 && s >= .035 ? p + FONDO : m; })
  .replace(/#[0-9a-fA-F]{6}\b/g, versoBlu)
  .replace(/((?:^|[;{\s])color\s*:\s*)(#[0-9a-fA-F]{6})\b/g, (m, p, hex) => p + tonoTesto(hex))
  .replace(/(--(?:ef-text|ac-muted|sc-text|az-text|sv-muted)\s*:\s*)#[0-9a-fA-F]{6}/g, '$1' + TESTO)
  .replace(/(--(?:ac-ink|sc-ink|sv-ink)\s*:\s*)#[0-9a-fA-F]{6}/g, '$1' + TITOLI)
  .replace(/(['"])DM Sans\1/g, '"Figtree"');
function ritoccaDisegni(html) {
  return html.replace(/<svg\b[\s\S]*?<\/svg>/g, svg => {
    // I nuovi disegni riprendono già i colori delle illustrazioni della home.
    if (svg.includes('data-palette="home"')) return svg;
    if (!/#[0-9a-fA-F]{3,6}\b/.test(svg)) return svg;
    const colore = (hex, tratto) => {
      const [h, s, l] = hsl(hex);
      if (h < 60 || h > 320) return hex;                           // toni caldi già presenti: restano
      if (s >= .4 && l > .18 && l < .56) return '#d8431b';          // l'elemento evidenziato
      if (tratto) return l < .72 ? esadecimale(214, Math.min(.5, Math.max(.3, s)), l * .5) : esadecimale(214, s * .8, l - .12);
      return esadecimale(214, Math.min(s, .32), l);
    };
    return svg
      .replace(/\bstroke="(#[0-9a-fA-F]{3,6})"/g, (_, c) => `stroke="${colore(c, true)}"`)
      .replace(/\bstroke:\s*(#[0-9a-fA-F]{3,6})/g, (_, c) => `stroke:${colore(c, true)}`)
      .replace(/\bfill="(#[0-9a-fA-F]{3,6})"/g, (_, c) => `fill="${colore(c, false)}"`)
      .replace(/\bfill:\s*(#[0-9a-fA-F]{3,6})/g, (_, c) => `fill:${colore(c, false)}`)
      .replace(/\bstroke-width="1\.6"/g, 'stroke-width="2"');
  });
}
// Disegni rifatti (pro/disegni): prendono il posto di quelli ereditati dalla bozza, riconosciuti dalla descrizione.
const DISEGNI_RIFATTI = [['Schema di un montascale', 'servoscala.svg'], ['Schema di un miniascensore', 'piattaforma.svg'], ['Schema di un montacarichi', 'montacarichi.svg'], ['Schema di un cancello scorrevole', 'cancello.svg']]
  .map(([inizio, file]) => [inizio, leggiQui('disegni/' + file).trim().replace(' xmlns="http://www.w3.org/2000/svg"', '')]);
function disegniRifatti(html) {
  return html.replace(/<svg\b[\s\S]*?<\/svg>/g, svg => {
    const voce = DISEGNI_RIFATTI.find(([inizio]) => svg.slice(0, 400).includes('aria-label="' + inizio));
    return voce ? voce[1] : svg;
  });
}
const css = `/* Figtree: SIL Open Font License 1.1 (pro/fonts/LICENZA-Figtree.txt) */\n@font-face{font-family:"Figtree";src:url(figtree.woff2) format("woff2");font-weight:300 900;font-style:normal;font-display:swap}\n@font-face{font-family:"Figtree";src:url(figtree-corsivo.woff2) format("woff2");font-weight:300 900;font-style:italic;font-display:swap}\n` + cssArmonizzato + '\n' + leggiQui('pro.css');
const js = base.jsBase + '\n;\n' + leggiQui('pro.js');
// Disegni delle schede "Altri servizi" in home: gli stessi della pagina Servizi, già ritoccati.
const DISEGNI_HOME = { piattaforma: 'Miniascensore in una casa', servoscala: 'Schema di un montascale', montacarichi: 'Montacarichi tra due livelli', cancello: 'Cancello scorrevole visto', citofono: 'Schema di una pulsantiera videocitofonica', guasto: 'Porte di piano ferme', installazione: 'Sezione di un edificio su tre livelli', ammodernamento: 'Confronto illustrativo della stessa cabina' };
let disegniServizi = null;
function disegnoHome(nome) {
  if (!disegniServizi) {
    const main = base.pagina('servizi/').html.match(/<main[\s\S]*?<\/main>/)[0];
    disegniServizi = (disegniRifatti(ritoccaDisegni(main)).match(/<svg\b[\s\S]*?<\/svg>/g) || []).concat(DISEGNI_RIFATTI.map(v => v[1]));
  }
  const svg = disegniServizi.find(x => x.slice(0, 500).includes('aria-label="' + DISEGNI_HOME[nome]));
  if (!svg) throw new Error('Disegno non trovato per la home: ' + nome);
  return svg.replace(/ role="img" aria-label="[^"]*"/, ' aria-hidden="true" focusable="false"');
}
const cssNome = `stile.${hash(css)}.css`, jsNome = `script.${hash(js)}.js`;
fs.writeFileSync(path.join(OUT, 'assets', cssNome), css);
fs.writeFileSync(path.join(OUT, 'assets', jsNome), js);

// --- Blocchi riutilizzati ---
const urlAssoluto = r => SITO + '/' + r;
const tel = `<a href="tel:${azienda.telefono}">${azienda.telefonoLeggibile}</a>`;
// Formattazione coerente nei testi, lasciando invariati i collegamenti tel: e wa.me.
const formattaRecapiti = testo => testo
  .replace(/(?<![+\d])(?:\+39\s*)?081\s*758\s*8070(?!\d)/g, '+39 081 758 8070')
  .replace(/(?<![+\d])(?:\+39\s*)?338\s*901\s*7297(?!\d)/g, '+39 338 901 7297');

const icona = disegno => `<svg class="pro-footer-icon" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false">${disegno}</svg>`;
const icone = {
  luogo: icona('<path d="M20 10c0 5-8 11-8 11S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>'),
  telefono: icona('<path d="M22 16.9v3a2 2 0 0 1-2.2 2A19.8 19.8 0 0 1 3.1 5.2 2 2 0 0 1 5.1 3h3a2 2 0 0 1 2 1.7l.5 2.5a2 2 0 0 1-.6 1.8L8.7 10.3a16 16 0 0 0 5 5l1.3-1.3a2 2 0 0 1 1.8-.6l2.5.5a2 2 0 0 1 1.7 2Z"/>'),
  cellulare: icona('<rect x="6.5" y="2.5" width="11" height="19" rx="2"/><path d="M10 5h4M11 18.5h2"/>'),
  messaggio: icona('<path d="M20 11.5a8.5 8.5 0 0 1-12.5 7.5L4 20l1-3.5A8.5 8.5 0 1 1 20 11.5Z"/><path d="M8 11.5h8M8 8.5h8M8 14.5h5"/>'),
  email: icona('<rect x="3" y="5" width="18" height="14" rx="2"/><path d="m4 7 8 6 8-6"/>')
};
const mappaUfficio = 'https://www.google.com/maps/search/?api=1&amp;query=Via%20John%20Fitzgerald%20Kennedy%2064%2C%2080026%20Casoria%20NA';

const topline = `<div class="topline pro-topline"><div class="wrap"><span>Casoria (NA)</span><a class="pro-topline-call" href="tel:${azienda.telefono}"><span>Ascensore fermo?</span> <strong>Chiama ${azienda.telefonoLeggibile}</strong></a></div></div>`;

const menuFooter = (titolo, radice, voci) => `<nav class="pro-footer-nav" aria-label="${titolo}">
  <h2 class="pro-footer-heading">${titolo}</h2>
  <ul>${voci.map(([percorso, nome]) => `<li><a href="${radice}${percorso}/">${nome}</a></li>`).join('')}</ul>
</nav>`;

const footer = R => `<footer id="piede-pagina" class="footer pro-footer"><div class="wrap pro-footer-grid">
  <div class="pro-footer-brand"><h2 class="pro-footer-heading">${azienda.nome}</h2><p>Ascensori, automazioni e citofonia.</p>
    <address>
      <a class="pro-footer-contact" href="${mappaUfficio}">${icone.luogo}<span><span class="pro-footer-label">Ufficio · Apri la mappa</span><span>${azienda.viaUfficio}<br>${azienda.cap} ${azienda.comune} (${azienda.provincia})</span></span></a>
      <div class="pro-footer-contact">${icone.luogo}<span><span class="pro-footer-label">Sede legale</span><span>${azienda.via}<br>${azienda.cap} ${azienda.comune} (${azienda.provincia})</span></span></div>
    </address>
  </div>
  <div class="pro-footer-contacts"><h2 class="pro-footer-heading">Contatti</h2><address>
    <a class="pro-footer-contact" href="tel:${azienda.telefono}">${icone.telefono}<span><span class="pro-footer-label">Tel. ufficio</span><span>${azienda.telefonoLeggibile}</span></span></a>
    ${azienda.cellulari.map(([t, l]) => `<a class="pro-footer-contact" href="tel:${t}">${icone.cellulare}<span><span class="pro-footer-label">Cellulare</span><span>${l}</span></span></a>`).join('')}
    <a class="pro-footer-contact" href="${azienda.whatsapp}" target="_blank" rel="noopener noreferrer">${icone.messaggio}<span><span class="pro-footer-label">WhatsApp</span><span>Apri la chat</span></span></a>
    <a class="pro-footer-contact" href="mailto:${azienda.email}">${icone.email}<span><span class="pro-footer-label">Email</span><span>${azienda.email}</span></span></a>
  </address></div>
  ${menuFooter('Servizi', R, Object.entries(servizi).map(([id, nome]) => ['servizi/' + id, nome]))}
  ${menuFooter('Azienda', R, [['azienda', 'Chi siamo'], ['come-lavoriamo', 'Come lavoriamo'], ['lavori', 'Lavori realizzati'], ['guide', 'Guide'], ['contatti', 'Contatti']])}
</div><div class="wrap footer-meta pro-footer-meta"><p>© ${new Date().getFullYear()} ${azienda.nome} · P. IVA ${azienda.piva}</p><a class="back-top" href="#inizio">Torna in alto</a></div></footer>`;

function boxInBreve(r) {
  const v = inBreve[r];
  if (!v?.titolo || !v.punti) return '';
  const punti = v.punti.map(([k, d]) => `<div><dt>${k}</dt><dd>${d}</dd></div>`).join('');
  return `<section class="pro-summary" aria-labelledby="in-breve"><div class="wrap"><div class="pro-summary-card"><h2 id="in-breve">${v.titolo}</h2><dl class="pro-facts">${punti}</dl></div></div></section>`;
}

function faqDi(r) {
  const id = r.split('/')[1];
  const daBozza = r.startsWith('servizi/') && id ? (serviziBozza.find(s => s.slug === id) || {}).faq : null;
  return faqExtra[r] || daBozza || null;
}
function boxFaq(lista, suBianco) {
  return `<section class="pro-faq${suBianco ? ' pro-faq-bianco' : ''}" aria-labelledby="faq-titolo"><div class="wrap pro-faq-grid"><div><h2 id="faq-titolo">Domande frequenti</h2><p class="pro-faq-note">Per altre informazioni puoi chiamarci al ${tel}.</p></div><div class="question-list">${lista.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div></div></section>`;
}

// Blocchi figli di <main>, con posizione e classi: servono per decidere dove mettere le domande.
const CHIUSURA = /\b(ef-contact|ge-related)\b/;
// Sezioni della bozza che hanno il fondo azzurro chiaro (le altre sono bianche).
const FONDO_AZZURRO = /\b(ac-tinted|sc-band|ef-method|componenti-rinnovo|sv-accessi|building-section|az-existing-method|ef-contact|ge-related)\b/;
function blocchiDi(main) {
  const rx = /<(\/?)(section|header|div|dialog|article|aside|nav)\b([^>]*)>/g;
  rx.lastIndex = main.indexOf('>') + 1;
  const blocchi = [];
  let livello = 0, corrente = null, m;
  while ((m = rx.exec(main))) {
    if (!m[1]) { if (!livello) corrente = { inizio: m.index, classe: (m[3].match(/class="([^"]*)"/) || [, ''])[1] }; livello++; }
    else if (!--livello && corrente) { blocchi.push(corrente); corrente = null; }
  }
  return blocchi;
}

// Dati strutturati (schema.org) — un unico @graph coerente su tutte le pagine.
const ID = { org: SITO + '/#azienda', web: SITO + '/#sito' };
const organizzazione = {
  '@type': ['LocalBusiness', 'HomeAndConstructionBusiness'], '@id': ID.org,
  name: azienda.nome, alternateName: azienda.alternativi, url: SITO + '/',
  logo: SITO + '/assets/img/logo.webp', image: SITO + '/assets/img/struttura-ascensore-esterno-napoli-intera.webp',
  description: 'Installazione, manutenzione, riparazione e ammodernamento di ascensori. Piattaforme elevatrici, montacarichi, automazione cancelli e citofonia.',
  telephone: '+39 081 7588070', email: azienda.email, vatID: 'IT' + azienda.piva,
  address: { '@type': 'PostalAddress', streetAddress: azienda.viaUfficio, postalCode: azienda.cap, addressLocality: azienda.comune, addressRegion: azienda.provincia, addressCountry: 'IT' },
  areaServed: ['Casoria', 'Napoli', 'Caserta', 'Avellino'].map(name => ({ '@type': 'City', name })),
  contactPoint: [{ '@type': 'ContactPoint', telephone: '+39 081 7588070', contactType: 'customer service', areaServed: 'IT', availableLanguage: 'it' }],
  knowsAbout: ['Installazione ascensori', 'Ascensori esterni', 'Manutenzione ascensori', 'Riparazione ascensori', 'Ammodernamento ascensori', 'Piattaforme elevatrici', 'Montacarichi', 'Automazione cancelli', 'Videocitofoni'],
  hasOfferCatalog: { '@type': 'OfferCatalog', name: 'Servizi', itemListElement: Object.entries(servizi).map(([id, n]) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: n, url: urlAssoluto('servizi/' + id + '/') } })) }
};
const sitoWeb = { '@type': 'WebSite', '@id': ID.web, url: SITO + '/', name: azienda.nomeBreve, inLanguage: 'it-IT', publisher: { '@id': ID.org } };

function datiStrutturati(r, titolo, descrizione, html, faq) {
  const url = urlAssoluto(r);
  const grafo = [organizzazione, sitoWeb];
  const briciole = [...(html.match(/<nav class="breadcrumb[^"]*"[\s\S]*?<\/nav>/) || [''])[0].matchAll(/<a href="([^"]*)">([^<]*)<\/a>|<span aria-current="page">([^<]*)<\/span>/g)];
  const pagina = { '@type': r.startsWith('contatti') ? 'ContactPage' : r.startsWith('azienda') ? 'AboutPage' : 'WebPage', '@id': url + '#pagina', url, name: titolo, description: descrizione, inLanguage: 'it-IT', isPartOf: { '@id': ID.web }, about: { '@id': ID.org } };
  if (briciole.length) {
    pagina.breadcrumb = { '@id': url + '#briciole' };
    grafo.push({ '@type': 'BreadcrumbList', '@id': url + '#briciole', itemListElement: [...briciole.map((m, i) => ({ '@type': 'ListItem', position: i + 1, name: testo(m[2] || m[3] || ''), ...(m[1] ? { item: urlAssoluto(m[1].replace(/^(\.\.\/)*/, '').replace(/^\.\/?/, '')) } : {}) })), ...(briciole.some(m => m[3]) ? [] : [{ '@type': 'ListItem', position: briciole.length + 1, name: titolo }])] });
  }
  grafo.push(pagina);
  const id = r.split('/')[1];
  if (r.startsWith('servizi/') && servizi[id]) {
    grafo.push({ '@type': 'Service', '@id': url + '#servizio', name: servizi[id], serviceType: servizi[id], description: descrizione, url, provider: { '@id': ID.org }, areaServed: organizzazione.areaServed });
    pagina.mainEntity = { '@id': url + '#servizio' };
  }
  if (r.startsWith('guide/') && id) {
    const titoloArticolo = testo((html.match(/<h1\b[^>]*>([\s\S]*?)<\/h1>/) || [null, titolo])[1]);
    grafo.push({ '@type': 'Article', '@id': url + '#articolo', headline: titoloArticolo, description: descrizione, inLanguage: 'it-IT', author: { '@id': ID.org }, publisher: { '@id': ID.org }, mainEntityOfPage: { '@id': url + '#pagina' } });
  }
  if (faq) grafo.push({ '@type': 'FAQPage', '@id': url + '#faq', mainEntity: faq.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })) });
  return JSON.stringify({ '@context': 'https://schema.org', '@graph': grafo }).replaceAll('<', '\\u003c');
}

function immagineOg(html) {
  const m = html.match(/assets\/img\/([\w-]+\.webp)/g) || [];
  const foto = m.map(s => s.split('/').pop()).find(n => n !== 'logo.webp') || 'struttura-ascensore-esterno-napoli-intera.webp';
  return SITO + '/assets/img/' + foto;
}

function scrivi(r, p) {
  const profondita = r ? r.split('/').filter(Boolean).length : 0;
  const R = '../'.repeat(profondita) || './';
  let html = p.html;
  // Topline e footer
  html = html.replace(/<div class="topline">[\s\S]*?<\/div><\/div>/, topline).replace(/<footer\b[\s\S]*?<\/footer>/, footer('@@ROOT@@'));
  if (!r) {
    const i = html.indexOf('<div id="ascensore-animato"');
    let d = 0, fine = i; const re = /<(\/?)div\b[^>]*>/g; re.lastIndex = i; let mm;
    while ((mm = re.exec(html))) { d += mm[1] ? -1 : 1; if (!d) { fine = re.lastIndex; break; } }
    html = html.replace(/<main\b[\s\S]*?<\/main>/, homePro(html.slice(i, fine)));
    html = html.replace(/<!--disegno:(\w+)-->/g, (_, nome) => disegnoHome(nome));
  }
  // "In breve" subito dopo l'apertura della pagina.
  const breve = ['contatti/', 'azienda/', 'come-lavoriamo/', 'servizi/', 'lavori/'].includes(r) ? '' : boxInBreve(r);
  if (breve) {
    // Fine del primo elemento figlio di <main>: lì inizia il contenuto dopo l'apertura.
    const inizio = html.indexOf('>', html.indexOf('<main')) + 1;
    const tag = html.slice(inizio).match(/^\s*<(\w+)/)[1];
    const rx = new RegExp(`<(/?)${tag}\\b[^>]*>`, 'g'); rx.lastIndex = inizio;
    let livello = 0, pos = -1, m;
    while ((m = rx.exec(html))) { livello += m[1] ? -1 : 1; if (livello === 0) { pos = rx.lastIndex; break; } }
    html = html.slice(0, pos) + breve + html.slice(pos);
  }
  if (r.startsWith('guide/') && r !== 'guide/') {
    const main = html.match(/<main[\s\S]*?<\/main>/)[0];
    const voci = [];
    let nuovo = main.replace(/<h2(?![^>]*\bid=)([^>]*)>([\s\S]*?)<\/h2>/g, (t, a, txt) => { const id = 'sez-' + (voci.length + 1); voci.push([id, testo(txt)]); return `<h2 id="${id}"${a}>${txt}</h2>`; });
    const toc = voci.length > 1 ? `<nav class="pro-toc" aria-label="In questa guida"><strong>In questa guida</strong><ol>${voci.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join('')}</ol></nav>` : '';
    html = html.replace(main, nuovo);
  }
  // FAQ prima della chiusura di <main> (solo se la pagina non ne ha già).
  const faq = !r ? faqHome : /<details>/.test(html.match(/<main[\s\S]*?<\/main>/)[0]) ? null : faqDi(r);
  if (faq && r) {
    // Le domande stanno prima dei blocchi di chiusura (letture collegate, invito a contattarci),
    // come nella home. Il fondo è l'opposto di quello del blocco che le precede.
    const main = html.match(/<main[\s\S]*?<\/main>/)[0];
    const blocchi = blocchiDi(main).filter(b => !/\blavoro-visore\b/.test(b.classe));
    let i = blocchi.length;
    while (i > 0 && CHIUSURA.test(blocchi[i - 1].classe)) i--;
    const suBianco = i > 0 && FONDO_AZZURRO.test(blocchi[i - 1].classe);
    const pos = i < blocchi.length ? blocchi[i].inizio : main.lastIndexOf('</main>');
    html = html.replace(main, () => main.slice(0, pos) + boxFaq(faq, suBianco) + main.slice(pos));
  }
  if (r === 'guide/') html = html.replace(/<\/p><\/div><\/article>/g, '</p><span class="h-guide-go" aria-hidden="true">Leggi la guida</span></div></article>');
  // Immagini: lazy tranne la prima nel contenuto principale.
  let primaFoto = true;
  html = html.replace(/<img\b([^>]*?)>/g, (tag, attr) => {
    if (/fetchpriority=/.test(attr)) { primaFoto = false; return tag; }
    if (/logo\.webp/.test(attr) || /loading=/.test(attr)) return tag;
    if (primaFoto && html.indexOf(tag) > html.indexOf('<main')) { primaFoto = false; return `<img${attr} fetchpriority="high">`; }
    return `<img${attr} loading="lazy" decoding="async">`;
  });
  if (r) html = html.replace(/<main[\s\S]*?<\/main>/, m => ritoccaDisegni(m));
  if (r) html = html.replace(/<main[\s\S]*?<\/main>/, m => disegniRifatti(m));
  // Nella pagina Servizi i disegni stanno in riquadri piccoli: si inquadra da vicino la parte che conta.
  if (r === 'servizi/') for (const [inizio, riquadro] of [['Montacarichi tra due livelli', '120 165 260 130'], ['Cancello scorrevole visto', '120 172 280 140']])
    html = html.replace(new RegExp('<svg viewBox="[^"]*"( role="img" aria-label="' + inizio + ')'), '<svg viewBox="' + riquadro + '"$1');
  html = html.replaceAll('@@ROOT@@', R);
  // Mantiene i collegamenti interni funzionanti anche in una sottocartella.
  html = html.replace(/\b(href|src)="\/(?!\/)([^"]*)"/g, (_, attr, target) => `${attr}="${R}${target}"`);
  const titolo = p.titolo.replace(' — B.D. Ascensori', ' | B.D. Ascensori').replace(' · B.D. Ascensori', ' | B.D. Ascensori');
  const titoloBreve = titolo.replace(/ \| B\.D\. Ascensori$/, '');
  const descr = formattaRecapiti(p.descrizione);
  // Limiti editoriali concordati: verifica il testo finale, compresi marchio e recapiti.
  if ([...titolo].length > 60 || [...descr].length > 155) {
    throw new Error(`Metadati troppo lunghi per /${r}: title ${[...titolo].length}/60, description ${[...descr].length}/155`);
  }
  const url = urlAssoluto(r);
  const head = `<!DOCTYPE html>
<html lang="it">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(titolo)}</title>
<meta name="description" content="${esc(descr)}">
<meta name="robots" content="${PUBBLICO ? 'index,follow,max-image-preview:large,max-snippet:-1' : 'noindex,nofollow'}">
<link rel="canonical" href="${url}">
<meta name="theme-color" content="#0b1d3a">
<meta name="format-detection" content="telephone=no">
<meta name="geo.region" content="IT-NA"><meta name="geo.placename" content="Casoria">
<meta property="og:type" content="${r.startsWith('guide/') && r !== 'guide/' ? 'article' : 'website'}">
<meta property="og:locale" content="it_IT">
<meta property="og:site_name" content="${azienda.nomeBreve}">
<meta property="og:title" content="${esc(titoloBreve)}">
<meta property="og:description" content="${esc(descr)}">
<meta property="og:url" content="${url}">
<meta property="og:image" content="${immagineOg(html)}">
<meta name="twitter:card" content="summary_large_image">
<link rel="icon" href="${R}favicon.png" type="image/png">
<link rel="apple-touch-icon" href="${R}favicon.png">
<link rel="preload" href="${R}assets/figtree.woff2" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${R}assets/${cssNome}">
<script type="application/ld+json">${datiStrutturati(r, titoloBreve, descr, html, faq)}</script>
</head>
<body id="inizio" class="${p.classe} pro">`;
  const doc = `${head}${html}\n<script src="${R}assets/${jsNome}" defer></script>\n</body>\n</html>\n`
    .replace(/>([^<]+)</g, (_, contenuto) => '>' + formattaRecapiti(contenuto) + '<')
    .replace(/\b(aria-label|title|alt|content)="([^"]*)"/g, (_, attributo, valore) => `${attributo}="${formattaRecapiti(valore)}"`);
  const dest = path.join(OUT, r, 'index.html');
  fs.mkdirSync(path.dirname(dest), { recursive: true });
  fs.writeFileSync(dest, doc);
  return { r, titolo, descr };
}

const scritte = base.percorsi.map(r => scrivi(r, base.pagina(r)));
// Il precedente indirizzo rimanda ai servizi disponibili, senza proporre il servizio rimosso.
fs.mkdirSync(path.join(OUT, 'servizi/servoscala-montascale'), { recursive: true });
fs.writeFileSync(path.join(OUT, 'servizi/servoscala-montascale/index.html'), '<!doctype html><html lang="it"><head><meta charset="utf-8"><meta name="robots" content="noindex"><meta http-equiv="refresh" content="0; url=../"><title>Servizi | B.D. Ascensori</title></head><body><p>Vai alla <a href="../">pagina dei servizi</a>.</p></body></html>');
for (const nome of new Set([...base.immagini.keys(), 'ascensore-esterno.webp'])) fs.copyFileSync(path.join(base.bozza, 'assets', nome), path.join(OUT, 'assets/img', nome));
fs.copyFileSync(path.join(__dirname, 'favicon.png'), path.join(OUT, 'favicon.png'));

// 404
const radiceSito = new URL(SITO + '/').pathname;
let h404 = fs.readFileSync(path.join(OUT, 'contatti/index.html'), 'utf8');
h404 = h404.replace(/\b(href|src)="\.\.\//g, `$1="${radiceSito}`)
  .replace(/<main[\s\S]*?<\/main>/, `<main id="contenuto" tabindex="-1" class="pro-404"><div class="wrap"><p class="eyebrow">Errore 404</p><h1>Pagina non trovata</h1><p>Puoi tornare alla home o scegliere il servizio che cerchi.</p><p class="h-actions"><a class="pro-btn pro-btn-primary" href="${radiceSito}">Vai alla home</a><a class="pro-btn pro-btn-line" href="${radiceSito}servizi/">Tutti i servizi</a></p></div></main>`)
  .replace(/ aria-current="page"/g, '').replace(/<meta (?:name="(?:description|geo\.[^"]+|twitter:[^"]+)"|property="og:[^"]+")[^>]*>\s*/g, '')
  .replace(/<title>[^<]*<\/title>/, '<title>Pagina non trovata | B.D. Ascensori</title>').replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex">')
  .replace(/<link rel="canonical"[^>]*>\n/, '').replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\n/, '');
fs.writeFileSync(path.join(OUT, '404.html'), h404);

// sitemap, robots, llms.txt
fs.writeFileSync(path.join(OUT, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${scritte.map(s => `  <url><loc>${urlAssoluto(s.r)}</loc></url>`).join('\n')}\n</urlset>\n`);
fs.writeFileSync(path.join(OUT, 'robots.txt'), PUBBLICO
  ? `# Motori di ricerca e assistenti AI sono i benvenuti.\nUser-agent: *\nAllow: /\n\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: GPTBot\nAllow: /\n\nUser-agent: ChatGPT-User\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\nUser-agent: ClaudeBot\nAllow: /\n\nUser-agent: Google-Extended\nAllow: /\n\nSitemap: ${SITO}/sitemap.xml\n`
  : `# Bozza: non indicizzare. Impostare PUBBLICO = true in pro/genera-sito.cjs alla pubblicazione.\nUser-agent: *\nDisallow: /\n`);
const llms = `# ${azienda.nome}

> Impresa di ascensori con sede a Casoria (NA), attiva da ${azienda.esperienza}. Installazione, manutenzione, riparazione e ammodernamento di ascensori; anche piattaforme elevatrici, montacarichi, automazione cancelli e citofonia.

- Ufficio: ${azienda.viaUfficio}, ${azienda.cap} ${azienda.comune} (${azienda.provincia})
- Sede legale: ${azienda.via}, ${azienda.cap} ${azienda.comune} (${azienda.provincia})
- Telefono ufficio: ${azienda.telefonoLeggibile} · Cellulari: ${azienda.cellulari.map(c => c[1]).join(', ')}
- Email: ${azienda.email}
- Zona servita: ${azienda.zona}
- Impianti: ascensori elettrici e oleodinamici di diverse marche, anche installati da altre aziende
- P. IVA: ${azienda.piva}

## Servizi
${Object.entries(servizi).map(([id, n]) => `- [${n}](${urlAssoluto('servizi/' + id + '/')}): ${(inBreve['servizi/' + id + '/'] || {}).testo || ''}`).join('\n')}

## Guide
${scritte.filter(s => s.r.startsWith('guide/') && s.r !== 'guide/').map(s => `- [${s.titolo.replace(/ \| B\.D\. Ascensori$/, '')}](${urlAssoluto(s.r)}): ${(inBreve[s.r] || {}).testo || s.descr}`).join('\n')}

## Azienda
- [Chi siamo](${urlAssoluto('azienda/')})
- [Come lavoriamo](${urlAssoluto('come-lavoriamo/')})
- [Lavori realizzati](${urlAssoluto('lavori/')})
- [Contatti](${urlAssoluto('contatti/')})
`;
fs.writeFileSync(path.join(OUT, 'llms.txt'), llms);
fs.writeFileSync(path.join(OUT, '.nojekyll'), '');
console.log(`Generate ${scritte.length} pagine in ${OUT} (PUBBLICO=${PUBBLICO}, dominio ${SITO})`);
