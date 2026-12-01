// Tavole per il confronto tra interventi. Ogni disegno è leggibile anche da fermo.
function tavola(descrizione, disegno) {
  return `<svg viewBox="0 0 280 178" role="img" aria-label="${descrizione}" focusable="false"
    fill="none" stroke-linecap="round" stroke-linejoin="round">${disegno}</svg>`;
}

// Prospetto di una porta di piano. La posizione delle ante cambia nelle due tavole.
const telaioPorta = `<path class="sv-struttura" d="M54 151V37h92v114h-7V52H61v99Z"/>
  <path class="sv-tratto" d="M50 151h101m-97 4h92"/>
  <rect class="sv-metallo" x="152" y="93" width="7" height="18" rx="1.5"/>
  <circle class="sv-tratto" cx="155.5" cy="99" r="1.4"/>`;

const installazione = tavola('Sezione di un edificio su tre livelli. Il nuovo vano, le guide e la cabina sono evidenziati accanto alla scala.', `
  <g class="sv-contesto">
    <path d="M24 154h228M46 149V29h122m-129 0v-5h133m-124 43h99m-99 42h99m-99 40h99"/>
    <path d="M49 72h96m-96 42h96M56 65l36-28h26m-62 70 36-28h26m-62 70 36-28h26"/>
    <path d="M56 65h8v-6h7v-6h8v-6h7v-6h8v-5m-38 71h8v-6h7v-6h8v-6h7v-6h8v-5m-38 71h8v-6h7v-6h8v-6h7v-6h8v-5"/>
    <path d="M116 67V43h15v24m-15 42V85h15v24m-15 40v-24h15v24"/>
  </g>
  <path class="sv-struttura" d="M146 150V26l15-9h43v124l-15 9Z"/>
  <path class="sv-accento" d="M146 26h43v124m0-124 15-9m-51 12v116m29-116v116M146 67h43l15-9m-58 51h43l15-9"/>
  <path class="sv-riempimento" d="M151 106V76h33v30Z"/>
  <path class="sv-scuro" d="M156 103V81h23v22m-11-22v22"/>
  <path class="sv-contesto" d="M214 19h14m-14 131h14m-7-127v123m-3-120 6-6m-6 130 6-6"/>
`);

const manutenzione = tavola('Porta dell’ascensore chiusa. Un dettaglio ingrandito mostra i rulli e la guida del meccanismo da controllare durante la manutenzione.', `
  <path class="sv-contesto" d="M29 152h149M38 145V27h113"/>
  ${telaioPorta}
  <path class="sv-metallo" d="M63 150V54h37v96Zm37 0V54h37v96Z"/>
  <path class="sv-tratto" d="M67 59v86m65-86v86"/>
  <rect class="sv-accento" x="64" y="40" width="72" height="9" rx="1"/>
  <path class="sv-accento" d="M136 44h22l12 10"/>
  <circle class="sv-struttura" cx="201" cy="70" r="38"/>
  <g class="sv-accento">
    <path d="M171 81h60m-57 4h54M179 55h43v9m-39 10v-12h30v12"/>
    <circle cx="184" cy="73" r="6.5"/><circle cx="215" cy="73" r="6.5"/>
    <circle cx="184" cy="73" r="2"/><circle cx="215" cy="73" r="2"/>
  </g>
`);

const guasti = tavola('Porte di piano ferme durante la chiusura. Il dettaglio ingrandito mostra lo spazio tra i bordi delle due ante.', `
  <g transform="translate(18 0)">
    <path class="sv-contesto" d="M22 152h161M32 147V26h128v54"/>
    ${telaioPorta}
    <path class="sv-ombra" d="M61 151V53h78v98Z"/>
    <path class="sv-tratto" d="m62 149 17-15h41l18 15m-57-39h37"/>
    <path class="sv-metallo" d="M63 150V54h25v96Zm51 0V54h23v96Z"/>
    <path class="sv-accento" d="M88 56v92m26-92v92"/>
    <path class="sv-accento" d="M71 101h11m-4-4 4 4-4 4m52-4h-10m4-4-4 4 4 4"/>
    <path class="sv-accento" d="M89 155h24m-24-3v6m24-6v6"/>
    <rect class="sv-ombra" x="91" y="40" width="18" height="8" rx="1"/>
    <path class="sv-accento" d="M96 44h3m3 0h3"/>
  </g>
  <circle class="sv-accento" cx="119" cy="130" r="10"/>
  <path class="sv-accento" d="m128 134 19 8h29l22-23"/>
  <circle class="sv-struttura" cx="214" cy="90" r="36"/>
  <path class="sv-metallo" d="M184 84h21v12h-21Zm39 0h21v12h-21Z"/>
  <path class="sv-accento" d="M205 78v23m18-23v23m-17-31h16m-13-3-3 3 3 3m10-6 3 3-3 3"/>
  <path class="sv-contesto" d="M185 103h58m-51 4h44m-35-20v6m27-6v6"/>
`);

const ammodernamento = tavola('Confronto illustrativo della stessa cabina prima e dopo il rinnovo. A destra sono visibili nuovi pannelli, corrimano e illuminazione.', `
  <g class="sv-contesto">
    <path d="M30 136h92M37 135V33h77v102m-71 0V40h64v95"/>
    <path d="m44 41 10 11h41l11-11M54 52v70h41V52m-51 82 10-12m41 0 11 12"/>
    <path d="M67 54v65m16-65v65M63 46h24m-20 56 5-2m-16 5 6-3"/>
  </g>
  <path class="sv-tratto" d="M127 86h24m-5-5 5 5-5 5"/>
  <path class="sv-struttura" d="M163 135V33h77v102h-6V40h-65v95Z"/>
  <path class="sv-metallo" d="m170 42 11 10h41l11-10v92l-11-12h-41l-11 12Z"/>
  <path class="sv-struttura" d="M181 52h41v70h-41Z"/>
  <path class="sv-tratto" d="M181 52v70m41-70v70m-42 0-10 12h63l-11-12m-25-68v66"/>
  <path class="sv-accento" d="M179 45h45m-48 49 6-4h38" stroke-width="2.8"/>
  <path class="sv-tratto" d="M185 55v30m18-30v30m-20 19h36m-34 7h32"/>
  <path class="sv-metallo" d="m225 69 5-4v24l-5 4Z"/>
  <path class="sv-accento" d="m226.5 77 2-1m-2 6 2-1m-41 8v3m29-3v3"/>
  <path class="sv-tratto" d="m185 125-6 7m22-7v7m16-7 6 7"/>
  <path class="sv-tratto" d="M158 136h87"/>
  <g class="sv-confronto-label" text-anchor="middle"><text x="76" y="157">Prima</text><text x="201" y="157">Dopo</text></g>
`);

module.exports = {
  'installazione-ascensori': installazione,
  'manutenzione-assistenza': manutenzione,
  'guasti-riparazioni': guasti,
  'ammodernamento-ascensori': ammodernamento
};
