// Le scorciatoie raggiungono le stesse schede che si incontrano scorrendo la pagina.
const scelte = {
  'piattaforme-elevatrici': [
    ['Piattaforme elevatrici', 'dislivello', 'Superare i gradini all’ingresso', 'Per scegliere una piattaforma elevatrice guardiamo l’intero percorso, dal punto in cui si arriva fino alla porta da raggiungere. Durante il sopralluogo verifichiamo il dislivello e lo spazio di manovra davanti a entrambi gli accessi.'],
    ['Miniascensori', 'miniascensore', 'Collegare i piani di casa', 'Per un miniascensore domestico partiamo dalle stanze e dai pianerottoli da collegare. Valutiamo dove si può collocare il vano, dove aprire le porte e se è praticabile anche un percorso esterno.']
  ],
  'servoscala-montascale': [
    ['Partiamo dalla scala e dall’utilizzo', 'seduta-pedana', 'Scegliere tra seduta e pedana', 'Chi percorre le scale può sedersi durante il tragitto oppure ha bisogno di salire con la carrozzina? Da questa risposta e dalle dimensioni di rampe, curve e pianerottoli partiamo per valutare il servoscala.'],
    ['Installazione e assistenza', 'assistenza-scala', 'Far controllare un montascale', 'Se il montascale si ferma lungo la corsa o la pedana fatica ad aprirsi, descrivici quando succede. Seguiamo la manutenzione e la riparazione anche di impianti già installati.']
  ],
  montacarichi: [
    ['Carichi e collegamenti', 'carichi', 'Spostare merci tra due livelli', 'Un carrello deve poter entrare, uscire e girare davanti alla porta. Oltre al peso e alle dimensioni della merce, valutiamo lo spazio di carico a ciascun piano e quante corse servono durante la giornata.'],
    ['Manutenzione e componenti', 'assistenza-merci', 'Riparare il montacarichi esistente', 'Indicaci in quale fase si presenta il problema, per esempio alla chiamata o all’apertura della porta. Se disponibili, la marca e i rapporti di manutenzione aiutano il tecnico a preparare l’intervento.']
  ],
  automatismi: [
    ['Scorrevoli e a battente', 'cancello', 'Automatizzare un cancello', 'Un cancello scorrevole ha bisogno di spazio lungo la recinzione. In uno a battente conta lo spazio percorso dalle ante. Prima di scegliere motore, centralina e dispositivi di sicurezza, verifichiamo come si muove il cancello e chi usa il passaggio.'],
    ['Radiocomandi, fotocellule e centraline', 'guasto-cancello', 'Il cancello si ferma o si riapre?', 'Riferiscici se succede con un solo radiocomando o a tutti gli utenti e in quale punto si ferma il cancello. Verifichiamo i comandi, le fotocellule e la centralina per individuare la causa.']
  ],
  'citofoni-videocitofoni': [
    ['Pulsantiere ed elettroserrature', 'pulsantiera', 'Cambiare la pulsantiera del condominio', 'Se i tasti sono consumati o alcuni nomi risultano illeggibili, possiamo valutare la sostituzione della pulsantiera all’ingresso. Contiamo le utenze e verifichiamo quali apparecchi interni e collegamenti si possono mantenere.'],
    ['Ricerca guasti e ammodernamento', 'guasto-citofono', 'Il citofono non suona?', 'Il problema riguarda un solo appartamento o l’intera scala? Indica se manca la suoneria, se la voce si sente in una sola direzione o se il portone non si apre. Sono le prime informazioni utili per la ricerca del guasto.']
  ]
};

function orientaServizio(html, id) {
  if (!Object.hasOwn(scelte, id)) return html;
  const voci = scelte[id];
  const indice = '<nav class="scelte-servizio" aria-label="Vai al tuo intervento">' +
    voci.map(([, ancora, titolo]) => `<a href="#${ancora}">${titolo}</a>`).join('') + '</nav>';
  const modifiche = new Set();
  let risultato = html.replace(/<div class="service-topics"[^>]*>(?:<div>[\s\S]*?<\/div>){2}<\/div>/, indice);
  risultato = risultato.replace(/<article class="work-card"><span class="card-label">([^<]*)<\/span><h3>([^<]*)<\/h3><p>[^<]*<\/p><\/article>/g, (originale, categoria, nome) => {
    const voce = voci.find(([chiave]) => chiave === nome);
    if (!voce) return originale;
    const [, ancora, titolo, testo] = voce;
    modifiche.add(ancora);
    return `<article class="work-card" id="${ancora}"><h3>${titolo}</h3><p>${testo}</p></article>`;
  });
  if (!risultato.includes(indice) || modifiche.size !== voci.length) throw new Error('Verificare i collegamenti per ' + id);
  return risultato;
}

module.exports = { orientaServizio };
