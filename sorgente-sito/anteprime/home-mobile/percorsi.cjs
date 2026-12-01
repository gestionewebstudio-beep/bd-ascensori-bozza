// Indirizzi relativi alla radice della copia autonoma.
const famiglie = {
  'Ascensori': [
    ['installazione-ascensori', 'Installazione ascensori', 'Dal sopralluogo al montaggio di un nuovo impianto.'],
    ['ascensori-esterni', 'Ascensori esterni', 'Collegare i piani dalla facciata, dal progetto alla posa del vano e dell’impianto.'],
    ['manutenzione-assistenza', 'Manutenzione ascensori', 'Visite programmate e assistenza alle verifiche periodiche.'],
    ['guasti-riparazioni', 'Guasti e riparazioni', 'Assistenza per ascensori fermi, porte bloccate e guasti ricorrenti.'],
    ['ammodernamento-ascensori', 'Ammodernamento ascensori', 'Rinnovo della cabina, delle porte e del quadro di manovra.']
  ],
  'Piattaforme elevatrici e miniascensori': [
    ['piattaforme-elevatrici', 'Piattaforme elevatrici e miniascensori', 'Per superare i gradini all’ingresso o collegare in verticale i piani di casa.']
  ],
  'Servoscala e montascale': [
    ['servoscala-montascale', 'Servoscala e montascale', 'La poltroncina o la pedana segue la rampa e permette di salire da seduti o in carrozzina.']
  ],
  'Montacarichi': [['montacarichi', 'Montacarichi', 'Per spostare merci e carrelli tra i piani di un magazzino, di un negozio o di un’azienda.']],
  'Automazione cancelli e accessi': [
    ['automatismi', 'Automazione cancelli e accessi', 'Motori, comandi e dispositivi di sicurezza per cancelli, porte da garage e serrande.']
  ],
  'Citofoni e videocitofoni': [
    ['citofoni-videocitofoni', 'Citofoni e videocitofoni', 'Pulsantiere e apparecchi interni per rispondere alle chiamate e aprire il portone.']
  ]
};

const posizioniAscensore = [
  ['/servizi/installazione-ascensori/#ascensori-interni', 'Ascensori interni'],
  ['/servizi/ascensori-esterni/', 'Ascensori esterni']
];

const gruppiServizi = {
  ascensori: famiglie.Ascensori.filter(([id]) => id !== 'ascensori-esterni'),
  sollevamento: [...famiglie['Piattaforme elevatrici e miniascensori'], ...famiglie['Servoscala e montascale'], ...famiglie.Montacarichi],
  accessi: [...famiglie['Automazione cancelli e accessi'], ...famiglie['Citofoni e videocitofoni']]
};

function collegamento(url, label, attuale, classe = '') {
  const current = url.slice(1) === attuale ? ' aria-current="page"' : '';
  return `<a href="${url}" class="${classe}"${current}>${label}</a>`;
}

function navigazione(attuale) {
  function gruppo(titolo, voci) {
    const elementi = voci.map(([id, nome]) => {
      const posizioni = id === 'installazione-ascensori'
        ? `<ul class="nav-service-children" aria-label="Dove installare l’ascensore">${posizioniAscensore.map(([url, nome]) => `<li>${collegamento(url, nome, attuale)}</li>`).join('')}</ul>`
        : '';
      return `<li>${collegamento('/servizi/' + id + '/', nome, attuale)}${posizioni}</li>`;
    }).join('');
    return `<section class="nav-service-group" aria-label="${titolo}"><strong>${titolo}</strong><ul>${elementi}</ul></section>`;
  }
  const ascensori = gruppo('Ascensori', gruppiServizi.ascensori);
  const sollevamento = gruppo('Altri impianti di sollevamento', gruppiServizi.sollevamento);
  const accessi = gruppo('Automazioni e citofonia', gruppiServizi.accessi);
  return `<nav class="nav" id="menu" aria-label="Navigazione principale">
    ${collegamento('/', 'Home', attuale)}
    <div class="nav-services-entry">${collegamento('/servizi/', 'Servizi', attuale, /^(servizi|guide)\//.test(attuale) ? 'in-services' : '')}<details class="nav-services"><summary aria-label="Apri le categorie dei servizi"></summary>
      <div class="nav-service-panel nav-service-editorial">
        <div class="nav-service-groups">${ascensori}<div class="nav-service-other">${sollevamento}${accessi}</div></div>
        <div class="nav-service-bottom">${collegamento('/servizi/', 'Tutti i servizi', attuale, 'nav-overview')}${collegamento('/guide/', 'Guide sugli ascensori', attuale, 'nav-overview')}</div>
      </div>
    </details></div>${collegamento('/lavori/', 'Lavori realizzati', attuale)}${collegamento('/come-lavoriamo/', 'Come lavoriamo', attuale)}
    ${collegamento('/azienda/', 'L’azienda', attuale)}${collegamento('/contatti/', 'Contatti', attuale, 'nav-contact')}<a class="menu-chat" href="https://wa.me/393389017297" target="_blank" rel="noopener noreferrer">Scrivici su WhatsApp</a></nav>`;
}

const guide = {
  'dove-installare-un-ascensore': {
    titolo: 'Installare un ascensore in un edificio esistente',
    breve: 'Dove installare un ascensore in un edificio esistente',
    intro: 'In un edificio esistente, il primo passo è verificare dove si può entrare in cabina e dove si apriranno le porte a ogni piano. Le due posizioni da valutare sono il vano scala e la facciata.',
    sezioni: [
      ['Dentro l’edificio', 'Al sopralluogo osserviamo la scala, lo spazio disponibile tra le rampe e i pianerottoli. Verifichiamo dove si possono aprire le porte e quanto passaggio rimane a chi usa le scale.'],
      ['Lungo la facciata', 'Quando lo spazio interno è ridotto, valutiamo anche un vano esterno. Contano la posizione degli accessi ai piani e lo spazio a terra. Durante il sopralluogo verifichiamo dove si potrebbero aprire le porte verso il pianerottolo.'],
      ['Cosa portare al primo incontro', 'Indicaci il comune, i piani da collegare e gli eventuali gradini tra strada e portone. Se raccogli la richiesta per il condominio, annota anche quali fermate servono ai residenti. Una foto dell’androne e una del pianerottolo ci aiutano a preparare il sopralluogo.']
    ],
    servizio: 'installazione-ascensori', azione: 'Installazione di un nuovo ascensore'
  },
  'preventivo-manutenzione-condominio': {
    titolo: 'Come confrontare i preventivi di manutenzione dell’ascensore condominiale',
    breve: 'Come confrontare i preventivi di manutenzione dell’ascensore',
    intro: 'Due canoni diversi possono coprire lavori diversi. Per confrontarli, prendi un episodio concreto, per esempio una porta che torna a bloccarsi, e verifica cosa prevede ciascuna offerta.',
    sezioni: [
      ['Le visite programmate', 'Chiedi quali controlli sono compresi e come vengono comunicati all’amministratore gli interventi da programmare. Tieni distinta l’assistenza del manutentore durante la verifica periodica dalla verifica svolta dall’organismo incaricato.'],
      ['Una chiamata per guasto', 'Confronta le condizioni per l’uscita del tecnico, la manodopera e gli eventuali ricambi. Chiedi anche quale recapito usare e in quali orari è disponibile il servizio indicato nel preventivo.'],
      ['I dati del tuo impianto', 'Per chiedere un preventivo, indica l’indirizzo del condominio, il numero di ascensori e un recapito. Se conosci la marca o hai una copia del contratto attuale, puoi aggiungere questi dati alla richiesta.']
    ],
    servizio: 'manutenzione-assistenza', azione: 'Manutenzione dell’ascensore condominiale'
  },
  'rinnovare-cabina-ascensore': {
    titolo: 'Rinnovare gli interni della cabina dell’ascensore',
    breve: 'Guida al rinnovo della cabina',
    intro: 'Il rinnovo degli interni riguarda il pavimento, i rivestimenti delle pareti e l’illuminazione. Se l’ascensore presenta anche problemi alle porte o alle fermate, il tecnico deve verificarne la causa.',
    sezioni: [
      ['Pavimento, pareti e illuminazione', 'Puoi chiedere di sostituire il pavimento consumato, cambiare i pannelli delle pareti o migliorare la luce in cabina. Anche un solo elemento può essere oggetto del preventivo.'],
      ['Problemi alle porte o alle fermate', 'Se le porte si riaprono di continuo o la cabina si ferma più in alto o più in basso del pianerottolo, segnalalo quando chiedi l’intervento. Si tratta di problemi di funzionamento che il tecnico valuta separatamente dalle finiture.'],
      ['Come leggere il preventivo', 'Controlla che il preventivo indichi quali finiture verranno sostituite e quali rimarranno in cabina. Per esempio, cambiare i pannelli delle pareti può lasciare invariati il pavimento e le luci.']
    ],
    servizio: 'ammodernamento-ascensori', azione: 'Ammodernamento di un ascensore'
  }
};

const assistenza = {
  'manutenzione-assistenza': {
    titolo: 'Manutenzione ascensori a Napoli e provincia',
    intro: 'Seguiamo ascensori elettrici e oleodinamici di diverse marche. Se amministri un condominio o devi affidare la manutenzione dell’ascensore di casa, possiamo valutare insieme l’impianto.',
    sezioni: [
      ['Quali lavori seguiamo', 'Ci occupiamo dei controlli programmati, della manutenzione ordinaria e straordinaria e dell’assistenza tecnica in occasione delle verifiche periodiche. Se emerge un componente da sostituire, valutiamo con il referente dell’impianto il lavoro necessario.'],
      ['Per chiedere un preventivo', 'Indicaci il comune, l’indirizzo e quanti impianti ci sono nell’edificio. Se cambi manutentore, può essere utile avere a disposizione la documentazione e le segnalazioni dei problemi ricorrenti.']
    ],
    azione: 'Chiedi un preventivo di manutenzione', url: '/contatti/?servizio=manutenzione-assistenza'
  },
  'guasti-riparazioni': {
    titolo: 'Guasti e riparazioni ascensori',
    intro: 'L’ascensore è fermo, salta una fermata o le porte si riaprono di continuo? Chiama la sede di Casoria e descrivi il problema al tecnico.',
    sezioni: [
      ['Cosa riferire al telefono', 'Comincia dal comune e dall’indirizzo. Se il palazzo ha più scale o ascensori, indica quale impianto è interessato. Racconta cosa è successo e se il guasto si è già presentato.'],
      ['Come interveniamo', 'Effettuiamo ricerca guasti e riparazioni multimarca su ascensori elettrici e oleodinamici. Individuata la causa, valutiamo la riparazione o la sostituzione del componente.']
    ],
    azione: 'Chiama 081 7588070', url: 'tel:+390817588070'
  }
};

function approfondimento(id, voce, guida) {
  const etichetta = guida ? 'Guida' : famiglie.Ascensori.find(([slug]) => slug === id)[1];
  const azione = guida ? `<a class="text-link" href="/servizi/${voce.servizio}/">${voce.azione}</a>` : `<a class="btn btn-primary" href="${voce.url}">${voce.azione}</a>`;
  const ritorno = guida ? azione : id === 'guasti-riparazioni' ? '<a class="text-link" href="/servizi/manutenzione-assistenza/">Manutenzione ascensori</a>' : '<a class="text-link" href="/guide/preventivo-manutenzione-condominio/">Come confrontare due preventivi di manutenzione</a>';
  const alGuasto = id === 'manutenzione-assistenza' ? '<a class="seconda-azione" href="/servizi/guasti-riparazioni/">L’ascensore è fermo? Segnala il guasto</a>' : '';
  const caso = id === 'dove-installare-un-ascensore' ? '<a class="seconda-azione" href="/lavori/ascensore-esterno-in-facciata/">Guarda un ascensore realizzato in facciata</a>' : '';
  return `<main id="contenuto" tabindex="-1"><section class="inner-opening catalog-heading"><div class="wrap">
    <nav class="breadcrumb" aria-label="Percorso della pagina"><a href="/">Home</a><span aria-hidden="true">/</span>${guida ? '' : '<a href="/servizi/">Servizi</a><span aria-hidden="true">/</span>'}<span>${etichetta}</span></nav>
    <h1>${voce.titolo}</h1><p class="opening-intro">${voce.intro}</p>${guida ? '' : '<div class="actions">' + azione + alGuasto + '</div>'}</div></section>
    <section class="testo-guida"><div class="wrap">${voce.sezioni.map(([titolo, testo]) => `<section><h2>${titolo}</h2><p>${testo}</p></section>`).join('')}<div class="azioni-guida">${ritorno}${caso}</div></div></section></main>`;
}

const invitiGuide = `<section class="guide-home" aria-labelledby="titolo-guide"><div class="wrap"><div class="guide-heading"><div class="eyebrow">Guide</div><h2 id="titolo-guide">Guide per chi installa o gestisce un ascensore</h2><a class="ef-text-link" href="/guide/">Tutte le guide</a></div><div class="indice-guide">${Object.entries(guide).map(([id, voce]) => `<a href="/guide/${id}/">${voce.breve}</a>`).join('')}</div></div></section>`;

module.exports = { navigazione, gruppiServizi, posizioniAscensore, guide, assistenza, approfondimento, invitiGuide };
