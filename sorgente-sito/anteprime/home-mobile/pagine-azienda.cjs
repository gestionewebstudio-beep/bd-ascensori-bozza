const { pulsanteFoto, visoreFoto } = require('./foto-lavoro.cjs');

const fotoInterno = {
  file: 'ascensore-interno.webp', larghezza: 900, altezza: 600,
  titolo: 'Ingresso sul pianerottolo',
  alt: 'Ascensore interno con porta e vano vetrato accanto alla scala.'
};

const fotoVanoGrigio = {
  file: 'ascensore-esterno-con-vano-grigio.webp', larghezza: 2776, altezza: 4184,
  titolo: 'Ascensore esterno con vano grigio',
  alt: 'Ascensore esterno con vano rivestito in pannelli grigi e porta di piano con finestra verticale.'
};

const percorso = (titolo) => `<nav class="breadcrumb az-breadcrumb" aria-label="Percorso della pagina"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">${titolo}</span></nav>`;

const schemaSopralluogo = `<figure class="az-survey-figure">
  <svg class="az-survey-drawing" viewBox="0 0 420 330" role="img" aria-labelledby="az-survey-title az-survey-description">
    <title id="az-survey-title">Il vano dell’ascensore, le fermate e gli accessi</title>
    <desc id="az-survey-description">Sezione illustrativa di un ascensore su tre livelli. La cabina con porte è visibile al piano intermedio. Le indicazioni individuano il vano, le fermate ai piani e l’accesso alla cabina.</desc>
    <rect width="420" height="330" fill="#f1f3f1"/>
    <g fill="#e8eeed" stroke="#84999f" stroke-width="1.3">
      <path d="M233 34h57v56h-57zM233 102h57v88h-57zM233 202h57v88h-57z" fill="#f9faf8"/>
      <path d="M233 90h57v8h-57zM233 190h57v8h-57zM233 290h57v8h-57z"/>
      <path d="M145 22h88v284h-88z" fill="#e5ebeb"/>
      <path d="M153 30h72v268h-72z" fill="#f7f9f7"/>
    </g>
    <g fill="none" stroke="#a8b8bc" stroke-width="1.2">
      <path d="M157 30v268M221 30v268"/>
      <path d="M168 38h41v52h-41zM168 218h41v72h-41z"/>
      <path d="M188.5 38v52M188.5 218v72M153 98h72M153 198h72M153 298h72"/>
      <path d="M184 39v72M193 39v72" stroke="#6c8694"/>
      <circle cx="188.5" cy="32" r="7" fill="#e5ebeb" stroke="#6c8694"/>
    </g>
    <g stroke="#285e82" stroke-width="1.5">
      <path d="M161 110h55v80h-55z" fill="#c2d4df"/>
      <path d="M167 119h43v71h-43z" fill="#f6f9fa"/>
      <path d="M188.5 119v71M163 191h51" fill="none"/>
      <path d="M179 113h19v4h-19z" fill="#285e82" stroke="none"/>
      <path d="M219 151h4v12h-4z" fill="#f6f9fa" stroke-width="1"/>
      <circle cx="221" cy="155" r=".9" fill="#285e82" stroke="none"/>
      <circle cx="221" cy="159" r=".9" fill="#285e82" stroke="none"/>
    </g>
    <g fill="none" stroke="#547a90" stroke-width="1.2">
      <path d="M79 48h36l30 13M99 165h68"/>
      <circle cx="145" cy="61" r="3" fill="#f1f3f1"/>
      <circle cx="167" cy="165" r="3" fill="#f1f3f1"/>
      <path d="M300 90h8v200h-8M300 190h8"/>
    </g>
    <g fill="#28546f" font-family="'DM Sans',Arial,sans-serif" font-size="19" font-weight="450">
      <text x="20" y="54">Vano</text>
      <text x="20" y="171">Accessi</text>
      <text x="316" y="65">Fermate</text>
      <text x="320" y="97">2</text>
      <text x="320" y="197">1</text>
      <text x="320" y="297">0</text>
    </g>
  </svg>
  <figcaption>Spazi, piani da collegare e accessi. Schema illustrativo del sopralluogo.</figcaption>
</figure>`;

const pagineAzienda = {
  'azienda/': `<main id="contenuto" tabindex="-1" class="pagina-editoriale pagina-azienda">
    <section class="az-company-opening">
      <div class="wrap">
        ${percorso('L’azienda')}
        <div class="az-company-grid">
          <div>
            <p class="ef-kicker">B.D. Ascensori S.r.l.</p>
            <h1>Da oltre trent’anni nel settore degli ascensori</h1>
            <p class="az-lead">Dalla sede di Casoria installiamo e ripariamo ascensori per condomini, abitazioni private e aziende a Napoli e in tutta la provincia.</p>
            <a class="ef-text-link" href="/contatti/">I nostri contatti</a>
          </div>
          ${schemaSopralluogo}
        </div>
      </div>
    </section>

    <section class="az-company-scope az-section">
      <div class="wrap az-two-columns">
        <div><p class="ef-kicker">Ascensori nuovi e impianti esistenti</p><h2>Installazione e assistenza multimarca</h2></div>
        <div class="az-prose">
          <p>Per una nuova installazione esaminiamo l’edificio, curiamo il progetto e le pratiche, coordiniamo i tecnici e prepariamo la documentazione dell’ascensore.</p>
          <p>Sugli ascensori già in funzione eseguiamo la manutenzione programmata, cerchiamo le cause dei guasti e sostituiamo i componenti usurati. Lavoriamo su impianti elettrici e oleodinamici di diverse marche.</p>
          <a class="ef-text-link" href="/come-lavoriamo/">Come organizziamo il lavoro</a>
        </div>
      </div>
    </section>

    <section class="az-building-services az-section">
      <div class="wrap az-two-columns">
        <div><p class="ef-kicker">I servizi per l’edificio</p><h2>Dall’ascensore agli accessi.</h2><p>Ci rivolgiamo anche ad attività commerciali e strutture pubbliche. Oltre agli ascensori, installiamo e seguiamo impianti per l’accessibilità, automazioni e citofonia.</p><a class="ef-text-link" href="/servizi/">Tutti i servizi</a></div>
        <nav class="az-service-links" aria-label="Servizi di B.D. Ascensori">
          <a href="/servizi/installazione-ascensori/">Installazione ascensori</a>
          <a href="/servizi/manutenzione-assistenza/">Manutenzione e assistenza</a>
          <a href="/servizi/ammodernamento-ascensori/">Ammodernamento ascensori</a>
          <a href="/servizi/piattaforme-elevatrici/">Piattaforme elevatrici e miniascensori</a>
          <a href="/servizi/servoscala-montascale/">Servoscala e montascale</a>
          <a href="/servizi/montacarichi/">Montacarichi</a>
          <a href="/servizi/automatismi/">Automazione cancelli e accessi</a>
          <a href="/servizi/citofoni-videocitofoni/">Citofoni e videocitofoni</a>
        </nav>
      </div>
    </section>

    <section class="az-territory az-section">
      <div class="wrap az-two-columns">
        <div><p class="ef-kicker">Dove lavoriamo</p><h2>La sede di Casoria e la zona di intervento</h2></div>
        <div class="az-prose"><p>Interveniamo nel centro di Napoli e in tutti i comuni della provincia. Per un lavoro fuori provincia, comunicaci dove si trova l’edificio.</p><address>Via Giulio Pastore, 17<br>80026 Casoria (NA)</address><a class="ef-text-link" href="/contatti/">Telefono, WhatsApp ed email</a></div>
      </div>
    </section>
  </main>`,

  'come-lavoriamo/': `<main id="contenuto" tabindex="-1" class="pagina-editoriale pagina-metodo">
    <section class="az-method-opening">
      <div class="wrap">
        ${percorso('Come lavoriamo')}
        <p class="ef-kicker">Come lavoriamo</p>
        <div class="az-two-columns"><h1>Dal sopralluogo all’impianto in funzione.</h1><div class="az-prose"><p class="az-lead">Prima di definire un intervento, esaminiamo l’edificio e ascoltiamo la tua richiesta. Ti spieghiamo quali lavori servono e come vengono organizzati.</p><a class="ef-text-link" href="/contatti/">Richiedi un sopralluogo</a></div></div>
      </div>
    </section>

    <section class="az-process-section">
      <div class="wrap">
        <h2 class="az-process-heading">Le fasi di una nuova installazione</h2>
        <ol class="az-process-list">
          <li><div class="az-process-title"><span aria-hidden="true">01</span><h3>Il primo contatto</h3></div><div><p>Raccontaci cosa ti serve e dove si trova l’edificio. Per iniziare sono utili il tipo di immobile, i piani da collegare e le esigenze di chi userà l’ascensore.</p><p>Puoi contattarci anche se devi ancora capire quale impianto installare.</p></div></li>
          <li class="az-process-survey"><div class="az-survey-copy"><div class="az-process-title"><span aria-hidden="true">02</span><h3>Il sopralluogo</h3></div><p>Valutiamo gli spazi disponibili, gli accessi ai piani e le caratteristiche dell’edificio. Il sopralluogo permette di individuare la posizione dell’impianto e gli interventi necessari per realizzarlo.</p></div>${schemaSopralluogo}</li>
          <li><div class="az-process-title"><span aria-hidden="true">03</span><h3>Progetto e preventivo</h3></div><div><p>Nel preventivo indichiamo le opere edili e i componenti dell’ascensore. Una volta concordato l’intervento, curiamo le pratiche e coordiniamo i tecnici coinvolti.</p></div></li>
          <li><div class="az-process-title"><span aria-hidden="true">04</span><h3>La realizzazione</h3></div><div><p>Predisponiamo il vano e, dove previsto dal progetto, la struttura di sostegno. Installiamo quindi le guide, la cabina, le porte di piano e i componenti che comandano il movimento dell’ascensore.</p></div></li>
          <li><div class="az-process-title"><span aria-hidden="true">05</span><h3>La consegna</h3></div><div><p>Alla consegna riuniamo la documentazione tecnica dell’ascensore per il proprietario o l’amministratore. Servirà anche a chi seguirà la manutenzione e le verifiche periodiche.</p></div></li>
        </ol>
      </div>
    </section>

    <section class="az-existing-method az-section">
      <div class="wrap az-two-columns">
        <div><p class="ef-kicker">Su un impianto esistente</p><h2>Manutenzione, riparazione o ammodernamento</h2><p>Un guasto, la manutenzione periodica e il rinnovo dell’ascensore richiedono valutazioni diverse.</p></div>
        <div class="az-existing-list">
          <div><h3>Guasti e riparazioni</h3><p>Descrivi cosa non funziona e indica l’indirizzo dell’impianto. La ricerca del guasto permette di individuare l’intervento necessario.</p><a class="ef-text-link" href="tel:+390817588070">Chiama 081 7588070</a></div>
          <div><h3>Manutenzione programmata</h3><p>Esaminiamo l’impianto e le sue caratteristiche per definire il servizio di manutenzione.</p><a class="ef-text-link" href="/servizi/manutenzione-assistenza/">Manutenzione e assistenza</a></div>
          <div><h3>Ammodernamento</h3><p>Valutiamo le condizioni dell’ascensore, i componenti da sostituire e gli aspetti da migliorare nell’uso quotidiano.</p><a class="ef-text-link" href="/servizi/ammodernamento-ascensori/">Gli interventi di ammodernamento</a></div>
        </div>
      </div>
    </section>

    <section class="ef-contact"><div class="wrap"><div><p class="ef-kicker">Le nostre installazioni</p><h2>Guarda i lavori realizzati.</h2><p>Ascensori interni ed esterni, nelle fotografie degli impianti di B.D. Ascensori.</p></div><div class="ef-contact-actions"><a class="ef-button" href="/lavori/">Vedi le installazioni</a><a class="ef-text-link" href="/contatti/">Parliamo del tuo edificio</a></div></div></section>
  </main>`,

  'lavori/': `<main id="contenuto" tabindex="-1" class="pagina-editoriale pagina-lavori">
    <header class="portfolio-apertura"><div class="wrap">
      ${percorso('Lavori realizzati')}
      <h1>Ascensori interni ed esterni: i nostri lavori</h1>
      <p>Fotografie e dettagli delle installazioni realizzate da B.D. Ascensori.</p>
    </div></header>
    <div class="wrap portfolio-lavori">
      <article class="portfolio-principale" id="realizzazioni-esterne">
        <a class="portfolio-copertina" href="/lavori/ascensore-esterno-in-facciata/" aria-label="Guarda le foto dell’ascensore con vano vetrato"><img src="../assets/struttura-ascensore-esterno-napoli-intera.webp" width="896" height="1195" alt="Il vano vetrato dell’ascensore affianca la scala esterna" fetchpriority="high"><img src="../assets/cabina-ascensore-esterno.webp" width="1792" height="2400" alt="Interno della cabina dello stesso impianto, con soffitto illuminato e pulsantiera" loading="lazy"></a>
        <div class="portfolio-testo"><p class="ef-kicker">Ascensore esterno</p><h2>Dal cortile ai piani, accanto alla scala</h2><p>La porta si apre sul cortile. Dietro i vetri si vede il percorso della cabina lungo la facciata.</p>
          <a class="ef-button" href="/lavori/ascensore-esterno-in-facciata/">Apri la galleria · 3 foto</a></div>
      </article>
      <div class="portfolio-coppia">
        <article class="portfolio-scheda" id="vano-grigio" data-gruppo-foto>
          ${pulsanteFoto(fotoVanoGrigio, '../assets')}
          <div class="portfolio-testo"><p class="ef-kicker">Ascensore esterno</p><h2>Il vano in pannelli grigi</h2><p>I pannelli chiudono la struttura lungo la facciata. Una finestra verticale nella porta permette di vedere l’interno.</p></div>
        </article>
        <article class="portfolio-scheda" id="prima-dopo" data-gruppo-foto>
          ${pulsanteFoto(fotoInterno, '../assets')}
          <div class="portfolio-testo"><p class="ef-kicker">Ascensore interno</p><h2>L’ingresso sul pianerottolo</h2><p>La cabina corre nel vano vetrato accanto alla scala. Si entra direttamente dal pianerottolo.</p><a class="ef-text-link" href="/servizi/installazione-ascensori/#ascensori-interni">Installazione nel vano scala</a></div>
        </article>
      </div>
    </div>
    ${visoreFoto}
    <section class="ef-contact"><div class="wrap"><div><p class="ef-kicker">Il tuo edificio</p><h2>Un sopralluogo per il tuo edificio</h2><p>Indicaci dove si trova l’immobile e quali piani vuoi collegare. Il sopralluogo ci permette di valutare gli spazi e la posizione dell’impianto.</p></div><div class="ef-contact-actions"><a class="ef-button" href="/contatti/?servizio=installazione-ascensori">Richiedi un sopralluogo</a><a class="ef-text-link" href="/come-lavoriamo/">Come seguiamo la realizzazione</a></div></div></section>
  </main>`,

  'contatti/': `<main id="contenuto" tabindex="-1" class="pagina-editoriale pagina-contatti">
    <div class="wrap contatti-scheda">
      <header class="contatti-intro">${percorso('Contatti')}<h1>Contatti</h1>
        <p>Per un sopralluogo gratuito o un’informazione, chiamaci o scrivici su WhatsApp. Lavoriamo a Napoli e nei comuni della provincia.</p>
        <div class="contact-context az-contact-context" hidden><span>La tua richiesta</span><strong class="selected-service"></strong><a class="ef-text-link" href="/servizi/">Cambia servizio</a></div>
      </header>
      <div class="recapiti-principali">
        <section class="recapito-telefono"><h2>Telefono</h2><p>Per le segnalazioni di guasto rispondiamo 24 ore su 24.</p>
          <a href="tel:+390817588070"><span>Ufficio</span><strong>081 7588070</strong></a>
          <a href="tel:+393389017297"><span>Cellulare</span><strong>338 9017297</strong></a>
        </section>
        <section class="recapito-chat"><h2>WhatsApp</h2><p>Hai una domanda sull’impianto? Puoi mandarci un messaggio, anche con una foto.</p>
          <a class="ef-button" href="https://wa.me/393389017297" target="_blank" rel="noopener noreferrer">Scrivi su WhatsApp</a>
        </section>
      </div>
      <div class="recapiti-dettagli" id="sede-email">
        <section><h2>Email</h2><a class="contact-email" href="mailto:brasiellodomenico@gmail.com">brasiellodomenico@gmail.com</a></section>
        <section><h2>Ufficio di Casoria</h2><address>Via J. F. Kennedy 64<br>80026 Casoria (NA)</address>
          <a class="recapito-mappa" href="https://www.google.com/maps/search/?api=1&amp;query=Via%20John%20Fitzgerald%20Kennedy%2064%2C%2080026%20Casoria%20NA" target="_blank" rel="noopener noreferrer">Apri in Google Maps</a>
        </section>
      </div>
    </div>
  </main>`
};

const descrizioniAzienda = {
  'azienda/': 'B.D. Ascensori S.r.l., con sede a Casoria e oltre trent’anni di attività nel settore. Ascensori, automazioni e citofonia a Napoli e provincia.',
  'come-lavoriamo/': 'Come lavora B.D. Ascensori: sopralluogo, progetto, preventivo, installazione e documentazione dell’impianto. Manutenzione e assistenza a Napoli e provincia.',
  'lavori/': 'Le foto degli ascensori realizzati da B.D. Ascensori. Due impianti esterni con vano vetrato o rivestito in pannelli grigi e un ascensore interno accanto alla scala.',
  'contatti/': 'Contatta B.D. Ascensori: 081 7588070, WhatsApp ed email. Ufficio in Via J. F. Kennedy 64 a Casoria. Sopralluoghi, installazioni e assistenza a Napoli e provincia.'
};

module.exports = { pagineAzienda, descrizioniAzienda };
