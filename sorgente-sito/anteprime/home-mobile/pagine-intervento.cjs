const { pulsanteFoto, visoreFoto } = require('./foto-lavoro.cjs');
const percorsoCantiere = 'lavori/ascensore-esterno-in-facciata/';
const guidaEdificio = '/guide/dove-installare-un-ascensore/';
const guidaCabina = '/guide/rinnovare-cabina-ascensore/';
const contattoRinnovo = '/contatti/?servizio=ammodernamento-ascensori';

// Prospetto illustrativo. Le ante sono aperte quanto basta per vedere
// l'interno. Il quadro di manovra è distinto dalla pulsantiera al piano.
const prospettoCabina = `<svg class="disegno-cabina" viewBox="0 0 440 326" role="img" aria-label="Ascensore visto dal pianerottolo. Le ante aperte mostrano la cabina con il corrimano. Due richiami indicano l’interno della cabina e le ante.">
  <g fill="none" stroke-linejoin="round">
    <path d="M37 286h366M75 278V53h263v225" stroke="#9caeb2"/>
    <path d="M123 278V47h179v231z" fill="#c9d9d8" stroke="#345e68" stroke-width="2"/>
    <path d="M132 278V80h161v198z" fill="#42616b" stroke="#264650"/>
    <path d="m148 83 29 23h70l29-23z" fill="#c5d7d6"/>
    <path d="M185 92h54" stroke="#fcfff8" stroke-width="3"/>
    <path d="M177 106h70v137h-70z" fill="#e1edeb" stroke="#718d92"/>
    <path d="m148 83 29 23v137l-29 24z" fill="#adc5c7" stroke="#81999b"/>
    <path d="m247 106 29-23v184l-29-24z" fill="#99b9bb" stroke="#6d8e92"/>
    <path d="m148 267 29-24h70l29 24z" fill="#8da5a4"/>
    <path d="M165 207l12-8h70" stroke="#48636b" stroke-width="3"/>
    <path d="M165 206l12-8h70" stroke="#f6faf7" stroke-width="1.3"/>
    <path d="m251 152 6-3v35l-6 3z" fill="#4f6e76"/>
    <path d="m253 158 2-1m-2 7 2-1m-2 7 2-1m-2 7 2-1" stroke="#dfebe7" stroke-width="1.5"/>
    <path d="M139 84h23v188h-23z M261 84h25v188h-25z" fill="#77a9aa" stroke="#1d5963" stroke-width="1.5"/>
    <path d="M143 86v183m139-183v183" stroke="#b2d1cf"/>
    <path d="M130 275h165v4H130z" fill="#758d92" stroke="#36545e"/>
    <rect x="192" y="56" width="38" height="14" rx="2" fill="#183e4a"/>
    <path d="m198 64 3-3 3 3m-3-3v6" stroke="#c6ede3" stroke-width="1.3"/>
    <text x="209" y="66.5" fill="#d9f3ee" font-family="system-ui,sans-serif" font-size="9">02</text>
    <rect x="311" y="146" width="12" height="33" rx="2" fill="#b8ccca" stroke="#426775"/>
    <circle cx="317" cy="156" r="3.1" fill="#eef4f0" stroke="#21666e"/><circle cx="317" cy="168" r="3.1" fill="#eef4f0" stroke="#21666e"/>
  </g>
  <g fill="none" stroke="#2b656b" stroke-width="1.25">
    <path d="M22 123h49l30 18h98"/><circle cx="199" cy="141" r="3" fill="#2b656b"/>
    <path d="M274 195h51l18-17h74"/><circle cx="274" cy="195" r="3" fill="#2b656b"/>
  </g>
  <g class="etichette-cabina" fill="#214951" font-family="DM Sans,sans-serif" font-size="18" font-weight="550">
    <text x="22" y="116">Cabina</text><text x="417" y="171" text-anchor="end">Porte</text>
  </g></svg>`;

function breadcrumb(parent, url, corrente) {
  return `<nav class="breadcrumb" aria-label="Percorso della pagina"><a href="/">Home</a><span aria-hidden="true">/</span><a href="${url}">${parent}</a><span aria-hidden="true">/</span><span aria-current="page">${corrente}</span></nav>`;
}

const paginaRinnovo = `<main id="contenuto" tabindex="-1" class="pagina-rinnovo">
  <section class="apertura-rinnovo"><div class="wrap">${breadcrumb('Servizi','/servizi/','Ammodernamento ascensori')}
    <div class="griglia-rinnovo">
      <div><h1>Ammodernamento ascensori</h1>
        <p>Rinnoviamo gli impianti esistenti intervenendo sulla cabina, sulle porte o sul quadro di manovra. La valutazione iniziale serve a individuare quali parti conservare e quali sostituire.</p>
        <p>In base alle condizioni dell’ascensore valutiamo anche gli interventi di adeguamento alle norme applicabili.</p>
        <a class="ef-button" href="${contattoRinnovo}">Richiedi un sopralluogo</a>
      </div>
      <figure class="tavola-cabina">${prospettoCabina}<figcaption>La cabina vista dal pianerottolo, con le porte aperte.</figcaption></figure>
    </div></div></section>
  <section class="componenti-rinnovo"><div class="wrap"><h2>Quali parti dell’ascensore si possono rinnovare?</h2>
    <div class="elenco-componenti">
      <article id="cabina"><h3>Rinnovo della cabina dell’ascensore</h3><p>Possiamo rinnovare il pavimento, i rivestimenti delle pareti e l’illuminazione. Al sopralluogo esaminiamo le finiture usurate e concordiamo con te quali conservare.</p><a class="ef-text-link" href="${guidaCabina}">Guida al rinnovo della cabina</a></article>
      <article id="porte"><h3>Sostituzione delle porte automatiche</h3><p>Valutiamo la sostituzione delle porte e del meccanismo che muove le ante, chiamato operatore. Se una porta si blocca, prima cerchiamo la causa del guasto per stabilire se basta una riparazione.</p><a class="ef-text-link" href="/servizi/guasti-riparazioni/">Segnala un guasto alle porte</a></article>
      <article id="quadro"><h3>Sostituzione del quadro di manovra</h3><p>Il quadro di manovra riceve le chiamate dai piani e controlla il movimento della cabina. Ne valutiamo la sostituzione in base alle condizioni dell’impianto e alla compatibilità con i componenti che rimangono.</p></article>
    </div></div></section>
  <section class="prepara-intervento"><div class="wrap"><h2>Il preventivo di ammodernamento</h2>
    <div><p>Il costo dipende dalle parti da rinnovare e dagli interventi necessari per integrarle nell’impianto. Distinguiamo il rinnovo delle finiture dai lavori su porte e quadro, così il proprietario o l’amministratore può valutare le singole voci.</p><p>Per preparare il sopralluogo sono utili le foto della cabina, le segnalazioni dei residenti e i rapporti degli ultimi interventi.</p>
      <a class="ef-button" href="${contattoRinnovo}">Richiedi un preventivo di ammodernamento</a></div></div></section>
</main>`;

const fotoCantiere = [
  {
    file: 'struttura-ascensore-esterno-napoli-intera.webp', larghezza: 896, altezza: 1195,
    alt: 'Vista dal cortile dell’ascensore esterno con vano vetrato a destra della scala.',
    titolo: 'La vista dal cortile',
    didascalia: 'La porta dell’ascensore si apre accanto ai primi gradini. Dietro le vetrate si vedono le rampe della scala.'
  },
  {
    file: 'struttura-ascensore-esterno-napoli.webp', larghezza: 896, altezza: 1195,
    alt: 'Struttura vetrata dell’ascensore esterno con porta di piano accanto alla scala.',
    titolo: 'L’ingresso al piano terra',
    didascalia: 'Dal cortile si entra attraverso la porta con finestra verticale. Sopra la porta si vede il telaio che sostiene le vetrate.'
  },
  {
    file: 'cabina-ascensore-esterno.webp', larghezza: 1792, altezza: 2400,
    alt: 'Interno della cabina dell’ascensore esterno con pulsantiera centrale e luci circolari a soffitto.',
    titolo: 'L’interno della cabina',
    didascalia: 'La pulsantiera e il display si trovano di fronte all’ingresso. Sul soffitto, i punti luce circolari si alternano in due dimensioni.'
  }
];
const titoloCantiere = 'Ascensore esterno con vano vetrato';
const paginaCantiere = `<main id="contenuto" tabindex="-1" class="pagina-lavoro">
  <header class="wrap lavoro-intro">${breadcrumb('Lavori realizzati','/lavori/','Ascensore in facciata')}
    <h1>${titoloCantiere}</h1>
    <p>B.D. Ascensori ha installato l’ascensore accanto alla scala esterna. Dal cortile si accede direttamente alla cabina, illuminata da una serie di luci circolari a soffitto.</p>
  </header>
  <section class="wrap lavoro-galleria" id="galleria" data-gruppo-foto aria-label="Galleria fotografica dell’ascensore esterno">
    ${fotoCantiere.map((foto, i) => `<figure>
      ${pulsanteFoto(foto, '../../assets', i === 0)}
      <figcaption><strong>${foto.titolo}</strong><span>${foto.didascalia}</span></figcaption>
    </figure>`).join('')}
  </section>
  ${visoreFoto}
  <section class="ef-contact"><div class="wrap"><div><h2>Un ascensore esterno per il tuo edificio</h2><p>Al sopralluogo valutiamo dove posizionare il vano e come collegare la cabina ai pianerottoli.</p></div>
    <div class="ef-contact-actions"><a class="ef-button" href="/contatti/?servizio=ascensori-esterni">Richiedi un sopralluogo</a><a class="ef-text-link" href="/servizi/ascensori-esterni/">Installazione di ascensori esterni</a></div></div></section>
</main>`;

const scelteEdificio = `<nav class="letture-collegate wrap" aria-label="Approfondisci l’installazione">
  <a href="${guidaEdificio}">Il tuo edificio è senza ascensore?</a><a href="/${percorsoCantiere}">Guarda un impianto realizzato in facciata</a></nav>`;

module.exports = { percorsoCantiere, titoloCantiere, paginaCantiere, paginaRinnovo, scelteEdificio };
