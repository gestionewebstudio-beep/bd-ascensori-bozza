const { gruppiServizi, posizioniAscensore } = require('./percorsi.cjs');
const { schemiCatalogo } = require('./servizi-completi.cjs');
const schemiInterventi = require('./schemi-interventi.cjs');
const pulsantiera = require('node:fs').readFileSync(require('node:path').join(__dirname, '../../pro/disegni/servizi-pulsantiera.svg'), 'utf8').trim();

function voceAscensore([id, titolo, descrizione]) {
  const posizioni = id === 'installazione-ascensori'
    ? `<ul class="sv-posizioni" aria-label="Posizione dell’ascensore">${posizioniAscensore.map(([url, nome]) =>
        `<li><a href="${url}">${nome}</a></li>`).join('')}</ul>`
    : '';
  return `<li class="sv-intervento">
    <a class="sv-destinazione" href="/servizi/${id}/" aria-labelledby="sv-titolo-${id}">
      <div class="sv-tavola-intervento" data-intervento="${id}">${schemiInterventi[id]}</div>
      <h3 id="sv-titolo-${id}">${titolo}</h3>
      <p>${descrizione}</p>
    </a>
    ${posizioni}
  </li>`;
}

function schedaImpianto([id, titolo, descrizione]) {
  return `<li><article class="sv-impianto">
    <div class="sv-tavola">${schemiCatalogo[id]}</div>
    <div class="sv-scheda-testo">
      <h3><a href="/servizi/${id}/">${titolo}</a></h3>
      <p>${descrizione}</p>
    </div>
  </article></li>`;
}

const indiceServizi = `<main id="contenuto" tabindex="-1" class="pagina-editoriale servizi-illustrati">
  <header class="sv-apertura"><div class="wrap">
    <nav class="breadcrumb" aria-label="Percorso della pagina"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Servizi</span></nav>
    <div class="sv-intro">
      <div class="sv-intro-copy">
        <h1>Ascensori e servizi per gli edifici</h1>
        <p>Installiamo nuovi ascensori e curiamo manutenzione, riparazioni e ammodernamento. Ci occupiamo anche di piattaforme, montacarichi, cancelli automatici e citofoni.</p>
      </div>
      ${pulsantiera}
    </div>
    <nav class="sv-salti" aria-label="Categorie dei servizi">
      <a class="sv-scelta" href="#sv-ascensori"><strong>Ascensori</strong><span>Installazione, manutenzione e rinnovo</span></a>
      <a class="sv-scelta" href="#sv-sollevamento"><strong>Altri impianti di sollevamento</strong><span>Piattaforme e montacarichi</span></a>
      <a class="sv-scelta" href="#sv-accessi"><strong>Automazioni e citofonia</strong><span>Cancelli, citofoni e videocitofoni</span></a>
    </nav>
  </div></header>

  <section class="sv-ascensori wrap" aria-labelledby="sv-ascensori">
    <h2 id="sv-ascensori">Ascensori</h2>
    <ul class="sv-interventi">${gruppiServizi.ascensori.map(voceAscensore).join('')}</ul>
  </section>

  <section class="sv-sollevamento wrap" aria-labelledby="sv-sollevamento">
    <h2 id="sv-sollevamento">Altri impianti di sollevamento</h2>
    <ul class="sv-griglia">${gruppiServizi.sollevamento.map(schedaImpianto).join('')}</ul>
  </section>

  <section class="sv-accessi" aria-labelledby="sv-accessi"><div class="wrap">
    <h2 id="sv-accessi">Automazioni e citofonia</h2>
    <ul class="sv-griglia">${gruppiServizi.accessi.map(schedaImpianto).join('')}</ul>
  </div></section>

  <section class="sv-contatti wrap"><div><h2>Preventivi e assistenza</h2><p>Indicaci dove si trova l’impianto e quale lavoro ti occorre.</p></div>
    <a class="ef-button" href="/contatti/">Contatta B.D. Ascensori</a>
  </section>
</main>`;

module.exports = { indiceServizi };
