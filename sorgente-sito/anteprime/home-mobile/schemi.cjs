// Sezione verticale comune. Le quote grafiche sono identiche per i tre interventi.
const involucro = `<g class="sezione-edificio">
  <path d="M30 173H246 M53 173V39H192V173 M50 39H195V35H50Z M153 35V24H188V35"/>
  <path d="M54 82H148V86H54Z M54 126H148V130H54Z M54 169H191"/>
  <path d="M61 82l35-30h22 M61 126l35-30h22 M61 169l35-30h22" />
  <path class="gradini" d="M61 80h6v-5h6v-5h6v-5h6v-5h6v-5h7 M61 124h6v-5h6v-5h6v-5h6v-5h6v-5h6v-5h7 M61 167h6v-5h6v-5h6v-5h6v-5h6v-5h6v-5h7"/>
  <path d="M119 82V57h14v25 M119 126v-25h14v25 M119 169v-25h14v25"/>
  <rect x="148" y="39" width="43" height="130" class="vano-base"/><path d="M153 40v128m33-128v128"/>
  <path class="gradini" d="M157 80h26m-26 44h26m-26 43h26"/>
</g>`;
const cabina = `<g class="cabina-schema"><rect x="156" y="93" width="27" height="30"/><path d="M159 121V97h21v24m-10-24v24"/></g>`;
const dettagli = {
  installazione: `<path class="vano-nuovo" d="M148 39h43v130h-43z"/><path class="guide-nuove" d="M153 40v128m33-128v128"/>${cabina}<g class="fermate"><path d="M144 82h12m-12 44h12m-12 41h12"/></g>`,
  manutenzione: `${cabina}<g class="ispezione"><rect x="154" y="89" width="31" height="6"/><path d="M185 92h12l12-12"/><circle cx="224" cy="66" r="22"/><path d="M209 63h30m-30 8h30"/><circle cx="217" cy="66" r="4"/><circle cx="230" cy="66" r="4"/></g>`,
  ammodernamento: `<g class="cabina-rinnovata">${cabina}<path d="M183 106h14l13-13"/><circle cx="225" cy="77" r="23"/><path class="anta" d="M216 90V64h18v26z"/><path d="M225 65v24m-10 2h20"/></g>`
};

const interventi = [
  { id: 'installazione', titolo: 'Installazione', testo: 'Un nuovo impianto nel vano scala o lungo la facciata.', slug: 'installazione-ascensori', descrizione: 'Il nuovo vano e le fermate ai piani sono evidenziati in arancio.' },
  { id: 'manutenzione', titolo: 'Manutenzione e riparazioni', testo: 'Controlli periodici e assistenza multimarca.', slug: 'manutenzione-assistenza', descrizione: 'Un ingrandimento mostra i rulli dell’operatore delle porte da controllare.' },
  { id: 'ammodernamento', titolo: 'Ammodernamento', testo: 'Rinnovo di cabina, porte e quadro di manovra.', slug: 'ammodernamento-ascensori', descrizione: 'La cabina e le porte da rinnovare sono evidenziate nel vano esistente.' }
];

function schema(id, descrizione) {
  return `<svg viewBox="35 12 220 172" role="img" aria-label="${descrizione}" focusable="false" class="schema-sezione">
    ${involucro}${dettagli[id]}</svg>`;
}

const sezioneSchemi = `<section class="schemi-bd" id="percorsi" aria-labelledby="titolo-percorsi"><div class="wrap">
  <div class="schemi-testa"><h2 id="titolo-percorsi">Servizi per il tuo ascensore</h2></div>
  <div class="scelta-intervento">${interventi.map(voce => `<article class="scheda-intervento">
    <div class="tavola">${schema(voce.id, voce.descrizione)}</div><div class="scheda-testo">
    <h3><a href="/servizi/${voce.slug}/">${voce.titolo}</a></h3><p>${voce.testo}</p>
    ${voce.id === 'manutenzione' ? '<div class="scheda-link"><a href="/servizi/guasti-riparazioni/">Segnala un guasto</a></div>' : ''}
    </div></article>`).join('')}</div><a class="catalogo-completo" href="/servizi/">Tutti i servizi</a></div></section>`;

const { confrontoInstallazione } = require('./confronto-installazione.cjs');
module.exports = { sezioneSchemi, confrontoInstallazione };
