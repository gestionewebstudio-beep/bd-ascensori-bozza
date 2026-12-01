// Livello "pro": piccoli comportamenti aggiuntivi.
(() => {
  // Aprendo i file direttamente dal disco (file://) le cartelle non mostrano index.html:
  // completiamo i link solo in quel caso. Online i link restano puliti (/servizi/...).
  if (location.protocol === 'file:') {
    document.querySelectorAll('a[href]').forEach(a => {
      const href = a.getAttribute('href');
      if (/^(?:[a-z]+:|#)/i.test(href)) return;
      a.setAttribute('href', href.replace(/^([^?#]*\/)(?=[?#]|$)/, '$1index.html'));
    });
  }
})();
// Metodo: quando la sezione entra nello schermo i quattro pulsanti si accendono uno dopo l'altro.
(() => {
  const metodo = document.querySelector('.h-steps');
  if (!metodo || !('IntersectionObserver' in window)) return;
  const oss = new IntersectionObserver(voci => {
    if (voci.some(v => v.isIntersecting)) { metodo.classList.add('visto'); oss.disconnect(); }
  }, { threshold: .45 });
  oss.observe(metodo);
})();
