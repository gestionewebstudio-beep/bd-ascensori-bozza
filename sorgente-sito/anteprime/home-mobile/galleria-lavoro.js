(() => {
  const dialog = document.querySelector('.lavoro-visore');
  if (!dialog) return;

  let pulsanti = [];
  const immagine = dialog.querySelector('.lavoro-visore-immagine');
  const titolo = dialog.querySelector('[data-foto-titolo]');
  let corrente = 0;

  function mostra(indice) {
    corrente = (indice + pulsanti.length) % pulsanti.length;
    const pulsante = pulsanti[corrente];
    const foto = pulsante.querySelector('img').cloneNode();
    foto.loading = 'eager';
    immagine.replaceChildren(foto);
    const nome = pulsante.dataset.fotoNome;
    titolo.textContent = pulsanti.length === 1 ? nome : (corrente + 1) + ' di ' + pulsanti.length + ' · ' + nome;
  }

  document.querySelectorAll('[data-gruppo-foto]').forEach(gruppo => {
    const fotoDelLavoro = Array.from(gruppo.querySelectorAll('.lavoro-apri-foto'));
    fotoDelLavoro.forEach((pulsante, indice) => {
      pulsante.addEventListener('click', () => {
        pulsanti = fotoDelLavoro;
        dialog.querySelector('.lavoro-visore-nav').hidden = pulsanti.length === 1;
        mostra(indice);
        dialog.showModal();
      });
    });
  });
  dialog.querySelector('[data-foto-indietro]').addEventListener('click', () => mostra(corrente - 1));
  dialog.querySelector('[data-foto-avanti]').addEventListener('click', () => mostra(corrente + 1));
  dialog.querySelector('[data-foto-chiudi]').addEventListener('click', () => dialog.close());
  dialog.addEventListener('keydown', event => {
    if (pulsanti.length > 1 && (event.key === 'ArrowLeft' || event.key === 'ArrowRight')) {
      event.preventDefault();
      mostra(corrente + (event.key === 'ArrowLeft' ? -1 : 1));
    }
  });
})();
