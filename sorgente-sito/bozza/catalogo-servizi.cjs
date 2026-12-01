const servizi = require('./servizi-contenuti.cjs');

// Lo stesso ordine accompagna la scelta nel menu e nella pagina dei servizi.
const gruppi = [
  { nome: 'Ascensori', voci: ['ascensori-esterni', 'installazione-ascensori', 'manutenzione-assistenza', 'ammodernamento-ascensori'] },
  { nome: 'Accessibilità e montacarichi', voci: ['piattaforme-elevatrici', 'servoscala-montascale', 'montacarichi'] },
  { nome: 'Cancelli e citofonia', voci: ['automatismi', 'citofoni-videocitofoni'] }
];

const descrizioni = {
  'ascensori-esterni': 'Collegare i piani della casa o del condominio con un nuovo vano esterno.',
  'installazione-ascensori': 'Valutare gli spazi, le fermate e gli accessi per installare un nuovo ascensore.',
  'manutenzione-assistenza': 'Organizzare la manutenzione o segnalare un guasto su un impianto esistente.',
  'ammodernamento-ascensori': 'Rinnovare la cabina, le porte automatiche o il quadro di manovra.',
  'piattaforme-elevatrici': 'Superare un dislivello o collegare i livelli di un’abitazione, dentro o fuori casa.',
  'servoscala-montascale': 'Rendere accessibile una scala o richiedere assistenza per un montascale.',
  'montacarichi': 'Spostare merci tra i piani o intervenire su un montacarichi già in uso.',
  'automatismi': 'Motorizzare o riparare cancelli, serrande, portoni e barriere.',
  'citofoni-videocitofoni': 'Installare un videocitofono, rinnovare la pulsantiera o riparare il sistema di ingresso.'
};

module.exports = gruppi.map(({ nome, voci }) => ({
  nome,
  servizi: voci.map(slug => ({
    percorso: 'servizi/' + slug + '/',
    nome: servizi.find(servizio => servizio.slug === slug).label,
    descrizione: descrizioni[slug]
  }))
}));
