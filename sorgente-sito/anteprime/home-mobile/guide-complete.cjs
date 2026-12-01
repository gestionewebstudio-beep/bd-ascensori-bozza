const { guide } = require('./percorsi.cjs');

const approfondimenti = {
  'dove-installare-un-ascensore': {
    tema: 'Installare un ascensore',
    sommario: 'Spazi interni, facciata e accessi ai piani: cosa osservare prima di richiedere un sopralluogo.',
    domanda: 'La fermata è sul pianerottolo o a metà rampa?',
    risposta: 'Se la cabina si apre a metà rampa, resta una parte della scala da percorrere. Verifica anche il tragitto dalla strada al portone e quello dal pianerottolo alla porta di casa.',
    dettagli: [
      'Non serve arrivare al primo incontro con una soluzione già definita. Foto della scala e dei pianerottoli aiutano a capire il contesto; misure, passaggi e caratteristiche del fabbricato si esaminano sul posto.',
      'Un ascensore esterno è un’alternativa da esaminare insieme agli accessi ai piani, alla struttura del vano e alle opere necessarie. La disponibilità di spazio all’esterno, da sola, non definisce la fattibilità dell’intervento.',
      'Per una casa privata può essere utile confrontare anche un miniascensore o una piattaforma elevatrice. L’impianto si sceglie in relazione agli spazi e all’uso, dopo aver chiarito chi lo utilizzerà e quali livelli deve raggiungere.'
    ],
    titoloElenco: 'Cosa preparare per il sopralluogo',
    elenco: ['Comune e indirizzo dell’edificio', 'Piani da raggiungere e gradini lungo il percorso', 'Foto di ingresso, scale e pianerottoli', 'Un riferimento per organizzare la visita'],
    collegati: [['/servizi/ascensori-esterni/', 'Ascensori esterni'], ['/servizi/piattaforme-elevatrici/', 'Piattaforme elevatrici e miniascensori'], ['/lavori/ascensore-esterno-in-facciata/', 'Un impianto realizzato lungo la facciata']]
  },
  'preventivo-manutenzione-condominio': {
    tema: 'Gestire la manutenzione',
    sommario: 'Visite incluse nel canone, costo delle chiamate per guasto e pezzi di ricambio. Le voci da confrontare in un preventivo di manutenzione dell’ascensore condominiale.',
    domanda: 'Che cosa è compreso nel canone?',
    risposta: 'Controlla se il canone copre solo le visite programmate o anche le chiamate per guasto. Verifica poi se la manodopera e i ricambi vengono addebitati separatamente.',
    dettagli: [
      'Controlla come sono descritte le attività e come vengono registrati i lavori eseguiti. Se una voce non è chiara, chiedi una spiegazione prima di presentare l’offerta ai condòmini.',
      'Verifica se il preventivo distingue quanto è compreso nel canone da ciò che viene conteggiato a parte. Quando confronti i ricambi, considera anche come vengono concordate le sostituzioni con l’amministratore.',
      'Annota i difetti segnalati più spesso dai residenti e gli ultimi lavori effettuati. Queste informazioni aiutano a parlare delle condizioni reali dell’ascensore, oltre che del canone annuale.'
    ],
    titoloElenco: 'Le voci da verificare in entrambe le offerte',
    elenco: ['Attività comprese nel canone', 'Condizioni delle chiamate per guasto', 'Manodopera, ricambi ed eventuali esclusioni', 'Assistenza alle verifiche periodiche', 'Recapiti e orari del servizio'],
    collegati: [['/servizi/guasti-riparazioni/', 'Guasti e riparazioni'], ['/servizi/ammodernamento-ascensori/', 'Interventi di ammodernamento']]
  },
  'rinnovare-cabina-ascensore': {
    tema: 'Ammodernare l’impianto',
    sommario: 'Pavimento, pareti e illuminazione della cabina. Quali finiture si possono rinnovare e come distinguere nel preventivo i lavori sugli interni dalle riparazioni.',
    dettagli: [
      'Durante il sopralluogo esaminiamo le finiture esistenti. Se hai una preferenza per un materiale o per il tipo di illuminazione, possiamo valutarne la compatibilità con la cabina.',
      'Può essere utile precisare se il difetto si presenta sempre allo stesso piano o se riguarda più fermate. Se hai i rapporti di interventi precedenti, tienili a disposizione del tecnico.',
      'Se il preventivo comprende anche lavori sulle porte o sul quadro di manovra, chiedi che siano indicati a parte. In assemblea potrai spiegare quali spese riguardano gli interni e quali il funzionamento dell’ascensore.'
    ],
    titoloElenco: 'Cosa preparare per il preventivo',
    elenco: ['Foto delle parti da rinnovare', 'Descrizione dei guasti ricorrenti', 'Rapporti degli ultimi interventi, se disponibili', 'Esigenze da discutere con proprietario o amministratore'],
    collegati: [['/servizi/guasti-riparazioni/', 'Richiedere una riparazione'], ['/servizi/manutenzione-assistenza/', 'Manutenzione dell’impianto']]
  }
};

const percorsoGuida = (corrente) => `<nav class="breadcrumb" aria-label="Percorso della pagina"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/guide/">Guide</a><span aria-hidden="true">/</span><span aria-current="page">${corrente}</span></nav>`;

function paginaGuida(id) {
  const voce = guide[id];
  const extra = approfondimenti[id];
  return `<main id="contenuto" tabindex="-1" class="pagina-editoriale ge-page">
    <header class="ge-opening wrap">${percorsoGuida(extra.tema)}<p class="ef-kicker">${extra.tema}</p><h1>${voce.titolo}</h1><p class="ge-lead">${voce.intro}</p></header>
    <div class="wrap ge-layout"><aside class="ge-index" aria-label="In questa guida"><p>In questa guida</p><ol>${voce.sezioni.map(([titolo], i) => `<li><a href="#passaggio-${i + 1}">${titolo}</a></li>`).join('')}</ol><a class="ef-text-link" href="/servizi/${voce.servizio}/">${voce.azione}</a></aside>
      <article class="ge-article" aria-label="Approfondimento">
        ${extra.domanda ? `<div class="ge-question"><h2>${extra.domanda}</h2><p>${extra.risposta}</p></div>` : ''}
        ${voce.sezioni.map(([titolo, testo], i) => `<section id="passaggio-${i + 1}"><h2>${titolo}</h2><p>${testo}</p><p>${extra.dettagli[i]}</p></section>`).join('')}
        <section class="ge-checklist"><h2>${extra.titoloElenco}</h2><ul>${extra.elenco.map(voce => `<li>${voce}</li>`).join('')}</ul></section>
      </article>
    </div>
    <section class="ge-related"><div class="wrap"><h2>Per approfondire</h2><nav aria-label="Servizi e lavori collegati">${extra.collegati.map(([url, titolo]) => `<a href="${url}">${titolo}</a>`).join('')}<a href="/guide/">Tutte le guide</a></nav></div></section>
    <section class="ef-contact"><div class="wrap"><div><h2>Contatti e zona di intervento</h2><p>B.D. Ascensori ha sede a Casoria e interviene a Napoli e in tutta la provincia. Per richiedere un sopralluogo o un preventivo, indica l’indirizzo dell’edificio e il lavoro che ti occorre.</p></div><div class="ef-contact-actions"><a class="ef-button" href="/contatti/?servizio=${voce.servizio}">Scrivici per il tuo impianto</a><a class="ef-text-link" href="tel:+390817588070">Chiama 081 7588070</a></div></div></section>
  </main>`;
}

const paginaIndiceGuide = `<main id="contenuto" tabindex="-1" class="pagina-editoriale ge-page ge-index-page">
  <header class="ge-opening wrap"><nav class="breadcrumb" aria-label="Percorso della pagina"><a href="/">Home</a><span aria-hidden="true">/</span><span aria-current="page">Guide</span></nav><p class="ef-kicker">Ascensori in casa e in condominio</p><h1>Guide sugli ascensori</h1><p class="ge-lead">Dove installare un ascensore, cosa confrontare in un preventivo e quali parti rinnovare. Indicazioni per proprietari e amministratori di condominio.</p></header>
  <div class="wrap ge-guide-list">${Object.entries(guide).map(([id, voce]) => `<article><div><p class="ef-kicker">${approfondimenti[id].tema}</p><h2><a href="/guide/${id}/">${voce.titolo}</a></h2><p>${approfondimenti[id].sommario}</p></div></article>`).join('')}</div>
  <section class="ef-contact"><div class="wrap"><div><h2>Preventivi e sopralluoghi</h2><p>Puoi consultare i servizi o contattarci per descrivere il tuo impianto.</p></div><div class="ef-contact-actions"><a class="ef-button" href="/contatti/">Contattaci</a><a class="ef-text-link" href="/servizi/">Tutti i servizi</a></div></div></section>
</main>`;

module.exports = { paginaGuida, paginaIndiceGuide, approfondimenti };
