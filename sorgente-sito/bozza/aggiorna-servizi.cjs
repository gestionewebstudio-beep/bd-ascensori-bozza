const fs=require('node:fs');
const path=require('node:path');
const css=fs.readFileSync(path.join(__dirname,'servizi.css'),'utf8');
const context=`<div class="contact-context" hidden><span>Hai scelto</span><strong class="selected-service"></strong><p>Quando ci chiami o scrivi, raccontaci cosa ti serve e dove si trova l’edificio.</p><a href="#servizi">Scegli un’altra esigenza</a></div>`;
const behavior=`
    const contactContext=document.querySelector('.contact-context');
    const contactEmail=document.querySelector('.contact-copy a[href^="mailto:"]');
    document.querySelectorAll('[data-service]').forEach(link=>link.addEventListener('click',()=>{
      const service=link.dataset.service;
      contactContext.hidden=false;
      contactContext.querySelector('.selected-service').textContent=service;
      contactEmail.href='mailto:brasiellodomenico@gmail.com?subject='+encodeURIComponent('Informazioni: '+service);
    }));
`;
for(const rel of ['index.html','../pubblicazione-github/index.html']){
 const file=path.join(__dirname,rel);
 let html=fs.readFileSync(file,'utf8');
 if(html.includes('class="service-body"'))throw new Error('Servizi già aggiornati');
 const isPublic=rel.startsWith('../');
 const exterior=isPublic?'assets/ascensore-esterno.webp':'https://luigia131.sg-host.com/wp-content/uploads/2026/03/Brasiello-ascensori-napoli-slide-home.webp';
 const interior=isPublic?'assets/ascensore-interno.webp':'https://luigia131.sg-host.com/wp-content/uploads/2026/03/Assistenza-ascensori-casoria-Brasiello-Domenico.webp';
 const section=`<section class="section" id="servizi" aria-labelledby="servizi-title"><div class="wrap">
      <div class="section-head"><div><div class="eyebrow">Partiamo dalla tua esigenza</div><h2 id="servizi-title">Di cosa hai bisogno?</h2></div><p class="section-intro">Un problema da risolvere, un nuovo ascensore o un impianto da rinnovare: scegli il punto da cui partire.</p></div>
      <div class="service-grid">
        <article class="service service-emergency"><div class="service-body"><span class="service-label">Manutenzione e assistenza</span><h3>L’ascensore è fermo?</h3><p>Per guasti, blocchi o malfunzionamenti, chiamaci e descrivi cosa sta succedendo.</p><div class="service-help"><strong>Ci aiuti a capire l’intervento.</strong>Indica dove si trova l’impianto e quale problema hai riscontrato.</div><a class="service-action" href="tel:+390817588070">Chiama per assistenza</a><a class="service-secondary" href="#contatti" data-service="Manutenzione programmata">Organizza la manutenzione</a></div></article>
        <article class="service"><img class="service-photo" src="${exterior}" width="800" height="1000" loading="lazy" alt="Ascensore esterno con struttura vetrata, fotografia di B.D. Ascensori"><div class="service-body"><span class="service-label">Installazione ascensori</span><h3>Vuoi un nuovo ascensore?</h3><p>Partiamo dagli spazi del tuo edificio per valutare un impianto adatto al condominio, all’azienda o alla tua abitazione.</p><a class="service-action" href="#contatti" data-service="Installazione ascensori">Richiedi un sopralluogo</a></div></article>
        <article class="service"><img class="service-photo" src="${interior}" width="900" height="600" loading="lazy" alt="Ascensore in un ambiente interno, fotografia di B.D. Ascensori"><div class="service-body"><span class="service-label">Ammodernamento</span><h3>Il tuo impianto va rinnovato?</h3><p>Valutiamo gli interventi sull’ascensore esistente per migliorarne sicurezza, funzionalità e prestazioni.</p><a class="service-action" href="#contatti" data-service="Ammodernamento ascensori">Parliamo del tuo impianto</a></div></article>
      </div>
      <h3 class="service-more-heading">Altre esigenze del tuo edificio</h3><p class="service-more-intro">Accessibilità, ingressi e comunicazione: possiamo partire anche da qui.</p>
      <div class="service-grid service-additional">
        <article class="service"><div class="service-body"><span class="service-label">Piattaforme e pedane elevatrici</span><h3>Ci sono scale da superare?</h3><p>Per rendere più accessibili gli spazi interni ed esterni, valutiamo una piattaforma o una pedana elevatrice.</p><a class="service-action" href="#contatti" data-service="Piattaforme e pedane elevatrici">Valutiamo gli spazi</a></div></article>
        <article class="service"><div class="service-body"><span class="service-label">Automatismi</span><h3>Un accesso da automatizzare?</h3><p>Cancelli, serrande e portoni motorizzati: raccontaci quale ingresso vuoi gestire e come lo utilizzi.</p><a class="service-action" href="#contatti" data-service="Automatismi per cancelli, serrande e portoni">Parliamo del tuo accesso</a></div></article>
        <article class="service"><div class="service-body"><span class="service-label">Citofoni e videocitofoni</span><h3>Vuoi rinnovare il citofono?</h3><p>Per un condominio, una casa o un’azienda, confrontiamo le esigenze e le soluzioni citofoniche disponibili.</p><a class="service-action" href="#contatti" data-service="Citofoni e videocitofoni">Scegliamo la soluzione</a></div></article>
      </div>
    </div></section>`;
 html=html.replace(/    <section class="section" id="servizi"[\s\S]*?<\/div><\/section>/,`    ${section}`);
 html=html.replace('  </style>',`${css}\n  </style>`);
 html=html.replace('<p>Siamo a Casoria e operiamo a Napoli e provincia.',`${context}<p>Siamo a Casoria e operiamo a Napoli e provincia.`);
 html=html.replace('  </script>',`${behavior}  </script>`);
 fs.writeFileSync(file,html);
}
