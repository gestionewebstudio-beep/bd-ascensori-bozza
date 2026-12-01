const catalogo = require('./catalogo-servizi.cjs');
function serviceExtras(s, url){
 let html='';
 if(s.phases)html+=`<section class="reading-section installation-phases"><div class="wrap"><div class="eyebrow">La realizzazione completa</div><h2>Come prende forma l’ascensore esterno</h2><p>Le opere e le attività vengono definite in base all’edificio e al progetto.</p><ol class="phase-grid">${s.phases.map(([title,text],i)=>`<li><span class="phase-index" aria-hidden="true">${String(i+1).padStart(2,'0')}</span><h3>${title}</h3><p>${text}</p></li>`).join('')}</ol></div></section>`;
 if(s.brands)html+=`<section class="reading-section brands-section"><div class="wrap"><div class="eyebrow">Installazione e assistenza multimarca</div><h2>Alcuni dei marchi trattati</h2><ul class="brand-list">${s.brands.map(b=>`<li>${b}</li>`).join('')}</ul><p>Lavoriamo anche su impianti di altri marchi. Se il tuo non compare nell’elenco, descrivici il sistema e il lavoro da eseguire.</p></div></section>`;
 if(s.gallery){
   const anchor=s.gallery==='esterni'?'realizzazioni-esterne':'prima-dopo';
   html+=`<div class="wrap work-reference"><a class="text-link" href="${url('lavori/')}#${anchor}">Guarda le fotografie dei lavori</a></div>`;
 }
 return html;
}
function renderHomePaths({url}){
 const cards=[
 ['ascensori-esterni','Ascensori esterni','Vuoi collegare i piani della tua casa?','Seguiamo la realizzazione dell’ascensore esterno: progettazione, opere, installazione e documentazione.','ascensore-esterno.webp','Scopri gli ascensori esterni'],
 ['manutenzione-assistenza','Manutenzione e assistenza','Il tuo ascensore ha bisogno di un intervento?','Manutenzione programmata, ricerca guasti e riparazioni multimarca per condomini, abitazioni e aziende.',null,'Manutenzione e riparazioni'],
 ['ammodernamento-ascensori','Ammodernamento','Vuoi rinnovare l’ascensore?','Cabine, quadri di manovra, porte e componenti: valutiamo gli interventi sull’impianto esistente.','ascensore-interno.webp','Scopri gli interventi di rinnovo']];
 return `<section class="section" id="servizi" aria-labelledby="servizi-title"><div class="wrap"><div class="section-head"><div><div class="eyebrow">Partiamo dalla tua esigenza</div><h2 id="servizi-title">Di cosa hai bisogno?</h2></div><p class="section-intro">Un nuovo collegamento tra i piani, la manutenzione del condominio o il rinnovo di un impianto: scegli da dove iniziare.</p></div><div class="service-grid">${cards.map(([slug,label,title,text,photo,cta])=>`<article class="service ${photo?'':'service-emergency'}">${photo?`<img class="service-photo" src="assets/${photo}" width="${photo.includes('esterno')?800:900}" height="${photo.includes('esterno')?1000:600}" loading="lazy" alt="${photo.includes('esterno')?'Ascensore esterno con struttura vetrata':'Cabina di ascensore in un ambiente interno'}, fotografia di BD Ascensori">`:''}<div class="service-body"><span class="service-label">${label}</span><h3>${title}</h3><p>${text}</p>${photo?'':'<a class="service-action" href="tel:+390817588070">Chiama per assistenza</a>'}<a class="${photo?'service-action':'service-secondary'}" href="${url('servizi/'+slug+'/')}">${cta}</a></div></article>`).join('')}</div><div class="home-services-link"><a class="text-link" href="${url('servizi/')}">Tutti i servizi: accessibilità, automazioni e citofonia</a></div></div></section><section class="reading-section home-project-teaser"><div class="wrap preparation-grid"><div><div class="eyebrow">Il lavoro, da vicino</div><h2>Dalle nuove installazioni<br>al rinnovo delle cabine.</h2><p>Realizzazioni esterne complete e interventi sugli interni degli ascensori: due modi di migliorare l’accesso e l’utilizzo di un edificio.</p><a class="text-link" href="${url('lavori/')}">Ascensori esterni e rinnovo delle cabine</a></div><div class="project-summary"><span>Nuove installazioni</span><h3>Un referente per l’intero intervento</h3><p>Progettazione, pratiche e coordinamento dei tecnici, fino alla realizzazione e alla documentazione dell’impianto.</p><a class="text-link" href="${url('servizi/ascensori-esterni/')}">Come seguiamo la realizzazione</a></div></div></section>`;
}
function renderWorks({url,breadcrumb}) {
  return `<section class="inner-opening catalog-heading"><div class="wrap">
    ${breadcrumb('Lavori realizzati')}<h1>Lavori realizzati</h1>
    <p class="opening-intro">Due installazioni di B.D. Ascensori. La prima corre lungo la facciata dell’edificio, la seconda affianca la scala interna.</p>
  </div></section>
  <div class="wrap works-photos">
    <section id="realizzazioni-esterne"><h2>Ascensori esterni</h2>
      <figure><img src="assets/ascensore-esterno.webp" width="800" height="1000" alt="Ascensore vetrato accanto alla facciata di un edificio">
        <figcaption>Il vano esterno con chiusure vetrate.</figcaption></figure>
      <!-- Foto delle successive fasi dello stesso cantiere. -->
      <a class="text-link" href="${url('servizi/ascensori-esterni/')}">Installazione di ascensori esterni</a>
    </section>
    <section id="prima-dopo"><h2>Ascensori interni</h2>
      <figure><img src="assets/ascensore-interno.webp" width="900" height="600" alt="Ascensore con vano vetrato accanto alla scala interna">
        <figcaption>L’ingresso al piano, tra la rampa e la scala.</figcaption></figure>
      <!-- Coppie prima/dopo da inserire quando saranno disponibili entrambe le foto. -->
      <a class="text-link" href="${url('servizi/ammodernamento-ascensori/')}">Interventi sugli impianti esistenti</a>
    </section>
  </div>`;
}
function renderOverview({url,breadcrumb}) {
  const groups = catalogo.map(gruppo => `
    <section class="catalog-group">
      <h2>${gruppo.nome}</h2>
      <ul>${gruppo.servizi.map(s => `<li>
        <a href="${url(s.percorso)}"><h3>${s.nome}</h3><p>${s.descrizione}</p></a>
      </li>`).join('')}</ul>
    </section>`).join('');
  return `<section class="inner-opening catalog-heading"><div class="wrap">
    ${breadcrumb('Servizi')}<h1>I nostri servizi</h1>
    <p class="opening-intro">Installiamo e ripariamo ascensori, automazioni e citofoni a Napoli e in tutta la provincia. Scegli il servizio per conoscere gli interventi disponibili e richiedere assistenza o un sopralluogo.</p>
  </div></section>
  <div class="wrap service-catalog">${groups}</div>`;
}
module.exports={serviceExtras,renderHomePaths,renderWorks,renderOverview};
