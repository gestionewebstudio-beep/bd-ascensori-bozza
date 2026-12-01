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
        <h1>Installazione ascensori a Napoli e provincia</h1>
        <p>Per un nuovo ascensore valutiamo gli spazi disponibili, i piani da collegare e gli accessi. Negli edifici esistenti esaminiamo anche le possibili collocazioni interne ed esterne.</p>
        <p>Installiamo ascensori in condomini, case private, aziende e strutture pubbliche. Curiamo il progetto, le pratiche e i lavori fino alla consegna.</p>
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
        <li><h3>Opere e struttura del vano</h3><p>Predisponiamo il vano che ospiterà la cabina. In base al progetto possono essere necessarie fondazioni, una fossa e una struttura di sostegno con le relative chiusure.</p></li>
        <li><h3>Montaggio dell’impianto</h3><p>Montiamo le guide, la cabina e le porte di piano. Installiamo il sistema di azionamento e colleghiamo il quadro di manovra, che gestisce le chiamate e le fermate.</p></li>
        <li><h3>Verifiche e documentazione</h3><p>Al termine dei lavori coordiniamo le verifiche con i tecnici incaricati e consegniamo al proprietario o all’amministratore la documentazione tecnica dell’ascensore.</p></li>
      </ol>
    </div>
  </section>

  <section class="ef-case-link ef-installation-work" aria-labelledby="titolo-lavoro-esterno">
    <div class="wrap">
      <figure class="ef-service-media">
        <img src="../../assets/struttura-ascensore-esterno-napoli-intera.webp" width="896" height="1195" loading="lazy" alt="Vista dal cortile dell’ascensore esterno con vano vetrato a destra della scala.">
      </figure>
      <div>
        <span class="ef-kicker">Un lavoro realizzato</span>
        <h2 class="ef-section-title" id="titolo-lavoro-esterno">Un vano vetrato lungo la facciata</h2>
        <p>In questo edificio si entra in cabina dal cortile. Il vano vetrato corre accanto alla scala esterna, in corrispondenza dei pianerottoli.</p>
        <a class="ef-text-link" href="/lavori/ascensore-esterno-in-facciata/">Vedi il lavoro in facciata</a>
      </div>
    </div>
  </section>

  <section class="ef-contact" aria-labelledby="titolo-contatto-installazione">
    <div class="wrap">
      <div>
        <h2 class="ef-section-title" id="titolo-contatto-installazione">Sopralluogo per una nuova installazione</h2>
        <p>Indicaci il comune, quanti piani vuoi collegare e se ci sono gradini all’ingresso. Una foto della scala o della facciata può aiutarci a preparare l’incontro.</p>
      </div>
      <div class="ef-contact-actions">
        <a class="ef-button" href="/contatti/?servizio=installazione-ascensori">Richiedi un sopralluogo</a>
        <a class="ef-text-link" href="tel:+390817588070">Chiama 081 7588070</a>
      </div>
    </div>
  </section>
</main>`;

module.exports = { paginaInstallazione };
