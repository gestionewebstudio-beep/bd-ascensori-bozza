// Pagine complementari dell'anteprima: schemi originali, informazioni del cliente.
const percorso = (nome) => `<nav class="breadcrumb" aria-label="Percorso della pagina"><a href="/">Home</a><span aria-hidden="true">/</span><a href="/servizi/">Servizi</a><span aria-hidden="true">/</span><span aria-current="page">${nome}</span></nav>`;
const indice = (voci) => `<nav class="scelte-servizio sc-indice" aria-label="In questa pagina">${voci.map(([id, titolo]) => `<a href="#${id}">${titolo}</a>`).join('')}</nav>`;
const contatto = (slug, titolo, testo, azione) => `<section class="ef-contact" aria-labelledby="contatto-${slug}"><div class="wrap"><div><h2 id="contatto-${slug}">${titolo}</h2><p>${testo}</p></div><div class="ef-contact-actions"><a class="ef-button" href="/contatti/?servizio=${slug}">${azione}</a><a class="ef-text-link" href="tel:+390817588070">Chiama 081 7588070</a></div></div></section>`;
const svg = (nome, corpo) => `<svg viewBox="0 0 440 310" xmlns="http://www.w3.org/2000/svg" role="img" aria-label="${nome}" class="sc-schema"><g fill="none" stroke="#526b78" stroke-width="1.6" stroke-linecap="square" stroke-linejoin="miter">${corpo}</g></svg>`;
const piattaforma = svg('Schema di un miniascensore con cabina e porte di piano, inserito tra due livelli', `
  <path d="M35 271H405M35 142H155M285 142H405M35 43H155M285 43H405" stroke="#a7b3b7"/>
  <path d="M53 271V43H155M285 43H387V271" stroke="#bec8ca"/>
  <path d="M155 271V30H285V271" fill="#e2e9e7"/>
  <path d="M165 35V267M275 35V267M220 35V267" stroke="#a7b8bb"/>
  <path d="M180 55H260V139H180Z" fill="#fff"/><path d="M187 62H253V132H187Z" fill="#f0f4f2"/><path d="M220 62V132"/>
  <path d="M180 170H260V267H180Z" fill="#fff" stroke="#296d7b" stroke-width="2.4"/>
  <path d="M187 178H253V258H187Z" fill="#dcebed" stroke="#296d7b"/><path d="M220 178V258" stroke="#296d7b"/>
  <path d="M191 182H249" stroke="#fff" stroke-width="4"/><path d="M187 258H253" stroke="#296d7b" stroke-width="3"/>
  <rect x="291" y="213" width="10" height="24" fill="#fff"/><circle cx="296" cy="221" r="1.8" fill="#296d7b" stroke="none"/>
  <path d="M325 247V194M318 202L325 194L332 202" stroke="#296d7b"/>
  <path d="M70 87H119M70 96H107M70 213H119M70 222H107" stroke="#c3cdcd"/>
`);
const scala = svg('Schema di un montascale a poltroncina lungo una rampa, con seduta, braccioli e poggiapiedi', `
  <path d="M28 275H88V244H135V213H182V182H229V151H276V120H323V89H412" stroke="#98a8ae" stroke-width="2"/>
  <path d="M29 294H108V263H155V232H202V201H249V170H296V139H343V108H412" stroke="#c6cfce"/>
  <path d="M58 242L331 61H398" stroke="#b0c4c5" stroke-width="9"/><path d="M58 242L331 61H398" stroke="#4c6c76" stroke-width="2"/>
  <path d="M103 212V235M195 152V171M293 87V110" stroke="#526b78" stroke-width="3"/>
  <path d="M198 145L217 132L229 150L210 164Z" fill="#e7eeee"/>
  <path d="M208 145V118H220" stroke="#296d7b" stroke-width="4"/>
  <rect x="181" y="66" width="13" height="57" rx="3" fill="#d8e7e7" stroke="#296d7b" stroke-width="2"/>
  <path d="M191 115H242V128H191Z" fill="#d8e7e7" stroke="#296d7b" stroke-width="2"/>
  <path d="M197 100H239V111M235 128V169H257" stroke="#296d7b" stroke-width="3"/>
  <path d="M238 173H264" stroke="#296d7b" stroke-width="5"/>
  <path d="M72 67H142M72 77H118" stroke="#c4cece"/>
`);
const carico = svg('Schema di un montacarichi con vano, porta e carrello davanti al piano di carico', `
  <path d="M36 278H411M45 278V32H300V278" stroke="#b1bfc1"/>
  <path d="M83 277V53H267V277" fill="#e1e9e7"/>
  <path d="M98 276V74H252V276" fill="#f8faf8"/>
  <path d="M103 79H247V267H103Z" fill="#eef4f1" stroke="#296d7b"/>
  <path d="M103 79H126V267H103M224 79H247V267H224" fill="#cbdad9"/>
  <path d="M110 83V263M119 83V263M232 83V263M240 83V263" stroke="#92a9aa"/>
  <path d="M132 257H218M132 251H218" stroke="#296d7b"/>
  <rect x="142" y="186" width="61" height="63" fill="#dbe5df"/><path d="M142 202H203M172 186V202"/>
  <rect x="279" y="141" width="13" height="34" fill="#fff"/><circle cx="285.5" cy="150" r="2" fill="#296d7b" stroke="none"/>
  <path d="M318 265H389V186H402" stroke="#296d7b" stroke-width="3"/>
  <rect x="321" y="208" width="61" height="53" fill="#e4ece7" stroke="#296d7b"/><path d="M350 208V221" stroke="#296d7b"/>
  <circle cx="328" cy="273" r="5" fill="#fff" stroke="#296d7b"/><circle cx="381" cy="273" r="5" fill="#fff" stroke="#296d7b"/>
`);
const cancello = svg('Schema di un cancello scorrevole con guida a terra, motore e fotocellule ai lati del passaggio', `
  <path d="M25 264H417M25 274H417" stroke="#bcc9c9"/>
  <path d="M39 264V79H64V264M366 264V79H391V264" fill="#dce4e1"/>
  <path d="M78 254V98H352V254Z" fill="#f7faf7" stroke="#526b78" stroke-width="2"/>
  <path d="M87 109H343M87 241H343"/>
  <path d="M100 109V241M123 109V241M146 109V241M169 109V241M192 109V241M215 109V241M238 109V241M261 109V241M284 109V241M307 109V241M330 109V241" stroke="#9aafb3"/>
  <rect x="87" y="226" width="41" height="38" rx="2" fill="#c9dedd" stroke="#296d7b" stroke-width="2"/>
  <path d="M95 237H120M95 244H120M95 251H112" stroke="#296d7b"/>
  <rect x="47" y="170" width="9" height="21" fill="#296d7b"/><rect x="374" y="170" width="9" height="21" fill="#296d7b"/>
  <path d="M165 60H283M273 53L283 60L273 67" stroke="#296d7b" stroke-width="2"/>
  <path d="M63 181H367" stroke="#7fa8ac" stroke-dasharray="4 7"/>
`);
const citofono = svg('Schema di una pulsantiera videocitofonica condominiale e del monitor interno', `
  <rect x="67" y="34" width="112" height="242" rx="3" fill="#e0e6e3" stroke="#8a9fa4"/>
  <rect x="78" y="45" width="90" height="54" rx="2" fill="#d1dcda"/>
  <circle cx="123" cy="69" r="13" fill="#344e61" stroke="none"/><circle cx="123" cy="69" r="5" fill="#8caeb6" stroke="none"/>
  <path d="M95 111H150M95 117H150M95 123H150" stroke="#8a9fa4"/>
  <rect x="79" y="140" width="64" height="26" fill="#f6f8f5"/><rect x="79" y="174" width="64" height="26" fill="#f6f8f5"/><rect x="79" y="208" width="64" height="26" fill="#f6f8f5"/>
  <path d="M87 153H131M87 187H131M87 221H131" stroke="#b9c8c8"/>
  <circle cx="156" cy="153" r="6" fill="#fff" stroke="#296d7b"/><circle cx="156" cy="187" r="6" fill="#fff" stroke="#296d7b"/><circle cx="156" cy="221" r="6" fill="#fff" stroke="#296d7b"/>
  <path d="M180 157H207V122H241" stroke="#9bb4b6" stroke-dasharray="4 5"/>
  <rect x="242" y="68" width="143" height="131" rx="4" fill="#fff" stroke="#7d969e"/>
  <rect x="254" y="80" width="119" height="84" rx="1" fill="#d7e5e5" stroke="#296d7b"/>
  <path d="M270 157V99H356V157M300 157V112H331V157" stroke="#6c939d"/>
  <circle cx="290" cy="181" r="4"/><circle cx="313" cy="181" r="4"/><circle cx="336" cy="181" r="4"/>
`);
const tavola = (schema, didascalia, classe = '') => `<figure class="sc-tavola ${classe}"><div class="sc-disegno">${schema}</div><figcaption>${didascalia} <span>Schema illustrativo.</span></figcaption></figure>`;

const pagineServizi = {
  'piattaforme-elevatrici': `<main id="contenuto" tabindex="-1" class="pagina-editoriale pagina-servizio-completo sc-piattaforme">
    <section class="sc-hero"><div class="wrap sc-split"><div>${percorso('Piattaforme elevatrici e miniascensori')}<h1>Piattaforme elevatrici e miniascensori</h1><p class="sc-lead">Una piattaforma elevatrice può superare i gradini all’ingresso. Per collegare i piani di casa si può valutare un miniascensore interno o esterno.</p><p>Installiamo piattaforme elevatrici e miniascensori per abitazioni e condomini. Ci occupiamo anche della manutenzione e delle riparazioni.</p><a class="ef-button" href="/contatti/?servizio=piattaforme-elevatrici">Richiedi un sopralluogo</a></div>${tavola(piattaforma, 'Un collegamento verticale tra due piani.')}</div></section>
    <div class="wrap">${indice([['dislivello','Piattaforme per l’ingresso'],['miniascensore','Miniascensori per la casa']])}</div>
    <section class="sc-section"><div class="wrap"><div class="sc-section-intro"><h2>Dislivello e spazio di accesso</h2><p>Spazi, dislivello e modalità di accesso aiutano a individuare una soluzione utilizzabile ogni giorno, anche da persone con mobilità ridotta.</p></div><div class="sc-duo">
      <article id="dislivello"><span class="ef-kicker">L’ingresso</span><h3>Piattaforme elevatrici per l’ingresso</h3><p>Una piattaforma può collegare il cortile al portone quando tra i due ci sono dei gradini. Durante il sopralluogo verifichiamo il dislivello, gli accessi e lo spazio di manovra davanti a entrambe le fermate.</p><p>Se l’utilizzatore si sposta in carrozzina, consideriamo anche il modo in cui entra, esce e raggiunge la porta. Per un’installazione all’aperto valutiamo la posizione e le condizioni dell’ambiente.</p></article>
      <article id="miniascensore"><span class="ef-kicker">I piani dell’abitazione</span><h3>Miniascensori per la casa</h3><p>Per un miniascensore partiamo dai piani da raggiungere e dalle abitudini di chi abita la casa. Esaminiamo dove collocare il vano e come disporre le porte, considerando gli spazi interni e le possibili collocazioni esterne.</p><p>Valutiamo le dimensioni della cabina e del vano, l’apertura delle porte e lo spazio necessario per entrare e uscire a ogni piano.</p></article>
    </div></div></section>
    <section class="sc-band"><div class="wrap"><h2>Manutenzione e riparazione di piattaforme e miniascensori</h2><p>Seguiamo manutenzione ordinaria e straordinaria, ricerca guasti e sostituzione dei componenti. Possiamo valutare anche un impianto già presente: indica il modello, se lo conosci, e descrivi il problema.</p></div></section>
    ${contatto('piattaforme-elevatrici','Sopralluogo per una piattaforma o un miniascensore','Indicaci il comune, i piani o il dislivello e come verrà utilizzato l’impianto. Le foto dell’ingresso e degli spazi disponibili aiutano a preparare il sopralluogo.','Richiedi un sopralluogo')}
  </main>`,

  'servoscala-montascale': `<main id="contenuto" tabindex="-1" class="pagina-editoriale pagina-servizio-completo sc-montascale">
    <section class="sc-hero sc-hero-aperto"><div class="wrap">${percorso('Servoscala e montascale')}<div class="sc-heading-split"><h1>Servoscala e montascale a Napoli e provincia</h1><div><p class="sc-lead">Un montascale a poltroncina consente di salire la scala da seduti. Un servoscala a pedana permette di percorrere la rampa restando in carrozzina.</p><p>Installiamo servoscala e montascale in case e condomini e ne curiamo la manutenzione e la riparazione. Valutiamo la soluzione dopo aver esaminato gli spazi e le necessità di chi la userà.</p><a class="ef-button" href="/contatti/?servizio=servoscala-montascale">Richiedi una valutazione</a></div></div></div></section>
    <div class="wrap">${indice([['seduta-pedana','Scegliere tra seduta e pedana'],['assistenza-scala','Far controllare un montascale']])}</div>
    <section class="sc-section"><div class="wrap sc-split sc-schema-section">${tavola(scala,'La seduta percorre la scala lungo una guida dedicata.')}<article id="seduta-pedana"><h2 class="sc-large-title">Scegliere tra seduta e pedana</h2><p>Chi usa il montascale può trasferirsi su una seduta oppure deve restare in carrozzina durante il tragitto? È una delle prime informazioni da chiarire.</p><dl class="sc-definitions"><div><dt>Con seduta</dt><dd>Il percorso avviene su una poltroncina collegata alla guida. Occorre considerare anche come la persona si siede e si rialza ai due estremi della corsa.</dd></div><div><dt>Con pedana</dt><dd>La piattaforma permette di affrontare la rampa con la carrozzina. Si valutano lo spazio di accesso, la manovra sui pianerottoli e l’ingombro lungo la scala.</dd></div></dl></article></div></section>
    <section class="sc-band"><div class="wrap"><div class="sc-section-intro"><h2>Che cosa guardiamo durante il sopralluogo</h2><p>La larghezza della scala da sola non basta. L’impianto deve raccordarsi con il percorso prima e dopo la rampa.</p></div><ul class="sc-observations"><li><strong>Rampe e curve</strong><span>Andamento della scala, pendenza e presenza di pianerottoli intermedi.</span></li><li><strong>Partenza e arrivo</strong><span>Spazio per accedere all’impianto e proseguire verso le stanze o l’ingresso.</span></li><li><strong>Uso quotidiano</strong><span>Esigenze della persona e passaggio degli altri abitanti lungo la scala.</span></li></ul></div></section>
    <section class="sc-section"><div class="wrap sc-heading-split"><h2>Manutenzione e riparazioni</h2><article id="assistenza-scala"><h3>Far controllare un montascale</h3><p>Se si ferma durante la corsa o la pedana non si apre correttamente, descrivici in quale momento succede. Seguiamo la manutenzione ordinaria e straordinaria, la ricerca del guasto e la sostituzione dei componenti.</p><p>Il servizio riguarda anche impianti già installati. Marca, modello ed eventuali segnalazioni sul comando aiutano a preparare l’intervento.</p><a class="ef-text-link" href="/contatti/?servizio=servoscala-montascale">Richiedi assistenza per il montascale</a></article></div></section>
    ${contatto('servoscala-montascale','Sopralluogo per un montascale','Indicaci dove si trova l’edificio e come deve essere utilizzato l’impianto. Puoi inviarci foto delle rampe e dei pianerottoli per una prima valutazione.','Organizza un sopralluogo')}
  </main>`,

  montacarichi: `<main id="contenuto" tabindex="-1" class="pagina-editoriale pagina-servizio-completo sc-montacarichi">
    <section class="sc-hero sc-hero-compatto"><div class="wrap">${percorso('Montacarichi')}<div class="sc-heading-split"><h1>Installazione e manutenzione di montacarichi</h1><div><p class="sc-lead">Per scegliere un montacarichi servono il peso e le dimensioni delle merci, il numero di piani e lo spazio disponibile per il carico e lo scarico.</p><p>Installiamo montacarichi per aziende e attività commerciali. Ci occupiamo anche della manutenzione e della riparazione degli impianti esistenti.</p><a class="ef-button" href="/contatti/?servizio=montacarichi">Richiedi un preventivo</a></div></div></div></section>
    <div class="wrap">${indice([['carichi','Montacarichi per merci'],['assistenza-merci','Riparare il montacarichi esistente']])}</div>
    <section class="sc-section"><div class="wrap sc-split"><article id="carichi"><span class="ef-kicker">Una nuova installazione</span><h2 class="sc-large-title">Montacarichi per merci</h2><p>Se le merci viaggiano su un carrello, verifichiamo la larghezza della porta e lo spazio per manovrare davanti al montacarichi.</p><p>Durante il sopralluogo ti chiediamo peso e dimensioni dei carichi e verifichiamo gli accessi ai piani. Consideriamo la frequenza d’uso e le operazioni che si svolgono davanti a ogni fermata.</p></article>${tavola(carico,'Vano di sollevamento e spazio di carico al piano.')}</div></section>
    <section class="sc-band"><div class="wrap"><h2>Portata, dimensioni e accessi</h2><ul class="sc-observations"><li><strong>Che cosa sollevi</strong><span>Materiali, peso e dimensioni abituali, compresi eventuali carrelli.</span></li><li><strong>Come accedi ai piani</strong><span>Porte, percorsi e spazio per manovrare durante il carico e lo scarico.</span></li><li><strong>Quanto lo utilizzi</strong><span>Numero di corse e momenti della giornata in cui l’impianto è più utilizzato.</span></li></ul></div></section>
    <section class="sc-section"><div class="wrap sc-heading-split"><div><span class="ef-kicker">L’impianto esistente</span><h2>Manutenzione del montacarichi</h2></div><article id="assistenza-merci"><h3>Riparare il montacarichi esistente</h3><p>Il montacarichi non risponde alla chiamata, si ferma o presenta un problema alla porta? Indicaci quando si verifica il difetto e quali segnali compaiono.</p><p>Seguiamo manutenzione ordinaria e straordinaria, riparazione e sostituzione dei componenti. Per preparare la valutazione sono utili marca, modello e documentazione disponibile dell’impianto.</p><a class="ef-text-link" href="/contatti/?servizio=montacarichi">Richiedi assistenza sul montacarichi</a></article></div></section>
    ${contatto('montacarichi','Sopralluogo per il montacarichi','Descrivi il tipo di carico, i livelli da collegare e il comune in cui si trova l’attività. Se il montacarichi è già presente, raccontaci l’intervento di cui hai bisogno.','Chiedi un sopralluogo per il montacarichi')}
  </main>`,

  automatismi: `<main id="contenuto" tabindex="-1" class="pagina-editoriale pagina-servizio-completo sc-automazioni">
    <section class="sc-hero"><div class="wrap sc-split"><div>${percorso('Cancelli e automazioni')}<h1>Automazione cancelli e accessi</h1><p class="sc-lead">Installiamo e ripariamo i sistemi che aprono e chiudono automaticamente cancelli, serrande e porte da garage.</p><p>Interveniamo su cancelli scorrevoli e a battente, porte basculanti e sezionali, serrande e barriere automatiche per abitazioni, condomini, attività commerciali e aziende, anche industriali.</p><a class="ef-button" href="/contatti/?servizio=automatismi">Richiedi un intervento</a></div>${tavola(cancello,'Cancello scorrevole con motore, guida e fotocellule.')}</div></section>
    <div class="wrap">${indice([['cancello','Cancelli scorrevoli e a battente'],['guasto-cancello','Il cancello si ferma o si riapre?']])}</div>
    <section class="sc-section"><div class="wrap sc-heading-split"><div><span class="ef-kicker">Una nuova automazione</span><h2>Motorizzazione dei cancelli</h2></div><article id="cancello"><h3>Cancelli scorrevoli e a battente</h3><p>Per un cancello scorrevole serve spazio lungo la recinzione. Per un cancello a battente controlliamo che le ante possano aprirsi senza ostacoli. In entrambi i casi valutiamo il movimento, gli ingombri e come viene usato l’accesso.</p><p>La scelta riguarda motore, centralina, comandi e dispositivi di sicurezza. Consideriamo il passaggio di persone e veicoli e la frequenza delle aperture, per definire l’intervento sul singolo ingresso. Per comandare l’apertura valutiamo anche il collegamento con <a class="editorial-inline-link" href="/servizi/citofoni-videocitofoni/">citofoni e videocitofoni</a>.</p></article></div></section>
    <section class="sc-band"><div class="wrap"><h2>Gli interventi sugli accessi</h2><div class="sc-three"><article><h3>Motori, centraline e radiocomandi</h3><p>Installazione di motori e centraline, sostituzione e programmazione dei radiocomandi, sistemi di controllo accessi.</p></article><article><h3>Automazione di porte e serrande</h3><p>Automazione e assistenza per porte basculanti, sezionali e serrande, oltre alle barriere automatiche.</p></article><article><h3>Fotocellule e dispositivi di sicurezza</h3><p>Installazione di fotocellule, verifica dei dispositivi e interventi di adeguamento dei sistemi di sicurezza.</p></article></div></div></section>
    <section class="sc-section"><div class="wrap sc-split"><article id="guasto-cancello"><span class="ef-kicker">Ricerca guasti</span><h2 class="sc-large-title">Il cancello si ferma o si riapre?</h2><p>Indicaci in quale punto si ferma il cancello e se il problema si presenta anche con altri radiocomandi. Sono informazioni utili per la ricerca del guasto.</p><p>Controlliamo comandi, motore, centralina e dispositivi di sicurezza per individuare la causa. Seguiamo anche la manutenzione delle automazioni esistenti.</p><a class="ef-text-link" href="/contatti/?servizio=automatismi">Richiedi assistenza per l’automazione</a></article><aside class="sc-brands"><h2>Assistenza multimarca</h2><p>Questi sono alcuni dei marchi di automazioni che installiamo e ripariamo.</p><ul><li>FAAC</li><li>CAME</li><li>BFT</li><li>NICE</li><li>BENINCÀ</li><li>FADINI</li><li>DITEC</li><li>GENIUS</li></ul><p>Interveniamo anche su altri marchi. Indicaci quello presente sul tuo impianto.</p></aside></div></section>
    ${contatto('automatismi','Un nuovo accesso o un guasto da risolvere','Indicaci il comune, il tipo di cancello o porta e l’intervento richiesto. Se disponibile, aggiungi una foto dell’accesso e del motore.','Contattaci per l’automazione')}
  </main>`,

  'citofoni-videocitofoni': `<main id="contenuto" tabindex="-1" class="pagina-editoriale pagina-servizio-completo sc-citofonia">
    <section class="sc-hero sc-hero-aperto"><div class="wrap">${percorso('Citofoni e videocitofoni')}<div class="sc-heading-split"><h1>Citofoni e videocitofoni per case e condomini</h1><div><p class="sc-lead">Con un videocitofono puoi vedere chi ha suonato e aprire il portone dall’interno. Con un impianto compatibile puoi rispondere anche dallo smartphone.</p><p>Progettiamo, installiamo e ripariamo impianti citofonici e videocitofonici per abitazioni, condomini, uffici e attività commerciali.</p><a class="ef-button" href="/contatti/?servizio=citofoni-videocitofoni">Richiedi un preventivo</a></div></div></div></section>
    <div class="wrap">${indice([['pulsantiera','Sostituzione della pulsantiera'],['guasto-citofono','Il citofono non suona?']])}</div>
    <section class="sc-section"><div class="wrap sc-split">${tavola(citofono,'Pulsantiera esterna e monitor interno di un videocitofono.')}<article id="pulsantiera"><span class="ef-kicker">Rinnovare l’ingresso</span><h2 class="sc-large-title">Sostituzione della pulsantiera condominiale</h2><p>Tasti consumati, nomi illeggibili o chiamate che non arrivano: la sostituzione della pulsantiera parte da una verifica dell’impianto esistente.</p><p>Contiamo le utenze e controlliamo la compatibilità degli apparecchi interni e dei collegamenti. In questo modo possiamo chiarire quali componenti mantenere e quali sostituire.</p><p>Seguiamo anche l’installazione di elettroserrature e i sistemi di apertura di porte e <a class="editorial-inline-link" href="/servizi/automatismi/">cancelli automatici</a>.</p></article></div></section>
    <section class="sc-band"><div class="wrap"><div class="sc-section-intro"><h2>Installazione di citofoni e videocitofoni</h2><p>La scelta parte dalle funzioni richieste e dall’impianto presente nell’edificio.</p></div><div class="sc-three"><article><h3>Impianti analogici e digitali</h3><p>Installazione, manutenzione e ammodernamento di sistemi analogici e digitali, con ricerca dei guasti su chiamata, audio e apertura.</p></article><article><h3>Citofoni e videocitofoni a due fili</h3><p>Installazione di sistemi citofonici e videocitofonici con tecnologia BUS a due fili, previa valutazione dei collegamenti e dei componenti.</p></article><article><h3>Videocitofoni IP e Wi-Fi</h3><p>Soluzioni videocitofoniche con gestione delle chiamate tramite smartphone, verificando funzioni disponibili e connessione.</p></article></div></div></section>
    <section class="sc-section"><div class="wrap sc-split"><article id="guasto-citofono"><span class="ef-kicker">Manutenzione e riparazioni</span><h2 class="sc-large-title">Il citofono non suona?</h2><p>Indicaci se il problema riguarda un solo appartamento o tutta la scala. È utile sapere se il citofono non squilla, se solo una delle due persone sente la voce dell’altra o se il portone non si apre.</p><p>Questi dettagli aiutano a preparare l’intervento. La ricerca del guasto permette di individuare i componenti da riparare o sostituire.</p><a class="ef-text-link" href="/contatti/?servizio=citofoni-videocitofoni">Richiedi assistenza citofonica</a></article><aside class="sc-brands"><h2>I marchi trattati</h2><p>Questi sono alcuni dei marchi di citofoni e videocitofoni che installiamo e ripariamo.</p><ul><li>URMET</li><li>BTICINO</li><li>COMELIT</li><li>VIMAR</li><li>HIKVISION</li></ul><p>Non trovi il tuo marchio nell’elenco? Seguiamo anche altri impianti: comunicaci marca e modello.</p></aside></div></section>
    ${contatto('citofoni-videocitofoni','Il preventivo per l’impianto citofonico','Il preventivo tiene conto del numero di utenze e ingressi, dei collegamenti esistenti e delle funzioni richieste. Indica se vuoi installare un nuovo impianto o rinnovare quello presente; per una riparazione, descrivi il problema.','Contattaci per il citofono')}
  </main>`
};

// Nel catalogo la pedana verticale si vede accanto ai gradini di ingresso.
const piattaformaIngresso = svg('Piattaforma elevatrice verticale accanto ai gradini, con pedana all’altezza del pianerottolo', `
  <path d="M18 262h406 M35 47h141v111" stroke="#becacc"/>
  <path d="M113 158V65h54v93" fill="#f7faf8" stroke="#9badb1"/>
  <path d="M121 158V73h38v85m-9-38h5" stroke="#adbec0"/>
  <path d="M27 250h24v-20h25v-20h25v-20h25v-20h25v-12h33v104H27z" fill="#e5eae7" stroke="#83999e"/>
  <path d="M34 222v-35l117-90h26m-63 83v-54" stroke="#9bb0b4" stroke-width="2"/>
  <path d="M191 259h143M200 259v-95m114 95v-95" stroke="#aababc"/>
  <rect x="304" y="43" width="20" height="217" rx="2" fill="#cad8d8" stroke="#476c75"/>
  <path d="M312 51v202m6-202v202" stroke="#93aeb1"/>
  <path d="M185 157V83h115v74z" fill="#d9ecea" stroke="#296d7b" stroke-width="2"/>
  <path d="M190 88h105v64H190z M219 88v64" stroke="#90b5b7"/>
  <path d="M186 82h113m-113 76h124v7H184z" fill="#74999d" stroke="#296d7b" stroke-width="2"/>
  <path d="M222 129v10" stroke="#3b707c" stroke-width="2.4"/>
  <rect x="285" y="92" width="8" height="16" rx="1" fill="#416d77"/>
  <circle cx="289" cy="97" r="1.4" fill="#fff" stroke="none"/>
  <path d="M351 224v-48m-6 7 6-7 6 7" stroke="#4d8389" stroke-width="2"/>
`);

const schemiCatalogo = {
  'piattaforme-elevatrici': piattaformaIngresso,
  'servoscala-montascale': scala,
  montacarichi: carico,
  automatismi: cancello,
  'citofoni-videocitofoni': citofono
};

module.exports = { pagineServizi, schemiCatalogo };
