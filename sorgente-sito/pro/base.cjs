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
const { pagineAzienda } = require('../anteprime/home-mobile/pagine-azienda.cjs');
const { paginaGuida, paginaIndiceGuide, approfondimenti } = require('../anteprime/home-mobile/guide-complete.cjs');
const bozza = path.resolve(__dirname, '../bozza');
const leggi = nome => fs.readFileSync(path.join(bozza, nome), 'utf8');
const percorsi = [...JSON.parse(leggi('pagine.json')).filter(r => r !== 'servizi/servoscala-montascale/'), 'servizi/guasti-riparazioni/', percorsoCantiere, 'guide/', ...Object.keys(guide).map(id => 'guide/' + id + '/')];
const immagini = new Map();
const nuoviServizi = { ...pagineServizi, ...pagineAscensori };
const titoliPagina = {
  "": "Ascensori: installazione e manutenzione",
  "servizi/": "Ascensori, automazioni e citofonia",
  "azienda/": "Azienda di ascensori a Casoria",
  "come-lavoriamo/": "Sopralluogo e interventi sugli impianti",
  "contatti/": "Contatti e ufficio a Casoria",
  "lavori/": "Ascensori realizzati: interni ed esterni",
  "servizi/manutenzione-assistenza/": "Manutenzione e assistenza ascensori",
  "servizi/installazione-ascensori/": "Installazione ascensori interni ed esterni",
  "servizi/ammodernamento-ascensori/": "Ammodernamento ascensori",
  "servizi/piattaforme-elevatrici/": "Piattaforme elevatrici e miniascensori",
  "servizi/automatismi/": "Automazione e riparazione cancelli",
  "servizi/citofoni-videocitofoni/": "Installazione citofoni e videocitofoni",
  "servizi/ascensori-esterni/": "Ascensori esterni per edifici esistenti",
  "servizi/montacarichi/": "Montacarichi: installazione e assistenza",
  "servizi/guasti-riparazioni/": "Riparazione ascensori e assistenza 24h",
  "lavori/ascensore-esterno-in-facciata/": "Ascensore esterno con vano vetrato",
  "guide/": "Guide sugli ascensori",
  "guide/dove-installare-un-ascensore/": "Dove installare un ascensore",
  "guide/preventivo-manutenzione-condominio/": "Preventivi di manutenzione dell’ascensore",
  "guide/rinnovare-cabina-ascensore/": "Rinnovare la cabina dell’ascensore"
};
const descrizioni = {
  "": "Installazione, manutenzione e riparazione di ascensori. Sede a Casoria, interventi a Napoli e nei comuni vicini. Assistenza 24h e sopralluoghi gratuiti.",
  "servizi/": "Installazione, manutenzione e riparazione di ascensori, piattaforme elevatrici, montacarichi, cancelli automatici e impianti citofonici.",
  "azienda/": "B.D. Ascensori S.r.l.: oltre 30 anni nel settore degli impianti elevatori. Sede a Casoria, servizi per ascensori, automazioni e citofonia.",
  "come-lavoriamo/": "Dal primo contatto al sopralluogo: valutiamo spazi e condizioni dell’impianto, definiamo gli interventi e prepariamo il preventivo.",
  "contatti/": "Contatta B.D. Ascensori per assistenza o un sopralluogo gratuito: telefono +39 081 758 8070, WhatsApp ed email. Ufficio in Via J. F. Kennedy 64, Casoria.",
  "lavori/": "Fotografie degli ascensori interni ed esterni realizzati da B.D. Ascensori: vani vetrati, strutture in facciata e accessi ai pianerottoli.",
  "servizi/manutenzione-assistenza/": "Manutenzione ordinaria e straordinaria di ascensori multimarca. Controlli programmati, assistenza alle verifiche periodiche e preventivi per condomini.",
  "servizi/installazione-ascensori/": "Ascensori interni ed esterni per case, condomini e aziende. Dal sopralluogo gratuito al progetto, al montaggio e alla documentazione dell’impianto.",
  "servizi/ammodernamento-ascensori/": "Rinnovo della cabina, sostituzione di porte automatiche e quadri di manovra. Valutiamo quali parti conservare e quali rinnovare nell’ascensore esistente.",
  "servizi/piattaforme-elevatrici/": "Piattaforme elevatrici e miniascensori per superare dislivelli e collegare i piani di casa. Installazione, manutenzione e riparazione di impianti.",
  "servizi/automatismi/": "Automazione di cancelli scorrevoli e a battente, porte da garage, serrande e barriere. Installazione, manutenzione e riparazione multimarca.",
  "servizi/citofoni-videocitofoni/": "Installazione e riparazione di citofoni e videocitofoni per case e condomini. Sostituzione pulsantiere, sistemi a due fili, IP e Wi-Fi.",
  "servizi/ascensori-esterni/": "Ascensori esterni in facciata o nel cortile: struttura, collegamenti ai piani e fattori del preventivo. Guarda un impianto realizzato da B.D. Ascensori.",
  "servizi/montacarichi/": "Installazione, manutenzione e riparazione di montacarichi per merci. Valutiamo portata, dimensioni e accessi per negozi, magazzini e aziende.",
  "servizi/guasti-riparazioni/": "Ricerca guasti e riparazione di ascensori multimarca. Assistenza 24 ore su 24, anche per emergenze, su impianti elettrici e oleodinamici.",
  "lavori/ascensore-esterno-in-facciata/": "Un ascensore esterno realizzato da B.D. Ascensori: foto del vano vetrato lungo la facciata, dell’ingresso dal cortile e dell’interno della cabina.",
  "guide/": "Guide per chi deve installare un ascensore, confrontare due preventivi di manutenzione o rinnovare gli interni della cabina.",
  "guide/dove-installare-un-ascensore/": "Ascensore nel vano scala o all’esterno: spazi, accessi ai piani e percorso verso casa. Cosa osservare in un edificio prima del sopralluogo.",
  "guide/preventivo-manutenzione-condominio/": "Come confrontare i preventivi di manutenzione dell’ascensore condominiale: canone, visite programmate, chiamate per guasto, manodopera e ricambi.",
  "guide/rinnovare-cabina-ascensore/": "Pavimento, rivestimenti e illuminazione: cosa valutare per rinnovare la cabina dell’ascensore e distinguere le finiture dagli interventi tecnici."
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
  const titoloSpeciale = titoliPagina[percorso] || (cantiere ? titoloCantiere : guida ? guide[id].titolo : null);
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
      'La nostra sede è a Casoria.'
    );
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
