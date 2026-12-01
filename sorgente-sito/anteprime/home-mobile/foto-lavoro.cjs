function pulsanteFoto(foto, cartella, prioritaria = false) {
  return `<button type="button" class="lavoro-apri-foto" aria-haspopup="dialog" data-foto-nome="${foto.titolo}" aria-label="Ingrandisci la foto: ${foto.titolo.toLowerCase()}">
    <img src="${cartella}/${foto.file}" width="${foto.larghezza}" height="${foto.altezza}" alt="${foto.alt}" ${prioritaria ? 'fetchpriority="high"' : 'loading="lazy"'}>
    <span class="lavoro-zoom" aria-hidden="true"><svg viewBox="0 0 24 24" width="21" height="21" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round"><circle cx="10" cy="10" r="6.5"/><path d="m15 15 5 5M7 10h6m-3-3v6"/></svg></span>
  </button>`;
}

const visoreFoto = `<dialog class="lavoro-visore" aria-label="Fotografie del lavoro">
  <div class="lavoro-visore-barra"><p aria-live="polite" data-foto-titolo></p><button type="button" data-foto-chiudi autofocus>Chiudi</button></div>
  <div class="lavoro-visore-immagine"></div>
  <nav class="lavoro-visore-nav" aria-label="Scorri le foto"><button type="button" data-foto-indietro>← Precedente</button><button type="button" data-foto-avanti>Successiva →</button></nav>
</dialog>`;

module.exports = { pulsanteFoto, visoreFoto };
