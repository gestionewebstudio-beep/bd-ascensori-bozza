const { prospettoEsterno } = require('./prospetto-esterno.cjs');
const schemiInterventi = require('./schemi-interventi.cjs');
const percorso = (titolo) => `<nav class="breadcrumb" aria-label="Percorso della pagina"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/servizi/">Servizi</a><span aria-hidden="true">/</span><span aria-current="page">${titolo}</span></nav>`;

const pagineAscensori = {
  'manutenzione-assistenza': `<main id="contenuto" tabindex="-1" class="pagina-editoriale ac-page ac-maintenance">
    <section class="ac-opening wrap">
      <div>
        ${percorso('Manutenzione ascensori')}
        <h1>Manutenzione ascensori</h1>
        <p class="ac-lead">Seguiamo la manutenzione ordinaria e straordinaria di <strong>ascensori elettrici e oleodinamici</strong>, anche installati da altre aziende.</p>
        <p>Programmiamo i controlli in base alle caratteristiche dell’impianto e forniamo assistenza tecnica durante le verifiche periodiche.</p>
        <a class="ef-button" href="/contatti/?servizio=manutenzione-assistenza">Richiedi un preventivo</a>
        <p class="ac-aiuto-preventivo">Indicaci l’indirizzo, il numero di impianti e gli eventuali guasti recenti.</p>
      </div>
      <aside class="ac-maintenance-panel" aria-labelledby="ac-maintenance-panel-title">
        <h2 id="ac-maintenance-panel-title">Il contratto di manutenzione</h2>
        <dl>
          <div><dt>Visite programmate</dt><dd>Controlla quali verifiche sono incluse e con quale frequenza.</dd></div>
          <div><dt>Chiamate per guasto</dt><dd>Verifica se l’uscita del tecnico e la manodopera si pagano a parte.</dd></div>
          <div><dt>Ricambi</dt><dd>Chiedi per quali componenti serve un preventivo separato.</dd></div>
        </dl>
        <a class="ef-text-link" href="/guide/preventivo-manutenzione-condominio/">Confrontare i preventivi di manutenzione</a>
      </aside>
    </section>
    <section class="ac-section ac-tinted" aria-labelledby="ac-maintenance-work-title">
      <div class="wrap ac-split">
        <div><h2 id="ac-maintenance-work-title">Controlli e manutenzione dell’ascensore</h2>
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
    <section class="ac-section" aria-labelledby="ac-maintenance-quote-title"><div class="wrap ac-split">
      <div><h2 id="ac-maintenance-quote-title">Il preventivo di manutenzione</h2></div>
      <div><p>Per definire il servizio esaminiamo il tipo di ascensore, le condizioni dei componenti e gli interventi recenti. Nel contratto è importante distinguere le attività comprese nel canone dai lavori da preventivare a parte.</p><p>Se amministri un condominio, tieni a disposizione la documentazione dell’impianto e le segnalazioni dei residenti.</p><a class="ef-text-link" href="/contatti/?servizio=manutenzione-assistenza">Richiedi un preventivo di manutenzione</a></div>
    </div></section>
    <section class="ac-urgent-strip" aria-label="Guasti e riparazioni">
      <div class="wrap"><div><h2>L’ascensore si è fermato?</h2><p>Per chiedere una riparazione, tieni a portata di mano l’indirizzo e il numero della scala.</p></div><a class="ef-button" href="/servizi/guasti-riparazioni/">Segnala un guasto</a></div>
    </section>
  </main>`,

  'guasti-riparazioni': `<main id="contenuto" tabindex="-1" class="pagina-editoriale ac-page ac-repairs">
    <section class="ac-repair-opening"><div class="wrap">
      ${percorso('Guasti e riparazioni')}
      <div class="ac-repair-heading">
        <div><h1>Riparazione e assistenza ascensori</h1><p class="ac-lead">Interveniamo su ascensori fermi, porte bloccate e altri malfunzionamenti. L’assistenza è disponibile <strong>24 ore su 24, anche per le emergenze</strong>.</p></div>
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
      <div><h2 id="ac-repair-work-title">Come ripariamo l’ascensore</h2>
        <p class="ac-esempio"><strong>Se una porta resta aperta</strong> Il tecnico controlla sia il meccanismo che muove le ante sia il comando di chiusura.</p>
      </div>
      <div class="ac-lined-list">
        <article><h3>Ricerca del guasto</h3><p>Sul posto verifichiamo la causa del malfunzionamento. Lavoriamo su ascensori elettrici e oleodinamici di diverse marche, anche installati da altre aziende.</p></article>
        <article><h3>Riparazione e controllo del funzionamento</h3><p>Ripariamo o sostituiamo il pezzo guasto, poi controlliamo che l’impianto funzioni correttamente.</p></article>
        <article><h3>Se il problema ritorna</h3><p>Dai rapporti degli interventi precedenti verifichiamo se il guasto riguarda sempre lo stesso componente e se conviene sostituirlo. Per seguire l’impianto nel tempo puoi richiedere la <a class="editorial-inline-link" href="/servizi/manutenzione-assistenza/">manutenzione programmata</a>.</p><a class="ef-text-link" href="/servizi/ammodernamento-ascensori/">Quali parti si possono rinnovare</a></article>
      </div>
    </div></section>
    <section class="ef-contact"><div class="wrap"><div><h2>Come inviarci foto e rapporti di intervento</h2><p>Puoi inviarli via email o WhatsApp. Nel messaggio indica l’indirizzo dell’impianto e descrivi il guasto.</p></div><a class="ef-text-link" href="/contatti/?servizio=guasti-riparazioni">Scrivici per una riparazione</a></div></section>
  </main>`,

  'ascensori-esterni': `<main id="contenuto" tabindex="-1" class="pagina-editoriale ac-page ac-external">
    <section class="ac-opening ac-opening-photo wrap">
      <div>${percorso('Ascensori esterni')}<p class="ef-kicker">Abitazioni, condomini e aziende</p><h1>Ascensori esterni per edifici esistenti</h1><p class="ac-lead">Un ascensore esterno collega i piani attraverso un vano lungo la facciata o nel cortile. Valutiamo la posizione della struttura e gli accessi all’edificio.</p><p>È una soluzione da esaminare quando lo spazio interno è limitato. La fattibilità dipende anche dal percorso tra le fermate e gli ingressi delle abitazioni.</p><a class="ef-button" href="/contatti/?servizio=ascensori-esterni">Richiedi un sopralluogo</a></div>
      <figure class="prospetto-esterno">${prospettoEsterno}<figcaption>Il vano in facciata e gli accessi ai piani.</figcaption></figure>
    </section>

    <section class="ac-section ac-tinted" aria-labelledby="ac-external-access-title"><div class="wrap ac-split">
      <div><h2 id="ac-external-access-title">Dal cortile agli accessi ai piani</h2><p>Lo spazio per la cabina è solo una parte della valutazione. Occorre verificare come si entra nell’ascensore e come si raggiungono le abitazioni a ogni fermata.</p></div>
      <div class="ac-lined-list">
        <article><h3>Posizione e dimensioni del vano</h3><p>Esaminiamo lo spazio a terra, la distanza dalla facciata e i passaggi nel cortile. Le dimensioni del vano vanno valutate insieme a quelle della cabina e agli spazi necessari per le opere.</p></article>
        <article><h3>Collegamenti ai pianerottoli</h3><p>Verifichiamo dove aprire le porte e se il collegamento al piano è diretto o richiede opere dedicate. Una fermata a metà rampa può lasciare gradini da percorrere.</p></article>
        <article><h3>Struttura e chiusure del vano</h3><p>Il progetto definisce la struttura che ospita l’ascensore, le opere di sostegno e le chiusure del vano. Le finiture, comprese quelle vetrate, si valutano in relazione all’edificio e all’esposizione esterna.</p></article>
      </div>
    </div></section>

    <section class="ef-case-link ef-installation-work" aria-labelledby="ac-external-work-title"><div class="wrap">
      <figure class="ef-service-media"><img src="../../assets/struttura-ascensore-esterno-napoli-intera.webp" width="896" height="1195" loading="lazy" alt="Ascensore esterno realizzato da B.D. Ascensori: vano vetrato accanto alla scala e ingresso dal cortile."></figure>
      <div><span class="ef-kicker">Un lavoro realizzato</span><h2 id="ac-external-work-title">Un ascensore esterno con vano vetrato</h2><p>In questo edificio si entra in cabina dal cortile. Il vano vetrato corre accanto alla scala esterna, in corrispondenza dei pianerottoli.</p><p>Le fotografie mostrano la struttura, la porta al piano terra e l’interno della cabina.</p><a class="ef-text-link" href="/lavori/ascensore-esterno-in-facciata/">Guarda il lavoro realizzato in facciata</a></div>
    </div></section>

    <section class="ac-section ac-tinted" aria-labelledby="ac-external-quote-title"><div class="wrap ac-split">
      <div><h2 id="ac-external-quote-title">Da cosa dipende il costo di un ascensore esterno?</h2></div>
      <div><p>Il preventivo considera le fermate da servire, le caratteristiche della cabina, la struttura e le chiusure del vano. Incidono anche le opere per l’appoggio a terra e per collegare le porte dell’ascensore all’edificio.</p><p>Il sopralluogo permette di definire quali lavori sono necessari nel caso specifico. Seguiamo anche il progetto e il coordinamento dei tecnici coinvolti.</p><a class="ef-text-link" href="/servizi/installazione-ascensori/#titolo-realizzazione">Come seguiamo l’installazione, dal progetto alla consegna</a></div>
    </div></section>

    <section class="ac-external-note"><div class="wrap"><h2>Stai valutando anche una soluzione interna?</h2><p>La scelta tra interno ed esterno parte dagli spazi disponibili e dagli accessi ai piani.</p><a class="ef-text-link" href="/servizi/installazione-ascensori/#due-posizioni">Confronta il vano interno con quello esterno</a></div></section>

    <section class="ef-contact" aria-labelledby="ac-external-contact-title"><div class="wrap"><div><h2 id="ac-external-contact-title">Sopralluogo per un ascensore esterno</h2><p>Indicaci l’indirizzo e i piani da collegare; se le hai, puoi inviarci foto della facciata, del cortile e degli accessi.</p></div><div class="ef-contact-actions"><a class="ef-button" href="/contatti/?servizio=ascensori-esterni">Richiedi un sopralluogo</a><a class="ef-text-link" href="tel:+390817588070">Chiama 081 7588070</a></div></div></section>
  </main>`,
};

module.exports = { pagineAscensori };
