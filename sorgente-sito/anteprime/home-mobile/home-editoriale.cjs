const { gruppiServizi } = require('./percorsi.cjs');
const { schemiCatalogo } = require('./servizi-completi.cjs');
const interventi = require('./schemi-interventi.cjs');

function tavolaIntervento(id) {
  return `<div class="sv-tavola-intervento percorso-schema" data-intervento="${id}">${interventi[id]}</div>`;
}

function serviziEdificio() {
  const [piattaforme, ...altri] = gruppiServizi.sollevamento;
  const illustrazione = id => `<span class="impianto-disegno" aria-hidden="true">${schemiCatalogo[id]}</span>`;
  const [id, titolo, descrizione] = piattaforme;
  const righe = [...altri, ...gruppiServizi.accessi].map(([slug, nome, testo]) => `
    <li><a class="impianto-riga" href="/servizi/${slug}/" aria-labelledby="home-${slug}">
      ${illustrazione(slug)}
      <div class="impianto-testo"><h3 id="home-${slug}">${nome}</h3><p>${testo}</p></div>
      <span class="impianto-apri" aria-hidden="true"></span>
    </a></li>`).join('');
  return `<section class="altri-servizi-home" id="altri-servizi" aria-labelledby="titolo-altri-servizi"><div class="wrap">
    <h2 id="titolo-altri-servizi">Altri servizi per il tuo edificio</h2>
    <div class="impianti-indice">
      <a class="impianto-principale" href="/servizi/${id}/" aria-labelledby="home-${id}">
        ${illustrazione(id)}
        <div class="impianto-testo"><h3 id="home-${id}">${titolo}</h3><p>${descrizione}</p>
        <span class="impianto-invito">Scopri le soluzioni</span></div>
      </a>
      <ul class="impianti-elenco">${righe}</ul>
    </div>
  </div></section>`;
}

function homeEditoriale(ascensore, guide) {
  return `<main id="contenuto" tabindex="-1" class="home-editoriale">
    <section class="ef-hero" aria-labelledby="hero-title">
      <div class="wrap ef-hero-grid">
        <div class="ef-hero-copy">
          <p class="ef-kicker">B.D. Ascensori · Sede a Casoria</p>
          <h1 id="hero-title">Installazione e manutenzione di ascensori a Napoli</h1>
          <p class="ef-lead">Installiamo nuovi ascensori e ci occupiamo degli impianti già in servizio. Da Casoria raggiungiamo condomini, abitazioni e aziende in tutta la provincia di Napoli.</p>
          <div class="ef-actions"><a class="ef-button" href="/contatti/?servizio=installazione-ascensori">Richiedi un sopralluogo gratuito</a>
            <a class="ef-text-link" href="/servizi/guasti-riparazioni/">Assistenza per un guasto</a></div>
        </div>
        <div class="ef-animation hero-ascensore">${ascensore}</div>
      </div>
    </section>
    <section id="percorsi" class="percorsi-home" aria-labelledby="titolo-percorsi"><div class="wrap">
      <div class="percorsi-intro"><div><p class="ef-kicker">I nostri servizi</p><h2 id="titolo-percorsi">Di cosa hai bisogno?</h2></div><p>Un nuovo ascensore, un impianto da rinnovare o un guasto da risolvere. Scegli il servizio che cerchi.</p></div>
      <div class="percorsi-cards">
        <article class="percorso-card percorso-assistenza">
          <div class="percorso-corpo"><p class="percorso-tipo">Manutenzione e riparazioni</p>
            <h3>L’ascensore è fermo?</h3><p>Se la cabina si blocca o le porte non si chiudono, puoi chiamarci a qualsiasi ora.</p>
            <p class="percorso-indicazioni">Indicaci dove si trova l’impianto e descrivi il problema.</p>
            <div class="percorso-azioni"><a class="ef-button" href="tel:+390817588070">Chiama per un guasto</a><a class="ef-text-link" href="/servizi/manutenzione-assistenza/">Manutenzione programmata</a></div>
          </div></article>
        <article class="percorso-card">${tavolaIntervento('installazione-ascensori')}
          <div class="percorso-corpo"><p class="percorso-tipo">Installazione</p><h3>Vuoi un nuovo ascensore?</h3><p>Valutiamo lo spazio disponibile all’interno o all’esterno dell’edificio.</p>
            <div class="percorso-azioni"><a class="ef-button" href="/servizi/installazione-ascensori/">Ascensori interni ed esterni</a></div></div></article>
        <article class="percorso-card">${tavolaIntervento('ammodernamento-ascensori')}
          <div class="percorso-corpo"><p class="percorso-tipo">Ammodernamento</p><h3>Vuoi rinnovare l’ascensore?</h3><p>Dal rivestimento della cabina alle porte automatiche, valutiamo quali parti conservare e quali sostituire.</p>
            <div class="percorso-azioni"><a class="ef-button" href="/servizi/ammodernamento-ascensori/">Rinnovare l’impianto</a></div></div></article>
      </div>
      <a class="percorso-tutti" href="/servizi/">Vedi tutti i servizi <span aria-hidden="true">→</span></a>
    </div></section>
    <section class="ef-project" aria-labelledby="ef-project-title"><div class="wrap ef-project-grid">
      <figure><img src="assets/struttura-ascensore-esterno-napoli-intera.webp" width="896" height="1195" loading="lazy" alt="Vista dal cortile dell’ascensore esterno con vano vetrato a destra della scala."><figcaption>Una realizzazione B.D. Ascensori.</figcaption></figure>
      <div class="ef-project-copy"><p class="ef-kicker">Lavori realizzati</p><h2 id="ef-project-title">Un ascensore con ingresso dal cortile</h2>
        <p>In questo edificio abbiamo installato l’ascensore accanto alla scala esterna. La porta al piano più basso si apre sul cortile pavimentato.</p>
        <a class="ef-text-link" href="/lavori/ascensore-esterno-in-facciata/">Vedi l’ascensore in facciata</a>
      </div>
    </div></section>
    <section class="ef-company" aria-labelledby="ef-company-title"><div class="wrap ef-company-grid">
      <div class="ef-company-copy"><p class="ef-kicker">L’azienda</p><h2 id="ef-company-title">Da oltre trent’anni lavoriamo sugli ascensori</h2></div>
      <div class="ef-company-copy"><p>Seguiamo ascensori elettrici e oleodinamici di diverse marche, anche quando li ha installati un’altra azienda.</p>
        <div class="ef-company-links"><a class="ef-text-link" href="/azienda/">Conosci B.D. Ascensori</a></div>
      </div>
    </div></section>
    ${serviziEdificio()}
    ${guide}
    <section class="ef-contact"><div class="wrap"><div><h2>Richiedi un sopralluogo<br>o un intervento.</h2><p>Indicaci dove si trova l’edificio e il lavoro da svolgere.</p></div><div class="ef-contact-actions"><a class="ef-button" href="/contatti/">Contatta B.D. Ascensori</a><a class="ef-text-link" href="tel:+390817588070">Chiama 081 7588070</a></div></div></section>
  </main>`;
}

module.exports = { homeEditoriale };
