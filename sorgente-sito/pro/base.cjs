// La copia da aprire sul telefono include le immagini e le destinazioni del menu.
const fs = require('node:fs');
const path = require('node:path');
const { navigazione, guide, invitiGuide } = require('../anteprime/home-mobile/percorsi.cjs');
const { indiceServizi } = require('../anteprime/home-mobile/indice-servizi.cjs');
const { percorsoCantiere, titoloCantiere, paginaCantiere, paginaRinnovo } = require('../anteprime/home-mobile/pagine-intervento.cjs');
const { homeEditoriale } = require('../anteprime/home-mobile/home-editoriale.cjs');
const { prospettoEsterno } = require('../anteprime/home-mobile/prospetto-esterno.cjs');
const { paginaInstallazione } = require('../anteprime/home-mobile/installazione-editoriale.cjs');
const { pagineServizi } = require('../anteprime/home-mobile/servizi-completi.cjs');
const { pagineAscensori } = require('../anteprime/home-mobile/ascensori-completi.cjs');
const { pagineAzienda, descrizioniAzienda } = require('../anteprime/home-mobile/pagine-azienda.cjs');
const { paginaGuida, paginaIndiceGuide, approfondimenti } = require('../anteprime/home-mobile/guide-complete.cjs');
const bozza = path.resolve(__dirname, '../bozza');
const leggi = nome => fs.readFileSync(path.join(bozza, nome), 'utf8');
const percorsi = [...JSON.parse(leggi('pagine.json')).filter(r => r !== 'servizi/servoscala-montascale/'), 'servizi/guasti-riparazioni/', percorsoCantiere, 'guide/', ...Object.keys(guide).map(id => 'guide/' + id + '/')];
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
  '': 'Installazione, manutenzione e riparazione ascensori in Campania. B.D. Ascensori ha sede a Casoria e opera nelle aree di Napoli, Caserta e Avellino.',
  'servizi/': 'Ascensori, piattaforme elevatrici, montacarichi, automazioni e citofonia: scopri i servizi di B.D. Ascensori in Campania.',
  'servizi/installazione-ascensori/': 'Installazione di ascensori interni ed esterni per case, condomini e aziende a Napoli e provincia. Sopralluogo, progetto, opere e documentazione.',
  'servizi/manutenzione-assistenza/': 'Manutenzione ascensori a Napoli e provincia per condomini, privati e aziende. Richiedi un preventivo per il tuo impianto elettrico o oleodinamico.',
  'servizi/guasti-riparazioni/': 'Assistenza ascensori 24 ore su 24 per guasti ed emergenze. Dalla sede di Casoria interveniamo in Campania anche su impianti installati da altre aziende.',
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
      'alt="Ascensore in un ambiente interno: fotografia di B.D. Ascensori"',
      'alt="Ascensore con struttura vetrata all’interno di un edificio"'
    ).replace(
      'La nostra sede è a Casoria; operiamo a Napoli e in tutta la provincia, dal centro città ai comuni del territorio.',
      'La nostra sede è a Casoria e operiamo in Campania.'
    ).replace(
      '<h2>Napoli e tutta la provincia</h2><p>Seguiamo richieste da Napoli centro e dai comuni della provincia. Per interventi in altre zone, indica il comune quando ci contatti: valuteremo la richiesta.</p>',
      '<h2>La nostra area di intervento</h2><p>Dalla sede di Casoria seguiamo installazioni, manutenzioni e riparazioni in Campania, nelle aree di Napoli, Caserta e Avellino.</p>'
    ).replace('miniascensori, montascale, montacarichi', 'miniascensori, montacarichi')
      .replace('<a href="../servizi/servoscala-montascale/"><strong>Servoscala e montascale</strong><span>Vedi il servizio</span></a>', '');
  }
  if (percorso === 'come-lavoriamo/') {
    nuovoMain = corpo.match(/<main\b[\s\S]*?<\/main>/)[0].replace(
      'Dopo la valutazione, confrontiamo la richiesta e gli interventi possibili sull’edificio o sull’impianto.',
      'Dopo il sopralluogo definiamo l’intervento e il preventivo. Per una nuova installazione coordiniamo il progetto, le opere e il montaggio, fino alla consegna della documentazione.'
    ).replace(/<span class="card-label">([^<]+)<\/span><h3>([^<]+)<\/h3>/g,
      '<h3 class="process-phase">$1</h3><p class="process-caption">$2</p>')
      .replace('<span>Assistenza tecnica</span>', '<h2 class="method-urgent-title">Assistenza tecnica</h2>');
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
      immagini.set(nome, true);
      return 'src="@@ROOT@@assets/img/' + nome + '"';
    })
    .replace(/href="([^"]+)"/g, (originale, href) => {
      if (/^(?:[a-z]+:|#)/i.test(href)) return originale;
      const destinazione = new URL(href, 'https://anteprima.invalid/' + percorso);
      const pagina = destinazione.pathname.slice(1);
      if (!percorsi.includes(pagina)) throw new Error('Pagina assente: ' + href);
      return 'href="@@ROOT@@' + pagina + destinazione.search.replaceAll('&', '&amp;') + destinazione.hash + '"';
    });
  return { titolo, descrizione, classe: percorso ? classe : 'home-percorsi', html };
}

const interazioni = leggi('assets/site.js').replace('"servoscala-montascale":"Servoscala e montascale",', '').replace('paused=true;syncPause();goToFloor', 'started=true;paused=true;syncPause();goToFloor')
  .replace('const serviceLabels={', 'const serviceLabels={"guasti-riparazioni":"Guasti e riparazioni ascensori",');
const font = path.join(__dirname, '../anteprime/home-mobile/dm-sans-latin.woff2');
const cssBase = leggi('assets/site.css') + ['variante.css', 'composizione.css', 'pagine-complete.css', 'navigazione-editoriale.css', 'ascensori-completi.css', 'servizi-completi.css', 'pagine-azienda.css', 'guide-complete.css', 'confronto-installazione.css', 'indice-servizi.css', 'schede-e-pulsanti.css'].map(nome => fs.readFileSync(path.join(__dirname, '../anteprime/home-mobile', nome), 'utf8')).join('\n');
const jsExtra = ['confronto-installazione.js','galleria-lavoro.js'].map(n => fs.readFileSync(path.join(__dirname, '../anteprime/home-mobile', n), 'utf8'));
module.exports = { percorsi, pagina, immagini, bozza, font, cssBase, jsBase: [interazioni, ...jsExtra].join('\n;\n') };
