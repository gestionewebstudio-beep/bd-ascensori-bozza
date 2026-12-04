// Dati aziendali e risposte brevi per motori di ricerca e assistenti AI (GEO).
// Ogni dato qui è già presente nella bozza o confermato in precedenza: non aggiungere
// orari, certificazioni, prezzi o reperibilità senza conferma del cliente.

const azienda = {
  nome: 'B.D. Ascensori S.r.l.',
  nomeBreve: 'B.D. Ascensori',
  alternativi: ['BD Ascensori', 'B.D. Ascensori'],
  via: 'Via Giulio Pastore, 17',
  viaUfficio: 'Via J. F. Kennedy, 64',
  cap: '80026',
  comune: 'Casoria',
  provincia: 'NA',
  telefono: '+390817588070',
  telefonoLeggibile: '+39 081 758 8070',
  cellulari: [['+393389017297', '+39 338 901 7297']],
  whatsapp: 'https://wa.me/393389017297',
  email: 'brasiellodomenico@gmail.com',
  piva: '08388421219',
  esperienza: 'oltre 30 anni',
  zona: 'Casoria e comuni vicini, Napoli, Caserta e Avellino'
};

// "In breve": la risposta diretta che compare subito sotto l'apertura della pagina.
// Frasi autonome e citabili: chi, cosa, dove, come iniziare.
const inBreve = {
  'servizi/': {
    testo: 'Il nostro lavoro principale sono gli ascensori: li installiamo, li manteniamo, li ripariamo e li rinnoviamo. Ci occupiamo anche di piattaforme, servoscala, montacarichi, cancelli automatici e citofoni, a Napoli e in provincia.',
    punti: [['Ascensori', 'Installazione, manutenzione, riparazione, ammodernamento'], ['Accessibilità', 'Piattaforme, miniascensori, servoscala'], ['Edificio', 'Montacarichi, cancelli, citofoni'], ['Zona', 'Napoli e provincia, sede a Casoria']]
  },
  'azienda/': {
    testo: 'Siamo un’impresa di Casoria e lavoriamo sugli ascensori da più di trent’anni. Seguiamo impianti elettrici e oleodinamici di marche diverse, anche quelli installati da altre ditte.',
    punti: [['Esperienza', 'Oltre 30 anni nel settore'], ['Ufficio', 'Via J. F. Kennedy 64, Casoria'], ['Impianti', 'Elettrici e oleodinamici, multimarca'], ['Telefono', '081 7588070']]
  },
  'come-lavoriamo/': {
    testo: 'Si comincia con una telefonata: ci dici dove si trova l’edificio e che cosa serve. Poi veniamo a vedere, ti proponiamo l’intervento e lo eseguiamo, consegnando la documentazione.',
    punti: [['1. Contatto', 'Indirizzo, esigenza, eventuali foto'], ['2. Sopralluogo', 'Spazi, accessi, impianto esistente'], ['3. Proposta', 'Intervento definito sul singolo edificio'], ['4. Lavoro', 'Esecuzione e documentazione']]
  },
  'contatti/': {
    testo: 'Per contattare B.D. Ascensori chiama l’ufficio di Casoria allo 081 7588070, scrivi su WhatsApp al 338 9017297 o invia un’email. Indica comune, indirizzo e il lavoro da svolgere.',
    punti: [['Ufficio', '081 7588070'], ['Cellulare', '338 9017297'], ['Ufficio', 'Via J. F. Kennedy 64, 80026 Casoria (NA)'], ['Zona', 'Napoli e provincia']]
  },
  'lavori/': {
    testo: 'Qui mostriamo alcuni ascensori che abbiamo realizzato in edifici esistenti: com’era la situazione e che cosa abbiamo costruito.',
    punti: [['Tipologie', 'Ascensori esterni e interni'], ['Edifici', 'Case e condomini esistenti'], ['Zona', 'Napoli e provincia']]
  },
  'servizi/manutenzione-assistenza/': {
    titolo: 'Il servizio di manutenzione',
    testo: 'Seguiamo la manutenzione ordinaria e straordinaria di ascensori elettrici e oleodinamici di marche diverse. Programmiamo i controlli in base alle caratteristiche dell’impianto e forniamo assistenza tecnica durante le verifiche periodiche.',
    punti: [['Per chi', 'Condomini, privati, aziende'], ['Impianti', 'Elettrici e oleodinamici, multimarca'], ['Comprende', 'Controlli programmati, manutenzione ordinaria e straordinaria'], ['Preventivo', 'Indirizzo e numero di impianti']]
  },
  'servizi/guasti-riparazioni/': {
    testo: 'Interveniamo su ascensori fermi, porte bloccate e altri malfunzionamenti. L’assistenza è disponibile 24 ore su 24, anche per le emergenze, su impianti di diverse marche.',
    punti: [['Chiama', '081 7588070'], ['Comunica', 'Comune, indirizzo, impianto, cosa è successo'], ['Impianti', 'Elettrici e oleodinamici, multimarca'], ['Zona', 'Campania']]
  },
  'servizi/installazione-ascensori/': {
    titolo: 'Dal sopralluogo al montaggio',
    testo: 'Installiamo ascensori interni ed esterni per abitazioni, condomini e aziende. Il sopralluogo permette di valutare la posizione dell’impianto e gli accessi ai piani. Seguiamo progetto, pratiche, lavori e montaggio fino alla consegna.',
    punti: [['Dove', 'Nel vano scala o in facciata'], ['Per chi', 'Case, condomini, aziende'], ['Comprende', 'Progetto, pratiche, opere, montaggio'], ['Primo passo', 'Sopralluogo nell’edificio']]
  },
  'servizi/ascensori-esterni/': {
    titolo: 'Il sopralluogo all’esterno',
    testo: 'Un ascensore esterno collega i piani attraverso un vano lungo la facciata o nel cortile. Valutiamo posizione, ingombri, struttura e percorso tra le fermate e gli ingressi dell’edificio.',
    punti: [['Spazi', 'Facciata, cortile e passaggi esistenti'], ['Accessi', 'Ingresso in cabina e collegamenti ai piani'], ['Struttura', 'Opere di sostegno e chiusure del vano'], ['Preventivo', 'Impianto e opere necessarie nell’edificio']]
  },
  'servizi/ammodernamento-ascensori/': {
    titolo: 'Gli interventi sull’impianto esistente',
    testo: 'Rinnoviamo gli impianti esistenti intervenendo sulla cabina, sulle porte o sul quadro di manovra. La valutazione iniziale serve a individuare quali parti conservare e quali sostituire.',
    punti: [['Cabina', 'Pavimento, pareti, illuminazione'], ['Componenti', 'Porte automatiche, quadro di manovra'], ['Approccio', 'Prima si valuta l’impianto'], ['Preventivo', 'Interventi definiti dopo il sopralluogo']]
  },
  'servizi/piattaforme-elevatrici/': {
    titolo: 'Piattaforme per l’accesso e per i piani',
    testo: 'Una piattaforma o un miniascensore servono a superare i gradini dell’ingresso o a collegare i piani di casa. Li installiamo e ne curiamo manutenzione e riparazioni.',
    punti: [['Per', 'Barriere architettoniche, piccoli edifici'], ['Servizi', 'Installazione, manutenzione, riparazione'], ['Primo passo', 'Dislivello e percorso da rendere accessibile']]
  },
  'servizi/servoscala-montascale/': {
    testo: 'Con un servoscala si sale seduti su una poltroncina, o in carrozzina su una pedana, lungo la scala che c’è già. Li installiamo e li manteniamo.',
    punti: [['Tipi', 'Poltroncina o pedana'], ['Servizi', 'Installazione, manutenzione, riparazione'], ['Primo passo', 'Descrivere la scala e chi la userà']]
  },
  'servizi/montacarichi/': {
    titolo: 'La scelta del montacarichi',
    testo: 'Per negozi, magazzini e aziende che devono spostare merci e carrelli tra i piani installiamo montacarichi e ne seguiamo manutenzione e riparazioni.',
    punti: [['Per', 'Magazzini, negozi, aziende'], ['Servono', 'Carichi, livelli, spazi disponibili'], ['Servizi', 'Installazione, manutenzione, riparazione']]
  },
  'servizi/automatismi/': {
    titolo: 'Accessi e automazioni trattati',
    testo: 'Installiamo e ripariamo motori e comandi per cancelli, porte da garage, serrande e barriere, su automazioni di diverse marche (FAAC, CAME, BFT, NICE e altre).',
    punti: [['Accessi', 'Cancelli, garage, serrande, barriere'], ['Marche', 'FAAC, CAME, BFT, NICE e altre'], ['Servizi', 'Installazione, riparazione, radiocomandi']]
  },
  'servizi/citofoni-videocitofoni/': {
    titolo: 'Impianti e marchi trattati',
    testo: 'Installiamo, ripariamo e rinnoviamo citofoni e videocitofoni di case e condomini: pulsantiere, apparecchi interni e impianti Urmet, BTicino, Comelit, Vimar e altri.',
    punti: [['Per', 'Case e condomini'], ['Marche', 'Urmet, BTicino, Comelit, Vimar e altre'], ['Servizi', 'Installazione, riparazione, rinnovo']]
  },
  'guide/': {
    testo: 'Tre letture brevi per chi deve prendere una decisione: dove mettere un ascensore, come confrontare due preventivi di manutenzione, che cosa si può rinnovare in cabina.'
  },
  'guide/dove-installare-un-ascensore/': {
    testo: 'Prima di scegliere un ascensore in un edificio esistente, osserva i piani da raggiungere, i gradini lungo il percorso e gli spazi interni ed esterni. La guida aiuta a raccogliere le informazioni da verificare al sopralluogo.'
  },
  'guide/preventivo-manutenzione-condominio/': {
    testo: 'Due canoni diversi possono coprire lavori diversi. Confronta cosa comprendono le visite, come si paga una chiamata per guasto (uscita, manodopera, ricambi) e a quali recapiti e orari si risponde.'
  },
  'guide/rinnovare-cabina-ascensore/': {
    testo: 'Rinnovare la cabina vuol dire cambiare pavimento, pareti o luci, anche uno solo. Se invece le porte o le fermate non funzionano bene, quello è un problema tecnico da guardare a parte.'
  },
  'lavori/ascensore-esterno-in-facciata/': {
    testo: 'Un ascensore esterno con vano vetrato, costruito accanto alla scala esterna di un edificio esistente. Al piano più basso la porta si apre sul cortile.'
  }
};

// Domande frequenti aggiuntive per pagine che non le avevano.
const faqExtra = {
  'servizi/installazione-ascensori/': [
    ['Si può installare un ascensore in un condominio esistente?', 'Possiamo valutarlo con un sopralluogo. Esaminiamo gli spazi nel vano scala o all’esterno, i piani da collegare e gli accessi alle abitazioni prima di definire la soluzione.'],
    ['Quanto spazio serve per un ascensore interno?', 'Occorre valutare le dimensioni del vano e della cabina, l’apertura delle porte e il passaggio che rimane sulle scale. Le misure si rilevano nell’edificio e si confrontano con le esigenze di utilizzo.'],
    ['Devo scegliere prima il tipo di impianto?', 'No. Parti dai livelli da raggiungere e dalle esigenze di chi lo utilizzerà. Dopo il sopralluogo possiamo confrontare un ascensore con altre soluzioni, come una piattaforma elevatrice o un miniascensore.']
  ],
  'servizi/ascensori-esterni/': [
    ['Basta avere spazio in cortile per installare un ascensore esterno?', 'Lo spazio a terra è uno degli elementi da verificare. Occorre esaminare anche la struttura, gli accessi ai piani e le opere di collegamento all’edificio. La fattibilità si definisce con il sopralluogo e il progetto.'],
    ['Il vano dell’ascensore esterno può essere in vetro?', 'Le chiusure vetrate sono una possibilità da valutare nel progetto. Nella pagina trovi un lavoro realizzato da B.D. Ascensori con vano vetrato accanto alla scala esterna.'],
    ['L’ascensore può arrivare direttamente al pianerottolo?', 'La posizione delle porte dipende dall’edificio e dai collegamenti realizzabili. Al sopralluogo verifichiamo se dalla fermata si raggiungono gli ingressi senza ulteriori gradini o se servono opere dedicate.']
  ],
  'servizi/manutenzione-assistenza/': [
    ['Seguite anche ascensori installati da altre aziende?', 'Sì. Seguiamo la manutenzione di ascensori elettrici e oleodinamici di diverse marche, per condomini, abitazioni private e aziende.'],
    ['Da cosa dipende il costo della manutenzione?', 'Il preventivo tiene conto delle caratteristiche e delle condizioni dell’impianto, delle attività previste e delle condizioni di assistenza. Per confrontare due canoni occorre verificare cosa comprendono visite, chiamate per guasto, manodopera e ricambi.'],
    ['La riparazione di un guasto è compresa nel contratto?', 'Dipende dalle condizioni del contratto. Le chiamate, la manodopera e i ricambi possono essere inclusi oppure conteggiati separatamente: sono voci da chiarire nel preventivo.']
  ],
  'servizi/guasti-riparazioni/': [
    ['Cosa devo dire quando chiamo per un guasto?', 'Comune e indirizzo, quale ascensore è interessato e se ci sono persone in cabina. Descrivi cosa è successo e se il problema si era già presentato.'],
    ['Riparate ascensori installati da altre aziende?', 'Sì. Effettuiamo ricerca guasti e riparazioni multimarca su ascensori elettrici e oleodinamici, anche installati da altre aziende.'],
    ['In quale zona intervenite?', 'La nostra sede è a Casoria. Seguiamo impianti a Napoli e nei comuni vicini, con interventi anche nelle aree di Caserta e Avellino.']
  ],
  'guide/dove-installare-un-ascensore/': [
    ['Si può installare un ascensore in un condominio senza spazio nel vano scala?', 'Spesso si valuta un vano esterno lungo la facciata. Conta dove possono aprirsi le porte ai piani e lo spazio disponibile a terra.'],
    ['Cosa serve per il primo sopralluogo?', 'Comune, piani da collegare, eventuali gradini tra strada e portone e, se possibile, una foto dell’androne e una del pianerottolo.']
  ],
  'guide/preventivo-manutenzione-condominio/': [
    ['Perché due canoni di manutenzione sono così diversi?', 'Perché possono coprire lavori diversi: controlli compresi, condizioni per le chiamate di guasto, manodopera e ricambi. Vanno confrontati voce per voce.'],
    ['La verifica periodica è compresa nella manutenzione?', 'Verifica periodica e manutenzione sono attività distinte. Controlla se il preventivo comprende l’assistenza del manutentore durante la verifica e come viene addebitata.']
  ],
  'guide/rinnovare-cabina-ascensore/': [
    ['Si può rinnovare solo il pavimento della cabina?', 'Sì, anche un solo elemento può essere oggetto del preventivo. Il preventivo deve indicare cosa viene sostituito e cosa resta.'],
    ['Rinnovare la cabina risolve i problemi alle porte?', 'No. Porte che si riaprono o fermate non allineate sono problemi di funzionamento che il tecnico valuta separatamente dalle finiture.']
  ]
};

// Tipo di servizio per i dati strutturati.
const servizi = {
  'installazione-ascensori': 'Installazione ascensori',
  'ascensori-esterni': 'Installazione ascensori esterni',
  'manutenzione-assistenza': 'Manutenzione ascensori',
  'guasti-riparazioni': 'Riparazione ascensori',
  'ammodernamento-ascensori': 'Ammodernamento ascensori',
  'piattaforme-elevatrici': 'Piattaforme elevatrici e miniascensori',
  'montacarichi': 'Montacarichi',
  'automatismi': 'Automazione cancelli e accessi',
  'citofoni-videocitofoni': 'Citofoni e videocitofoni'
};

module.exports = { azienda, inBreve, faqExtra, servizi };
