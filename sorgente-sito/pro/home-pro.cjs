// Home: sezioni chiare (un messaggio per blocco), foto vere, pulsanti pieni.
// Niente icone e niente testi sottolineati: le azioni sono sempre pulsanti.
// @@ROOT@@ viene sostituito con il percorso relativo alla radice.
'use strict';
const R = '@@ROOT@@';
const TEL = '+390817588070';
const NUM = '081 7588070';

// I servizi in due colonne: a sinistra gli ascensori, a destra gli altri impianti.
const serviziAscensori = [
  ['installazione-ascensori', 'Installazione ascensori', 'Un impianto nuovo, dentro o fuori dall’edificio.'],
  ['ascensori-esterni', 'Ascensori esterni', 'Il vano in facciata, quando la scala non lascia spazio.'],
  ['manutenzione-assistenza', 'Manutenzione', 'Visite programmate e assistenza alle verifiche.'],
  ['guasti-riparazioni', 'Guasti e riparazioni', 'Ascensore fermo, porte bloccate, fermate saltate.'],
  ['ammodernamento-ascensori', 'Ammodernamento', 'Cabina, porte e quadro: si rinnova quello che serve.']
];
const serviziEdificio = [
  ['piattaforme-elevatrici', 'Piattaforme e miniascensori', 'Per i gradini dell’ingresso o i piani di casa.'],
  ['servoscala-montascale', 'Servoscala e montascale', 'Salire le scale seduti o in carrozzina.'],
  ['montacarichi', 'Montacarichi', 'Merci e carrelli da un piano all’altro.'],
  ['automatismi', 'Cancelli e automazioni', 'Motori e comandi per cancelli, garage e serrande.'],
  ['citofoni-videocitofoni', 'Citofoni e videocitofoni', 'Impianti nuovi, riparazioni, pulsantiere.']
];
const elenco = voci => `<ul class="h-list">${voci.map(([id, t, d]) => `<li><a href="${R}servizi/${id}/"><strong>${t}</strong><span class="h-list-desc">${d}</span></a></li>`).join('')}</ul>`;

const faqHome = [
  ['In quale zona lavorate?', 'A Napoli e in tutta la provincia. Il nostro ufficio è a Casoria, in Via J. F. Kennedy 64. Se l’edificio è fuori provincia, chiamaci e vediamo.'],
  ['Seguite anche ascensori installati da altre ditte?', 'Sì. Lavoriamo su ascensori elettrici e oleodinamici di marche diverse, compresi quelli che non abbiamo installato noi.'],
  ['Nel mio palazzo non c’è l’ascensore: si può mettere?', 'Possiamo valutare un’installazione nel vano scala oppure all’esterno, in base agli spazi e agli accessi disponibili. La fattibilità si verifica durante il sopralluogo.'],
  ['L’ascensore è fermo: che cosa devo fare?', 'Chiama lo 081 7588070 e dicci comune, indirizzo, quale ascensore (se ce n’è più di uno) e che cosa è successo.'],
  ['Quanto costa un ascensore esterno?', 'Dipende da quante fermate servono, dal tipo di impianto, dalla struttura del vano, dalle finiture e dalle opere sull’edificio. Per questo il preventivo si fa dopo aver visto il posto.']
];

// Piccola pianta del vano scala (vista dall'alto) che accompagna le due foto, disegnata come una pianta
// da architetto: muri pieni, porte degli alloggi, gradini, senso di salita, cabina con le ante in arancio.
// I due disegni stanno in pro/disegni/pianta-dentro.svg e pianta-fuori.svg.
const leggiDisegno = nome => require('node:fs').readFileSync(require('node:path').join(__dirname, 'disegni', nome), 'utf8').trim().replace(' xmlns="http://www.w3.org/2000/svg"', '');
function pianta(tipo) {
  return leggiDisegno(tipo === 'dentro' ? 'pianta-dentro.svg' : 'pianta-fuori.svg');
}

function homePro(cabina) {
  return `<main id="contenuto" tabindex="-1" class="h">

  <section class="h-hero" id="apertura" data-piano="Inizio" aria-labelledby="hero-title">
    <div class="wrap">
      <div class="h-hero-grid">
        <div class="h-hero-text">
          <p class="h-over">Impresa di ascensori · Casoria (NA)</p>
          <h1 id="hero-title">Installazione e manutenzione ascensori a Napoli e provincia.</h1>
          <p class="h-lead">Realizziamo ascensori interni ed esterni per abitazioni, condomini e aziende. Seguiamo anche la manutenzione, le riparazioni e l’ammodernamento degli impianti esistenti.</p>
          <div class="h-actions">
            <a class="pro-btn pro-btn-primary" href="tel:${TEL}">Chiama ${NUM}</a>
            <a class="pro-btn pro-btn-line" href="https://wa.me/393389017297" target="_blank" rel="noopener noreferrer">Scrivici su WhatsApp</a>
          </div>
        </div>
        <figure class="h-hero-photo"><div class="h-lift">${cabina}</div><figcaption>Provalo: scegli un piano. <a href="${R}lavori/ascensore-esterno-in-facciata/">Guarda un lavoro reale</a></figcaption></figure>
      </div>
    </div>
  </section>

  <section class="h-proof" aria-label="B.D. Ascensori in breve">
    <div class="wrap h-proof-grid">
      <div class="h-proof-item"><strong>30+</strong><div><b>Anni di esperienza</b><span>Nel settore degli impianti elevatori</span></div></div>
      <div class="h-proof-item"><strong>24h</strong><div><b>Assistenza telefonica</b><span>Per segnalare guasti</span></div></div>
      <div class="h-proof-item"><strong>Gratuito</strong><div><b>Sopralluogo</b><span>Per valutare spazi e interventi</span></div></div>
    </div>
  </section>

  <section class="h-needs" id="esigenze" data-piano="Che cosa ti serve" aria-labelledby="titolo-esigenze">
    <div class="wrap">
      <div class="h-head"><div><h2 id="titolo-esigenze" class="h-title">Servizi per ascensori</h2><p class="h-needs-subtitle">Di cosa hai bisogno?</p></div>
        <p>Un nuovo ascensore, un impianto da rinnovare o un guasto da risolvere. Scegli il servizio che cerchi.</p></div>
      <div class="h-needs-grid">
        <article class="h-need h-need-urgent">
          <div class="h-need-body">
            <h3 class="h-service-title">Manutenzione e riparazioni</h3>
            <p class="h-need-question">L’ascensore è fermo?</p>
            <p>Se la cabina si blocca o le porte non si chiudono, chiamaci. Per i guasti rispondiamo 24 ore su 24.</p>
            <p class="h-need-note">Indicaci dove si trova l’impianto e descrivi il problema.</p>
            <div class="h-need-actions">
              <a class="pro-btn pro-btn-primary" href="tel:${TEL}">Chiama per un guasto</a>
              <a class="pro-btn pro-btn-ghost" href="${R}servizi/manutenzione-assistenza/">Manutenzione programmata</a>
            </div>
          </div>
        </article>
        <article class="h-need">
          <div class="h-need-photo h-need-draw" aria-hidden="true">${leggiDisegno('home-installazione.svg')}</div>
          <div class="h-need-body">
            <h3 class="h-service-title">Installazione ascensori</h3>
            <p class="h-need-question">Vuoi un nuovo ascensore?</p>
            <p>Valutiamo lo spazio disponibile all’interno o all’esterno dell’edificio.</p>
            <div class="h-need-actions">
              <a class="pro-btn pro-btn-navy" href="${R}servizi/installazione-ascensori/">Ascensori interni ed esterni</a>
            </div>
          </div>
        </article>
        <article class="h-need">
          <div class="h-need-photo h-need-draw" aria-hidden="true">${leggiDisegno('home-ammodernamento.svg')}</div>
          <div class="h-need-body">
            <h3 class="h-service-title">Ammodernamento ascensori</h3>
            <p class="h-need-question">Vuoi rinnovare il tuo impianto?</p>
            <p>Dal rivestimento della cabina alle porte automatiche, valutiamo quali parti conservare e quali sostituire.</p>
            <div class="h-need-actions">
              <a class="pro-btn pro-btn-navy" href="${R}servizi/ammodernamento-ascensori/">Rinnovare l’impianto</a>
            </div>
          </div>
        </article>
      </div>
    </div>
  </section>

  <section class="h-more" id="cosa-facciamo" data-piano="Servizi" aria-labelledby="titolo-servizi">
    <div class="wrap">
      <div class="h-head"><div><h2 id="titolo-servizi" class="h-title">Altri servizi per il tuo edificio</h2></div>
        <p>Piattaforme elevatrici, servoscala, montacarichi, automazioni e citofonia.</p></div>
      <ul class="h-more-list">
        <li class="h-more-card"><a class="h-more-link" href="${R}servizi/piattaforme-elevatrici/"><h3>Piattaforme elevatrici e miniascensori</h3><p>Per superare dislivelli e collegare i piani.</p><span class="h-more-cta" aria-hidden="true">Vedi il servizio</span></a></li>
        <li class="h-more-card"><a class="h-more-link" href="${R}servizi/servoscala-montascale/"><h3>Servoscala e montascale</h3><p>Soluzioni a seduta o a pedana per le scale.</p><span class="h-more-cta" aria-hidden="true">Vedi il servizio</span></a></li>
        <li class="h-more-card"><a class="h-more-link" href="${R}servizi/montacarichi/"><h3>Montacarichi</h3><p>Per spostare carichi tra piani diversi.</p><span class="h-more-cta" aria-hidden="true">Vedi il servizio</span></a></li>
        <li class="h-more-card"><a class="h-more-link" href="${R}servizi/automatismi/"><h3>Automazione cancelli e accessi</h3><p>Cancelli, serrande, porte e barriere automatiche.</p><span class="h-more-cta" aria-hidden="true">Vedi il servizio</span></a></li>
        <li class="h-more-card"><a class="h-more-link" href="${R}servizi/citofoni-videocitofoni/"><h3>Citofoni e videocitofoni</h3><p>Impianti citofonici e videocitofonici, nuovi o da rinnovare.</p><span class="h-more-cta" aria-hidden="true">Vedi il servizio</span></a></li>
      </ul>
      <div class="h-actions"><a class="pro-btn pro-btn-navy" href="${R}servizi/">Tutti i servizi</a></div>
    </div>
  </section>

  <section class="h-where" id="dentro-o-fuori" data-piano="Dentro o fuori" aria-labelledby="titolo-dove">
    <div class="wrap">
      <div class="h-head"><h2 id="titolo-dove" class="h-title">Ascensori interni ed esterni</h2>
        <p>La posizione dell’ascensore dipende dagli spazi, dagli accessi ai piani e dalle caratteristiche dell’edificio. Il sopralluogo permette di valutare le soluzioni disponibili.</p></div>
      <div class="h-figs">
        <figure class="h-fig h-fig-dentro">
          <div class="h-fig-photo">${pianta('dentro')}</div>
          <figcaption><h3>Dentro</h3><p>Tra le due rampe, se la scala lascia abbastanza spazio. Si entra dal pianerottolo.</p></figcaption>
        </figure>
        <figure class="h-fig h-fig-fuori">
          <div class="h-fig-photo">${pianta('fuori')}</div>
          <figcaption><h3>Fuori</h3><p>In un vano lungo la facciata, con le porte all’altezza dei piani.</p></figcaption>
        </figure>
      </div>
      <p class="h-legend">Nelle due piante la scala è vista dall’alto: in arancio, il posto dell’ascensore.</p>
      <div class="h-actions">
        <a class="pro-btn pro-btn-navy" href="${R}lavori/">Guarda i lavori realizzati</a>
        <a class="pro-btn pro-btn-line" href="${R}guide/dove-installare-un-ascensore/">Dove si può installare un ascensore</a>
      </div>
    </div>
  </section>

  <section class="h-steps" id="come-si-lavora" data-piano="Come lavoriamo" aria-labelledby="titolo-metodo">
    <div class="wrap">
      <div class="h-head"><h2 id="titolo-metodo" class="h-title">Come realizziamo un nuovo ascensore</h2>
        <p>Dal primo contatto alla consegna dell’impianto, seguiamo il lavoro con i tecnici coinvolti.</p></div>
      <ol class="h-steps-list">
        <li><span class="pro-tasto h-n" aria-hidden="true">1</span><h3>Il contatto</h3><p>Descrivici l’edificio, i piani da collegare e le tue esigenze.</p></li>
        <li><span class="pro-tasto h-n" aria-hidden="true">2</span><h3>Il sopralluogo gratuito</h3><p>Esaminiamo gli spazi disponibili e gli accessi ai piani.</p></li>
        <li><span class="pro-tasto h-n" aria-hidden="true">3</span><h3>Progetto e preventivo</h3><p>Definiamo la soluzione, le opere necessarie e le pratiche con i tecnici coinvolti.</p></li>
        <li><span class="pro-tasto h-n" aria-hidden="true">4</span><h3>Installazione e consegna</h3><p>Coordiniamo i lavori e il montaggio, fino alle verifiche e alla documentazione dell’impianto.</p></li>
      </ol>
      <div class="h-actions"><a class="pro-btn pro-btn-navy" href="${R}come-lavoriamo/">Il metodo, passo per passo</a></div>
    </div>
  </section>


  <section class="h-guides" id="letture" data-piano="Guide" aria-labelledby="titolo-guide">
    <div class="wrap">
      <div class="h-head"><h2 id="titolo-guide" class="h-title">Prima di decidere</h2>
        <p>Tre letture brevi, scritte per proprietari e amministratori di condominio.</p></div>
      <ul class="h-guide-list">
        <li><a href="${R}guide/dove-installare-un-ascensore/"><span class="h-card-tag">Installazione</span><strong>Dove si può installare un ascensore in un edificio esistente</strong><span class="h-guide-desc">Vano scala o facciata: che cosa si guarda al sopralluogo.</span><span class="h-guide-go">Leggi la guida</span></a></li>
        <li><a href="${R}guide/preventivo-manutenzione-condominio/"><span class="h-card-tag">Condominio</span><strong>Come confrontare due preventivi di manutenzione</strong><span class="h-guide-desc">Perché due canoni diversi possono coprire lavori diversi.</span><span class="h-guide-go">Leggi la guida</span></a></li>
        <li><a href="${R}guide/rinnovare-cabina-ascensore/"><span class="h-card-tag">Cabina</span><strong>Rinnovare gli interni della cabina</strong><span class="h-guide-desc">Pavimento, pareti, luci: che cosa si può cambiare.</span><span class="h-guide-go">Leggi la guida</span></a></li>
      </ul>
    </div>
  </section>

  <section class="pro-faq pro-faq-bianco" id="domande" data-piano="Domande" aria-labelledby="faq-titolo">
    <div class="wrap pro-faq-grid">
      <div><h2 id="faq-titolo" class="h-title">Domande che ci fanno spesso</h2><p class="pro-faq-note">Se la tua non c’è, chiama lo <a href="tel:${TEL}">${NUM}</a>.</p></div>
      <div class="question-list">${faqHome.map(([q, a]) => `<details><summary>${q}</summary><p>${a}</p></details>`).join('')}</div>
    </div>
  </section>

  <section class="h-contact" id="parliamone" data-piano="Contatti" aria-labelledby="titolo-contatto">
    <div class="wrap h-contact-grid">
      <div>
        <h2 id="titolo-contatto" class="h-title">Parliamone.</h2>
        <p>Dicci dove si trova l’edificio e che cosa ti serve.</p>
        <div class="h-actions">
          <a class="pro-btn pro-btn-primary" href="tel:${TEL}">Chiama ${NUM}</a>
          <a class="pro-btn pro-btn-line" href="https://wa.me/393389017297" target="_blank" rel="noopener noreferrer">Scrivici su WhatsApp</a>
        </div>
      </div>
      <dl class="h-contact-list">
        <div><dt>Ufficio</dt><dd><a href="tel:${TEL}">${NUM}</a></dd></div>
        <div><dt>WhatsApp</dt><dd><a href="https://wa.me/393389017297" target="_blank" rel="noopener noreferrer">338 9017297</a></dd></div>
        <div><dt>Ufficio</dt><dd>Via J. F. Kennedy, 64<br>80026 Casoria (NA)</dd></div>
      </dl>
    </div>
  </section>
</main>`;
}

module.exports = { homePro, faqHome };
