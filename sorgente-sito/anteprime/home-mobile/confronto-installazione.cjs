// Sezione illustrativa originale: edificio fermo, cabina e porte indipendenti.
const edificio = `<g class="struttura">
  <path class="suolo" d="M18 177h281"/>
  <path class="volume" d="M46 175V77h29V40h119v33h37v102Z"/>
  <path class="vetrata" d="M83 46h53v22H83z M52 83h75v29H52z M54 120h73v49H54z M180 81h42v30h-42z M180 122h42v47h-42z"/>
  <path class="infissi" d="M99 46v22m21-22v22M73 83v29m26-29v29m-26 8v49m26-49v49m96-88v30m13-30v30m-13 11v47m13-47v47"/>
  <path class="scale" d="M105 170h5v-5h6v-5h6v-5h6v-5h6v-6h6v-5h6v-5h6v-5h6v-5h7 M105 111h6v-4h6v-4h6v-4h6v-4h6v-4h6v-4h6v-4h6v-4h10"/>
  <path class="solaio" d="M38 175h194v2H38z M39 113h193v2H39z M36 73h196v2H36z M70 38h129v2H70z"/>
  <path class="parapetto" d="M41 72V62h33m126 9V60h28v12"/>
</g>`;

function schemaVano(esterno) {
  const x = esterno ? 247 : 150;
  return `<svg viewBox="14 24 290 160" class="profilo-moderno profilo-animato" role="img" aria-label="${esterno ? 'Ascensore esterno: cabina nel vano lungo la facciata, con accessi ai piani' : 'Ascensore interno: cabina nel vano accanto alla scala e accessi sui pianerottoli'}">
    ${edificio}
    ${esterno ? '<g class="collegamenti-facciata"><path d="M231 73h16m-16 40h16m-16 62h16"/></g>' : ''}
    <g class="impianto" transform="translate(${x} 0)">
      <rect class="vetro-impianto" x="0" y="47" width="27" height="130"/>
      <path class="montanti-vano" d="M3 48v127m21-127v127 M0 73h27m-27 40h27"/>
      <g class="cabina-mobile" style="transform:translateY(62px)">
        <rect class="cabina-impianto" x="4" y="89" width="19" height="23"/>
        <rect class="interno-cabina" x="6" y="92" width="15" height="19"/>
        <path class="luce-cabina" d="M7 93h13"/>
        <rect class="anta-schema anta-sinistra" x="6" y="94" width="7.5" height="17"/>
        <rect class="anta-schema anta-destra" x="13.5" y="94" width="7.5" height="17"/>
        <path class="soglia-cabina" d="M4 112h19"/>
      </g>
    </g>
    <g class="accessi-schema">${[175,113,73].map((y, piano) => `<path class="accesso-piano${piano === 0 ? ' is-current' : ''}" data-piano="${piano}" d="M${esterno ? 231 : 139} ${y}h${esterno ? 20 : 15}"/>`).join('')}</g>
  </svg>`;
}

const comandi = tipo => `<div class="vano-local-controls" hidden><span>Piano</span><div class="vano-demo-buttons"><div role="group" aria-label="Piano da raggiungere, ascensore ${tipo}">${[0,1,2].map(p => `<button type="button" data-vano-floor="${p}" aria-label="Piano ${p}, ascensore ${tipo}" aria-pressed="${p === 0}">${p}</button>`).join('')}</div><button type="button" class="vano-demo-play" aria-pressed="false" aria-label="Avvia percorso, ascensore ${tipo}">Avvia</button></div></div>`;
const confrontoInstallazione = `<section class="posizioni-vano confronto-vano" id="due-posizioni" aria-labelledby="titolo-vano" data-dimostrazione-vano>
  <div class="wrap">
    <div class="vano-heading"><h2 id="titolo-vano">Dove installare l’ascensore?</h2><p class="introduzione-vano">Se la porta dell’ascensore si apre sullo stesso pianerottolo degli appartamenti, si può uscire dalla cabina e raggiungere la porta di casa senza salire altre scale. Una fermata a metà rampa lascia invece alcuni gradini da percorrere.</p></div>
    <div class="coppia-profili">
      <article id="ascensori-interni"><h3>Ascensori interni</h3><p class="vano-lead">Il vano si inserisce nell’edificio, spesso tra le rampe della scala. Verifichiamo lo spazio disponibile e l’apertura delle porte sui pianerottoli.</p><div class="fondo-profilo">${schemaVano(false)}</div>${comandi('interno')}<dl class="vano-dettagli">
        <div><dt>Dimensioni e passaggi</dt><dd>Misuriamo lo spazio per vano e cabina e il passaggio che rimane a chi utilizza le scale.</dd></div>
        <div><dt>Accessi ai piani</dt><dd>Posizione delle porte rispetto ai pianerottoli ed eventuali gradini lungo il percorso.</dd></div>
      </dl><a class="ef-text-link vano-link" href="/guide/dove-installare-un-ascensore/">Leggi la guida per gli edifici senza ascensore</a></article>
      <article><h3>Ascensori esterni</h3><p class="vano-lead">Il vano si trova lungo la facciata o nel cortile. Valutiamo questa soluzione insieme ai collegamenti tra le fermate e gli ingressi dell’edificio.</p><div class="fondo-profilo">${schemaVano(true)}</div>${comandi('esterno')}<dl class="vano-dettagli">
        <div><dt>Posizione e struttura</dt><dd>Spazio lungo la facciata o nel cortile, struttura portante e chiusure del vano.</dd></div>
        <div><dt>Collegamenti all’edificio</dt><dd>Fermate, accessi e opere necessarie per raggiungere le abitazioni dalla cabina.</dd></div>
      </dl><a class="ef-text-link vano-link" href="/servizi/ascensori-esterni/">Ascensori esterni: struttura, accessi e preventivo</a></article>
    </div>
    <p class="vano-demo-note">Gli schemi mostrano due esempi di accesso ai piani.</p><span class="visually-hidden" data-vano-status aria-live="polite"></span>
  </div>
</section>`;
module.exports = { confrontoInstallazione };
