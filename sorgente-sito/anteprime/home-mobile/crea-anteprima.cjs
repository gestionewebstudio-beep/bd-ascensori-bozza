// La copia da aprire sul telefono include le immagini e le destinazioni del menu.
const fs = require('node:fs');
const path = require('node:path');
const { navigazione, guide, invitiGuide } = require('./percorsi.cjs');
const { indiceServizi } = require('./indice-servizi.cjs');
const { percorsoCantiere, titoloCantiere, paginaCantiere, paginaRinnovo } = require('./pagine-intervento.cjs');
const { homeEditoriale } = require('./home-editoriale.cjs');
const { prospettoEsterno } = require('./prospetto-esterno.cjs');
const { paginaInstallazione } = require('./installazione-editoriale.cjs');
const { pagineServizi } = require('./servizi-completi.cjs');
const { pagineAscensori } = require('./ascensori-completi.cjs');
const { pagineAzienda, descrizioniAzienda } = require('./pagine-azienda.cjs');
const { paginaGuida, paginaIndiceGuide, approfondimenti } = require('./guide-complete.cjs');
const bozza = path.resolve(__dirname, '../../bozza');
const leggi = nome => fs.readFileSync(path.join(bozza, nome), 'utf8');
const percorsi = [...JSON.parse(leggi('pagine.json')), 'servizi/guasti-riparazioni/', percorsoCantiere, 'guide/', ...Object.keys(guide).map(id => 'guide/' + id + '/')];
const immagini = new Map();
const nuoviServizi = { ...pagineServizi, ...pagineAscensori };
const titoliPagina = {
  'azienda/': 'L’azienda di ascensori a Casoria',
  'contatti/': 'Contatti e sede di Casoria',
  'guide/': 'Guide su installazione, manutenzione e ammodernamento ascensori',
  'servizi/manutenzione-assistenza/': 'Manutenzione ascensori a Napoli e provincia',
  'servizi/guasti-riparazioni/': 'Assistenza e riparazione ascensori a Napoli',
  'servizi/ammodernamento-ascensori/': 'Ammodernamento ascensori a Napoli'
};
const descrizioni = {
  ...descrizioniAzienda,
  '': 'Installazione, manutenzione, riparazione e ammodernamento ascensori a Napoli e provincia. BD Ascensori, con sede a Casoria. Impianti interni ed esterni.',
  'servizi/': 'Ascensori, piattaforme elevatrici, montascale, montacarichi, automazioni e citofonia: consulta i servizi di BD Ascensori a Napoli e provincia.',
  'servizi/installazione-ascensori/': 'Installazione di ascensori interni ed esterni per case, condomini e aziende a Napoli e provincia. Sopralluogo, progetto, opere e documentazione.',
  'servizi/manutenzione-assistenza/': 'Manutenzione ascensori a Napoli e provincia per condomini, privati e aziende. Richiedi un preventivo per il tuo impianto elettrico o oleodinamico.',
  'servizi/guasti-riparazioni/': 'Ascensore fermo o porte bloccate? Chiama lo 081 7588070 per segnalare il guasto. Riparazioni multimarca a Napoli e provincia, con sede a Casoria.',
  'servizi/ammodernamento-ascensori/': 'Ammodernamento di ascensori a Napoli e in provincia. Rinnovo degli interni della cabina, sostituzione delle porte automatiche e del quadro di manovra.',
  'servizi/ascensori-esterni/': 'Installazione di ascensori esterni per case e condomini a Napoli e in provincia. Dal sopralluogo al montaggio del vano e della cabina, fino alla documentazione dell’impianto.',
  'guide/': 'Guide per chi deve installare un ascensore, confrontare due preventivi di manutenzione o rinnovare gli interni della cabina.',
  [percorsoCantiere]: 'Un ascensore esterno realizzato da B.D. Ascensori. Le foto mostrano il vano vetrato lungo la facciata, l’ingresso dal cortile e l’illuminazione della cabina.'
};
const footer = `<footer class="footer"><div class="wrap"><div><strong>B.D. Ascensori S.r.l.</strong>Casoria · Napoli e provincia</div><nav class="footer-links" aria-label="Pagine del sito"><a href="/">Home</a><a href="/servizi/">Servizi</a><a href="/azienda/">L’azienda</a><a href="/come-lavoriamo/">Come lavoriamo</a><a href="/lavori/">Lavori realizzati</a><a href="/guide/">Guide</a><a href="/contatti/">Contatti</a></nav><a class="back-top" href="#inizio">Torna in alto</a></div><div class="wrap footer-meta"><p>Via Giulio Pastore, 17 · 80026 Casoria (NA) · <a href="tel:+390817588070">Ufficio 081 7588070</a> · P. IVA 08388421219</p></div></footer>`;

function personalizzaHome(body) {
  const inizioCabina = body.indexOf('<div id="ascensore-animato"');
  const fineCabina = body.indexOf('<div class="photo-caption">', inizioCabina);
  if ([inizioCabina, fineCabina].includes(-1)) throw new Error('Verificare la posizione dell’ascensore animato.');
  const cabina = body.slice(inizioCabina, fineCabina);
  return body.replace(/<main\b[\s\S]*?<\/main>/, homeEditoriale(cabina, invitiGuide));
}

function pagina(percorso) {
  const id = percorso.split('/')[1];
  const guida = percorso.startsWith('guide/') && Boolean(id);
  const cantiere = percorso === percorsoCantiere;
  const modello = cantiere ? 'lavori/' : guida || id === 'guasti-riparazioni' ? 'servizi/manutenzione-assistenza/' : percorso === 'guide/' ? 'servizi/' : percorso;
  const sorgente = leggi(path.join(modello, 'index.html'));
  const [, classe, corpo] = sorgente.match(/<body id="inizio" class="([^"]*)">([\s\S]*?)<\/body>/);
  const titoloSpeciale = cantiere ? titoloCantiere : guida ? guide[id].titolo : titoliPagina[percorso];
  const titolo = titoloSpeciale ? titoloSpeciale + ' · B.D. Ascensori' : sorgente.match(/<title>(.*?)<\/title>/)[1];
  const descrizione = descrizioni[percorso] || (guida && approfondimenti[id].sommario) || sorgente.match(/<meta name="description" content="([^"]*)"/)[1];
  let contenuto = percorso ? corpo : personalizzaHome(corpo);
  let nuovoMain = pagineAzienda[percorso] || (percorso.startsWith('servizi/') && nuoviServizi[id]);
  if (percorso === 'azienda/') {
    nuovoMain = corpo.match(/<main\b[\s\S]*?<\/main>/)[0].replace(
      /<img src="\.\.\/assets\/ascensore-interno\.webp"[^>]*>/,
      '<div class="azienda-prospetto">' + prospettoEsterno + '</div>'
    );
  }
  if (guida) nuovoMain = paginaGuida(id);
  if (percorso === 'guide/') nuovoMain = paginaIndiceGuide;
  if (percorso === 'servizi/') nuovoMain = indiceServizi;
  if (cantiere) {
    // Il modello dell'indice lavori si trova un livello sopra la scheda.
    contenuto = contenuto.replaceAll('href="../', 'href="../../').replace(/<main\b[\s\S]*?<\/main>/, paginaCantiere);
  }
  if (percorso === 'servizi/ammodernamento-ascensori/') {
    contenuto = contenuto.replace(/<main\b[\s\S]*?<\/main>/, paginaRinnovo);
  }
  if (percorso === 'servizi/installazione-ascensori/') {
    contenuto = contenuto.replace(/<main\b[\s\S]*?<\/main>/, paginaInstallazione);
  }
  if (nuovoMain) contenuto = contenuto.replace(/<main\b[\s\S]*?<\/main>/, nuovoMain);
  const html = contenuto.replace(/<footer\b[\s\S]*?<\/footer>/, footer).replace(/<nav class="nav" id="menu"[\s\S]*?<\/nav>/, navigazione(percorso))
    .replace('Menu <span aria-hidden="true">☰</span>', '<span class="apri-menu">Menu <i aria-hidden="true">☰</i></span><span class="chiudi-menu">Chiudi <i aria-hidden="true">×</i></span>')
    .replace(/src="(?:\.\.\/)*assets\/([\w-]+\.webp)"/g, (_, nome) => {
      if (!immagini.has(nome)) {
        const bytes = fs.readFileSync(path.join(bozza, 'assets', nome));
        immagini.set(nome, 'data:image/webp;base64,' + bytes.toString('base64'));
      }
      return 'src="' + immagini.get(nome) + '"';
    })
    .replace(/href="([^"]+)"/g, (originale, href) => {
      if (/^(?:[a-z]+:|#)/i.test(href)) return originale;
      const destinazione = new URL(href, 'https://anteprima.invalid/' + percorso);
      const pagina = destinazione.pathname.slice(1);
      if (!percorsi.includes(pagina)) throw new Error('Pagina assente: ' + href);
      const query = new URLSearchParams(destinazione.search);
      if (pagina) query.set('pagina', pagina.replace(/\/$/, ''));
      return 'href="?' + query.toString().replaceAll('&', '&amp;') + destinazione.hash + '"';
    });
  return { titolo, descrizione, classe: percorso ? classe : 'home-percorsi', html };
}

const home = pagina('');
const interne = Object.fromEntries(percorsi.filter(Boolean).map(r => [r.slice(0, -1), pagina(r)]));
const dati = JSON.stringify(interne).replaceAll('<', '\\u003c');
const font = fs.readFileSync(path.join(__dirname, 'dm-sans-latin.woff2')).toString('base64');
const licenza = fs.readFileSync(path.join(__dirname, 'LICENZA-DM-Sans.txt'), 'utf8');
const stile = `/* ${licenza} */ @font-face{font-family:"DM Sans";src:url(data:font/woff2;base64,${font}) format("woff2");font-weight:100 1000;font-display:swap;}` + leggi('assets/site.css') +
  ['variante.css', 'composizione.css', 'pagine-complete.css', 'navigazione-editoriale.css', 'ascensori-completi.css', 'servizi-completi.css', 'pagine-azienda.css', 'guide-complete.css', 'confronto-installazione.css', 'indice-servizi.css', 'schede-e-pulsanti.css'].map(nome => fs.readFileSync(path.join(__dirname, nome), 'utf8')).join('\n');
// La prima osservazione del vano può arrivare dopo il tocco sul piano.
const interazioni = leggi('assets/site.js').replace('paused=true;syncPause();goToFloor', 'started=true;paused=true;syncPause();goToFloor')
  .replace('const serviceLabels={', 'const serviceLabels={"guasti-riparazioni":"Guasti e riparazioni ascensori",');
const dimostrazione = fs.readFileSync(path.join(__dirname, 'confronto-installazione.js'), 'utf8');
const galleria = fs.readFileSync(path.join(__dirname, 'galleria-lavoro.js'), 'utf8');
const risultato = `<!DOCTYPE html><html lang="it"><head><meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex,nofollow">
<meta name="description" content="${home.descrizione}"><title>${home.titolo}</title><style>${stile}</style></head>
<body id="inizio" class="${home.classe}">${home.html}
<script type="application/json" id="pagine"> ${dati}</script>
<script>
const vista = new URLSearchParams(location.search).get('pagina');
if (vista) {
  const pagine = JSON.parse(document.getElementById('pagine').textContent);
  if (Object.hasOwn(pagine, vista)) {
    const pagina = pagine[vista];
    document.title = pagina.titolo;
    document.querySelector('meta[name="description"]').content = pagina.descrizione;
    document.body.className = pagina.classe;
    document.body.innerHTML = pagina.html;
  }
} else {
  document.getElementById('pagine').remove();
}
</script><script>${interazioni}</script><script>${dimostrazione}</script><script>${galleria}</script><script>
if (new URLSearchParams(location.search).get('menu') === 'servizi') {
  if (matchMedia('(max-width:960px)').matches) menuButton.click();
  servicePicker.open = true;
}
</script></body></html>`;
fs.writeFileSync(path.join(__dirname, 'home.html'), risultato);
