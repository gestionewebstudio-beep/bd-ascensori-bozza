const { prospettoEsterno } = require('./prospetto-esterno.cjs');
const schemiInterventi = require('./schemi-interventi.cjs');
const percorso = (titolo) => `<nav class="breadcrumb" aria-label="Percorso della pagina"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/servizi/">Servizi</a><span aria-hidden="true">/</span><span aria-current="page">${titolo}</span></nav>`;

const pagineAscensori = {
  'manutenzione-assistenza': `<main id="contenuto" tabindex="-1" class="pagina-editoriale ac-page ac-maintenance">
    <section class="ac-opening wrap">
      <div>
        ${percorso('Manutenzione ascensori')}
        <h1>Manutenzione ascensori <span class="ac-luogo">a Napoli e provincia</span></h1>
        <p class="ac-lead">Eseguiamo controlli e riparazioni su <strong>ascensori elettrici e oleodinamici</strong>, anche se installati da altre aziende.</p>
        <a class="ef-button" href="/contatti/?servizio=manutenzione-assistenza">Richiedi un preventivo</a>
        <p class="ac-aiuto-preventivo">Indicaci l’indirizzo, il numero di impianti e gli eventuali guasti recenti.</p>
      </div>
      <aside class="ac-maintenance-panel" aria-labelledby="ac-maintenance-panel-title">
        <h2 id="ac-maintenance-panel-title">Come leggere il preventivo</h2>
        <dl>
          <div><dt>Visite programmate</dt><dd>Controlla quali verifiche sono incluse e con quale frequenza.</dd></div>
          <div><dt>Chiamate per guasto</dt><dd>Verifica se l’uscita del tecnico e la manodopera si pagano a parte.</dd></div>
          <div><dt>Ricambi</dt><dd>Chiedi per quali componenti serve un preventivo separato.</dd></div>
        </dl>
        <a class="ef-text-link" href="/guide/preventivo-manutenzione-condominio/">Come confrontare due offerte</a>
      </aside>
    </section>
    <section class="ac-section ac-tinted" aria-labelledby="ac-maintenance-work-title">
      <div class="wrap ac-split">
        <div><h2 id="ac-maintenance-work-title">Controlli e interventi sull’impianto</h2>
          <figure class="ac-dettaglio-porta">
            <div class="sv-tavola-intervento">${schemiInterventi['manutenzione-assistenza']}</div>
            <figcaption>Il meccanismo che guida le porte è uno dei punti controllati durante la visita.</figcaption>
          </figure>
        </div>
        <div class="ac-lined-list">
          <article><h3>Manutenzione ordinaria</h3><p>Durante le visite programmate controlliamo il funzionamento dell’impianto, dalle porte di piano ai comandi in cabina.</p></article>
          <article><h3>Manutenzione straordinaria</h3><p>Se un componente è usurato, spieghiamo al proprietario o all’amministratore <strong>se conviene ripararlo o sostituirlo</strong> e perché.</p></article>
          <article><h3>Assistenza alle verifiche periodiche</h3><p>Affianchiamo il soggetto incaricato delle verifiche periodiche, distinte dalla manutenzione. Con il responsabile dell’impianto esaminiamo gli eventuali lavori indicati nel verbale.</p></article>
        </div>
      </div>
    </section>
    <section class="ac-urgent-strip" aria-label="Guasti e riparazioni">
      <div class="wrap"><div><h2>L’ascensore si è fermato?</h2><p>Per chiedere una riparazione, tieni a portata di mano l’indirizzo e il numero della scala.</p></div><a class="ef-button" href="/servizi/guasti-riparazioni/">Segnala un guasto</a></div>
    </section>
  </main>`,

  'guasti-riparazioni': `<main id="contenuto" tabindex="-1" class="pagina-editoriale ac-page ac-repairs">
    <section class="ac-repair-opening"><div class="wrap">
      ${percorso('Guasti e riparazioni')}
      <div class="ac-repair-heading">
        <div><h1>Assistenza e riparazione ascensori</h1><p class="ac-lead">L’ascensore è fermo o le porte si bloccano? La nostra assistenza è attiva <strong>24 ore su 24, anche per le emergenze</strong>. Interveniamo su impianti di diverse marche.</p></div>
        <div class="ac-call-panel"><h2>Segnala un guasto</h2><a class="ac-dial" href="tel:+390817588070"><span class="visually-hidden">Chiama </span>081 7588070</a><p>Se ci sono <strong>persone in cabina</strong>, diccelo subito.</p></div>
      </div>
    </div></section>
    <section class="ac-section wrap" aria-labelledby="ac-repair-call-title">
      <h2 id="ac-repair-call-title">Cosa riferire al telefono</h2>
      <dl class="ac-call-notes">
        <div><dt>Dove si trova l’ascensore</dt><dd>Comune, indirizzo e scala. Lascia un recapito per l’accesso del tecnico.</dd></div>
        <div><dt>Che cosa succede</dt><dd>La cabina non risponde? Le porte si riaprono? Se il display mostra un messaggio, leggicelo.</dd></div>
        <div><dt>Se è già successo</dt><dd>Dicci quando e a quale piano hai notato lo stesso problema.</dd></div>
      </dl>
    </section>
    <section class="ac-section ac-tinted" aria-labelledby="ac-repair-work-title"><div class="wrap ac-split">
      <div><h2 id="ac-repair-work-title">Come avviene la riparazione</h2>
        <p class="ac-esempio"><strong>Se una porta resta aperta</strong> Il tecnico controlla sia il meccanismo che muove le ante sia il comando di chiusura.</p>
      </div>
      <div class="ac-lined-list">
        <article><h3>Ricerca del guasto</h3><p>Sul posto verifichiamo da cosa dipende il fermo, sia sugli ascensori elettrici sia su quelli oleodinamici.</p></article>
        <article><h3>Riparazione e prova</h3><p>Ripariamo o sostituiamo il pezzo guasto, poi controlliamo che l’impianto funzioni correttamente.</p></article>
        <article><h3>Se il problema ritorna</h3><p>Dai rapporti degli interventi precedenti verifichiamo se il guasto riguarda sempre lo stesso componente e se conviene sostituirlo.</p><a class="ef-text-link" href="/servizi/ammodernamento-ascensori/">Quali parti si possono rinnovare</a></article>
      </div>
    </div></section>
    <section class="ef-contact"><div class="wrap"><div><h2>Come inviarci foto e rapporti di intervento</h2><p>Puoi inviarli via email o WhatsApp. Nel messaggio indica l’indirizzo dell’impianto e descrivi il guasto.</p></div><a class="ef-text-link" href="/contatti/?servizio=guasti-riparazioni">Scrivici per una riparazione</a></div></section>
  </main>`,

  'ascensori-esterni': `<main id="contenuto" tabindex="-1" class="pagina-editoriale ac-page ac-external">
    <section class="ac-opening ac-opening-photo wrap">
      <div>${percorso('Ascensori esterni')}<p class="ef-kicker">Abitazioni, condomini e aziende</p><h1>Ascensori esterni a Napoli e provincia</h1><p class="ac-lead">Quando il vano scala è stretto, si può valutare un ascensore esterno. La cabina scorre in un vano lungo la facciata, con accessi in corrispondenza dei piani.</p><p>Seguiamo il progetto e le pratiche, coordiniamo le opere sull’edificio e installiamo l’ascensore. Alla consegna curiamo anche la documentazione tecnica dell’impianto.</p><a class="ef-button" href="/contatti/?servizio=ascensori-esterni">Richiedi un sopralluogo</a></div>
      <figure class="prospetto-esterno">${prospettoEsterno}<figcaption>Il vano in facciata e gli accessi ai piani.</figcaption></figure>
    </section>

    <section class="ac-section ac-tinted" aria-labelledby="ac-external-access-title"><div class="wrap ac-split">
      <div><p class="ef-kicker">La posizione nell’edificio</p><h2 id="ac-external-access-title">Conta il percorso fino alla porta di casa</h2></div>
      <div><p>Un ascensore esterno va collegato agli accessi dell’edificio. Per questo il sopralluogo considera anche i gradini all’ingresso, la posizione dei pianerottoli e il percorso tra la cabina e le abitazioni.</p><p>La soluzione può cambiare da un fabbricato all’altro: un cortile, una facciata o una scala esterna offrono possibilità diverse, da verificare con il progetto.</p><a class="ef-text-link" href="/guide/dove-installare-un-ascensore/">Dove si può installare un ascensore?</a></div>
    </div></section>

    <section class="ac-section wrap" aria-labelledby="ac-external-project-title">
      <div class="ac-section-heading"><p class="ef-kicker">La realizzazione completa</p><h2 id="ac-external-project-title">Dal sopralluogo all’impianto installato</h2><p>Per portare l’ascensore in facciata occorrono sia le opere sull’edificio sia il montaggio dell’impianto. Coordiniamo i tecnici per entrambe le parti del lavoro.</p></div>
      <ol class="ac-project-steps">
        <li><span aria-hidden="true">01</span><div><h3>Progetto e pratiche</h3><p>Rilievo degli spazi, definizione delle fermate e degli accessi, caratteristiche dell’impianto e gestione delle pratiche con i professionisti coinvolti.</p></div></li>
        <li><span aria-hidden="true">02</span><div><h3>Opere e struttura del vano</h3><p>Opere edili e fondazioni previste dal progetto, eventuale fossa, struttura portante e chiusure del vano. Materiali e finiture dipendono dalle caratteristiche dell’edificio.</p></div></li>
        <li><span aria-hidden="true">03</span><div><h3>Montaggio dell’ascensore</h3><p>Installazione di guide, cabina, porte di piano, sistema di azionamento, quadro di manovra e collegamenti dell’impianto.</p></div></li>
        <li><span aria-hidden="true">04</span><div><h3>Verifiche e documentazione</h3><p>Prima della consegna organizziamo le verifiche con i tecnici incaricati e prepariamo la documentazione tecnica dell’ascensore.</p></div></li>
      </ol>
      
    </section>

    <section class="ac-external-note"><div class="wrap"><h2>Stai valutando anche una soluzione interna?</h2><p>La scelta tra interno ed esterno parte dagli spazi disponibili e dagli accessi ai piani.</p><a class="ef-text-link" href="/servizi/installazione-ascensori/#due-posizioni">Confronta il vano interno con quello esterno</a></div></section>

    <section class="ef-contact" aria-labelledby="ac-external-contact-title"><div class="wrap"><div><h2 id="ac-external-contact-title">Sopralluogo per un ascensore esterno</h2><p>Indicaci il comune e i piani da collegare. Se le hai, puoi inviarci foto della facciata e degli accessi: ci aiuteranno a preparare il sopralluogo.</p></div><div class="ef-contact-actions"><a class="ef-button" href="/contatti/?servizio=ascensori-esterni">Contattaci per un ascensore esterno</a><a class="ef-text-link" href="tel:+390817588070">Chiama 081 7588070</a></div></div></section>
  </main>`,
};

module.exports = { pagineAscensori };
