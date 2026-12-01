const fs=require('node:fs');
const path=require('node:path');
const template=fs.readFileSync(path.join(__dirname,'modello-multipagina.html'),'utf8');
const target=path.resolve(__dirname,'../pubblicazione-github');
const css=template.match(/<style>([\s\S]*?)<\/style>/)[1]+fs.readFileSync(path.join(__dirname,'multipagina.css'),'utf8')+fs.readFileSync(path.join(__dirname,'pagine-interne.css'),'utf8')+fs.readFileSync(path.join(__dirname,'contatto-rapido.css'),'utf8')+fs.readFileSync(path.join(__dirname,'ascensore-rifinito.css'),'utf8')+fs.readFileSync(path.join(__dirname,'contenuti-progetto.css'),'utf8');
const esc=value=>String(value).replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const section=id=>{
 const result=template.match(new RegExp('<section[^>]*id="'+id+'"[\\s\\S]*?<\\/div><\\/section>'));
 if(!result)throw Error('Sezione mancante: '+id);
 return result[0];
};
const hero=template.match(/<section class="hero"[\s\S]*?<\/div><\/section>/)[0]
 .replace('Ci prendiamo cura dei tuoi impianti, dal nuovo ascensore all’assistenza quotidiana. Per condomini, aziende e abitazioni private.','Realizziamo ascensori interni ed esterni per abitazioni, condomini e aziende. Seguiamo anche manutenzione, riparazioni e ammodernamenti, a Napoli e in tutta la provincia.')
 .replace('class="lift-demo lift-arrived"','id="ascensore-animato" class="lift-demo"')
 .replace('<div class="lift-cabin-light"></div>','<div class="lift-cabin-light"></div><span class="lift-cabin-display">00</span><span class="lift-handrail"></span><span class="lift-flooring"></span><span class="lift-cabin-panel"><i></i><i></i><i></i></span>');
const facts=template.match(/<div class="facts">[\s\S]*?<\/div><\/div><\/div>/)[0];
const phone=fs.readFileSync(path.join(__dirname,'contatto-rapido.html'),'utf8');
const {services,renderService,renderCompany,renderMethod,renderContacts}=require('./pagine-interne.cjs');
const {renderHomePaths,renderWorks,renderOverview}=require('./contenuti-progetto.cjs');
const catalogo = require('./catalogo-servizi.cjs');
const navItems=[['','Home'],['servizi/','Servizi'],['azienda/','L’azienda'],['come-lavoriamo/','Come lavoriamo'],['lavori/','Lavori realizzati'],['contatti/','Contatti']];

function navigazione(route, url) {
  function link(dest, label, classe = '') {
    const current = dest === route ? ' aria-current="page"' : '';
    return `<a href="${url(dest)}" class="${classe}"${current}>${label}</a>`;
  }
  const gruppi = catalogo.map(gruppo => `
    <div class="nav-service-group">
      <strong>${gruppo.nome}</strong>
      <ul>${gruppo.servizi.map(s => `<li>${link(s.percorso, s.nome)}</li>`).join('')}</ul>
    </div>`).join('');

  return navItems.map(([dest,label]) => {
    if (dest !== 'servizi/') return link(dest, label, dest === 'contatti/' ? 'nav-contact' : '');
    return `<details class="nav-services">
      <summary class="${route.startsWith(dest) ? 'in-services' : ''}">Servizi</summary>
      <div class="nav-service-panel">
        ${link(dest, 'Tutti i servizi', 'nav-overview')}
        <div class="nav-service-groups">${gruppi}</div>
      </div>
    </details>`;
  }).join('');
}
function page(route,title,description,makeContent){
 const prefix='../'.repeat(route.split('/').filter(Boolean).length);
 const url=dest=>prefix+dest||'./';
 const nav=navigazione(route,url);
 const breadcrumb=(label,isService=false)=>`<nav class="breadcrumb" aria-label="Percorso della pagina"><a href="${url('')}">Home</a><span aria-hidden="true">/</span>${isService?`<a href="${url('servizi/')}">Servizi</a><span aria-hidden="true">/</span>`:''}<span aria-current="page">${esc(label)}</span></nav>`;
 let content=makeContent({url,breadcrumb});
 // I collegamenti fra sezioni diventano collegamenti fra documenti.
 for(const [hash,dest] of [['servizi','servizi/'],['azienda','azienda/'],['come-lavoriamo','come-lavoriamo/'],['contatti','contatti/'],['assistenza','servizi/manutenzione-assistenza/']]){
  content=content.replaceAll(`href="#${hash}"`,`href="${url(dest)}"`);
 }
 // Il markup estratto usa percorsi dalla radice del progetto.
 content=content.replace(/href="(servizi\/[^\"]*)"/g,(_,dest)=>`href="${url(dest)}"`);
 content=content.replaceAll('src="assets/','src="'+prefix+'assets/');
 const html=`<!doctype html>
<html lang="it"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="robots" content="noindex, nofollow"><meta name="description" content="${esc(description)}"><title>${esc(title)} — B.D. Ascensori</title><link rel="stylesheet" href="${url('assets/site.css')}"><script src="${url('assets/site.js')}" defer></script></head>
<body id="inizio" class="${route?'inner-page ':''}${route.startsWith('servizi/')&&route!=='servizi/'?'service-detail-page ':''}${route==='servizi/'?'services-page':route==='contatti/'?'contact-page':route==='azienda/'?'company-page':route==='come-lavoriamo/'?'steps-page':''}">
<a class="skip" href="#contenuto">Vai al contenuto</a><div class="topline"><div class="wrap"><span>Casoria · Napoli e provincia</span><a href="tel:+390817588070">Parliamone: 081 7588070</a></div></div>
<header class="site-header"><div class="wrap header-inner"><a class="logo" href="${url('')}" aria-label="B.D. Ascensori, homepage"><img src="${url('assets/logo.webp')}" width="1335" height="300" alt="B.D. Ascensori S.r.l."></a><button class="menu-button" aria-expanded="false" aria-controls="menu">Menu <span aria-hidden="true">☰</span></button><nav class="nav" id="menu" aria-label="Navigazione principale">${nav}</nav></div></header>
<main id="contenuto" tabindex="-1">${content}</main>
<footer class="footer"><div class="wrap"><div><strong>B.D. Ascensori S.r.l.</strong>Casoria · Napoli e provincia</div><nav class="footer-links" aria-label="Pagine del sito">${navItems.map(([dest,label])=>`<a href="${url(dest)}">${label}</a>`).join('')}</nav><a class="back-top" href="#inizio">Torna in alto</a></div><div class="wrap footer-meta"><p>Via Giulio Pastore, 17 · 80026 Casoria (NA) · <a href="tel:+390817588070">Ufficio 081 7588070</a> · P. IVA 08388421219</p></div></footer>${phone}</body></html>`;
 const file=path.join(target,route,'index.html');fs.mkdirSync(path.dirname(file),{recursive:true});fs.writeFileSync(file,html);
 return route;
}
const routes=[];
routes.push(page('','Ascensori a Napoli: installazione e manutenzione','B.D. Ascensori: installazione, manutenzione e ammodernamento a Casoria, Napoli e provincia.',ctx=>hero+facts+renderHomePaths(ctx)+`<section class="section home-company"><div class="wrap"><div><div class="eyebrow">L’azienda</div><h2>Oltre trent’anni<br>accanto ai tuoi impianti.</h2></div><div><p>Dalla sede di Casoria seguiamo abitazioni private, condomini e aziende a Napoli e in tutta la provincia. Nuovi impianti, manutenzione multimarca e ammodernamenti, con un referente per le diverse esigenze dell’edificio.</p><a class="text-link" href="azienda/">Conosci B.D. Ascensori</a></div></div></section>`));
routes.push(page('servizi/','Servizi per ascensori ed edifici a Napoli','Installazione, manutenzione e ammodernamento ascensori, piattaforme elevatrici, automatismi e citofonia a Casoria, Napoli e provincia.',renderOverview));
routes.push(page('azienda/','B.D. Ascensori: azienda a Casoria','B.D. Ascensori S.r.l.: oltre trent’anni nel settore degli impianti elevatori. Installazione, manutenzione e ammodernamento a Casoria, Napoli e provincia.',renderCompany));
routes.push(page('come-lavoriamo/','Sopralluogo e interventi sugli impianti','Come richiedere assistenza o un sopralluogo a B.D. Ascensori: contatto iniziale, valutazione dell’edificio e definizione degli interventi.',renderMethod));
routes.push(page('contatti/','Contatti B.D. Ascensori a Casoria','Telefono, WhatsApp, email e sede di B.D. Ascensori: Via Giulio Pastore 17, Casoria. Assistenza, manutenzione e sopralluoghi a Napoli e provincia.',renderContacts));
routes.push(page('lavori/','Lavori realizzati su ascensori esterni e interni','Guarda gli ascensori nelle fotografie di B.D. Ascensori, dal vano esterno vetrato all’impianto interno, e scopri i servizi di installazione e ammodernamento.',renderWorks));
for(const service of services){
 routes.push(page('servizi/'+service.slug+'/',service.title,service.intro,ctx=>renderService(service,ctx)));
}
const motion=fs.readFileSync(path.join(__dirname,'ascensore-rifinito.js'),'utf8');
const js=`'use strict';
const menuButton=document.querySelector('.menu-button');
const menu=document.querySelector('#menu');
const servicePicker=menu.querySelector('.nav-services');
function closeMenu(){
  servicePicker.open=false;
  menu.classList.remove('is-open');
  menuButton.setAttribute('aria-expanded','false');
}
menuButton.addEventListener('click',()=>{
  if(menu.classList.contains('is-open')) return closeMenu();
  menu.classList.add('is-open');
  menuButton.setAttribute('aria-expanded','true');
});
menu.querySelectorAll('a').forEach(link=>link.addEventListener('click',closeMenu));
document.addEventListener('keydown',event=>{
  if(event.key!=='Escape') return;
  if(servicePicker.open){
    servicePicker.open=false;
    servicePicker.querySelector('summary').focus();
  }else if(menu.classList.contains('is-open')){
    closeMenu();
    menuButton.focus();
  }
});
document.addEventListener('pointerdown',event=>{
  if(!menu.contains(event.target) && !menuButton.contains(event.target)) closeMenu();
  else if(!servicePicker.contains(event.target)) servicePicker.open=false;
});
servicePicker.addEventListener('focusout',event=>{
  if(event.relatedTarget && !servicePicker.contains(event.relatedTarget)) servicePicker.open=false;
});
window.matchMedia('(max-width:960px)').addEventListener('change',closeMenu);
${motion}
const serviceLabels=${JSON.stringify(Object.fromEntries(services.map(s=>[s.slug,s.label])))};
const context=document.querySelector('.contact-context');
if(context){
 const slug=new URLSearchParams(window.location.search).get('servizio');
 if(Object.prototype.hasOwnProperty.call(serviceLabels,slug)){
  const label=serviceLabels[slug];context.hidden=false;context.querySelector('.selected-service').textContent=label;
  document.querySelectorAll('.contact-email,.email-action').forEach(link=>{link.href='mailto:brasiellodomenico@gmail.com?subject='+encodeURIComponent('Informazioni: '+label)});
 }
}
`;
const sharedScript=js+'\n'+fs.readFileSync(path.join(__dirname,'contatto-rapido.js'),'utf8');
new Function(sharedScript);
fs.writeFileSync(path.join(target,'assets/site.css'),css);
fs.writeFileSync(path.join(target,'assets/site.js'),sharedScript);
// Ogni aggiornamento carica le risorse corrette anche nei browser con cache.
const hash=value=>require('node:crypto').createHash('sha256').update(value).digest('hex').slice(0,12);
for(const route of routes){
 const file=path.join(target,route,'index.html');
 const html=fs.readFileSync(file,'utf8').replace(/assets\/site\.css"/g,`assets/site.css?v=${hash(css)}"`).replace(/assets\/site\.js"/g,`assets/site.js?v=${hash(sharedScript)}"`);
 fs.writeFileSync(file,html);
}
// La copia locale contiene solo le pagine e le risorse esplicitamente servite.
for(const route of routes){const file=path.join(__dirname,route,'index.html');fs.mkdirSync(path.dirname(file),{recursive:true});fs.copyFileSync(path.join(target,route,'index.html'),file)}
fs.mkdirSync(path.join(__dirname,'assets'),{recursive:true});
for(const name of ['logo.webp','ascensore-esterno.webp','ascensore-interno.webp','site.css','site.js'])fs.copyFileSync(path.join(target,'assets',name),path.join(__dirname,'assets',name));
fs.writeFileSync(path.join(__dirname,'pagine.json'),JSON.stringify(routes,null,2)+'\n');
console.log('Create '+routes.length+' pagine, con stili e script condivisi.');
