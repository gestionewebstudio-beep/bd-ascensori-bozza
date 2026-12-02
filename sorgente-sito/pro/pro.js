// Livello "pro": piccoli comportamenti aggiuntivi.
// In assenza di JavaScript i collegamenti del footer restano visibili.
(() => {
  const telefono = matchMedia('(max-width: 720px)');
  document.querySelectorAll('.pro-footer-nav').forEach(nav => {
    const titolo = nav.querySelector('h2');
    const elenco = nav.querySelector('ul');
    const nome = titolo.textContent;
    const pulsante = document.createElement('button');
    pulsante.type = 'button';
    pulsante.textContent = nome;
    elenco.id = 'footer-' + nome.toLowerCase();
    pulsante.setAttribute('aria-controls', elenco.id);
    function mostra(aperto) {
      elenco.hidden = !aperto;
      pulsante.setAttribute('aria-expanded', String(aperto));
    }
    function adatta() {
      titolo.replaceChildren(telefono.matches ? pulsante : nome);
      mostra(!telefono.matches);
    }
    pulsante.addEventListener('click', () => mostra(elenco.hidden));
    telefono.addEventListener('change', adatta);
    adatta();
  });
})();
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
