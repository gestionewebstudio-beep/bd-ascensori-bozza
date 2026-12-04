const interventi = require('./schemi-interventi.cjs');
const { confrontoInstallazione } = require('./schemi.cjs');

const paginaInstallazione = `<main id="contenuto" tabindex="-1" class="pagina-installazione-editoriale">
  <section class="ef-service-hero">
    <div class="wrap">
      <div class="ef-service-copy">
        <nav class="breadcrumb" aria-label="Percorso della pagina">
          <a href="/">Home</a><span aria-hidden="true">/</span>
          <a href="/servizi/">Servizi</a><span aria-hidden="true">/</span>
          <span aria-current="page">Installazione ascensori</span>
        </nav>
        <h1>Installazione di ascensori interni ed esterni</h1>
        <p>Installiamo ascensori per abitazioni, condomini e aziende. Il sopralluogo permette di valutare la posizione dell’impianto e gli accessi ai piani.</p>
        <p>Seguiamo il progetto, le pratiche e il coordinamento dei lavori, fino al montaggio e alla consegna della documentazione.</p>
        <a class="ef-button" href="/contatti/?servizio=installazione-ascensori">Richiedi un sopralluogo</a>
      </div>
      <div class="sv-tavola-intervento servizio-spaccato">${interventi['installazione-ascensori']}</div>
    </div>
  </section>

  ${confrontoInstallazione}

  <section class="ef-method" aria-labelledby="titolo-realizzazione">
    <div class="wrap">
      <div class="ef-method-heading">
        <h2 class="ef-section-title" id="titolo-realizzazione">Dal rilievo alla consegna dell’ascensore</h2>
        <p>Le opere sull’edificio e il montaggio dell’ascensore vengono definiti in base alla posizione del vano, alle fermate da servire e al progetto.</p>
      </div>
      <ol class="ef-method-steps">
        <li><h3>Progettazione e pratiche</h3><p>Misuriamo l’altezza di ogni piano e definiamo con i progettisti dove aprire le porte. Curiamo le pratiche e coordiniamo i tecnici che intervengono in cantiere.</p></li>
        <li><h3>Realizzazione del vano ascensore</h3><p>Predisponiamo il vano che ospiterà la cabina. In base al progetto possono essere necessarie fondazioni, una fossa e una struttura di sostegno con le relative chiusure.</p></li>
        <li><h3>Montaggio dell’ascensore</h3><p>Montiamo le guide, la cabina e le porte di piano. Installiamo il sistema di azionamento e colleghiamo il quadro di manovra, che gestisce le chiamate e le fermate.</p></li>
        <li><h3>Verifiche e documentazione</h3><p>Al termine dei lavori coordiniamo le verifiche con i tecnici incaricati e consegniamo al proprietario o all’amministratore la documentazione tecnica dell’ascensore.</p></li>
      </ol>
    </div>
  </section>

  <section class="ac-section" aria-labelledby="titolo-preventivo-installazione">
    <div class="wrap ac-split">
      <div><h2 class="ef-section-title" id="titolo-preventivo-installazione">Il preventivo per un nuovo ascensore</h2></div>
      <div><p>Il numero delle fermate, le dimensioni della cabina e le opere necessarie nell’edificio incidono sul costo dell’installazione. Il sopralluogo serve a definire questi elementi e a distinguere nel preventivo l’impianto dai lavori per ospitarlo.</p>
        <p>Per un condominio raccogliamo anche le esigenze dei residenti e i piani da raggiungere. Se occorre collegare pochi livelli in un’abitazione o superare un dislivello, possiamo valutare anche <a class="editorial-inline-link" href="/servizi/piattaforme-elevatrici/">piattaforme elevatrici e miniascensori</a>.</p>
        <a class="ef-text-link" href="/guide/dove-installare-un-ascensore/">Cosa osservare in un edificio senza ascensore</a>
      </div></div>
  </section>

  <section class="ef-contact" aria-labelledby="titolo-contatto-installazione">
    <div class="wrap">
      <div>
        <h2 class="ef-section-title" id="titolo-contatto-installazione">Sopralluogo per una nuova installazione</h2>
        <p>Indicaci l’indirizzo, i piani da collegare e le esigenze di accesso; puoi inviarci anche una foto della scala o della facciata.</p>
      </div>
      <div class="ef-contact-actions">
        <a class="ef-button" href="/contatti/?servizio=installazione-ascensori">Richiedi un sopralluogo</a>
        <a class="ef-text-link" href="tel:+390817588070">Chiama 081 7588070</a>
      </div>
    </div>
  </section>
</main>`;

module.exports = { paginaInstallazione };
